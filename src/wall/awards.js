// The Wall of Fame: everything a student has earned, worked out from the progress the courses already save. Reads only, except for one key of its own,
// "wall-cards-v1" (never rename it): { got: { [award id]: the day it was first seen here, or 0 if it was earned before the wall existed }, new: [award ids not celebrated yet], open: day the wall was first opened }.
// An award in `got` stays for good, even if the numbers behind it go down later. Award ids never change; add new ones at the end of a list.
import { storage } from "../lib/storage";
import { examCall, getSession } from "../lib/cloud";
import { AP, SAT_TOTALS, loadApProgress, loadOtherProgress } from "../lib/progress";
import { PREP_COURSES } from "../hubs/college/courses";
import { today } from "../hubs/sat/review/schedule";
import { rank as satRank } from "../hubs/sat/math/club";
import { rank as wvRank, best as wvBest } from "../hubs/highschool/wvhistory/engine";
import physics2 from "../hubs/physics2/plan/course";
import biology from "../hubs/biology/plan/course";
import chemistry from "../hubs/chemistry/plan/course";

export const KEY = "wall-cards-v1";
export const DESMOS = 34, GOALS = 6; // Desmos moves in the SAT course and goals in the Lens Lab (scripts/check-wall.mjs keeps these right)
const C5 = [physics2, biology, chemistry];
const get = (k, or = {}) => { try { return JSON.parse(storage.getSync(k)) || or; } catch { return or; } };
const some = (n, one, many = one + "s") => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

/** Biology and Chemistry count work done before the plan. Until the plan is started, this works out the same belt the plan would start him with, and saves nothing.
    It needs the subject's questions, so they are only loaded here, on the wall itself. */
const EARLY = { biology: () => Promise.all([import("../hubs/biology/content.js"), import("../hubs/biology/plan/skills.js"), import("../hubs/biology/plan/sync")]), chemistry: () => Promise.all([import("../hubs/chemistry/content.js"), import("../hubs/chemistry/plan/skills.js"), import("../hubs/chemistry/plan/sync")]) };
async function early(c) {
  const got = get(`${AP[c.id].hubKey}-mcq-progress-v1`), s = { c: {}, seen: {}, owe: {}, k: {} }; if (Object.keys(get(c.key).c || {}).length || get(c.key).plan || !Object.keys(got).length) return null;
  try {
    const [{ QUESTIONS }, { skillOf }, { default: sync }] = await EARLY[c.id](), bank = {}; for (const q of Object.values(QUESTIONS).flat()) { const k = q && skillOf(q); if (k) (bank[k] ||= []).push(q.id); }
    c.engine.place(s, got, bank, sync.unitScores(), today()); return c.engine.rank(s).won ? s : null;
  } catch { return null; } // offline, and the questions were never opened on this device
}

/** The clubs: a crest or patch, a belt, and how far along. */
function clubs(before = {}) {
  const math = get("sat-math-v1"), t = Object.values(math.t || {}), patches = t.filter((x) => x.p).length, all = SAT_TOTALS.mathTypes, r = satRank(patches, all), wv = { c: {}, owe: {}, tests: [], ...get("highschool-wv-history-plan-cards-v1") }, w = wvRank(wv);
  return [
    { id: "sat", kind: "patch", name: "The 800 Club", area: "SAT Math", to: "/sat/math/club", started: t.length > 0, member: patches >= all, rank: r, n: patches, of: all, unit: "patch", units: "patches" },
    ...C5.map((c) => { const s = { c: {}, owe: {}, exams: {}, ...get(c.key), ...before[c.id] }, q = c.engine.rank(s); return { id: c.id, kind: "crest", c, name: "Club 5", area: c.name, to: `/ap/${c.id}`, started: !!s.plan || Object.keys(s.c).length > 0, waiting: !!before[c.id], member: !!s.club, rank: q, marks: q.marks, n: q.won, of: c.skills.length, unit: "skill won", units: "skills won" }; }),
    { id: "wv", kind: "shoe", name: "The Horseshoe Club", area: "West Virginia History", to: "/high-school/wv-history", started: !!wv.plan || Object.keys(wv.c).length > 0, member: !!wv.club, rank: w, marks: w.stars, n: w.won, of: 62, unit: "lesson won", units: "lessons won" },
  ];
}

/** Every day with work saved on it, from the times on answers and the plans' daily logs. */
async function studyDays() {
  const days = new Set(), { keys } = await storage.list("");
  for (const k of keys) {
    if (/-mcq-progress-v1$|^vocab-question-progress-v1$/.test(k)) for (const a of Object.values(get(k))) { if (a?.ts) days.add(today(new Date(a.ts))); }
    else if (/plan-cards-v1$|^sat-review-v1$/.test(k)) for (const [d, l] of Object.entries(get(k).log || {})) { if (l && Object.values(l).some((n) => n > 0)) days.add(+d); }
  }
  return days.size;
}
/** Book exams with an A (High School). They are kept on the server, so this is empty when signed out or offline. */
async function bookExams() {
  const s = getSession(); if (!s || s.expired) return 0;
  try { const d = await examCall("home"); return new Set(d.results.filter((r) => r.score / r.points >= 0.895).map((r) => `${r.book}:${r.exam}`)).size; } catch { return 0; }
}

