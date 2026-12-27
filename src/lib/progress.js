// Read-only summaries of saved progress for the home page and the hub pages.
//
// Nothing here changes how progress is stored: it only READS the same keys the subject pages have always written
// ("<hub>-mcq-progress-v1", "<hub>-sections-v1", "<hub>-last-nav-v1", "<hub>-exams-v1"). The one key this file
// writes is "site-recent-v1" (which page was opened when), a new key that no other page uses.
import { storage } from "./storage";
import manifest from "../hubs/manifest.json";
import { COURSES, PREP_COURSES } from "../hubs/college/courses";
import { UNITS as PREP_UNITS } from "../hubs/college/prep/index.generated";
import { today } from "../hubs/sat/review/schedule";
import { HS_COURSES, bookPath } from "../hubs/highschool/courses";

export const AP = manifest.ap;
export const SAT_TOTALS = manifest.sat;

const RECENT_KEY = "site-recent-v1";

const readMine = async (key) => {
  try {
    const r = await storage.get(key, false);
    const v = JSON.parse(r.value);
    return v && typeof v === "object" ? v : null;
  } catch { return null; } // nothing saved under that key yet
};

export const MODE_LABELS = {
  study: "Study Guides", mcq: "MCQ Practice", frq: "FRQ Practice", exams: "MCQ Exams", frqexams: "FRQ Exams", lenslab: "Lens Lab", plan: "My Plan",
  dashboard: "Dashboard", cards: "Flash Cards",
};

// "5-18" and "u5-1-3" both belong to unit 5.
const unitOf = (qid) => { const m = /^u?(\d+)-/.exec(qid); return m ? Number(m[1]) : null; };

function summarizeMcq(answered, units) {
  const per = {};
  let lastTs = 0;
  for (const [qid, a] of Object.entries(answered || {})) {
    if (!a) continue;
    const u = unitOf(qid);
    if (u === null) continue;
    const p = per[u] || (per[u] = { done: 0, correct: 0 });
    p.done++; if (a.correct) p.correct++;
    if (a.ts && a.ts > lastTs) lastTs = a.ts;
  }
  let done = 0, correct = 0;
  for (const u of units) {
    const p = per[u.id];
    if (!p) continue;
    p.done = Math.min(p.done, u.mcq); p.correct = Math.min(p.correct, p.done); // never show more than exist
    done += p.done; correct += p.correct;
  }
  return { per, done, correct, lastTs };
}

// Both take a reader (key => saved value or null), so the parent page can sum up a student's records the same way.
/** Progress for every AP subject: { [id]: { ...manifest entry, done, correct, sectionsDone, examsDone, nav, lastActive, started } } */
export async function loadApProgress(read = readMine) {
  const recent = (await read(RECENT_KEY)) || {};
  const out = {};
  await Promise.all(Object.entries(AP).map(async ([id, s]) => {
    const [answered, nav, sections, exams] = await Promise.all([
      read(`${s.hubKey}-mcq-progress-v1`), read(`${s.hubKey}-last-nav-v1`), read(`${s.hubKey}-sections-v1`),
      s.examKey ? read(`${s.examKey}-exams-v1`) : null,
    ]);
    const mcq = summarizeMcq(answered, s.units);
    let sectionsDone = 0;
    for (const u of s.units) {
      const d = sections && sections[u.id];
      if (d) sectionsDone += Math.min(Object.values(d).filter(Boolean).length, u.sections);
    }
    const examsDone = exams ? Object.values(exams).filter((e) => e && e.status === "completed").length : 0;
    const started = mcq.done > 0 || sectionsDone > 0 || examsDone > 0;
    out[id] = {
      id, ...s, per: mcq.per, done: mcq.done, correct: mcq.correct, sectionsDone, examsDone, nav, started,
      lastActive: Math.max(recent[s.route] || 0, mcq.lastTs),
    };
  }));
  return out;
}

// A High School course can be split into books, each with its own saved progress. The course adds them up, and
// `current` is the book opened most recently (none until a book page has been opened).
async function highSchoolProgress(courseProgress, recent) {
  const out = {};
  for (const c of HS_COURSES) {
    const books = c.books || [{ ...c, key: c.id }];
    const per = await courseProgress(books.map((b) => ({ id: b.key, route: c.books && bookPath(c, b) })), "highschool", "/high-school");
    const all = books.map((b) => ({ book: b, ...per[b.key] }));
    const sum = (k) => all.reduce((n, p) => n + p[k], 0);
    const opened = (p) => recent[bookPath(c, p.book)] || 0;
    const used = c.books && all.filter(opened).sort((a, b) => opened(b) - opened(a))[0];
    out[c.id] = {
      done: sum("done"), correct: sum("correct"), sectionsDone: sum("sectionsDone"), cardsKnown: sum("cardsKnown"),
      started: all.some((p) => p.started), lastActive: Math.max(recent[`/high-school/${c.id}`] || 0, ...all.map((p) => p.lastActive)), current: used || null, books: per,
    };
  }
  return out;
}

