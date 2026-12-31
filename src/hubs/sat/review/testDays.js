// Practice tests and other big practice days on the SAT plan's calendar. Two kinds of plan have them:
//   plan.tests   the course's own practice tests, spread over the plan (slots)
//   plan.games   a full season (season): official Bluebook tests, checkpoints and the course's own tests, plus short timed sets after the last new math skill
// Plans without either (made before December 29, 2026) have none, so nothing on them changes.
// Pure functions only. The days are set from the test date backward when the plan is made, so they don't drift from one day to the next.
import { dayOf, partsOf, weekday } from "./plan.js";
import { today } from "./schedule.js";

export const HOW_MANY = 6; // practice tests in the course (tests/list.js, checked by scripts/check-sat-review.mjs)
/** Which test this plan takes: the whole thing, or one half if it only covers that half. */
export const kindOf = (p) => { const x = partsOf(p), m = /[md]/.test(x), r = x.includes("r") || !!p.en; return m && !r ? "math" : r && !m ? "rw" : "full"; };
export const LONG = { full: "about 2 and a half hours with the break", math: "about 70 minutes", rw: "about 65 minutes" };
const halves = { full: ["rw", "math"], math: ["math"], rw: ["rw"] };
const restDay = (p) => { const n = (w) => (p.by ? p.by[w] : p.days.includes(w) ? 1 : 0); return [6, 0, 5, 4, 3, 2, 1].find((w) => !n(w)) ?? 6; };
/** Every practice test day in the plan, first to last. A day without new skills if there is one (Saturday, then Sunday), one or two weeks apart, the last one 4 to 10 days before the test. */
export function slots(p, test) {
  const on = restDay(p), len = test - p.made, out = [];
  const most = Math.min(HOW_MANY, Math.floor(len / 14)), step = len <= 70 ? 7 : 14; let d = test - 4; while (weekday(d) !== on) d--;
  for (; out.length < most && d >= Math.max(p.made, p.start) + 7; d -= step) out.unshift(d);
  return out;
}
/** A full season, one big day a week: [[day, kind]]. The first is an official test, for a true starting score; checkpoints come early, when a whole test would mostly show what hasn't been taught; full tests come late. */
export function season(p, test, day) {
  if (!partsOf(p).includes("m")) return []; // checkpoints and timed sets are math: without it, a plan uses the course's own tests (plan.tests)
  const on = restDay(p), back = ["bb", "t", "bb", "t", "cp", "t", "cp", "cp"], all = []; let d = test - 4; while (weekday(d) !== on) d--;
  for (; d > day; d -= 7) all.push(d);
  return all.map((x, i) => [x, i === all.length - 1 && i > 1 ? "bb" : back[i] || (i % 4 === 1 && i < 14 ? "t" : "cp")]).reverse();
}
const SETS = { drill: ["The Hard Ten", "10 hard math questions in 20 minutes"], bank: ["Bank Time", "10 quick math questions in 9 minutes"], mod1: ["Module 1", "22 math questions in 35 minutes. Aim for no misses"], mod2: ["The Hard Module", "22 hard math questions in 35 minutes"] };
/** What to call one practice day. id = a test's number, "bb" (Bluebook), "cp" (checkpoint), or a timed set: { name, small, to, text, go } */
export function game(id, kind) {
  if (id === "bb") return { id, name: "Official Bluebook test", small: "The real thing", to: "/sat/tests/official", text: "A real College Board practice test, in their own app. It takes about 2 and a half hours. Bring your score back here.", go: "How to do it" };
  if (id === "cp") return { id, name: "Checkpoint", small: "Math you've learned", to: "/sat/math/checkpoint", text: "15 math questions in 24 minutes, only on what you've learned so far.", go: "Start the checkpoint" };
  if (SETS[id]) return { id, name: SETS[id][0], small: "Timed set", to: `/sat/math/club/${id}`, text: `${SETS[id][1]}.`, go: "Start the set" };
  return { id, name: `Practice Test ${id}`, small: kind === "full" ? "Full game" : kind === "math" ? "Math half" : "English half", to: `/sat/tests/${id}?kind=${kind}`, text: `${kind === "full" ? "The whole game, timed and scored" : kind === "math" ? "The Math half, timed and scored" : "The Reading and Writing half, timed and scored"}. It takes ${LONG[kind]}.`, go: "Take the test" };
}
/** s = saved reviews, tests = saved practice tests ("sat-tests-v1"), math = saved math ("sat-math-v1", for checkpoints), day = today.
    { kind, on: { [day]: id }, took: { [day]: [{ id, at, score, name, to }] }, days: all of them, left } or null without practice days in the plan. */
