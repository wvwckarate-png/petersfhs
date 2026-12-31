// The day-by-day SAT Prep Plan: which skills to learn on which day, and which reviews come back, from now to the test.
// Pure functions only (no saving), so scripts/check-sat-review.mjs can test them. Saved in "sat-review-v1" as
//   plan: { days: [1,2,3,4,5] (0 = Sunday), per: new skills a day (0 = work it out),
//   n: how many skills it covered when it was made (plans from before December 26, 2026 don't have it),
//   by: [Sunday to Saturday] a different number for each day of the week, instead of per (days then lists the ones above zero), parts: what it covers ("mdr"), words: false to leave out the daily vocabulary, tests: true to put practice tests on the calendar (testDays.js), start: first day of new skills, made: day it was set up, goal: when the last new skill was due at that point }
//   en: { by: [Sunday to Saturday], start }: the short English plan, laid beside the math so it never moves a math day; games: [[day, "bb" | "cp" | "t"]]: the big practice days (testDays.js)
// frame: weeks, if the student picked a time frame instead of a test date (s.test is then the finish line);
// and ease: a day the student chose to learn one new skill instead of the usual number.
import { ADDED, LITE, PATH } from "./path.js";
import { fresh, next, stage, today, weekday } from "./schedule.js";
import { season } from "./testDays.js";

export const SPARE = 2; // every Day 7 review should be done at least this many days before the test
export const MOST = 4; // new skills in one day, bonus included, so next week's reviews don't pile up
export const dayOf = (iso) => (iso ? today(new Date(iso + "T12:00")) : 0);
/** What the plan covers, as letters: m math, d Desmos, r reading and writing. The first plans saved only rw (yes or no). */
export const partsOf = (p) => p.parts || (p.rw ? "mdr" : "md");
const core = (p) => { const x = partsOf(p); return PATH.filter((id) => x.includes(id[0])); };
/** The short English plan's skills, if the plan has it and not the whole subject. */
const lite = (p) => (p.en && !partsOf(p).includes("r") ? LITE : []);
export const inPlan = (p) => [...core(p), ...lite(p)];
export const coreCount = (p) => core(p).length;
/** The two lightest learning days of the week, for one English skill each. Never a day without new skills: those are for reviews and practice tests. */
export function enDays(p) {
  const n = (w) => (p.by ? p.by[w] : p.days.includes(w) ? 1 : 0), all = [2, 4, 6, 1, 3, 5, 0].filter(n).sort((a, b) => n(a) - n(b)).slice(0, 2);
  return [0, 1, 2, 3, 4, 5, 6].map((w) => (all.includes(w) ? 1 : 0));
}

/** New skills on day d: the day's own number if the week is mixed, otherwise the same every learning day. */
const amount = (p, per, d) => (p.by ? p.by[weekday(d)] : p.days.includes(weekday(d)) ? per : 0);
/** s = saved reviews (with s.plan and s.test), day = today. Always planned from today on, so a missed day reshuffles by itself. */
export function build(s, day) {
  const p = s.plan, test = dayOf(s.test); if (!p || test <= day) return null;
  const ids = core(p), left = ids.filter((id) => !s.c[id]), did = ids.filter((id) => s.c[id]?.d0 === day);
  const quota = (d, per) => (d >= p.start ? Math.max(0, (s.ease === d ? Math.min(1, amount(p, per, d)) : amount(p, per, d)) - (d === day ? did.length : 0)) : 0);
  const lay = (per) => { const fresh_ = {}; let i = 0, last = 0; for (let d = day; d < test && i < left.length; d++) { const n = quota(d, per); if (n) { fresh_[d] = left.slice(i, i + n); i += n; last = d; } } return { fresh_, last, rest: left.slice(i) }; };
  let per = p.per, plan;
  if (p.by) { per = Math.max(...p.by); plan = lay(per); } else if (per) plan = lay(per);
  else for (per = 1; ; per++) { plan = lay(per); if (per === 4 || (!plan.rest.length && plan.last <= test - 14)) break; }
  const learn = plan.fresh_, review = {}, late = [...plan.rest]; let sure = 0;
  // the short English plan goes on its own days, in time for its Day 7 review. What doesn't fit is left out, so it never crowds the math.
  const eng = lite(p), enDid = eng.filter((id) => s.c[id]?.d0 === day), enNew = eng.filter((id) => !s.c[id]), enOn = [];
  if (eng.length) for (let d = Math.max(day, p.en.start || 0); d <= test - 7 - SPARE && enOn.length < enNew.length; d++) {
    const n = s.ease === d ? 0 : p.en.by[weekday(d)] - (d === day ? enDid.length : 0); if (n <= 0) continue;
    const add = enNew.slice(enOn.length, enOn.length + n); (learn[d] ||= []).push(...add); add.forEach((id) => enOn.push([id, d]));
  }
  const enToday = enOn.filter(([, d]) => d === day).length, enLast = enOn.at(-1)?.[1] || 0, enIds = enOn.map(([id]) => id);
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
  return { rest: plan.rest.length, ahead, end, test, per, left: [...left, ...enIds], did: [...did, ...enDid], learn, review, late, last: Math.max(plan.last, enLast), mathLast: plan.last, sure, now: quota(day, per) + enToday, usual: amount(p, per, day) + (eng.length ? p.en.by[weekday(day)] : 0), week: [0, 1, 2, 3, 4, 5, 6].reduce((n, w) => n + amount(p, per, w + 3) + (eng.length ? p.en.by[weekday(w + 3)] : 0), 0), total: ids.length + eng.length - enNew.length + enIds.length, nextNew: Object.keys(learn).map(Number).sort((a, b) => a - b)[0] };
}

/** The goal date, moved out by the learning days it takes to fit skills that joined the course after the plan was made. */
function later(s, per, test) {
  const p = s.plan, extra = core(p).length - (p.n || core(p).filter((id) => !ADDED.includes(id)).length); let g = p.goal;
  if (!g || extra <= 0) return g;
  const to = aim(s, per, test); let more = 0;
  for (let d = aim(s, per, test, extra) + 1; d <= to; d++) if (amount(p, per, d)) more++;
  for (let d = g + 1; d < test && more; d++) if (amount(p, per, d)) { more--; g = d; }
  return g;
}
/** Where the last new skill fell when the plan was made, for plans saved without a goal. without = leave out this many skills. */
function aim(s, per, test, without = 0) {
  const p = s.plan; let n = core(p).filter((id) => !(s.c[id]?.d0 <= p.made)).length - without;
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
export { LEVELS, level, weekday } from "./schedule.js";
/** A first plan for a test date or a time frame (weeks). Days the student didn't choose: weekdays if that leaves enough time, otherwise every day. */
export function starter(s, { test, frame, parts = "mdr", words = true, tests = false, games = false, en = false, days: own, per = 0, by = null }, day) {
  const make = (days) => ({ days, per, parts, words, start: day, made: day, ...(tests ? { tests: true } : {}), ...(by ? { by } : {}), ...(frame ? { frame } : {}), ...(en && !parts.includes("r") ? { en: { by: enDays({ by, days }), start: day } } : {}) }), look = (p) => build({ ...s, plan: p, test }, day);
  let plan = make(own || [1, 2, 3, 4, 5]), P = look(plan); if (!P) return null;
  if (P.late.length && !own) { plan = make([1, 2, 3, 4, 5, 6, 0]); P = look(plan); }
  const g = games ? season(plan, P.test, day) : []; return { plan: { ...plan, ...(g.length ? { games: g } : games ? { tests: true } : {}), goal: P.mathLast, n: coreCount(plan) }, P };
}
