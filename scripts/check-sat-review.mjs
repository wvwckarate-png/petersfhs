// Checks the spaced repetition schedule, the teaching order and the tutor text. Run: node --import ./scripts/ext-hook.mjs scripts/check-sat-review.mjs
import katex from "katex";
import { PATH, skill } from "../src/hubs/sat/review/path.js";
import { COACH } from "../src/hubs/sat/review/coach.js";
import { fresh, next, forecast, streak, stage, today, dayDate, STAGES } from "../src/hubs/sat/review/schedule.js";
import { build } from "../src/hubs/sat/review/plan.js";
import { TYPES } from "../src/hubs/sat/math/types/index.js";
import { MOVES } from "../src/hubs/sat/math/desmosMoves.js";
import { TYPES as RW } from "../src/hubs/sat/rw/types.js";
let bad = 0; const no = (ok, m) => { if (!ok) { bad++; console.log("PROBLEM", m); } };
// the schedule: on time, every review lands 1, 3, 7, 14, 30, 60 days after learning
let c = fresh(100); const at = []; for (let i = 0; i < 6; i++) { at.push([stage(c), c.due - 100]); c = next(c, "pass", c.due); }
no(JSON.stringify(at) === JSON.stringify([["Day 1", 1], ["Day 3", 3], ["Day 7", 7], ["Day 14", 14], ["Day 30", 30], ["Day 60", 60]]), "schedule " + JSON.stringify(at));
no(stage(c) === "Monthly" && c.due === 190, "monthly " + c.due);
c = next(next(fresh(0), "pass", 1), "miss", 3); no(c.step === 0 && c.due === 4 && c.miss === 1, "a miss goes back to Day 1");
c = next(next(fresh(0), "pass", 1), "hold", 3); no(c.step === 1 && c.due === 4, "a peek repeats the step tomorrow");
c = next(fresh(0), "pass", 9); no(c.due === 11, "a late review keeps the next gap");
no(forecast([fresh(10)], 10, 9).join() === "0,1,0,1,0,0,0,1,0", "forecast " + forecast([fresh(10)], 10, 9));
no(forecast([{ ...fresh(1) }], 10, 3)[0] === 1, "overdue counts for today");
no(streak({ 5: 1, 6: 1, 7: 1 }, 8) === 3 && streak({ 5: 1, 7: 1, 8: 1 }, 8) === 2 && streak({}, 8) === 0, "streak");
for (const h of [0, 5, 12, 19, 23]) { const d = new Date(2027, 2, 14, h, 30); no(dayDate(today(d)).getDate() === 14, "day number at " + h); } // the day the clocks change
no(STAGES.length === 6, "stages");
// the day-by-day plan
{ const D = today(new Date(2026, 11, 25, 12)), mk = (plan, c = {}, test = "2027-03-06") => ({ c, log: {}, test, plan: { days: [1, 2, 3, 4, 5], per: 2, rw: false, start: D + 3, made: D, ...plan } }), ds = (d) => dayDate(d).toDateString().slice(4, 10);
  let P = build(mk({}), D); no(P.total === 69 && !P.late.length && ds(P.last) === "Feb 12" && ds(P.sure) === "Feb 19" && P.now === 0 && P.nextNew === D + 3, "plan 69 " + ds(P.last) + ds(P.sure));
  no(Object.keys(P.learn).every((d) => ![0, 6].includes(dayDate(+d).getDay()) && P.learn[d].length <= 2) && new Set(Object.values(P.learn).flat()).size === 69, "plan: weekdays only, each skill once");
  const f = Object.values(P.learn)[0][0]; no(Object.entries(P.review).filter(([, l]) => l.some((r) => r.id === f)).map(([d]) => d - D - 3).join() === "1,3,7,14,30,60", "plan: reviews of the first skill");
  P = build(mk({ rw: true }), D); no(P.total === 80 && ds(P.last) === "Feb 19" && ds(P.sure) === "Feb 26" && !P.late.length, "plan 80");
  P = build(mk({}, { "m:lin-eq": fresh(D) }), D); no(P.left.length === 68 && ds(P.last) === "Feb 11", "plan counts what is learned " + ds(P.last));
  P = build(mk({ per: 1 }), D); no(P.late.length === 69 - 44, "one a day is too slow: " + P.late.length);
  const wk = build(mk({ days: [0, 1, 2, 3, 4, 5, 6], per: 1, start: D }, {}, "2027-03-06"), D); no(wk.late.length === 69 - 63, "Feb 25 is the last safe day: " + wk.late.length);
  P = build(mk({ per: 0 }), D); no(P.per === 2, "plan sets its own pace"); no(build(mk({}), D + 71) === null && build({ c: {}, log: {}, test: "" }, D) === null, "no plan on test day or without one"); }
// the teaching order and the tutor text cover every skill exactly once
const all = [...TYPES.map((t) => "m:" + t.id), ...RW.map((t) => "r:" + t.id), ...MOVES.map((m) => "d:" + m.id)];
for (const x of all) { no(PATH.filter((p) => p === x).length === 1, "teaching order: " + x); no(COACH[x], "no tutor text: " + x); }
for (const x of PATH) no(skill(x), "unknown skill " + x);
for (const x of Object.keys(COACH)) no(all.includes(x), "tutor text for unknown " + x);
for (const [k, o] of Object.entries(COACH)) { no(o.hook && (o.cue || (o.stick && o.ask && o.ans)), "incomplete " + k); for (const t of [o.hook, o.stick, o.cue, o.ask, ...(o.ans || [])].filter(Boolean)) { no(t.split("~").length % 2 && t.split("**").length % 2, "unclosed " + k + ": " + t); t.split("~").forEach((p, i) => { if (i % 2) try { katex.renderToString(p); } catch (e) { no(false, k + " " + e.message); } }); } }
console.log(`${all.length} skills, ${bad} problems`); process.exit(bad ? 1 : 0);
