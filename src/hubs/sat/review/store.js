// Saved spaced repetition progress: one key, "sat-review-v1" (never rename it).
// { c: { [skill]: { d0, step, due, n, miss, last, top: 1 if only the 800-level question was missed last time } }, log: { [day]: { r, n, w, x: reviews missed or blanked on } }, pace: new skills a day (0 = work it out), test: "YYYY-MM-DD", plan: the day-by-day plan (see plan.js), only once it is set up, ease: a day cut to one new skill, left: { plan, day } after leaving the course, why: { [test attempt:question]: reason }, ts }
//   skill = "m:<math type>" | "r:<reading type>" | "d:<Desmos move>" | "w:<vocabulary word>". Days are whole numbers from schedule.js.
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { fresh, next, today } from "./schedule";

export const KEY = "sat-review-v1";
const EMPTY = { c: {}, log: {}, pace: 0, test: "", why: {}, ts: 0 };
export const read = () => { try { return { ...EMPTY, ...JSON.parse(storage.getSync(KEY)) }; } catch { return structuredClone(EMPTY); } };
export const update = (fn) => { const s = structuredClone(read()); fn(s); s.ts = Date.now(); storage.setSync(KEY, JSON.stringify(s)); window.dispatchEvent(new Event("sat-review")); return s; };
export function useReview() {
  const [s, set] = useState(read), load = useCallback(() => set(read()), []);
  useEffect(() => {
    const ev = ["storage", "focus", "sat-review"]; ev.forEach((e) => window.addEventListener(e, load));
    const off = onSession(load);
    return () => { ev.forEach((e) => window.removeEventListener(e, load)); off(); };
  }, [load]);
  return s;
}
const mark = (s, day, k) => { const l = (s.log[day] ||= { r: 0, n: 0, w: 0 }); l[k]++; };
/** Day 0: a skill was just learned, so its reviews get scheduled. Does nothing if it is already on the schedule. */
export function learn(id) { if (read().c[id]) return; update((s) => { const d = today(); s.c[id] = fresh(d); mark(s, d, id.startsWith("w:") ? "w" : "n"); }); }
/** The result of one review: "pass", "hold", "top" or "miss" (see schedule.js). */
export function grade(id, result) { update((s) => { const d = today(); if (!s.c[id]) return; s.c[id] = next(s.c[id], result, d); mark(s, d, id.startsWith("w:") ? "w" : "r"); if (result !== "pass" && result !== "top" && !id.startsWith("w:")) s.log[d].x = (s.log[d].x || 0) + 1; }); }
/** Puts skills learned before spaced repetition existed on the schedule. at = when each was learned (milliseconds). */
export function adopt(list) {
  const s = read(), d = today(), add = list.filter(([id]) => !s.c[id]); if (!add.length) return;
  update((x) => add.forEach(([id, at]) => { const d0 = Math.min(d, today(new Date(at || Date.now()))); x.c[id] = { ...fresh(d0), due: Math.max(d0 + 1, d) }; }));
}
