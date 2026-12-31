// Checks the AP Physics 2 plan: node --import ./scripts/ext-hook.mjs scripts/check-physics-plan.mjs
import { QUESTIONS, STUDY_CONTENT } from "../src/hubs/physics2/content.js";
import { skillOf } from "../src/hubs/physics2/plan/skills.js";
import course from "../src/hubs/physics2/plan/course.js";
import { EXAM_FORMAT } from "../src/hubs/physics2/exams.js";
import * as Base from "../src/hubs/shared/club5/engine.js";
const E = { ...Base, ...course.engine }, { ORDER, SKILL } = E;
let bad = 0; const no = (...m) => { bad++; console.log("BAD", ...m); };
const bank = {}, all = Object.values(QUESTIONS).flat(), of = {};
for (const q of all) { const k = skillOf(q); if (!k) no("no skill", q.id, q.topic); else { (bank[k] ||= []).push(q.id); of[q.id] = k; if (SKILL[k].unit !== +q.id.split("-")[0]) no("unit", q.id, k); } }
for (const id of ORDER) { if (!bank[id] || bank[id].length < 4) no("too few questions", id, bank[id]?.length); if (!STUDY_CONTENT[SKILL[id].unit].includes(`id="${SKILL[id].sid}"`)) no("no study section", id); if (new Set(ORDER).size !== ORDER.length) no("repeated id"); }
if (process.argv[2] === "sizes") console.log(ORDER.map((id) => `${id}:${bank[id]?.length}`).join(" "));
const blank = () => ({ c: {}, seen: {}, owe: {}, log: {}, off: {}, frq: {} });
/** Lives through the plan. opt: right = chance of a right answer, work(d) = does he study that day, more(d) = extra skills. */
function live(opt, seed = 1) {
  let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const s = blank(), d0 = E.dayOf("2026-12-28"), test = E.dayOf("2027-05-06"); s.plan = E.newPlan(s, { start: d0, test: "2027-05-06" }, d0); const goal = s.plan.goal, days = []; let asked = 0;
  const ask = (ids, d) => { if (new Set(ids).size !== ids.length) no("repeat inside a round"); let ok = 0; for (const id of ids) { const g = rnd() < opt.right; ok += g; asked++; E.note(s, id, g, d); s.seen[id] = d; } return ok; };
  for (let d = d0; d < test; d++) {
    if (!opt.work(d)) continue; const L = (s.log[d] = { n: 0, r: 0 }); let q = 0, mins = 0, P = E.build(s, d);
    const over = P.last && !P.rest ? 0 : P.left.length; if (P.left.length && P.now.length > 3) no("too many new", d); if (over && P.rest && opt.fit) no("does not fit", d, P.rest);
    const sc = E.chances(s, (x) => of[x], P, d); q += sc.length; ask(sc, d);
    for (const { id } of P.due) { const set = E.reviewSet(s, bank[id], s.c[id].step, d); if (set.length < E.FEWEST && bank[id].length >= E.FEWEST) no("short review", id); const ok = ask(set, d); q += set.length; s.c[id] = E.advance(s.c[id], E.result(ok, set.length), d); L.r++; }
    const learn = (id) => { const set = E.lessonSet(s, bank[id], d); ask(set, d); q += set.length; s.c[id] = E.start(d); L.n++; mins += 27; };
    P.now.forEach(learn); for (let k = opt.more?.(d) || 0; k > 0; k--) { const id = E.another(E.build(s, d)); if (id) learn(id); }
    if (L.n > E.MOST) no("over the cap"); days.push({ d, q, n: L.n, mins: mins + E.minutes(q) });
  }
  const avg = (f) => { const l = days.filter((x) => x.d <= last && f(x.d)); return Math.round(l.reduce((a, x) => a + x.mins, 0) / l.length); }, last = Math.max(...ORDER.map((id) => s.c[id]?.d0 || 0)), iso = (d) => new Date(d * 864e5).toISOString().slice(5, 10);
  return { s, goal: iso(goal), last: iso(last), sure: iso(Math.max(...ORDER.map((id) => s.c[id]?.won || 0))), learned: Object.keys(s.c).length, won: ORDER.filter((id) => s.c[id]?.won).length, seen: Object.keys(s.seen).length, owe: Object.keys(s.owe).length, asked, week: avg((d) => !E.weekend(d) && E.weekday(d) !== 3), wed: avg((d) => E.weekday(d) === 3), sat: avg((d) => E.weekday(d) === 6), sun: avg((d) => !E.weekday(d)), top: Math.max(...days.filter((x) => x.d <= last).map((x) => x.mins)), topWeekend: Math.max(...days.filter((x) => E.weekend(x.d) && x.d <= last).map((x) => x.mins)) };
}
const every = () => true, show = (n, o) => { const { s, ...x } = o; console.log(n.padEnd(22), JSON.stringify(x)); return o; };
const A = show("85% right", live({ right: 0.85, work: every, fit: 1 })); if (A.learned !== ORDER.length || A.seen !== all.length) no("not everything covered", A.learned, A.seen);
const p = show("perfect", live({ right: 1, work: every, fit: 1 })); if (p.last !== p.goal || p.won !== ORDER.length || p.owe) no("perfect run off schedule");
show("70% right", live({ right: 0.7, work: every, fit: 1 }));
const m = show("skips 2 days a week", live({ right: 0.85, work: (d) => ![2, 5].includes(E.weekday(d)), fit: 1 })); if (m.learned !== ORDER.length) no("skipper never finishes");
const g = show("away Jan 10 to 23", live({ right: 0.85, work: (d) => d < E.dayOf("2027-01-10") || d > E.dayOf("2027-01-23"), fit: 1 })); if (g.learned !== ORDER.length) no("trip breaks it");
const h = show("one extra on Tue, Thu", live({ right: 0.9, work: every, more: (d) => ([2, 4].includes(E.weekday(d)) ? 1 : 0), fit: 1 })); if (h.last >= A.last) no("working ahead does not finish sooner");
{ // the misses list: comes back later, needs two different days, and a same-day retry earns nothing
  const s = blank(); E.note(s, "a", false, 10); E.note(s, "a", true, 10); if (s.owe.a?.g !== 0) no("same day"); if (E.owed(s, ["a"], 10).length || !E.owed(s, ["a"], 11).length) no("owed day"); E.note(s, "a", true, 11); if (s.owe.a?.g !== 1) no("first day"); E.note(s, "a", true, 11); if (!s.owe.a) no("twice in a day"); E.note(s, "a", true, 13); if (s.owe.a) no("cleared"); }
{ const s = blank(), d = E.dayOf("2026-12-28"); s.plan = E.newPlan(s, { start: d, test: "2027-05-06" }, d); const P = E.build(s, d), x = E.extras(s, P, d, { exams: course.exams, essays: course.essays }), n = (k) => Object.values(x).flatMap((e) => e.parts || [e]).filter((e) => e.k === k).length; if (n("exam") !== 6 || n("frqexam") !== 4) no("exams placed", n("exam"), n("frqexam")); s.off[d] = 1; if (E.build(s, d).now.length) no("day off"); if (E.build(s, d).last < P.last) no("day off end");
  if (E.rank(s).name !== "White" || E.rank(s).stripes) no("rank start"); for (const id of ORDER) if (SKILL[id].unit === 9) s.c[id] = { ...E.start(d), won: d }; if (E.rank(s).units !== 1) no("one unit"); }
{ // belts: every order of finishing skills climbs one step at a time, never slips, and the "how many more" line is always true
  let r = 7; const rnd = (n) => (r = (r * 16807) % 2147483647) % n, at = (x) => x.i * 5 + x.stripes;
  for (let run = 0; run < 400; run++) {
    const order = run ? [...ORDER].map((id) => [rnd(1e6), id]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) : ORDER, s = blank(); let was = E.rank(s); if (at(was)) no("belt start");
    order.forEach((id, i) => { s.c[id] = { ...E.start(1), won: 1 }; const now = E.rank(s), units = now.per.filter((x) => x.won === x.n).length; if (at(now) < at(was)) no("belt slipped", was.label, now.label); if (now.units !== units || now.won !== i + 1 || now.i !== [0, 10, 24, 39].findLastIndex((k) => i + 1 >= k) || at(now) > at(was) + 1 || now.stripes > 4) no("belt wrong", now.label, i + 1); if (i < order.length - 1 && !now.next) no("no next step");
      if (now.next) { const t = structuredClone(s), todo = ORDER.filter((x) => !t.c[x]?.won); for (let k = 1; k <= now.next.need; k++) { t.c[todo[k - 1]] = { ...E.start(1), won: 1 }; const z = E.rank(t), up = at(z) > at(now); if (up !== (k === now.next.need)) no("need is wrong", now.label, now.next.need, k); } } was = now; });
    if (was.label !== "Brown belt, 4 stripes" || was.next) no("all seven", was.label); s.club = 1; const b = E.rank(s); if (b.label !== "Black belt" || b.next) no("black", b.label); }
  const o = blank(); let steps = []; for (const id of ORDER) { const a = E.rank(o); o.c[id] = { ...E.start(1), won: 1 }; const b = E.rank(o); if (b.label !== a.label) steps.push(b.label); } if (steps.length !== 19) no("promotions", steps.length); console.log(steps.map((x) => x).join(" | ")); }
{ // Day 7 is what wins a skill: not Day 1 or 3, and a later miss never takes it back
  let c = E.start(10); c = E.advance(c, "pass", 11); if (c.won) no("won early"); c = E.advance(c, "pass", 13); if (c.won) no("won at Day 3"); c = E.advance(c, "hold", 17); if (c.won) no("won on a hold"); c = E.advance(c, "pass", 18); if (c.won !== 18) no("not won at Day 7"); c = E.advance(c, "miss", 30); if (c.won !== 18) no("lost it"); }
{ // a day off is really off, essays move through the units, and Club 5 needs all three parts
  const d = E.dayOf("2026-12-29"), s = blank(); s.plan = E.newPlan(s, { start: d, test: "2027-05-06" }, d); s.owe = { a: { g: 0, d: d - 2 } }; if (E.chances(s, () => "", E.build(s, d), d).length !== 1) no("chance"); s.off[d] = 1; if (E.chances(s, () => "", E.build(s, d), d).length) no("chances on a day off");
  const q = E.dayOf("2027-04-12"), t = blank(); t.cb = new Proxy({}, { get: () => 1 });/* every official question done */ t.plan = { ...s.plan, goal: q - 30 }; for (const id of ORDER) t.c[id] = { ...E.start(q - 40), step: 5, due: q + 60, won: q - 33 }; const P = E.build(t, q), none = { exams: [], essays: [] }, u = E.extras(t, P, q, none)[q]?.unit; t.frq = { x: 1 }; if (E.extras(t, P, q, none)[q].unit === u) no("same unit twice"); t.log[q] = { e: 1 }; if (E.extras(t, P, q, none)[q]) no("second essay today");
  const all = (b, five) => E.clubList(t, b, five).every((x) => x[1]); if (!all(72, E.FIVE) || all(71, E.FIVE)) no("club cutoff"); t.owe = { a: {} }; if (all(90, E.FIVE)) no("club with a miss left"); if (E.FIVE !== EXAM_FORMAT.bands.find((b) => b.ap === 5).min) no("cutoff differs from the exams"); }
console.log(ORDER.length, "skills,", all.length, "questions, bad", bad); process.exit(bad ? 1 : 0);
