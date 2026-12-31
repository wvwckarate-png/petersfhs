// Checks the spaced repetition schedule, the teaching order and the tutor text. Run: node --import ./scripts/ext-hook.mjs scripts/check-sat-review.mjs
import katex from "katex";
import { LITE, PATH, skill } from "../src/hubs/sat/review/path.js";
import { COACH } from "../src/hubs/sat/review/coach.js";
import { fresh, next, forecast, streak, stage, today, dayDate, result, STAGES } from "../src/hubs/sat/review/schedule.js";
import { bonus, build, canEase, enDays, level, rough, starter } from "../src/hubs/sat/review/plan.js";
import { HOW_MANY, kindOf, season, sharpen, slots, testDays } from "../src/hubs/sat/review/testDays.js";
import { TESTS } from "../src/hubs/sat/tests/list.js";
import { TYPES } from "../src/hubs/sat/math/types/index.js";
import { MOVES } from "../src/hubs/sat/math/desmosMoves.js";
import { TYPES as RW } from "../src/hubs/sat/rw/types.js";
const MA = TYPES.length, DE = MOVES.length, RD = RW.length, ALL = MA + DE + RD, MD = MA + DE; // how many skills there are
let bad = 0; const no = (ok, m) => { if (!ok) { bad++; console.log("PROBLEM", m); } };
// the teaching order: nothing comes before what it needs
const NEEDS = { "m:lin-expr": "m:lin-eq", "m:percents": "m:ratios", "m:lin-word": "m:lin-eq m:percents", "m:lin-interpret": "m:lin-word", "m:lin-graph": "m:lin-eq m:lin-interpret", "m:lin-func": "m:lin-graph", "m:sys-solve": "m:lin-eq m:lin-graph", "m:sys-word": "m:sys-solve m:lin-word m:percents",
  "m:functions": "m:lin-func", "m:equiv": "m:lin-expr", "m:quad-solve": "m:equiv", "m:vertex": "m:quad-solve m:functions", "m:rad-abs": "m:quad-solve", "m:pct-change": "m:percents", "m:lin-ineq": "m:lin-graph m:lin-word", "m:discriminant": "m:quad-solve m:lin-ineq", "m:num-sol": "m:sys-solve", "m:quad-word": "m:vertex",
  "m:nonlin-sys": "m:sys-solve m:quad-solve m:discriminant", "m:exp-model": "m:exponents m:pct-change m:functions", "m:poly-zeros": "m:functions m:quad-solve", "m:rational": "m:equiv m:quad-solve", "m:avg-missing": "m:center-spread", "m:two-way": "m:ratios m:percents", "m:isolate": "m:lin-eq m:equiv", "m:scatter": "m:lin-func m:exp-model", "m:samples": "m:center-spread",
  "m:area": "m:quad-solve", "m:volume": "m:area", "m:right-tri": "m:area m:angles", "m:similar": "m:ratios m:angles", "m:trig": "m:right-tri m:similar", "m:circle-eq": "m:equiv m:right-tri", "m:arcs": "m:area m:angles", "m:unit-circle": "m:trig m:arcs m:circle-eq", "m:tangents": "m:circle-eq m:right-tri m:lin-graph",
  "d:solve": "m:lin-eq", "d:points": "m:lin-graph", "d:system": "m:lin-graph", "d:window": "d:system m:lin-word", "d:function": "m:lin-func", "d:quadratic": "m:equiv", "d:yline": "d:quadratic", "d:equivalent": "m:equiv", "d:shift": "d:function m:vertex", "d:split": "d:solve", "d:mystery": "d:anyletter m:pct-change", "d:inequality": "m:lin-ineq", "d:whole": "m:lin-ineq d:function",
  "d:count": "m:discriminant", "d:nosol": "m:num-sol", "d:choices": "m:quad-solve d:quadratic", "d:slider": "d:count m:nonlin-sys", "d:regression": "d:anyletter m:lin-func", "d:zeros": "d:quadratic", "d:plugin": "d:anyletter m:functions", "d:unknowns": "d:system m:functions", "d:regression2": "d:regression m:exp-model m:vertex", "d:identity": "d:anyletter m:equiv", "d:fourup": "d:count", "d:formula": "d:solve", "d:distance": "m:lin-graph m:area", "d:circleline": "d:circle m:nonlin-sys" };
