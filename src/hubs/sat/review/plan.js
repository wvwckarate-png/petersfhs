// The day-by-day SAT Prep Plan: which skills to learn on which day, and which reviews come back, from now to the test.
// Pure functions only (no saving), so scripts/check-sat-review.mjs can test them. Saved in "sat-review-v1" as
//   plan: { days: [1,2,3,4,5] (0 = Sunday), per: new skills a day (0 = work it out), rw: include Reading and Writing, start: first day of new skills, made: day it was set up }
import { PATH } from "./path.js";
import { fresh, next, stage, today } from "./schedule.js";

export const SPARE = 2; // every Day 7 review should be done at least this many days before the test
export const weekday = (d) => (d + 4) % 7; // day 0 was a Thursday
export const dayOf = (iso) => (iso ? today(new Date(iso + "T12:00")) : 0);
export const inPlan = (p) => PATH.filter((id) => p.rw || id[0] !== "r");

/** s = saved reviews (with s.plan and s.test), day = today. Always planned from today on, so a missed day reshuffles by itself. */
export function build(s, day) {
  const p = s.plan, test = dayOf(s.test); if (!p || test <= day) return null;
  const ids = inPlan(p), left = ids.filter((id) => !s.c[id]), did = ids.filter((id) => s.c[id]?.d0 === day);
  const quota = (d, per) => (d >= p.start && p.days.includes(weekday(d)) ? Math.max(0, per - (d === day ? did.length : 0)) : 0);
  const lay = (per) => { const fresh_ = {}; let i = 0, last = 0; for (let d = day; d < test && i < left.length; d++) { const n = quota(d, per); if (n) { fresh_[d] = left.slice(i, i + n); i += n; last = d; } } return { fresh_, last, rest: left.slice(i) }; };
  let per = p.per, plan;
  if (per) plan = lay(per);
  else for (per = 1; ; per++) { plan = lay(per); if (per === 4 || (!plan.rest.length && plan.last <= test - 14)) break; }
  const learn = plan.fresh_, review = {}, late = [...plan.rest]; let sure = 0;
  const follow = (id, c) => { // every review up to the test, if each one is passed on time
    let safe = c.step >= 3;
    for (let at = Math.max(c.due, day); at < test; at = Math.max(c.due, day)) {
      (review[at] ||= []).push({ id, stage: stage(c) }); c = next(c, "pass", at);
      if (c.step === 3) { if (at <= test - SPARE) { safe = true; sure = Math.max(sure, at); } }
    }
    if (!safe) late.push(id);
  };
  ids.concat(PATH.filter((id) => !ids.includes(id))).forEach((id) => { if (s.c[id]) follow(id, s.c[id]); });
  for (const [d, list] of Object.entries(learn)) list.forEach((id) => follow(id, fresh(+d)));
  return { test, per, left, did, learn, review, late, last: plan.last, sure, now: quota(day, per), total: ids.length, nextNew: Object.keys(learn).map(Number).sort((a, b) => a - b)[0] };
}
