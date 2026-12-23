// Saved progress for the Reading and Writing course: one key, "sat-rw-v1" (never rename it).
// { t: { [typeId]: { s, at, tries, best } }, seen: { [questionId]: [right 0|1, time] }, n, ok, ts }     s as in the math course
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { TYPE } from "./types";

export const KEY = "sat-rw-v1";
const EMPTY = { t: {}, seen: {}, n: 0, ok: 0, ts: 0 };
export const read = () => { try { return { ...EMPTY, ...JSON.parse(storage.getSync(KEY)) }; } catch { return structuredClone(EMPTY); } };
export const update = (fn) => { const s = structuredClone(read()); fn(s); s.ts = Date.now(); storage.setSync(KEY, JSON.stringify(s)); window.dispatchEvent(new Event("sat-rw")); return s; };
export function useProgress() {
  const [s, set] = useState(read), load = useCallback(() => set(read()), []);
  useEffect(() => {
    const ev = ["storage", "focus", "sat-rw"]; ev.forEach((e) => window.addEventListener(e, load));
    const off = onSession(load);
    return () => { ev.forEach((e) => window.removeEventListener(e, load)); off(); };
  }, [load]);
  return s;
}
export const statusOf = (s, id) => (s.t[id] && s.t[id].s) || "new";
const T = (s, id) => (s.t[id] ||= { s: "new", tries: 0, best: 0 });

/** One answered course question. mode: practice | check | mixed | misses */
export const record = (q, right, mode) => update((s) => {
  const t = T(s, q.type); s.n++; if (right) s.ok++;
  s.seen[q.id] = [right ? 1 : 0, Date.now()]; t.at = Date.now();
  if (t.s === "new") t.s = "learn"; else if (t.s === "master" && !right && mode === "mixed") t.s = "refresh";
});
export const recordCheck = (id, score, total) => update((s) => { const t = T(s, id); t.tries++; t.best = Math.max(t.best, score); if (score === total) t.s = "master"; else if (t.s === "new" || t.s === "ready") t.s = "learn"; });
/** A finished practice test section: a type with every question right is ready for its check; a missed one needs work. */
export const recordTest = (qs, ans) => update((s) => {
  for (const id of new Set(qs.map((q) => q.type))) {
    const missed = qs.some((q) => q.type === id && ans[q.id] !== q.ans), t = T(s, id);
    if (missed) t.s = t.s === "master" ? "refresh" : t.s === "refresh" ? "refresh" : "learn"; else if (t.s === "new" || t.s === "learn") t.s = "ready";
  }
});

const mix = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
const deal = (q) => { const ch = mix(q.ch); return { ...q, ch, ans: ch.indexOf(q.ch[0]) }; };
/** Questions never seen come first, then the ones not seen for the longest time. */
const next = (s, ids, n) => mix(ids.flatMap((id) => TYPE[id].T).filter(Boolean)).sort((a, b) => (s.seen[a.id] ? s.seen[a.id][1] : 0) - (s.seen[b.id] ? s.seen[b.id][1] : 0)).slice(0, n);
export const missedIds = (s) => Object.keys(s.seen).filter((id) => !s.seen[id][0]);
export function build(mode, id, Q) {
  const s = read();
  if (mode === "practice") return next(s, [id], 7).map(deal);
  if (mode === "check") return next(s, [id], 5).map(deal);
  if (mode === "misses") return missedIds(s).map((x) => Q[x]).filter(Boolean).slice(0, 10).map(deal);
  const on = Object.keys(TYPE).filter((t) => statusOf(s, t) !== "new"), ids = on.length >= 4 ? on : Object.keys(TYPE);
  return mix(mix(ids).slice(0, 10).map((t) => next(s, [t], 1)[0])).map(deal); // one question each from up to ten types
}
/** n questions of one type for a spaced review, least recently seen first. */
export const pick = (id, n) => next(read(), [id], n).map(deal);