for (const [id, list] of Object.entries(NEEDS)) for (const x of list.split(" ")) no(PATH.includes(x) && PATH.indexOf(x) < PATH.indexOf(id), `${id} is taught before ${x}, which it needs`);
const FIRST = "m:lin-eq m:ratios m:exponents m:center-spread m:angles d:settings d:arrow d:oneline d:store d:stats d:anyletter d:circle".split(" "); // these need nothing special first
PATH.filter((id) => id[0] !== "r").forEach((id) => no(!!NEEDS[id] !== FIRST.includes(id), `${id}: say what it needs first (NEEDS), or put it in FIRST`));
{ const all = { m: TYPES.map((x) => x.id), d: MOVES.map((x) => x.id), r: RW.map((x) => x.id) }; no(new Set(PATH).size === PATH.length && Object.entries(all).every(([k, xs]) => xs.every((x) => PATH.includes(`${k}:${x}`))), "every skill is in the path once"); }
// every kind of student: any mix of subjects, any pace, any number of days, starting fresh or with skills already learned
{ let n = 0; for (const parts of ["m", "md", "mr", "mdr", "d", "r"]) for (const days of [undefined, [1, 3, 5], [6, 0], [0, 1, 2, 3, 4, 5, 6]]) for (const per of [0, 1, 2, 4]) for (const known of [[], ["m:lin-eq"], ["m:trig", "d:slider", "m:percents", "r:trans"]]) {
    const s = { c: Object.fromEntries(known.map((id) => [id, fresh(95)])), log: {}, pace: 0 }, made = starter(s, { test: dayDate(420).toISOString().slice(0, 10), parts, days, per }, 100); if (!made) { no(false, "no plan for " + parts); continue; }
    const got = Object.keys(made.P.learn).map(Number).sort((x, y) => x - y).flatMap((d) => made.P.learn[d]), seen = new Set(known); n++;
    got.forEach((id) => { (NEEDS[id] || "").split(" ").filter((x) => x && parts.includes(x[0])).forEach((x) => no(seen.has(x), `plan ${parts}: ${id} comes before ${x}`)); seen.add(id); }); }
  console.log(n + " different plans, order checked in each"); }
// the schedule: on time, every review lands 1, 3, 7, 14, 30, 60 days after learning
let c = fresh(100); const at = []; for (let i = 0; i < 6; i++) { at.push([stage(c), c.due - 100]); c = next(c, "pass", c.due); }
no(JSON.stringify(at) === JSON.stringify([["Day 1", 1], ["Day 3", 3], ["Day 7", 7], ["Day 14", 14], ["Day 30", 30], ["Day 60", 60]]), "schedule " + JSON.stringify(at));
no(stage(c) === "Monthly" && c.due === 190, "monthly " + c.due);
c = next(next(fresh(0), "pass", 1), "miss", 3); no(c.step === 0 && c.due === 4 && c.miss === 1, "a miss goes back to Day 1");
c = next(next(fresh(0), "pass", 1), "hold", 3); no(c.step === 1 && c.due === 4, "a peek repeats the step tomorrow");
{ const ok = { ok: true }, top = { ok: true, top: true }, x = { ok: false }, xt = { ok: false, top: true };
  no([result([ok, top], false, {}), result([ok, xt], false, {}), result([x, top], false, {}), result([x, xt], false, {}), result([ok, xt], true, {}), result([ok, xt], false, { top: 1 }), result([x, xt], false, { top: 1 })].join() === "pass,top,miss,miss,hold,pass,miss", "results with an 800-level question");
  const h = next({ ...fresh(0), step: 2, due: 7 }, "top", 7); no(h.step === 2 && h.due === 8 && h.top === 1 && h.miss === 0 && !("top" in next(h, "pass", 8)) && next(h, "pass", 8).step === 3, "an 800-level miss repeats once"); }
