// The day-by-day SAT Prep Plan: which skills to learn on which day, and which reviews come back, from now to the test.
// Pure functions only (no saving), so scripts/check-sat-review.mjs can test them. Saved in "sat-review-v1" as
//   plan: { days: [1,2,3,4,5] (0 = Sunday), per: new skills a day (0 = work it out),
//   n: how many skills it covered when it was made (plans from before December 26, 2026 don't have it),
//   by: [Sunday to Saturday] a different number for each day of the week, instead of per (days then lists the ones above zero), parts: what it covers ("mdr"), words: false to leave out the daily vocabulary, start: first day of new skills, made: day it was set up, goal: when the last new skill was due at that point }
// frame: weeks, if the student picked a time frame instead of a test date (s.test is then the finish line);
// and ease: a day the student chose to learn one new skill instead of the usual number.
import { ADDED, PATH } from "./path.js";
import { fresh, next, stage, today } from "./schedule.js";

export const SPARE = 2; // every Day 7 review should be done at least this many days before the test
export const MOST = 4; // new skills in one day, bonus included, so next week's reviews don't pile up
export const weekday = (d) => (d + 4) % 7; // day 0 was a Thursday
export const dayOf = (iso) => (iso ? today(new Date(iso + "T12:00")) : 0);
/** What the plan covers, as letters: m math, d Desmos, r reading and writing. The first plans saved only rw (yes or no). */
export const partsOf = (p) => p.parts || (p.rw ? "mdr" : "md");
export const inPlan = (p) => { const x = partsOf(p); return PATH.filter((id) => x.includes(id[0])); };

/** New skills on day d: the day's own number if the week is mixed, otherwise the same every learning day. */
const amount = (p, per, d) => (p.by ? p.by[weekday(d)] : p.days.includes(weekday(d)) ? per : 0);
/** s = saved reviews (with s.plan and s.test), day = today. Always planned from today on, so a missed day reshuffles by itself. */
export function build(s, day) {
  const p = s.plan, test = dayOf(s.test); if (!p || test <= day) return null;
  const ids = inPlan(p), left = ids.filter((id) => !s.c[id]), did = ids.filter((id) => s.c[id]?.d0 === day);
  const quota = (d, per) => (d >= p.start ? Math.max(0, (s.ease === d ? Math.min(1, amount(p, per, d)) : amount(p, per, d)) - (d === day ? did.length : 0)) : 0);
  const lay = (per) => { const fresh_ = {}; let i = 0, last = 0; for (let d = day; d < test && i < left.length; d++) { const n = quota(d, per); if (n) { fresh_[d] = left.slice(i, i + n); i += n; last = d; } } return { fresh_, last, rest: left.slice(i) }; };
  let per = p.per, plan;
  if (p.by) { per = Math.max(...p.by); plan = lay(per); } else if (per) plan = lay(per);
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
  // ahead (or behind, below zero) in learning days, against the date the plan first aimed for
  const goal = later(s, per, test) || aim(s, per, test), end = plan.last || Math.max(0, ...ids.map((id) => s.c[id]?.d0 || 0)); let ahead = 0;
  if (goal && end && !plan.rest.length) for (let d = Math.min(goal, end) + 1; d <= Math.max(goal, end); d++) if (p.days.includes(weekday(d))) ahead += end < goal ? 1 : -1;
  return { rest: plan.rest.length, ahead, end, test, per, left, did, learn, review, late, last: plan.last, sure, now: quota(day, per), usual: amount(p, per, day), week: [0, 1, 2, 3, 4, 5, 6].reduce((n, w) => n + amount(p, per, w + 3), 0), total: ids.length, nextNew: Object.keys(learn).map(Number).sort((a, b) => a - b)[0] };
}

/** The goal date, moved out by the learning days it takes to fit skills that joined the course after the plan was made. */
function later(s, per, test) {
  const p = s.plan, extra = inPlan(p).length - (p.n || inPlan(p).filter((id) => !ADDED.includes(id)).length); let g = p.goal;
  if (!g || extra <= 0) return g;
  const to = aim(s, per, test); let more = 0;
  for (let d = aim(s, per, test, extra) + 1; d <= to; d++) if (amount(p, per, d)) more++;
  for (let d = g + 1; d < test && more; d++) if (amount(p, per, d)) { more--; g = d; }
  return g;
}
/** Where the last new skill fell when the plan was made, for plans saved without a goal. without = leave out this many skills. */
function aim(s, per, test, without = 0) {
  const p = s.plan; let n = inPlan(p).filter((id) => !(s.c[id]?.d0 <= p.made)).length - without;
  for (let d = Math.max(p.made + 1, p.start); d < test; d++) if (amount(p, per, d)) { n -= amount(p, per, d); if (n <= 0) return d; }
  return 0;
}
/** How reviews went over the last n days: { r: how many, x: how many were missed or blanked on }. */
export function recent(log, day, n) { let r = 0, x = 0; for (let d = day - n + 1; d <= day; d++) { r += log[d]?.r || 0; x += log[d]?.x || 0; } return { r, x }; }
export const rough = (s, day) => { const { r, x } = recent(s.log, day, 7); return r >= 5 && x / r >= 0.4; };
/** A good day (reviews caught up, today's new skills done, nearly everything right): the next skill, or null. due = reviews still waiting. */
export function bonus(s, P, day, due) {
  const { r, x } = recent(s.log, day, 1);
  return P && P.left.length && !P.now && !due && P.did.length < MOST && s.ease !== day && x <= r * 0.2 && !rough(s, day) ? P.left[0] : null;
}
/** A rough week: true if learning one skill today instead of more still leaves time for everything. */
export function canEase(s, P, day) {
  if (!P || s.ease === day || P.now < 1 || P.now + P.did.length < 2 || !rough(s, day)) return false;
  return build({ ...s, ease: day }, day).late.length === 0;
}
/** How strong a skill is, from its reviews: 0 not started, 1 needs work, 2 just learned, 3 getting there (Day 1 passed), 4 strong (Day 7 passed), 5 locked in (two weeks and up). */
export const LEVELS = ["Not started", "Needs work", "Just learned", "Getting there", "Strong", "Locked in"];
export function level(c) {
  if (!c) return 0;
  if (c.step >= 3) return c.step > 3 ? 5 : 4;
  if (c.miss && (c.step === 0 || c.miss > 1)) return 1; // just missed, or missed more than once and not through Day 7 yet
  return c.step ? 3 : 2;
}
/** A first plan for a test date or a time frame (weeks). Days the student didn't choose: weekdays if that leaves enough time, otherwise every day. */
export function starter(s, { test, frame, parts = "mdr", words = true, days: own, per = 0, by = null }, day) {
  const make = (days) => ({ days, per, parts, words, start: day, made: day, ...(by ? { by } : {}), ...(frame ? { frame } : {}) }), look = (p) => build({ ...s, plan: p, test }, day);
  let plan = make(own || [1, 2, 3, 4, 5]), P = look(plan); if (!P) return null;
  if (P.late.length && !own) { plan = make([1, 2, 3, 4, 5, 6, 0]); P = look(plan); }
  return { plan: { ...plan, goal: P.last, n: P.total }, P };
}