export function testDays(s, tests, day, math) {
  const p = s.plan, test = dayOf(s.test); if (!(p?.tests || p?.games) || test <= day) return null;
  const kind = kindOf(p), took = {}, done = new Set(), on = {}, add = (x) => (took[today(new Date(x.at))] ||= []).push(x);
  for (const d of tests?.done || []) { // attempts from before there was a reading half are Math only, with the score at the top level
    const has = d.kind ? d : { math: { score: d.score } }; if (!halves[kind].every((h) => has[h])) continue;
    done.add(String(d.test)); add({ id: String(d.test), at: d.at, score: halves[kind].reduce((a, h) => a + has[h].score, 0), name: `Practice Test ${d.test}`, to: `/sat/tests/${d.test}/${d.at}` });
  }
  if (p.games) {
    for (const x of tests?.off || []) add({ id: "bb", at: x.at, score: x.rw + x.math, name: "Bluebook test", to: "/sat/tests/official" });
    for (const x of math?.pts || []) add({ id: "cp", at: x.at, score: `${x.ok} of ${x.n}`, name: "Checkpoint", to: "/sat/math/checkpoint" });
  }
  const next = Array.from({ length: HOW_MANY }, (_, i) => String(i + 1)).filter((x) => !done.has(x));
  if (p.games) {
    const kindOfId = (id) => (id === "bb" || id === "cp" ? id : "t"), met = (d, k) => Object.entries(took).some(([t, l]) => +t >= d - 3 && +t <= d + 2 && l.some((x) => kindOfId(x.id) === k));
    const has = p.games.some(([d]) => d === day);
    for (const [d, k] of p.games) { if (d >= test || met(d, k)) continue; const at = d >= day ? d : !has && d >= day - 2 ? day : 0; if (!at) continue; const id = k === "t" ? next.shift() : k; if (id) on[at] = id; }
    return { kind, on, took, days: p.games.map(([d]) => d), left: Object.keys(on).length };
  }
  const all = slots(p, test), near = (a, b) => Object.keys(took).some((d) => +d >= a && +d <= b);
  const late = all.find((d) => d < day && d >= day - 2 && !near(d - 4, day)); // missed yesterday or the day before: it waits
  const open = [...(late && !all.includes(day) ? [day] : []), ...all.filter((d) => d >= day && !near(d - 4, d))];
  open.slice(-next.length || open.length).forEach((d, i) => { if (next[i]) on[d] = next[i]; });
  return { kind, on, took, days: all, left: Object.keys(on).length };
}
/** After the last new math skill, a plan with a season gets one short timed set a day, until two days before the test. { [day]: set } from today on. */
export function sharpen(s, P, G, day) {
  const out = {}; if (!s.plan?.games || !P) return out;
  for (let d = Math.max(day, P.mathLast + 1); d <= P.test - 2; d++) { const k = [0, "drill", "bank", "mod2", "drill", "mod1", "mod2"][weekday(d)]; if (k && !G?.on[d] && !G?.took[d]) out[d] = k; }
  return out;
}
/** Was this timed set finished on that day? */
export const setDone = (math, k, day) => { const at = math?.club?.[k]?.at; return !!at && today(new Date(at)) === day; };