c = next(fresh(0), "pass", 9); no(c.due === 11, "a late review keeps the next gap");
no(forecast([fresh(10)], 10, 9).join() === "0,1,0,1,0,0,0,1,0", "forecast " + forecast([fresh(10)], 10, 9));
no(forecast([{ ...fresh(1) }], 10, 3)[0] === 1, "overdue counts for today");
no(streak({ 5: 1, 6: 1, 7: 1 }, 8) === 3 && streak({ 5: 1, 7: 1, 8: 1 }, 8) === 2 && streak({}, 8) === 0, "streak");
for (const h of [0, 5, 12, 19, 23]) { const d = new Date(2027, 2, 14, h, 30); no(dayDate(today(d)).getDate() === 14, "day number at " + h); } // the day the clocks change
no(STAGES.length === 6, "stages");
// strength colors
{ let k = fresh(0); const seen = [level(undefined), level(k)]; for (let i = 0; i < 4; i++) { k = next(k, "pass", k.due); seen.push(level(k)); } no(seen.join() === "0,2,3,3,4,5", "levels " + seen);
  k = next(k, "miss", 40); no(level(k) === 1, "a miss needs work"); k = next(k, "pass", 41); no(level(k) === 3, "one miss, then a pass"); k = next(next(k, "miss", 44), "pass", 45); no(level(k) === 1, "two misses stay flagged"); k = next(next(k, "pass", 47), "pass", 51); no(level(k) === 4, "until Day 7 is passed"); }
