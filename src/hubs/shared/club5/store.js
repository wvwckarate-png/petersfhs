// Saved progress for a Club 5 plan: one key per subject, like "physics2-plan-cards-v1" (never rename one; the parent page reads them because they end in "-cards-v1").
// The shape is described at the top of engine.js. Also here: k: { [skill]: { n, ok } } questions answered, open: { [round]: { day, ids, a: { [question]: choice }, ok: { [question]: 1 or 0 }, res } },
// checks: { [day]: { ok, n, t: seconds, by: { [skill]: [right, asked] } } } checkpoints finished, cb: { [official question]: { d: day, got } } points logged, pd: { [point drill]: { d: day, ok, n } },
// exams / essays: { [exam]: { at, pct } } practice exams finished, club: the day the black belt was earned.
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { today } from "../../sat/review/schedule";
import { result, start } from "./engine";

const EMPTY = { c: {}, seen: {}, owe: {}, log: {}, off: {}, frq: {}, k: {}, open: {}, exams: {}, essays: {}, checks: {}, cb: {}, pd: {}, ts: 0 };
export function makeStore({ key: KEY, id: COURSE, engine: { advance, again, note, rank } }) {
const EV = `${COURSE}-plan`;
const read = () => { try { return { ...structuredClone(EMPTY), ...JSON.parse(storage.getSync(KEY)) }; } catch { return structuredClone(EMPTY); } };
const update = (fn) => {
  const s = read(), day = today(); for (const k of Object.keys(s.open)) if (s.open[k].res && s.open[k].day < day) delete s.open[k];
  fn(s, day); s.ts = Date.now(); storage.setSync(KEY, JSON.stringify(s)); window.dispatchEvent(new Event(EV)); return s;
};
function usePlan() {
  const [s, set] = useState(read), load = useCallback(() => set(read()), []);
  useEffect(() => {
    const ev = ["storage", "focus", EV]; ev.forEach((e) => window.addEventListener(e, load)); const off = onSession(load);
    return () => { ev.forEach((e) => window.removeEventListener(e, load)); off(); };
  }, [load]);
  return s;
}
const logOf = (s, day) => (s.log[day] ||= { n: 0, r: 0, x: 0, q: 0, ok: 0 });
const count = (s, day, skill, ok) => { const l = logOf(s, day); l.q++; if (ok) l.ok++; if (skill) { const k = (s.k[skill] ||= { n: 0, ok: 0 }); k.n++; if (ok) k.ok++; } };

/** Starts a round ("m" second chances, "l:9.1" lesson, "r:9.1" review, "t:belt-test" the Black Belt Test), or picks up the one already going. */
const begin = (key, ids) => ids.length && update((s, day) => { if (!s.open[key] || s.open[key].res) s.open[key] = { day, ids, a: {}, ok: {} }; });
/** One answer in a round. The last one grades the round. */
function answer(key, id, choice, ok, skill) {
  update((s, day) => {
    const o = s.open[key]; if (!o || o.a[id] !== undefined) return;
    o.a[id] = choice; o.ok[id] = ok ? 1 : 0; note(s, id, ok, day, skill); s.seen[id] = day; count(s, day, skill, ok);
    if (Object.keys(o.a).length < o.ids.length) return;
    const l = logOf(s, day), n = o.ids.length, right = o.ids.filter((x) => o.ok[x]).length, was = rank(s), [kind, sk] = key.split(":"), res = { ok: right, n };
    if (kind === "l" && !s.c[sk]) { s.c[sk] = start(day); l.n++; }
    if (kind === "r" && s.c[sk]) { const first = !s.c[sk].won; if (s.c[sk].cr) res.old = 1; res.how = result(right, n); res.stage = s.c[sk].step; s.c[sk] = advance(s.c[sk], res.how, day); res.due = s.c[sk].due; l.r++; if (res.how !== "pass") l.x = (l.x || 0) + 1; if (first && s.c[sk].won) res.won = 1; }
    if (kind === "m") { l.m = (l.m || 0) + 1; res.clear = o.ids.filter((x) => o.ok[x] && !s.owe[x]).length; }
    if (kind === "t") { const pct = Math.round((right / n) * 100); s.exams[sk] = { at: Date.now(), pct: Math.max(pct, s.exams[sk]?.pct || 0) }; res.pct = pct; l.t = 1; }
    const now = rank(s); if (now.name !== was.name) res.belt = now.name; else if (now.stripes > was.stripes) { res.stripe = now.stripes; res.on = now.name; }
    const unit = now.per.find((x, i) => x.won === x.n && was.per[i].won < x.n); if (unit) res.unit = unit.u;
    o.res = res;
  });
}
/** A checkpoint is like a test: answers can change until it's handed in, and nothing is marked right or wrong before that. */
const choose = (key, id, choice) => update((s) => { const o = s.open[key]; if (o && !o.res) o.a[id] = choice; });
const clock = (key, t) => update((s) => { const o = s.open[key]; if (o && !o.res && t > (o.t || 0)) o.t = t; });
/** find(id) = { correct, skill }. Blanks count as misses, and every miss comes back as a second chance. */
function handIn(key, find, t) {
  update((s, day) => {
    const o = s.open[key]; if (!o || o.res) return; let right = 0; const by = {};
    for (const id of o.ids) { const { correct, skill } = find(id), ok = o.a[id] === correct; if (correct === undefined) continue; o.ok[id] = ok ? 1 : 0; if (ok) right++; note(s, id, ok, day, skill); s.seen[id] = day; count(s, day, skill, ok); if (skill) { const b = (by[skill] ||= [0, 0]); b[1]++; if (ok) b[0]++; } }
    o.t = Math.max(t, o.t || 0); o.res = { ok: right, n: o.ids.length }; o.day = day; s.checks[day] = { ok: right, n: o.ids.length, t: o.t, by }; logOf(s, day).c = 1;
  });
}
/** Points earned on an official question, scored by the student with the real guidelines. */
const points = (id, got) => update((s, day) => { s.cb[id] = { d: day, got }; logOf(s, day).e = 1; });
const drilled = (id, ok, n) => update((s, day) => { s.pd[id] = { d: day, ok, n }; });
/** "I got it, but I wasn't sure": the question comes back like a missed one. Pressing it again takes the flag off. */
const flag = (id, skill) => update((s, day) => { const o = s.owe[id]; if (o?.f) { if (o.w) s.owe[id] = o.w; else delete s.owe[id]; } else s.owe[id] = { f: 1, g: 0, d: day, ...(skill ? { k: skill } : {}), ...(o ? { w: o } : {}) }; });
/** An answer in regular MCQ Practice counts too: a miss comes back, and a right answer on a later day helps clear it. */
const outside = (id, ok, skill) => update((s, day) => { note(s, id, ok, day, skill); s.seen[id] = day; count(s, day, skill, ok); });
const swap = (s, to) => { for (const k of Object.keys(s)) delete s[k]; Object.assign(s, structuredClone(EMPTY), to); };
/** Back to white belt, and the way back from that. Undoing keeps the restarted work too, so pressing it by mistake loses nothing. */
const restart = () => update((s, day) => { const x = again(s, day); if (x) swap(s, x); });
const undo = () => update((s) => { if (!s.before) return; const { before, ...now } = structuredClone(s); swap(s, { ...before, before: now }); });
return { restart, undo, read, update, usePlan, logOf, begin, answer, flag, outside, choose, clock, handIn, points, drilled };
}
