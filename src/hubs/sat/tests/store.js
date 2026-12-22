// Practice tests: the list of tests, saved progress, and scoring. Saved under one key, "sat-tests-v1" (never rename it).
// { cur: a test in progress or null, done: [finished attempts, oldest first], ts }
//   cur:  { test, sec, mod: 1 | 2, path, i, view, ans: { [question id]: answer }, x: { [id]: [crossed out] }, mark: { [id]: 1 }, left, at }
//   done: { test, sec, path, ans, m1, m2, score, used: [seconds, seconds], start, at }
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { gridOk } from "../math/lib";
import math1 from "./math1";

export const KEY = "sat-tests-v1";
export const TESTS = [{ id: "1", name: "Practice Test 1", math: math1 }]; // add new tests at the end
export const TEST = Object.fromEntries(TESTS.map((t) => [t.id, t]));
export const MINUTES = 35, HARD_FROM = 14; // 14 of 22 right in module 1 gets the harder module 2 (the College Board doesn't publish its rule)

const EMPTY = { cur: null, done: [], ts: 0 };
export const read = () => { try { return { ...EMPTY, ...JSON.parse(storage.getSync(KEY)) }; } catch { return { ...EMPTY }; } };
export const update = (fn) => { const s = read(); fn(s); s.ts = Date.now(); storage.setSync(KEY, JSON.stringify(s)); window.dispatchEvent(new Event("sat-tests")); return s; };
export function useTests() {
  const [s, set] = useState(read), load = useCallback(() => set(read()), []);
  useEffect(() => {
    const ev = ["storage", "focus", "sat-tests"]; ev.forEach((e) => window.addEventListener(e, load));
    const off = onSession(load);
    return () => { ev.forEach((e) => window.removeEventListener(e, load)); off(); };
  }, [load]);
  return s;
}

export const answered = (a) => a !== undefined && a !== null && a !== "";
export const isRight = (q, a) => answered(a) && (q.ch ? a === q.ans : gridOk(a, q.grid));
export const count = (qs, ans) => qs.filter((q) => isRight(q, ans[q.id])).length;
export const moduleQs = (test, mod, path) => (mod === 1 ? TEST[test].math.m1 : TEST[test].math[path]);

// Estimated section score from the total right. The College Board doesn't publish its digital scoring, so these curves are a
// careful guess: harder module 2 reaches 800, easier module 2 tops out near 590.
const CURVE = { hard: [[14, 450], [20, 510], [25, 560], [30, 610], [35, 670], [38, 710], [40, 740], [42, 770], [43, 790], [44, 800]], easy: [[0, 200], [5, 270], [10, 340], [15, 390], [20, 440], [25, 490], [30, 540], [35, 590]] };
export function scaled(path, raw) {
  const c = CURVE[path], hi = c.findIndex(([r]) => r >= raw);
  if (hi < 0) return c.at(-1)[1]; if (hi === 0) return c[0][1];
  const [a, x] = c[hi - 1], [b, y] = c[hi];
  return Math.round((x + ((y - x) * (raw - a)) / (b - a)) / 10) * 10;
}
export const range = (s) => [Math.max(200, s - 30), Math.min(800, s + 30)];
export const fresh = (test) => ({ test, sec: "math", mod: 1, path: null, i: 0, view: "q", ans: {}, x: {}, mark: {}, left: MINUTES * 60, used: [], start: Date.now() });
