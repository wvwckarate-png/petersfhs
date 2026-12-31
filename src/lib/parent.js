// What the parent page says about one student, worked out from the saved records (nothing here saves anything).
// saved = { [key]: { v: the saved text, t: when } }, day = today as a whole number (hubs/sat/review/schedule.js).
import { build, dayOf, inPlan, level, weekday } from "../hubs/sat/review/plan";
import { game, setDone, sharpen, testDays } from "../hubs/sat/review/testDays";
import { skill } from "../hubs/sat/review/path";
import { COACH } from "../hubs/sat/review/coach";
import { stage, streak, today } from "../hubs/sat/review/schedule";
import { TYPES } from "../hubs/sat/math/types/index";
import { MOVES } from "../hubs/sat/math/desmosMoves";
import { BELTS, rank } from "../hubs/sat/math/club";

export const reader = (saved) => (key) => { try { const v = JSON.parse(saved[key]?.v); return v && typeof v === "object" ? v : null; } catch { return null; } };
const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`);

export const monday = (d) => d - ((weekday(d) + 6) % 7);
/** The whole plan, day by day: { from, to, on(d), totals, weeks }. on(d).state: did, missed (a learning day with nothing done), off, today, ahead (something planned), rest, test. */
function calendar(s, P, plan, start, day, G, H) {
  const days = Object.keys(s.log).map(Number), walk = start?.done ? today(new Date(start.done)) : 0, test = plan ? dayOf(s.test) : 0, from = Math.min(day, ...days, ...(plan ? [plan.made] : [])), to = Math.max(day, test);
  const learned = {}; for (const [id, c] of Object.entries(s.c)) if (!id.startsWith("w:") && skill(id)) (learned[c.d0] ||= []).push(id);
  // once every skill is learned (or the test is over), a quiet day isn't a missed one
  const lastDay = P?.left.length ? day : Math.min(test || day, Math.max(0, ...Object.keys(learned).map(Number)));
  const on = (d) => {
    const l = { r: 0, n: 0, w: 0, x: 0, ...s.log[d] }, work = d <= day && (l.r + l.n + l.w > 0 || !!learned[d] || !!G?.took[d]), fresh = P?.learn[d] || [], reviews = d >= day ? P?.review[d] || [] : [];
    const lesson = plan && d >= plan.start && d <= lastDay && (plan.by ? plan.by[weekday(d)] > 0 : plan.days.includes(weekday(d)));
    return { d, ...l, learned: d <= day ? learned[d] || [] : [], fresh, reviews: reviews.map((x) => ({ id: x.id, stage: x.stage })), walk: walk === d, test: test === d, frame: !!plan?.frame, ...(G?.on[d] || G?.took[d] ? { mark: G.on[d] ? "test" : "", more: [...(G.took[d] || []).map((x) => `✓ ${x.name}: ${x.score}`), ...(G.on[d] ? [game(G.on[d], G.kind).name] : [])] } : H?.[d] ? { more: [game(H[d]).name] } : {}),
      state: test === d ? "test" : work ? "did" : d === day ? "today" : d < day ? (lesson ? "missed" : "off") : fresh.length || reviews.length || G?.on[d] || H?.[d] ? "ahead" : "rest" };
  };
  const add = (a, b) => { const o = on(b); return { days: a.days + (o.r + o.n + o.w > 0 || o.learned.length ? 1 : 0), n: a.n + o.n, r: a.r + o.r, x: a.x + o.x, w: a.w + o.w, missed: a.missed + (o.state === "missed" ? 1 : 0) }; }, none = { days: 0, n: 0, r: 0, x: 0, w: 0, missed: 0 };
  const span = (a, b) => { let o = none; for (let d = Math.max(a, from); d <= Math.min(b, day); d++) o = add(o, d); return o; }, weeks = [];
  for (let m = monday(day); m + 6 >= from; m -= 7) weeks.push({ m, ...span(m, m + 6) });
  return { from, to, on, total: span(from, day), weeks };
}
/** Every skill in learning order: strength, the day it was learned or is planned for, its next review, and how questions on it are going. */
function every(s, P, math, ids) {
  const when = {}; for (const [d, l] of Object.entries(P?.learn || {})) for (const id of l) when[id] = +d;
  return [...ids, ...Object.keys(s.c).filter((id) => !id.startsWith("w:") && skill(id) && !ids.includes(id))].map((id) => {
    const c = s.c[id], t = id[0] === "m" ? math.t[id.slice(2)] : null;
    return { id, ...skill(id), level: level(c), learned: c?.d0 || 0, plan: when[id] || 0, due: c?.due || 0, stage: c ? stage(c) : "", miss: c?.miss || 0, n: t?.n || 0, ok: t?.ok || 0 };
  });
}
/** The belts, with the day each one was earned, and every patch, newest first. */
function road(math) {
  const got = TYPES.filter((t) => math.t[t.id]?.p).map((t) => ({ id: t.id, name: t.name, at: math.t[t.id].p })).sort((a, b) => a.at - b.at);
  return { belts: BELTS.map(([name, k], i) => { const need = i === BELTS.length - 1 ? TYPES.length : k; return { name, need, at: need && got.length >= need ? got[need - 1].at : 0, has: got.length >= need, togo: Math.max(0, need - got.length) }; }), patches: got.reverse() };
}

/** The SAT course, or null if the student has never opened it. */
export function satReport(saved, day) {
  const get = reader(saved), raw = get("sat-review-v1"), math = { t: {}, dz: {}, n: 0, ok: 0, ...get("sat-math-v1") }, tests = get("sat-tests-v1"), start = get("sat-start-v1");
  if (!raw && !math.n && !tests?.done?.length) return null;
  const s = { c: {}, log: {}, pace: 0, test: "", why: {}, ...raw }, P = build(s, day), plan = s.plan, log = s.log[day] || { r: 0, n: 0, w: 0 };
  const skills = Object.entries(s.c).filter(([id]) => !id.startsWith("w:") && skill(id)), G = testDays(s, tests, day, math), H = sharpen(s, P, G, day), set = H[day];
  const due = skills.filter(([, c]) => c.due <= day).map(([id]) => id), fresh = P?.learn[day] || [], did = [log.n && some(log.n, "new skill"), log.r && some(log.r, "review"), log.w && some(log.w, "word"), G?.took[day] && (G.took[day].every((x) => x.id === "cp") ? "a checkpoint" : "a practice test"), set && setDone(math, set, day) && "a timed set"].filter(Boolean), todo = [due.length && some(due.length, "review"), fresh.length && some(fresh.length, "new skill"), G?.on[day] && (G.on[day] === "cp" ? "a checkpoint" : "a practice test"), set && !setDone(math, set, day) && "a timed set"].filter(Boolean);
  // done | part | waiting | off (nothing on the list) | start (the walkthrough comes first) | none (no plan)
  const state = plan && !start?.done ? "start" : !P && !due.length && !did.length ? "none" : !todo.length ? (did.length ? "done" : "off") : did.length ? "part" : "waiting";
  const at = calendar(s, P, plan, start, day, G, H);
  const ids = plan ? inPlan(plan) : skills.map(([id]) => id), weak = skills.filter(([, c]) => level(c) === 1).sort((a, b) => b[1].miss - a[1].miss).map(([id, c]) => ({ id, ...skill(id), miss: c.miss }));
  const levels = [1, 2, 3, 4, 5].map((l) => skills.filter(([, c]) => level(c) === l).length), patches = TYPES.filter((t) => math.t[t.id]?.p).length;
  const week = Object.entries(s.log).filter(([d]) => +d > day - 7 && +d <= day).reduce((a, [, l]) => ({ r: a.r + (l.r || 0), x: a.x + (l.x || 0) }), { r: 0, x: 0 });
  // one question to ask out loud: a weak skill first, otherwise the newest one (yesterday's before today's)
  const latest = [...skills].sort((a, b) => b[1].d0 - a[1].d0).map(([id]) => id), pick = [...weak.map((w) => w.id), ...latest].find((id) => COACH[id]?.ask);
  const done = (tests?.done || []).map((d) => ({ at: d.at, name: `Practice Test ${d.test}`, rw: d.rw?.score || 0, math: d.kind ? d.math?.score || 0 : d.score })).concat((tests?.off || []).map((d) => ({ at: d.at, name: `Official Bluebook test${d.n ? ` ${d.n}` : ""}`, rw: d.rw, math: d.math }))).sort((a, b) => b.at - a.at);
  return {
    skill, exam: "SAT", state, did: list(did), todo: list(todo), names: { due: due.map((id) => skill(id).name), fresh: fresh.map((id) => skill(id).name) }, started: start?.done || 0,
    plan: P && { days: P.test - day, frame: !!plan.frame, learned: P.total - P.left.length, total: P.total, ahead: P.ahead, late: P.late.length, last: P.last, next: P.nextNew }, hasPlan: !!plan,
    cal: at, sure: P?.sure || 0, test: P?.test || 0, run: streak(s.log, day), weak, levels, week, count: ids.length, rank: rank(patches, TYPES.length), patches, types: TYPES.length,
    road: road(math), every: every(s, P, math, ids),
    mastered: TYPES.filter((t) => math.t[t.id]?.s === "master").length, moves: MOVES.filter((m) => math.dz[m.id]?.ok).length, allMoves: MOVES.length, answered: math.n, right: math.ok,
    ask: pick ? { id: pick, name: skill(pick).name, q: COACH[pick].ask, a: COACH[pick].ans } : null, words: !!plan && plan.words !== false && !log.w, tests: done, testNow: tests?.cur?.test || 0,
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
/** Questions answered outside the SAT course from day `from` through `day`. days = [{ day: "2026-12-26", hub, n, ok }] (the server sends the last 30 days) */
export function activity(days, from, day) {
  const iso = (d) => new Date(d * 864e5).toISOString().slice(0, 10), rows = days.filter((d) => d.day >= iso(from) && d.day <= iso(day)), sum = (l) => ({ n: l.reduce((a, d) => a + d.n, 0), ok: l.reduce((a, d) => a + d.ok, 0) });
  return { ...sum(rows), days: new Set(rows.map((d) => d.day)).size, each: Array.from({ length: day - from + 1 }, (_, i) => ({ d: from + i, ...sum(rows.filter((r) => r.day === iso(from + i))) })),
    hubs: [...new Set(rows.map((d) => d.hub))].map((hub) => ({ hub, ...sum(rows.filter((r) => r.hub === hub)) })).sort((a, b) => b.n - a.n) };
}
