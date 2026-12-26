// What the parent page says about one student, worked out from the saved records (nothing here saves anything).
// saved = { [key]: { v: the saved text, t: when } }, day = today as a whole number (hubs/sat/review/schedule.js).
import { build, inPlan, level, weekday } from "../hubs/sat/review/plan";
import { skill } from "../hubs/sat/review/path";
import { COACH } from "../hubs/sat/review/coach";
import { streak } from "../hubs/sat/review/schedule";
import { TYPES } from "../hubs/sat/math/types/index";
import { MOVES } from "../hubs/sat/math/desmosMoves";
import { rank } from "../hubs/sat/math/club";

export const reader = (saved) => (key) => { try { const v = JSON.parse(saved[key]?.v); return v && typeof v === "object" ? v : null; } catch { return null; } };
const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`);

/** The SAT course, or null if the student has never opened it. */
export function satReport(saved, day) {
  const get = reader(saved), raw = get("sat-review-v1"), math = { t: {}, dz: {}, n: 0, ok: 0, ...get("sat-math-v1") }, tests = get("sat-tests-v1"), start = get("sat-start-v1");
  if (!raw && !math.n && !tests?.done?.length) return null;
  const s = { c: {}, log: {}, pace: 0, test: "", why: {}, ...raw }, P = build(s, day), plan = s.plan, log = s.log[day] || { r: 0, n: 0, w: 0 };
  const skills = Object.entries(s.c).filter(([id]) => !id.startsWith("w:") && skill(id));
  const due = skills.filter(([, c]) => c.due <= day).map(([id]) => id), fresh = P?.learn[day] || [], did = [log.n && some(log.n, "new skill"), log.r && some(log.r, "review"), log.w && some(log.w, "word")].filter(Boolean), todo = [due.length && some(due.length, "review"), fresh.length && some(fresh.length, "new skill")].filter(Boolean);
  // done | part | waiting | off (nothing on the list) | start (the walkthrough comes first) | none (no plan)
  const state = plan && !start?.done ? "start" : !P && !due.length && !did.length ? "none" : !todo.length ? (did.length ? "done" : "off") : did.length ? "part" : "waiting";
  // the last two weeks: work done, a learning day with nothing done, or a day off
  const days = Array.from({ length: 14 }, (_, i) => { const d = day - 13 + i, l = s.log[d], work = l ? l.r + l.n + l.w : 0, learning = plan && d >= plan.start && (plan.by ? plan.by[weekday(d)] > 0 : plan.days.includes(weekday(d))); return { d, r: l?.r || 0, n: l?.n || 0, w: l?.w || 0, x: l?.x || 0, state: work ? "did" : d === day ? "today" : learning ? "missed" : "off" }; });
  const ids = plan ? inPlan(plan) : skills.map(([id]) => id), weak = skills.filter(([, c]) => level(c) === 1).sort((a, b) => b[1].miss - a[1].miss).map(([id, c]) => ({ id, ...skill(id), miss: c.miss }));
  const levels = [1, 2, 3, 4, 5].map((l) => skills.filter(([, c]) => level(c) === l).length), patches = TYPES.filter((t) => math.t[t.id]?.p).length;
  const week = Object.entries(s.log).filter(([d]) => +d > day - 7 && +d <= day).reduce((a, [, l]) => ({ r: a.r + (l.r || 0), x: a.x + (l.x || 0) }), { r: 0, x: 0 });
  // one question to ask out loud: a weak skill first, otherwise the newest one (yesterday's before today's)
  const latest = [...skills].sort((a, b) => b[1].d0 - a[1].d0).map(([id]) => id), pick = [...weak.map((w) => w.id), ...latest].find((id) => COACH[id]?.ask);
  const done = (tests?.done || []).map((d) => ({ at: d.at, name: `Practice Test ${d.test}`, rw: d.rw?.score || 0, math: d.kind ? d.math?.score || 0 : d.score })).sort((a, b) => b.at - a.at);
  return {
    state, did: list(did), todo: list(todo), names: { due: due.map((id) => skill(id).name), fresh: fresh.map((id) => skill(id).name) }, started: start?.done || 0,
    plan: P && { days: P.test - day, frame: !!plan.frame, learned: P.total - P.left.length, total: P.total, ahead: P.ahead, late: P.late.length, last: P.last, next: P.nextNew }, hasPlan: !!plan,
    days, run: streak(s.log, day), weak, levels, week, count: ids.length, rank: rank(patches, TYPES.length), patches, types: TYPES.length,
    mastered: TYPES.filter((t) => math.t[t.id]?.s === "master").length, moves: MOVES.filter((m) => math.dz[m.id]?.ok).length, allMoves: MOVES.length, answered: math.n, right: math.ok,
    ask: pick ? { id: pick, name: skill(pick).name, q: COACH[pick].ask, a: COACH[pick].ans } : null, tests: done, testNow: tests?.cur?.test || 0,
  };
}
/** The last time anything was saved (milliseconds). */
export const lastSeen = (saved) => Math.max(0, ...Object.values(saved).map((x) => Date.parse(x.t) || 0));
/** Exam grades: the best try counts, and every try is listed. */
export function gradeList(grades) {
  const by = {};
  for (const g of grades) (by[`${g.book} ${g.exam}`] ||= []).push(g);
  return Object.values(by).map((x) => { const top = x.reduce((a, b) => (b.score / b.points > a.score / a.points ? b : a)); return { ...top, tries: x, last: Date.parse(x.at(-1).at) }; }).sort((a, b) => b.last - a.last);
}
/** Questions answered outside the SAT course in the last 7 days. days = [{ day: "2026-12-26", hub, n, ok }] */
export function weekOf(days, day) {
  const from = new Date((day - 6) * 864e5).toISOString().slice(0, 10), rows = days.filter((d) => d.day >= from);
  return { n: rows.reduce((a, d) => a + d.n, 0), ok: rows.reduce((a, d) => a + d.ok, 0), days: new Set(rows.map((d) => d.day)).size };
}