/** A family of medals: one number and the marks to reach. metal: 1 bronze, 2 silver, 3 gold, 4 the top one. */
const ladder = (id, area, n, steps, title, text, face = (k) => k.toLocaleString("en-US"), small = "") => steps.map(([k, metal]) => ({ id: `${id}-${k}`, family: id, area, metal, need: k, n, on: n >= k, title: title(k), text: text(k), face: String(face(k)), small: k === 1 ? small.replace(/s$/, "") : small }));
const one = (id, area, n, need, metal, title, text, face, small) => ({ id, family: id, area, metal, need, n: Math.min(n, need), on: need > 0 && n >= need, title, text, face, small });

/** full: the wall itself. Without it (the home page), belts from work done before a plan are left out, because they take a big download. */
export async function loadWall(full = false) {
  const before = full ? Object.fromEntries(await Promise.all(C5.filter((c) => c.credit).map(async (c) => [c.id, await early(c)]))) : {};
  const [ap, other, days, aces] = await Promise.all([loadApProgress(), loadOtherProgress(), studyDays(), bookExams()]);
  const { sat, prep, college, highschool } = other, math = get("sat-math-v1"), rw = get("sat-rw-v1"), subjects = Object.values(ap), sum = (o, k) => Object.values(o).reduce((a, x) => a + (x[k] || 0), 0);
  const exams = ["-exams-v1", "-frq-exams-v1"].flatMap((end) => Object.values(AP).filter((s) => s.examKey).flatMap((s) => Object.entries(get(s.examKey + end)).filter(([id, e]) => id !== "sample" && e?.status === "completed"))).length;
  const questions = sum(ap, "done") + (math.n || 0) + (rw.n || 0) + sat.questionsDone + sum(college, "done") + sum(highschool, "done");
  const wvTop = wvBest({ tests: [], ...get("highschool-wv-history-plan-cards-v1") }), drill = Math.max(0, math.club?.drill?.best ?? 0), dz = Object.values(math.dz || {}).filter((m) => m.ok).length, moves = Object.values(get("jj:v2").progress || {}).filter((n) => n >= 3).length;
  const goals = Object.keys(get("physics2-lenslab-v1").goals || {}).length, units = sum(prep, "done");
  const medals = [
    ...ladder("q", "All subjects", questions, [[100, 1], [500, 1], [1000, 2], [2500, 3], [5000, 4]], (k) => `${k.toLocaleString("en-US")} questions`, (k) => `Answered ${k.toLocaleString("en-US")} questions, one at a time.`, undefined, "questions"),
    ...ladder("days", "All subjects", days, [[5, 1], [20, 1], [50, 2], [100, 3], [200, 4]], (k) => `${k} study days`, (k) => `Showed up and did the work on ${k} different days. This is the one that makes the others happen.`, undefined, "days"),
    ...subjects.map((s) => one(`all-${s.id}`, s.name, s.done, s.mcqTotal, 3, `Every question in ${s.name}`, `All ${some(s.mcqTotal, "practice question")} answered. There are none left.`, "All", "questions")),
    ...subjects.map((s) => one(`read-${s.id}`, s.name, s.sectionsDone, s.sectionTotal, 2, `Every ${s.name} study guide`, `All ${some(s.sectionTotal, "section")} finished, first page to last.`, "All", "guides")),
    ...ladder("exam", "AP", exams, [[1, 1], [4, 2], [10, 3], [20, 4]], (k) => (k === 1 ? "First full AP exam" : `${k} full AP exams`), (k) => (k === 1 ? "Sat down and finished a full practice exam." : `Finished ${k} full practice exams, multiple choice or essay.`), undefined, "AP exams"),
    ...C5.map((c) => one(`five-${c.id}`, c.name, Math.max(0, ...Object.values(get(c.key).exams || {}).map((e) => e.pct || 0)), c.five, 3, `A 5 on a ${c.short} exam`, `Scored ${c.five}% or better on a full practice exam. That estimates as a 5.`, "5", c.short)),
    one("lens", "AP Physics 2", goals, GOALS, 2, "Lens Lab, all six", "Made the light do all six things on the list.", "6", "lens goals"),
    ...ladder("math", "SAT Math", sat.mathMastered, [[1, 1], [10, 1], [25, 2], [SAT_TOTALS.mathTypes, 3]], (k) => (k === 1 ? "First math type mastered" : k === SAT_TOTALS.mathTypes ? "Every math type mastered" : `${k} math types mastered`), (k) => (k === 1 ? "Went 5 for 5 on a mastery check." : `Went 5 for 5 on ${k} mastery checks.`), undefined, "math types"),
    ...ladder("rw", "SAT Reading and Writing", sat.rwMastered, [[1, 1], [5, 2], [SAT_TOTALS.rwTypes, 3]], (k) => (k === 1 ? "First reading type mastered" : k === SAT_TOTALS.rwTypes ? "Every reading and writing type mastered" : `${k} reading and writing types mastered`), (k) => (k === 1 ? "Passed a reading and writing mastery check." : `Passed ${k} reading and writing mastery checks.`), undefined, "R&W types"),
    ...ladder("desmos", "SAT Math", dz, [[5, 1], [15, 2], [DESMOS, 3]], (k) => (k === DESMOS ? "Every Desmos move" : `${k} Desmos moves`), (k) => `Learned ${k} calculator moves and passed the drill on each one.`, undefined, "Desmos"),
    one("ten", "SAT Math", drill, 10, 4, "A perfect Hard Ten", "10 out of 10 on the hardest set in the 800 Club.", "10", "of 10"),
    ...ladder("test", "SAT", sat.testsDone, [[1, 1], [3, 2], [6, 3]], (k) => (k === 1 ? "First SAT practice test" : `${k} SAT practice tests`), (k) => (k === 1 ? "Finished a practice test from start to end." : `Finished ${k} practice tests.`), undefined, "SAT tests"),
    ...ladder("score", "SAT", sat.testBest, [[1100, 1], [1200, 1], [1300, 2], [1400, 3], [1500, 4]], (k) => `Broke ${k}`, (k) => `Scored ${k} or better on a full SAT practice test.`, (k) => k, "SAT"),
    ...ladder("words", "SAT Vocabulary", sat.wordsKnown, [[50, 1], [150, 2], [SAT_TOTALS.words, 3]], (k) => (k === SAT_TOTALS.words ? "Every vocabulary word" : `${k} vocabulary words`), (k) => `Learned ${k} words well enough to mark them known.`, undefined, "words"),
    ...ladder("shoe", "West Virginia History", wvTop, [[35, 1], [40, 2], [45, 3]], (k) => `${k} on a Golden Horseshoe practice test`, (k) => `Got ${k} or more right out of 50.`, undefined, "of 50"),
    ...ladder("ace", "Language Arts", aces, [[1, 1], [5, 2], [10, 3], [20, 4]], (k) => (k === 1 ? "An A on a book exam" : `A's on ${k} book exams`), (k) => (k === 1 ? "90% or better on a Language Arts exam." : `90% or better on ${k} different Language Arts exams.`), (k) => (k === 1 ? "A" : `${k} A's`), "exams"),
    ...ladder("prep", "College Prep", units, [[1, 1], [10, 2], [30, 3]], (k) => (k === 1 ? "First college preview unit" : `${k} college preview units`), (k) => (k === 1 ? "Finished a unit of a college course before the course even started." : `Finished ${k} units of college courses ahead of time.`), undefined, "units"),
    ...PREP_COURSES.filter((c) => prep[c.id]?.units).map((c) => one(`prep-${c.id}`, "College Prep", prep[c.id].done, prep[c.id].units, 3, `${c.name}, the whole preview`, "Every unit finished before the first day of class.", "All", "units")),
    ...ladder("mat", "Jiu-Jitsu", moves, [[1, 1], [10, 2], [25, 3]], (k) => (k === 1 ? "First move that hits live" : `${k} moves that hit live`), (k) => (k === 1 ? "Drilled it until it worked on someone who was fighting back." : `${k} techniques that work on someone who's fighting back.`), undefined, "live"),
  ];
  return settle(medals, clubs(before));
}