// a first plan for any student: a date or a time frame
{ const D = today(new Date(2027, 5, 9, 12)), e = { c: {}, log: {}, test: "" }, out = []; for (const w of [4, 6, 8, 10, 12, 16]) { const x = dayDate(D + w * 7), t = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, 0)}-${String(x.getDate()).padStart(2, 0)}`, r = starter(e, { test: t, frame: w }, D); out.push(`${w} weeks: ${r.P.per} a day, ${r.plan.days.length} days, ${r.P.late.length} late`); no(r.P.test === D + w * 7 && r.plan.frame === w && r.P.total === ALL && (w < 5 || !r.P.late.length), "time frame " + w); }
  console.log(out.join("; ")); const n = (x) => { const r = starter(e, { test: "2027-10-02", ...x }, D); return [r.P.total, r.P.late.length, r.plan.days.length].join(); };
  no(n({}) === `${ALL},0,5` && n({ parts: "m" }) === `${MA},0,5` && n({ parts: "md" }) === `${MD},0,5` && n({ parts: "r" }) === `${RD},0,5` && n({ parts: "mr" }) === `${MA + RD},0,5` && n({ parts: "r", days: [6, 0] }) === `${RD},0,2`, "choosing what to study"); no(starter(e, { test: "2027-07-01", days: [6] }, D).plan.days.join() === "6", "chosen days are never changed");
  no(!("frame" in starter(e, { test: "2027-10-02", frame: 0 }, D).plan) && starter(e, { test: "2027-06-09", frame: 0 }, D) === null, "a date, and a date that is too soon"); }
// the day-by-day plan
{ const D = today(new Date(2026, 11, 25, 12)), mk = (plan, c = {}, test = "2027-03-06") => ({ c, log: {}, test, plan: { days: [1, 2, 3, 4, 5], per: 2, rw: false, start: D + 3, made: D, ...plan } }), ds = (d) => dayDate(d).toDateString().slice(4, 10);
  const lastDay = (n, from, by) => { let d = from; for (; ; d++) { n -= by[(d + 4) % 7]; if (n <= 0) return d; } }, WK = [0, 2, 2, 2, 2, 2, 0]; // the day the last of n skills falls on, worked out separately
  let P = build(mk({}), D); no(P.total === MD && !P.late.length && P.last === lastDay(MD, D + 3, WK) && P.sure === P.last + 7 && P.now === 0 && P.nextNew === D + 3, "plan, math and Desmos " + ds(P.last) + ds(P.sure));
  no(Object.keys(P.learn).every((d) => ![0, 6].includes(dayDate(+d).getDay()) && P.learn[d].length <= 2) && new Set(Object.values(P.learn).flat()).size === MD, "plan: weekdays only, each skill once");
  const f = Object.values(P.learn)[0][0]; no(Object.entries(P.review).filter(([, l]) => l.some((r) => r.id === f)).map(([d]) => d - D - 3).join() === "1,3,7,14,30,60", "plan: reviews of the first skill");
  P = build(mk({ rw: true, per: 3 }), D); no(P.total === ALL && P.last === lastDay(ALL, D + 3, WK.map((x) => (x ? 3 : 0))) && P.sure === P.last + 7 && !P.late.length, "plan, everything");
  P = build(mk({}, { "m:lin-eq": fresh(D) }), D); no(P.left.length === MD - 1 && P.last === lastDay(MD - 1, D + 3, WK), "plan counts what is learned " + ds(P.last));
  P = build(mk({ per: 1 }), D); no(P.late.length === MD - 44, "one a day is too slow: " + P.late.length);
  const wk = build(mk({ days: [0, 1, 2, 3, 4, 5, 6], per: 1, start: D }, {}, "2027-03-06"), D); no(wk.late.length === MD - 63, "Feb 25 is the last safe day: " + wk.late.length);
  P = build(mk({ per: 0 }), D); no(P.per === 2, "plan sets its own pace"); 
  const M = D + 3, two = (n, d = M) => Object.fromEntries(["m:lin-eq", ...build(mk({}), D).left.filter((x) => x !== "m:lin-eq").slice(0, n - 1)].map((id, i) => [id, { ...fresh(i ? d : D), due: d + 1 }]));
  const at = (c, log = {}, x = {}) => ({ ...mk({}, c), log, ...x }), pb = (s) => build(s, M);
  no(pb(at(two(1))).ahead === 0 && pb(at(two(3))).ahead === 0, "on schedule: " + pb(at(two(3))).ahead); no(pb(at(two(5))).ahead === 1 && pb(at(two(5))).last === lastDay(MD - 5, M + 1, WK), "two extra = a day ahead");
  no(build(at(two(1)), M + 1).ahead === -1, "a missed day is a day behind");
  const good = { [M]: { r: 5, n: 2, w: 0, x: 1 } }, bad = { [M]: { r: 5, n: 0, w: 0, x: 2 } }, B = (s, due = 0) => bonus(s, pb(s), M, due);
  no(B(at(two(3), good)) && !B(at(two(3), good), 1) && !B(at(two(2), good)) && !B(at(two(3), bad)), "bonus only when caught up, done and doing well"); no(B(at(two(4), good)) && !B(at(two(5), good)), "bonus stops at four a day");
  { const by = [0, 2, 1, 2, 1, 2, 1], days = [1, 2, 3, 4, 5, 6], x = mk({ by, days, start: D + 1 }, { "m:lin-eq": fresh(D) }), q = build(x, D), most = Math.max(...Object.values(q.review).map((l) => l.length));
    no(q.last === lastDay(MD - 1, D + 1, by) && q.sure === q.last + 7 && !q.late.length && q.week === 9 && most <= 9 && q.ahead === 0, "2-1-2-1-2-1: " + ds(q.last) + " " + ds(q.sure) + " " + most + " " + q.ahead);
    no(Object.entries(q.learn).every(([d, l]) => +d === q.last || l.length === by[(+d + 4) % 7]), "each day gets its own number"); console.log(`2-1-2-1-2-1: last new skill ${ds(q.last)}, last Day 7 ${ds(q.sure)}, most reviews in a day ${most}`);
    const old = { ...x, plan: { ...x.plan, goal: 20866 } }; no(build(old, D).ahead === 0, "a plan made before skills were added is not behind: " + build(old, D).ahead); no(build(old, D + 5).ahead < 0, "but missed days still count");
    const y = { ...x, log: { [M]: { r: 5, n: 0, w: 0, x: 4 } } }; no(canEase(y, build(y, M), M) && build({ ...y, ease: M }, M).now === 1 && !canEase(y, build(y, M + 1), M + 1), "easing in a mixed week"); }
  no(rough(at({}, bad), M) && !rough(at({}, good), M), "rough week"); let e = at(two(1), bad); no(canEase(e, pb(e), M), "offers to ease off"); e = { ...e, ease: M }; no(pb(e).now === 1 && !canEase(e, pb(e), M) && build(e, M + 1).now === 2, "one today, two tomorrow");
  e = { ...at(two(1), { [D + 54]: { r: 5, n: 0, w: 0, x: 4 } }) }; no(rough(e, D + 54) && !canEase(e, build(e, D + 54), D + 54), "no easing when there is no time left");
  no(build(mk({}), D + 71) === null && build({ c: {}, log: {}, test: "" }, D) === null, "no plan on test day or without one"); }
// practice tests on the calendar
{ no(HOW_MANY === TESTS.length, "number of practice tests"); const D = today(new Date(2026, 11, 29, 12)), iso = (d) => { const x = dayDate(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, 0)}-${String(x.getDate()).padStart(2, 0)}`; }, e = { c: {}, log: {}, test: "" }, out = [];
  for (const w of [4, 6, 8, 10, 12, 16]) for (const days of [undefined, [0, 1, 2, 3, 4, 5, 6], [6, 0]]) { const r = starter(e, { test: iso(D + w * 7), frame: w, tests: true, days }, D), T = D + w * 7, a = slots(r.plan, T); if (!days) out.push(`${w} weeks: ${a.length}`);
    no(a.length >= 1 && a.length <= HOW_MANY && a.every((d, i) => d >= D + 7 && d <= T - 4 && (!i || d - a[i - 1] >= 7)) && T - a.at(-1) <= 10, `test days ${w} ${days} ${a.map((d) => d - D)}`);
    if (r.plan.days.length < 7) no(a.every((d) => !r.plan.days.includes((d + 4) % 7)), `tests stay off learning days ${w} ${days}`);
    // a student who takes each one on time, one who is always a day late, and one who never does
    for (const late of [0, 1]) { const done = [], s = { ...e, plan: r.plan, test: iso(T) }; for (let d = D; d < T; d++) { const g = testDays(s, { done }, d); no(JSON.stringify(g.days) === JSON.stringify(a), "test days never drift"); if (g.on[d] && a.some((x) => x === d - late)) { done.push({ test: g.on[d], kind: "full", rw: { score: 600 }, math: { score: 650 }, at: +dayDate(d) }); no(!testDays(s, { done }, d).on[d] && testDays(s, { done }, d).took[d][0].score === 1250, "done today"); } } no(done.length === a.length && done.every((x, i) => x.test === String(i + 1)), `every test taken in order, ${late} late: ${done.map((x) => x.test)}`); }
    { const s = { ...e, plan: r.plan, test: iso(T) }; for (let d = D; d < T; d++) no(Object.keys(testDays(s, null, d).on).length <= HOW_MANY, "never more than there are"); } }
  console.log("practice tests, " + out.join(", ")); no([["md", "math"], ["m", "math"], ["d", "math"], ["r", "rw"], ["mr", "full"], ["mdr", "full"], ["dr", "full"]].every(([p, k]) => kindOf({ parts: p }) === k), "which half");
  const old = { ...e, test: iso(D + 67), plan: { by: [0, 2, 1, 2, 1, 2, 1], rw: false, per: 2, days: [1, 2, 3, 4, 5, 6], goal: D + 54, made: D - 4, start: D - 3 } }; no(testDays(old, { done: [{ test: "1", kind: "full", rw: { score: 600 }, math: { score: 600 }, at: Date.now() }] }, D) === null, "plans without practice tests stay without them"); no(!("tests" in starter(e, { test: iso(D + 60), frame: 0 }, D).plan), "only when chosen"); }
