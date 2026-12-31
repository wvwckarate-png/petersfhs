// Everything the plan shows about one student. His own page and the parent page both use this, so they always agree. Reads only, never saves.
import { level, streak } from "../../sat/review/schedule.js";
import { stageOf, weekday } from "./engine.js";

const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`, monday = (d) => d - ((weekday(d) + 6) % 7);
const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`);
export const extraName = (e) => (!e ? "" : e.id === "belt-test" ? "The Black Belt Test" : e.k === "exam" ? `Practice Exam ${e.id.slice(-1)}` : e.k === "frqexam" ? `Essay Exam ${e.id.slice(-1)}` : e.k === "check" ? `Checkpoint: ${e.n} questions, 25 minutes` : e.k === "official" ? `Official AP question: ${e.name || e.id}` : e.k === "rehearse" ? `Full rehearsal${e.half ? `, ${e.half}` : ""}` : "One essay question");
export function makeReport({ engine: { ORDER, SKILL, FIVE, another, build, chances, clubList, extras, rank }, exams: EXAM_IDS, essays: ESSAY_IDS, unitName: UNIT_NAME, beltTest, official = [], words: W }) {
const bestExam = (s) => Math.max(0, ...EXAM_IDS.map((id) => s.exams?.[id]?.pct || 0));

return function report(raw, day) {
  if (!raw || (!raw.plan && !Object.keys(raw.c || {}).length)) return null;
  const s = { c: {}, seen: {}, owe: {}, log: {}, off: {}, frq: {}, k: {}, exams: {}, essays: {}, open: {}, ...raw }, plan = s.plan, P = build(s, day), skill = (id) => ({ ...SKILL[id], kind: `Unit ${SKILL[id].unit}` });
  const more = P ? extras(s, P, day, { exams: EXAM_IDS.filter((id) => !s.exams[id]), essays: ESSAY_IDS.filter((id) => !s.essays[id]) }) : {};
  const checked = s.checks || {}, cb = s.cb || {}; for (const e of Object.values(more)) if (e.k === "official") e.name = official.find((o) => o.id === e.id).name;
  const cards = Object.entries(s.c).filter(([id]) => SKILL[id]), learned = {}; for (const [id, c] of cards) (learned[c.d0] ||= []).push(id);
  const test = P?.test || 0, days = Object.keys(s.log).map(Number).filter((d) => !plan || d >= plan.made), // an exam from before the plan isn't a plan day
    from = Math.min(day, ...days, ...(plan ? [plan.made] : [])), to = Math.max(day, test), lastDay = P?.left.length ? day : Math.max(0, ...Object.keys(learned).map(Number));
  const on = (d) => {
    const l = { n: 0, r: 0, x: 0, q: 0, ok: 0, m: 0, e: 0, t: 0, ...s.log[d] }, work = d <= day && l.n + l.r + l.m + l.e + l.t + l.q > 0, fresh = P?.learn[d] || [], reviews = d >= day ? P?.review[d] || [] : [], ex = d >= day ? more[d] : null, off = s.off[d];
    const lesson = plan && !off && d >= plan.start && d <= lastDay && plan.by[weekday(d)] > 0, notes = [];
    if (d <= day) { if (l.q) notes.push(`✓ ${some(l.q, "question")}, ${Math.round((l.ok / l.q) * 100)}% right`); if (l.m) notes.push("✓ Second chances done"); if (checked[d]) notes.push(`✓ Checkpoint: ${checked[d].ok} of ${checked[d].n}`); if (l.e) notes.push("✓ Essay question done"); if (l.t) notes.push(beltTest ? "✓ Black Belt Test finished" : "✓ Practice exam finished"); }
    if (ex) notes.push(extraName(ex)); if (off && d >= day) notes.push(off === 1 ? "Day off" : "Reviews only");
    return { d, w: 0, ...l, learned: d <= day ? learned[d] || [] : [], fresh, reviews, more: notes, mark: ex ? (["essay", "official", "check"].includes(ex.k) ? "essay" : "exam") : off === 1 ? "off" : "", test: test === d, frame: plan?.weeks || 0, off,
      state: test === d ? "test" : work ? "did" : d === day ? "today" : d < day ? (lesson ? "missed" : "off") : fresh.length || reviews.length || ex ? "ahead" : off ? "off" : "rest" };
  };
  const none = { days: 0, n: 0, r: 0, x: 0, w: 0, missed: 0 }, add = (a, d) => { const o = on(d); return { days: a.days + (o.state === "did" ? 1 : 0), n: a.n + o.n, r: a.r + o.r, x: a.x + o.x, w: 0, missed: a.missed + (o.state === "missed" ? 1 : 0) }; };
  const span = (a, b) => { let o = none; for (let d = Math.max(a, from); d <= Math.min(b, day); d++) o = add(o, d); return o; }, weeks = []; for (let m = monday(day); m + 6 >= from; m -= 7) weeks.push({ m, ...span(m, m + 6) });
  const when = {}; for (const [d, l] of Object.entries(P?.learn || {})) for (const id of l) when[id] = +d;
  const every = ORDER.map((id) => { const c = s.c[id], k = s.k[id]; return { id, ...skill(id), level: level(c), learned: c?.d0 || 0, plan: when[id] || 0, due: c?.due || 0, stage: c ? stageOf(c) : "", miss: c?.miss || 0, n: k?.n || 0, ok: k?.ok || 0, won: !!c?.won }; });
  const L = on(day), owing = Object.keys(s.owe).length, flagged = Object.values(s.owe).filter((o) => o.f).length, fresh = P?.now || [], due = P?.due || [], todayExtra = more[day], second = P ? chances(s, (id) => s.owe[id]?.k, P, day).length : 0;
  const did = [L.n && some(L.n, "new skill"), L.r && some(L.r, "review"), L.m && "second chances", L.c && "a checkpoint", L.e && "an essay question", L.t && (beltTest ? "the Black Belt Test" : "a practice exam")].filter(Boolean), todo = [second && some(second, "second chance"), due.length && some(due.length, "review"), fresh.length && some(fresh.length, "new skill"), todayExtra && extraName(todayExtra).replace("One", "one").replace(/^The B/, "the B").replace(/^Checkpoint.*/, "a checkpoint").replace(/^Official AP/, "an official AP").replace(/^Full/, "a full")].filter(Boolean);
  const wait = plan && day < plan.start, best = bestExam(s), week = span(day - 6, day);
  return {
    s, P, skill, base: s.base || null, checks: cards.filter(([, c]) => c.cr).length, exam: plan?.weeks ? "Finish line" : W.examShort, missWord: "not passed yet", extra: todayExtra, state: !plan ? "none" : wait && !did.length ? "soon" : !todo.length ? (did.length ? "done" : "off") : did.length ? "part" : "waiting", did: list(did), todo: list(todo), begins: plan?.start || 0,
    names: { due: due.map((r) => SKILL[r.id].name), fresh: fresh.map((id) => SKILL[id].name) }, hasPlan: !!plan, next: P ? Math.min(...Object.keys(P.learn).map(Number)) : 0, another: another(P), off: s.off[day] || 0,
    plan: P && { weeks: plan.weeks || 0, frame: plan.weeks || 0, days: P.test - day, learned: cards.length, total: ORDER.length, ahead: P.ahead, last: P.last, end: P.end, late: P.rest, tight: P.rest > 0 || P.sure > P.test - 7 },
    cal: { from, to, on, total: span(from, day), weeks }, sure: P?.sure || 0, test, run: streak(s.log, day), week, every, weak: every.filter((x) => x.level === 1).sort((a, b) => b.miss - a.miss),
    levels: [1, 2, 3, 4, 5].map((l) => every.filter((x) => x.level === l).length), rank: rank(s), units: rank(s).per.map((x) => ({ ...x, name: UNIT_NAME[x.u] })), won: every.filter((x) => x.won).length,
    checkpoints: Object.entries(checked).map(([d, x]) => ({ d: +d, ...x })).sort((a, b) => b.d - a.d), official: official.filter((o) => cb[o.id]).map((o) => ({ name: o.name, d: cb[o.id].d, got: cb[o.id].got, of: o.q.reduce((a, x) => a + x[1], 0) })),
    owing, flagged, missed: owing - flagged, seen: Object.keys(s.seen).filter((id) => /^\d+-/.test(id)).length, best, club: clubList(s, best, FIVE), inClub: s.club || 0, exams: EXAM_IDS.filter((id) => s.exams[id]).map((id) => ({ name: extraName({ k: "exam", id }), ...s.exams[id] })),
  };
}
}
