// Saved College Prep progress for every preview course: one key, "college-prep-v1" (never rename it, or the ids below).
// { u: { [unit]: { step: furthest step reached, pre: { [idea no]: right? }, best: exit check %, done: day finished, teach: "his own words", at } },
//   c: { [card]: { d0, step, due, n, miss, last } }, log: { [day]: { r, n, w } }, seen: { [question]: when }, gym: { [skill]: { n, ok, run, best } }, ts }
//   unit = "c3" | "b8";  card = "i:c3.0" (an idea) | "w:c3.mole" (a word) | "g:molar" (a gym skill);  question = "c3.0.1". Days are whole numbers (review/schedule.js).
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { fresh, next, today } from "../../sat/review/schedule";

export const KEY = "college-prep-v1";
const EMPTY = { u: {}, c: {}, log: {}, seen: {}, gym: {}, ts: 0 };
export const read = () => { try { return { ...structuredClone(EMPTY), ...JSON.parse(storage.getSync(KEY)) }; } catch { return structuredClone(EMPTY); } };
export const update = (fn) => { const s = read(); fn(s); s.ts = Date.now(); storage.setSync(KEY, JSON.stringify(s)); window.dispatchEvent(new Event("college-prep")); return s; };
export function usePrep() {
  const [s, set] = useState(read), load = useCallback(() => set(read()), []);
  useEffect(() => {
    const ev = ["storage", "focus", "college-prep"]; ev.forEach((e) => window.addEventListener(e, load));
    const off = onSession(load);
    return () => { ev.forEach((e) => window.removeEventListener(e, load)); off(); };
  }, [load]);
  return s;
}
const mark = (s, d, k) => { const l = (s.log[d] ||= { r: 0, n: 0, w: 0 }); l[k]++; };
/** Day 0 for these cards. Ones already on the schedule are left alone. */
export const learn = (ids) => { const have = read().c, add = ids.filter((id) => !have[id]); if (add.length) update((s) => { const d = today(); add.forEach((id) => { s.c[id] = fresh(d); mark(s, d, id[0] === "w" ? "w" : "n"); }); }); };
export const grade = (id, result) => update((s) => { const d = today(); if (!s.c[id]) return; s.c[id] = next(s.c[id], result, d); mark(s, d, id[0] === "w" ? "w" : "r"); });
export const unit = (id, fn) => update((s) => { const u = (s.u[id] ||= { step: 0 }); fn(u); u.at = Date.now(); });
export const saw = (q) => update((s) => { s.seen[q] = Date.now(); });
/** How well an idea is known: 0 new, 1 learning, 2 familiar (passed day 1 and 3), 3 solid (passed day 7). */
export const level = (c) => (!c ? 0 : c.step >= 3 ? 3 : c.step === 2 ? 2 : 1);
export const due = (s, day = today()) => Object.entries(s.c).filter(([, c]) => c.due <= day).sort((a, b) => a[1].due - b[1].due || a[1].step - b[1].step).map(([id]) => id);
