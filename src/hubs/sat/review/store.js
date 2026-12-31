// Saved spaced repetition progress: one key, "sat-review-v1" (never rename it).
// { c: { [skill]: { d0, step, due, n, miss, last, top: 1 if only the 800-level question was missed last time } }, log: { [day]: { r, n, w, x: reviews missed or blanked on } }, pace: new skills a day (0 = work it out), test: "YYYY-MM-DD", plan: the day-by-day plan (see plan.js), only once it is set up, ease: a day cut to one new skill, left: { plan, day } after leaving the course, why: { [test attempt:question]: reason }, ts }
//   skill = "m:<math type>" | "r:<reading type>" | "d:<Desmos move>" | "w:<vocabulary word>". Days are whole numbers from schedule.js.
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { forecast, fresh, next, today } from "./schedule";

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
/** Skills missed on a test, module or checkpoint come back within days, three a day at most and only on days with room, so they never pile up.
    Only skills past their Day 7 review are moved: newer ones are already coming back soon, and their Day 1, 3 and 7 never change. */
export function pull(ids) {
  const s = read(), d = today(), late = [...new Set(ids)].filter((id) => s.c[id]?.step >= 3 && s.c[id].due > d + 1); if (!late.length) return;
  update((x) => { const load = forecast(Object.entries(x.c).filter(([id]) => !id.startsWith("w:")).map(([, c]) => c), d, 15), put = Array(15).fill(0);
    for (const id of late) { let i = 1; while (i < 14 && (put[i] >= 3 || load[i] >= 8)) i++; if (d + i >= x.c[id].due) continue; x.c[id] = { ...x.c[id], step: 3, due: d + i }; put[i]++; load[i]++; } });
}
/** Puts skills learned before spaced repetition existed on the schedule. at = when each was learned (milliseconds). */
export function adopt(list) {
  const s = read(), d = today(), add = list.filter(([id]) => !s.c[id]); if (!add.length) return;
  update((x) => add.forEach(([id, at]) => { const d0 = Math.min(d, today(new Date(at || Date.now()))); x.c[id] = { ...fresh(d0), due: Math.max(d0 + 1, d) }; }));
}
