// Practice tests on the SAT plan's calendar, for plans that asked for them (plan.tests). Plans made before December 29, 2026 don't have it, so nothing on them changes.
// Pure functions only. The days are set from the test date backward when the plan is made, so they don't drift from one day to the next.
import { dayOf, partsOf, weekday } from "./plan.js";
import { today } from "./schedule.js";

export const HOW_MANY = 6; // practice tests in the course (tests/list.js, checked by scripts/check-sat-review.mjs)
/** Which test this plan takes: the whole thing, or one half if it only covers that half. */
export const kindOf = (p) => { const x = partsOf(p), m = /[md]/.test(x), r = x.includes("r"); return m && !r ? "math" : r && !m ? "rw" : "full"; };
export const LONG = { full: "about 2 and a half hours with the break", math: "about 70 minutes", rw: "about 65 minutes" };
const halves = { full: ["rw", "math"], math: ["math"], rw: ["rw"] };
/** Every practice test day in the plan, first to last. A day without new skills if there is one (Saturday, then Sunday), one or two weeks apart, the last one 4 to 10 days before the test. */
export function slots(p, test) {
  const n = (w) => (p.by ? p.by[w] : p.days.includes(w) ? 1 : 0), on = [6, 0, 5, 4, 3, 2, 1].find((w) => !n(w)) ?? 6, len = test - p.made, out = [];
  const most = Math.min(HOW_MANY, Math.floor(len / 14)), step = len <= 70 ? 7 : 14; let d = test - 4; while (weekday(d) !== on) d--;
  for (; out.length < most && d >= Math.max(p.made, p.start) + 7; d -= step) out.unshift(d);
  return out;
}
/** s = saved reviews, tests = saved practice tests ("sat-tests-v1"), day = today. { kind, on: { [day]: test id }, took: { [day]: [{ id, at, score }] }, days: all of them, left } or null without practice tests in the plan. */
export function testDays(s, tests, day) {
  const p = s.plan, test = dayOf(s.test); if (!p?.tests || test <= day) return null;
  const kind = kindOf(p), took = {}, done = new Set(), on = {};
  for (const d of tests?.done || []) { // attempts from before there was a reading half are Math only, with the score at the top level
    const has = d.kind ? d : { math: { score: d.score } }; if (!halves[kind].every((h) => has[h])) continue;
    done.add(String(d.test)); (took[today(new Date(d.at))] ||= []).push({ id: String(d.test), at: d.at, score: halves[kind].reduce((a, h) => a + has[h].score, 0) });
  }
  const all = slots(p, test), near = (a, b) => Object.keys(took).some((d) => +d >= a && +d <= b), next = Array.from({ length: HOW_MANY }, (_, i) => String(i + 1)).filter((x) => !done.has(x));
  const late = all.find((d) => d < day && d >= day - 2 && !near(d - 4, day)); // missed yesterday or the day before: it waits
  const open = [...(late && !all.includes(day) ? [day] : []), ...all.filter((d) => d >= day && !near(d - 4, d))];
  open.slice(-next.length || open.length).forEach((d, i) => { if (next[i]) on[d] = next[i]; });
  return { kind, on, took, days: all, left: Object.keys(on).length };
}