/** Progress outside the AP subjects (SAT vocabulary, college courses, jiu-jitsu). */
export async function loadOtherProgress(read = readMine) {
  const recent = (await read(RECENT_KEY)) || {};
  const [prep, math, rw, tests, words, vq, jj] = await Promise.all([read("college-prep-v1"), read("sat-math-v1"), read("sat-rw-v1"), read("sat-tests-v1"), read("vocab-word-progress-v1"), read("vocab-question-progress-v1"), read("jj:v2")]);
  // Only the words on the current list count; progress on words that were taken off it stays saved.
  const wordVals = SAT_TOTALS.wordIds.map((id) => (words || {})[id]).filter(Boolean);
  const vqVals = SAT_TOTALS.questionIds.map((id) => (vq || {})[id]).filter(Boolean);
  // College and High School courses save under the same kind of keys, with their own prefix.
  const courseProgress = async (list, prefix, route) => Object.fromEntries(await Promise.all(list.map(async (c) => {
    const [answered, sections, nav, cards] = await Promise.all([
      read(`${prefix}-${c.id}-mcq-progress-v1`), read(`${prefix}-${c.id}-sections-v1`), read(`${prefix}-${c.id}-last-nav-v1`),
      read(`${prefix}-${c.id}-cards-v1`),
    ]);
    const vals = Object.values(answered || {}).filter(Boolean);
    const sectionsDone = Object.values(sections || {}).reduce((n, d) => n + Object.values(d || {}).filter(Boolean).length, 0);
    const lastTs = vals.reduce((m, a) => Math.max(m, a.ts || 0), 0);
    return [c.id, {
      done: vals.length, correct: vals.filter((a) => a.correct).length, sectionsDone, nav,
      cardsKnown: Object.values(cards || {}).filter((v) => v === "know").length,
      started: vals.length > 0 || sectionsDone > 0, lastActive: Math.max(recent[c.route || `${route}/${c.id}`] || 0, lastTs),
    }];
  })));
  const [college, highschool] = await Promise.all([
    courseProgress(COURSES, "college", "/college"), highSchoolProgress(courseProgress, recent),
  ]);
  // College Prep previews: units finished, the unit he's in, and how many review cards are due.
  const prepOut = Object.fromEntries(PREP_COURSES.map((c) => {
    const list = PREP_UNITS.filter((x) => x.id[0] === c.k), u = (prep && prep.u) || {}, used = list.filter((x) => u[x.id]).sort((a, b) => (u[b.id].at || 0) - (u[a.id].at || 0));
    return [c.id, { units: list.length, done: list.filter((x) => u[x.id] && u[x.id].done).length, started: used.length > 0, now: used.find((x) => !u[x.id].done) || list.find((x) => !(u[x.id] && u[x.id].done)) || null, lastActive: Math.max(recent[`/college/${c.id}`] || 0, used.length ? u[used[0].id].at || 0 : 0) }];
  }));
  const prepDue = Object.values((prep && prep.c) || {}).filter((c) => c.due <= today()).length;
  return {
    prep: prepOut, prepDue,
    sat: {
      mathMastered: Object.values((math && math.t) || {}).filter((t) => t.s === "master").length, mathStarted: Object.keys((math && math.t) || {}).length,
      mathAnswered: (math && math.n) || 0, lastMath: Math.max(recent["/sat/math"] || 0, (math && math.ts) || 0),
      rwMastered: Object.values((rw && rw.t) || {}).filter((t) => t.s === "master").length, rwStarted: Object.keys((rw && rw.t) || {}).length, lastRw: Math.max(recent["/sat/reading"] || 0, (rw && rw.ts) || 0),
      testsDone: ((tests && tests.done) || []).length, testBest: Math.max(0, ...((tests && tests.done) || []).map((d) => (d.rw && d.math ? d.rw.score + d.math.score : 0))), testCur: (tests && tests.cur && tests.cur.test) || null, lastTests: Math.max(recent["/sat/tests"] || 0, (tests && tests.ts) || 0),
      wordsKnown: wordVals.filter((v) => v === "got").length, wordsSeen: wordVals.length,
      questionsDone: vqVals.length, questionsCorrect: vqVals.filter((a) => a.correct).length,
      lastWords: recent["/sat/vocab"] || 0, lastHub: Math.max(recent["/sat"] || 0, recent["/sat/today"] || 0),
      lastQuestions: Math.max(recent["/sat/vocab-questions"] || 0, vqVals.reduce((m, a) => Math.max(m, a.ts || 0), 0)),
    },
    college, highschool,
    jj: { inProgress: Object.values((jj && jj.progress) || {}).filter((n) => n > 0).length, last: recent["/jiujitsu"] || 0 },
  };
}

// Remember when a study page was last opened, so the home page can offer "pick up where you left off".
const TRACKED = /^\/(ap\/[\w-]+|college\/(?!review$)[\w-]+|high-school\/[\w-]+(?:\/(?!books$|gradebook$)[\w-]+)?|sat\/today|sat\/math|sat\/reading|sat\/tests|sat\/vocab|sat\/vocab-questions|jiujitsu)$/;
export async function noteVisit(pathname) {
  const path = pathname.replace(/\/+$/, "").replace(/^\/sat\/(today|math|reading|tests)\/.*/, "/sat/$1").replace(/^\/college\/(prep-\w+)\/.*/, "/college/$1"); // every math lesson counts as the math course, every test as practice tests
  if (!TRACKED.test(path)) return;
  const cur = (await readMine(RECENT_KEY)) || {};
  // At most one write every five minutes while staying on the same page.
  const last = cur[path] || 0;
  if (Date.now() - last < 5 * 60 * 1000 && Object.values(cur).every((t) => t <= last)) return;
  cur[path] = Date.now();
  storage.set(RECENT_KEY, JSON.stringify(cur), false).catch(() => {});
}

export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

export function timeAgo(ts) {
  if (!ts) return "";
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 2) return "just now";
  if (mins < 60) return `${mins} minutes ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs === 1 ? "an hour ago" : `${hrs} hours ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "yesterday";
  if (days < 14) return `${days} days ago`;
  return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