// the short English plan and the season of practice days, on the plan they were made for: no math day may move
{ const D = today(new Date(2026, 11, 31, 12)), T = "2027-03-06", iso = (d) => dayDate(d).toDateString().slice(4, 10), base = { by: [0, 2, 1, 2, 1, 2, 1], rw: false, per: 2, days: [1, 2, 3, 4, 5, 6], goal: D + 53, made: D - 6, start: D - 5 }, by = enDays(base), more = { ...base, en: { by, start: D }, games: season(base, D + 65, D) };
  no(by.join() === "0,0,1,0,1,0,0", "English on Tuesday and Thursday: " + by); no(more.games.map(([d, k]) => `${iso(d)} ${k}`).join("; ") === "Jan 03 bb; Jan 10 cp; Jan 17 cp; Jan 24 t; Jan 31 cp; Feb 07 t; Feb 14 bb; Feb 21 t; Feb 28 bb", "the season: " + more.games.map(([d, k]) => `${iso(d)} ${k}`).join("; "));
  let most = 0, enEnd = 0; for (let day = D; day < D + 60; day++) { const c = {}; { const a = build({ c: {}, log: {}, test: T, plan: base }, D); for (const [d, l] of Object.entries(a.learn)) if (+d < day) l.forEach((id) => { let x = fresh(+d); while (x.due < day) x = next(x, "pass", x.due); c[id] = x; }); }
    const a = build({ c, log: {}, test: T, plan: base }, day), b = build({ c, log: {}, test: T, plan: more }, day), math = (P) => JSON.stringify([Object.entries(P.learn).map(([d, l]) => [d, l.filter((x) => x[0] !== "r")]).filter(([, l]) => l.length), P.mathLast, P.sure > 0, P.ahead, P.end]);
    no(math(a) === math(b) && b.late.length === a.late.length, "English moved a math day on " + iso(day)); if (day === D) { most = Math.max(...Object.values(b.review).map((l) => l.length)); enEnd = Math.max(...Object.entries(b.learn).filter(([, l]) => l.some((x) => x[0] === "r")).map(([d]) => +d)); no(Object.values(b.learn).flat().filter((x) => x[0] === "r").join() === LITE.join() && Object.values(b.learn).every((l) => l.length <= 2), "all twelve, in order, never more than two new skills a day"); } }
  console.log(`English beside the math: last one ${iso(enEnd)}, most reviews in a day ${most}`);
  const s = { c: {}, log: {}, test: T, plan: more }, G = testDays(s, null, D + 3); no(G.on[D + 3] === "bb" && Object.values(G.on).filter((x) => /\d/.test(x)).join() === "1,2,3" && testDays(s, null, D + 5).on[D + 5] === "bb" && !testDays(s, null, D + 6).on[D + 6], "a missed Sunday waits two days");
  const off = { off: [{ rw: 600, math: 700, at: +dayDate(D + 3) + 4e7 }] }; no(!testDays(s, off, D + 3).on[D + 3] && testDays(s, off, D + 3).took[D + 3][0].score === 1300, "an official score counts"); no(!testDays(s, null, D + 10, { pts: [{ at: +dayDate(D + 10) + 4e7, ok: 12, n: 15 }] }).on[D + 10], "a checkpoint counts");
  const P = build(s, D), h = sharpen(s, P, testDays(s, null, D), D), hd = Object.keys(h).map(Number); no(hd[0] === P.mathLast + 1 && hd.at(-1) === D + 63 && !hd.some((d) => (d + 4) % 7 === 0), "timed sets after the last skill"); no(!Object.keys(sharpen({ ...s, plan: base }, P, null, D)).length && enDays({ days: [6, 0] }).join() === "1,0,0,0,0,0,1", "only on plans with a season"); }
// the teaching order and the tutor text cover every skill exactly once
const all = [...TYPES.map((t) => "m:" + t.id), ...RW.map((t) => "r:" + t.id), ...MOVES.map((m) => "d:" + m.id)];
for (const x of all) { no(PATH.filter((p) => p === x).length === 1, "teaching order: " + x); no(COACH[x], "no tutor text: " + x); }
for (const x of PATH) no(skill(x), "unknown skill " + x);
for (const x of Object.keys(COACH)) no(all.includes(x), "tutor text for unknown " + x);
for (const [k, o] of Object.entries(COACH)) { no(o.hook && (o.cue || (o.stick && o.ask && o.ans)), "incomplete " + k); for (const t of [o.hook, o.stick, o.cue, o.ask, ...(o.ans || [])].filter(Boolean)) { no(t.split("~").length % 2 && t.split("**").length % 2, "unclosed " + k + ": " + t); t.split("~").forEach((p, i) => { if (i % 2) try { katex.renderToString(p); } catch (e) { no(false, k + " " + e.message); } }); } }
console.log(`${all.length} skills, ${bad} problems`); process.exit(bad ? 1 : 0);