/** Puts new awards in the saved list. The very first time sets the starting point: those get no date, and one hello instead of a celebration each. */
export function settle(medals, club) {
  const saved = get(KEY, null), got = { ...(saved?.got || {}) }, day = today(), found = medals.filter((m) => m.on && !(m.id in got)), waiting = [...(saved?.new || [])];
  for (const m of found) { got[m.id] = saved ? day : 0; if (saved) waiting.push(m.id); }
  if ((found.length || !saved) && !getSession()?.expired) storage.setSync(KEY, JSON.stringify({ ...saved, got, new: waiting }));
  const earned = medals.filter((m) => m.id in got).map((m) => ({ ...m, day: got[m.id] })), next = [];
  for (const f of new Set(medals.map((m) => m.family))) { const m = medals.find((x) => x.family === f && !(x.id in got)); if (m && m.n > 0) next.push({ ...m, share: Math.min(0.99, m.n / m.need) }); }
  // in a ladder, the highest medal stands for the ones below it
  const top = earned.filter((m) => !earned.some((x) => x.family === m.family && x.need > m.need)).map((m) => ({ ...m, below: earned.filter((x) => x.family === m.family && x.need < m.need).length }));
  return { clubs: club, start: ["q-100", "days-5", "ace-1"].map((id) => medals.find((m) => m.id === id)), first: !saved?.open, medals: top.sort((a, b) => b.metal - a.metal || b.day - a.day), next: next.sort((a, b) => b.share - a.share), fresh: top.filter((m) => waiting.includes(m.id)).sort((a, b) => b.metal - a.metal), count: earned.length };
}
/** The wall has been opened and the new medals shown. */
export const celebrated = () => { const s = get(KEY, null); if (s && (!s.open || s.new?.length)) storage.setSync(KEY, JSON.stringify({ ...s, open: s.open || today(), new: [] })); };
