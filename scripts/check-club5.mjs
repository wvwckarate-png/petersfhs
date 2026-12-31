// Checks the AP Biology and AP Chemistry plans: node --import ./scripts/ext-hook.mjs scripts/check-club5.mjs
// (check-physics-plan.mjs covers the shared engine and Physics.) Optional: a JSON file { biology: { got, units, exams, missed }, ... } to play one real start forward.
import fs from "fs";
import * as Base from "../src/hubs/shared/club5/engine.js";
let bad = 0; const no = (...m) => { bad++; console.log("BAD", ...m); }, real = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2])) : {};
for (const hub of ["biology", "chemistry"]) {
  const { QUESTIONS, STUDY_CONTENT, FRQ_CONTENT } = await import(`../src/hubs/${hub}/content.js`), { skillOf } = await import(`../src/hubs/${hub}/plan/skills.js`), { VIDEOS } = await import(`../src/hubs/${hub}/plan/videos.js`), { EXAMS, EXAM_FORMAT } = await import(`../src/hubs/${hub}/exams.js`), { FRQ_EXAMS } = await import(`../src/hubs/${hub}/frqExams.js`);
  const course = (await import(`../src/hubs/${hub}/plan/course.js`)).default, E = { ...Base, ...course.engine }, { ORDER, SKILL, UNIT_ORDER } = E, all = Object.values(QUESTIONS).flat().filter(Boolean), bank = {}, of = {};
  for (const q of all) { const k = skillOf(q); if (!k) no("no skill", q.id, q.topic); else { (bank[k] ||= []).push(q.id); of[q.id] = k; if (SKILL[k].unit !== +q.id.split("-")[0]) no("unit", q.id, k); } }
  if (new Set(ORDER).size !== ORDER.length) no("repeated id"); const secs = ORDER.flatMap((id) => SKILL[id].secs.map((x) => x.sec)); if (new Set(secs).size !== secs.length) no("section in two skills");
  for (const id of ORDER) { const k = SKILL[id]; if ((bank[id]?.length || 0) < 5) no("too few questions", id, bank[id]?.length); for (const x of k.secs) if (!STUDY_CONTENT[k.unit].includes(`id="${x.sid}"`)) no("no study section", id, x.sid); if (!k.v.length) no("no video", id); for (const v of [...k.v, ...k.x]) if (!VIDEOS[v]?.[2]) no("video", id, v); }
  for (const u of UNIT_ORDER) { if (!course.unitName[u]) no("unit name", u); if (!FRQ_CONTENT[u]?.length) no("no essay questions", u); }
  if (Object.values(FRQ_CONTENT).flat().length !== course.essayCount) no("essayCount", Object.values(FRQ_CONTENT).flat().length);
  for (const id of course.exams) if (!EXAMS.some((e) => e.id === id)) no("exam", id); for (const id of course.essays) if (!FRQ_EXAMS.some((e) => e.id === id)) no("essay exam", id);
  if (course.five !== EXAM_FORMAT.bands.find((b) => b.ap === 5).min) no("cutoff differs from the exams");
  const pics = new Set(all.filter((q) => q.figures?.length).map((q) => q.id));
  const day0 = E.dayOf("2026-12-29"), test = E.dayOf(course.test), iso = (d) => new Date(d * 864e5).toISOString().slice(5, 10), blank = () => ({ c: {}, seen: {}, owe: {}, log: {}, off: {}, frq: {}, k: {}, exams: {}, essays: {} });
  /** Earlier work: right = how much of it was right, share = how much of the hub was done. */
  const made = (right, share, seed = 3) => { let r = seed; const got = {}; all.slice(0, Math.round(all.length * share)).forEach((q) => { r = (r * 16807) % 2147483647; got[q.id] = { correct: r / 2147483647 < right, ts: (day0 - 40) * 864e5 + 5e7 }; }); return { got, units: {}, missed: [] }; };
  function live(name, { from, right = 0.88, work = () => true }) {
    let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, s = blank(); if (from) { E.place(s, from.got, bank, from.units, day0); for (const id of from.missed || []) s.owe[id] ||= { g: 0, d: day0 - 9 }; for (const [id, pct] of Object.entries(from.exams || {})) s.exams[id] = { at: 1, pct }; }
    s.plan = E.newPlan(s, { start: day0, test: course.test }, day0); const first = E.rank(s), P0 = E.build(s, day0), cards = Object.keys(s.c).length, owe0 = Object.keys(s.owe).length, days = [], exams = []; let five = 0, clear = 0, checks = 0;
    const ask = (ids, d) => { if (new Set(ids).size !== ids.length) no("repeat inside a round"); let ok = 0; for (const id of ids) { const g = rnd() < right; ok += g; E.note(s, id, g, d, of[id]); s.seen[id] = d; } return ok; };
    for (let d = day0; d < test; d++) {
      if (!work(d)) continue; const P = E.build(s, d), L = (s.log[d] = { n: 0, r: 0 }), x = E.extras(s, P, d, {})[d]; let q = 0, mins = 0;
      const sc = E.chances(s, (id) => of[id], P, d); if (sc.length) { q += sc.length; ask(sc, d); }
      for (const { id } of P.due) { const set = E.reviewSet(s, bank[id], s.c[id].step, d, s.c[id].cr ? 8 : E.FEWEST); if (set.length < Math.min(5, bank[id].length)) no("short review", id); q += set.length; s.c[id] = E.advance(s.c[id], E.result(ask(set, d), set.length), d); L.r++; }
      for (const id of P.now) { const set = E.lessonSet(s, bank[id], d); q += set.length; if (set.length < 4) no("short lesson", id); ask(set, d); s.c[id] = E.start(d); L.n++; mins += 22; }
      if (x?.k === "essay") { mins += 20; s.frq[`${d}`] = d; if (!UNIT_ORDER.includes(x.unit)) no("essay unit"); }
      else if (x?.k === "official") { mins += 25; (s.cb ||= {})[x.id] = { d, got: [] }; L.e = 1; if (d <= P.end) no("official question too early"); }
      else if (x?.k === "check") { mins += course.check.minutes; const set = E.checkSet(s, bank, pics); if (set.length !== course.check.n) no("checkpoint size", set.length); if (E.weekday(d) !== 3) no("checkpoint day"); if (set.some((id) => !s.c[of[id]])) no("checkpoint on a skill not learned yet"); q += 0; ask(set, d); (s.checks ||= {})[d] = { ok: 1, n: 1 }; checks++; }
      else if (x?.k === "rehearse") { for (const y of x.parts) { mins += course.minutes[y.k === "exam" ? 0 : 1]; (y.k === "exam" ? s.exams : s.essays)[y.id] = { at: d * 864e5 + 5e7, pct: 75 }; exams.push(iso(d) + (y.k === "exam" ? "r" : "re")); } L.t = 1; if (d !== test - course.rehearse.before) no("rehearsal day"); if (E.extras(s, P, d, {})[d]) no("something after the rehearsal"); }
      else if (x) { mins += course.minutes[x.k === "exam" ? 0 : 1]; (x.k === "exam" ? s.exams : s.essays)[x.id] = { at: 1, pct: 75 }; L.t = 1; exams.push(iso(d) + (x.k === "exam" ? "" : "e")); if (E.weekday(d) !== course.week.exam && E.weekday(d) !== course.week.rest) no("exam on the wrong day"); }
      days.push({ d, mins: mins + E.minutes(q), ex: !!x && !["essay", "official", "check"].includes(x.k) }); const club = E.clubList(s, 75, course.five).every((y) => y[1]); if (club && !five) five = d; if (!Object.keys(s.owe).length && !clear) clear = d;
    }
    const avg = (f) => { const l = days.filter(f); return l.length ? Math.round(l.reduce((a, x) => a + x.mins, 0) / l.length) : 0; }, wk = (x) => !E.weekend(x.d) && !x.ex;
    const jan = (x) => x.d < day0 + 33; console.log(name.padEnd(20), JSON.stringify({ start: first.label, won: `${first.won}/${ORDER.length}`, marks: first.units, tune: ORDER.length - cards, owe: owe0, lastNew: iso(P0.last || day0), weekdayJan: avg((x) => wk(x) && jan(x)), weekday: avg(wk), weekend: avg((x) => E.weekend(x.d)), top: Math.max(...days.filter(wk).map((x) => x.mins)), topWeekend: Math.max(...days.filter((x) => E.weekend(x.d)).map((x) => x.mins)), examDay: avg((x) => x.ex), club: five && iso(five), missesClear: clear && iso(clear), end: E.rank(s).label, checks, real: Object.keys(s.cb || {}).length, exams: exams.join(" ") }));
    if (!name.startsWith("skips") && exams.length !== course.exams.length + course.essays.length - Object.keys(from?.exams || {}).length) no("exams not all used", exams.length); if (Object.keys(s.c).length !== ORDER.length) no("not every skill learned"); if (work(day0) && days.filter(wk).length > 60 && E.rank(s).units < UNIT_ORDER.length) no("not everything won by the test"); return { s, first };
  }
  console.log(`\n${course.name}: ${ORDER.length} skills, ${all.length} questions, ${Object.keys(VIDEOS).length} videos, belts at ${course.belts.join(", ")}`);
  const zero = live("nothing done", {}); if (zero.first.label !== "White belt" || zero.s.base) no("a new student starts at white");
  const a = live("85% of it all", { from: made(0.85, 1) }), b = live("95% of it all", { from: made(0.95, 1) }), c = live("half the hub, 85%", { from: made(0.85, 0.5) }), d = live("60% of it all", { from: made(0.6, 1), right: 0.8 });
  if (!(b.first.won > a.first.won && a.first.won > c.first.won && c.first.won > d.first.won)) no("better work should start higher"); live("skips Tue and Fri", { from: made(0.85, 1), work: (x) => ![2, 5].includes(E.weekday(x)) });
  if (real[hub]) live("REAL", { from: real[hub] });
  // belts climb one step at a time and end at brown with four stripes, whatever order skills are won in
  const o = blank(), seen = []; for (const id of ORDER) { o.c[id] = { ...E.start(1), won: 1 }; const l = E.rank(o).label; if (seen.at(-1) !== l) seen.push(l); } if (new Set(seen).size !== seen.length || seen.at(-1) !== "Brown belt, 4 stripes" || seen.length < 18) no("belt steps", seen.length, seen.join(" | "));
  // a check-up: passing clears it and moves on, missing never takes the win back, and a close one is won on its first pass
  const w = { ...E.start(day0 - 30), step: 3, cr: 1, won: day0 }, m = { ...E.start(day0 - 30), step: 2, cr: 1 }; if (E.advance(w, "pass", day0).cr || E.advance(w, "miss", day0).won !== day0 || !E.advance(w, "miss", day0).cr || E.advance(m, "pass", day0).won !== day0 || E.advance(m, "hold", day0).won) no("check-ups");
  const y = E.place(blank(), { [bank[ORDER[0]][0]]: { correct: true, ts: 0 } }, bank, {}, day0); if (y.c[ORDER[0]]) no("one question is not a skill"); if (E.place(blank(), {}, bank, {}, day0).base) no("credit from nothing");
}
// checkpoints, official questions and the rehearsal never move a lesson or a review (only the rehearsal day itself is kept light), and no two checkpoints share a day
const turns = new Set();
for (const hub of ["biology", "chemistry", "physics2"]) {
  const { default: c } = await import(`../src/hubs/${hub}/plan/course.js`), A = c.engine, B = Base.makeEngine({ ...c, check: undefined, official: [], rehearse: undefined, quiet: [] }), d0 = Base.dayOf("2026-12-29"), s = { c: {}, seen: {}, owe: {}, log: {}, off: {}, frq: {}, k: {}, exams: {}, essays: {} };
  s.plan = A.newPlan(s, { start: d0, test: c.test }, d0); const a = A.build(s, d0), b = B.build(s, d0), R = c.rehearse ? a.test - c.rehearse.before : 1e9, cut = (o) => JSON.stringify(Object.entries(o).filter(([d]) => +d < Math.min(R, a.last + 5)));
  if (JSON.stringify(a.learn) !== JSON.stringify(b.learn)) no("lessons moved", hub); if (cut(a.review) !== cut(b.review)) no("reviews moved", hub);
  const x = A.extras(s, a, d0, { exams: c.exams, essays: c.essays }), all = Object.entries(x), ids = all.flatMap(([, e]) => (e.k === "rehearse" ? e.parts.map((p) => p.id) : ["exam", "frqexam"].includes(e.k) ? [e.id] : [])); if (ids.length !== c.exams.length + c.essays.length || new Set(ids).size !== ids.length) no("every exam once", hub, ids.join(" "));
  if (c.rehearse && x[R]?.k !== "rehearse") no("no rehearsal", hub); if (x[R + 1]) no("the day after should be free", hub); for (const [d, e] of all) if (e.k === "check") { if (turns.has(d)) no("two checkpoints in one day", d); turns.add(d); }
  for (const n of [3, 6, 12]) { const w = A.newPlan(s, { start: d0, test: new Date((d0 + n * 7) * 864e5).toISOString().slice(0, 10), weeks: n }, d0); A.extras({ ...s, plan: w }, A.build({ ...s, plan: w }, d0), d0, { exams: c.exams, essays: c.essays }); }
}
console.log("\nbad", bad); process.exit(bad ? 1 : 0);
