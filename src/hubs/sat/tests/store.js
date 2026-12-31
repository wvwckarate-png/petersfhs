// Practice tests: the list of tests, saved progress, and scoring. Saved under one key, "sat-tests-v1" (never rename it).
//   off:  [{ n: which one, rw, math, at }], scores from official Bluebook tests, typed in by the student, oldest first
// { cur: a test in progress or null, done: [finished attempts, oldest first], ts }
//   cur:  { test, kind: "full" | "rw" | "math", sec: "rw" | "math", mod: 1 | 2, path, i, view, ans: { [question id]: answer },
//           x: { [id]: [crossed out] }, mark: { [id]: 1 }, left, used: [seconds], res: { rw?: result }, breakEnd, at }
//   done: { test, kind, rw?: result, math?: result, ans, start, at }        result: { path, m1, m2, score, used: [s, s] }
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { gridOk } from "../math/lib";
import { TESTS } from "./list";

export { TESTS };
export const KEY = "sat-tests-v1";
export const TEST = Object.fromEntries(TESTS.map((t) => [t.id, t]));
// hard = right answers in module 1 that open the harder module 2 (the College Board doesn't publish its rule)
export const SEC = { rw: { name: "Reading and Writing", n: 27, min: 32, hard: 17 }, math: { name: "Math", n: 22, min: 35, hard: 14 } };
export const KINDS = { full: ["rw", "math"], rw: ["rw"], math: ["math"] };

const EMPTY = { cur: null, done: [], ts: 0 };
// Attempts saved before the Reading and Writing half existed were Math only and kept their numbers at the top level.
const oldDone = (d) => (d.kind ? d : { test: d.test, kind: "math", math: { path: d.path, m1: d.m1, m2: d.m2, score: d.score, used: d.used }, ans: d.ans, start: d.start, at: d.at });
export const read = () => { try { const s = { ...EMPTY, ...JSON.parse(storage.getSync(KEY)) }; return { ...s, done: s.done.map(oldDone), cur: s.cur && (s.cur.kind ? s.cur : { ...s.cur, kind: "math", res: {} }) }; } catch { return { ...EMPTY }; } };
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
export const moduleQs = (test, sec, mod, path) => (mod === 1 ? TEST[test][sec].m1 : TEST[test][sec][path]);

// Estimated section score from the total right. The College Board doesn't publish its digital scoring, so these curves are a
// careful guess: the harder module 2 reaches 800, the easier module 2 tops out near 590.
const CURVE = {
  math: { hard: [[14, 450], [20, 510], [25, 560], [30, 610], [35, 670], [38, 710], [40, 740], [42, 770], [43, 790], [44, 800]], easy: [[0, 200], [5, 270], [10, 340], [15, 390], [20, 440], [25, 490], [30, 540], [35, 590]] },
  rw: { hard: [[17, 450], [25, 520], [32, 570], [38, 620], [43, 670], [47, 710], [50, 740], [52, 770], [53, 790], [54, 800]], easy: [[0, 200], [8, 270], [14, 330], [20, 380], [26, 430], [32, 480], [38, 530], [43, 580]] },
};
export function scaled(sec, path, raw) {
  const c = CURVE[sec][path], hi = c.findIndex(([r]) => r >= raw);
  if (hi < 0) return c.at(-1)[1]; if (hi === 0) return c[0][1];
  const [a, x] = c[hi - 1], [b, y] = c[hi];
  return Math.round((x + ((y - x) * (raw - a)) / (b - a)) / 10) * 10;
}
export const total = (d) => (d.rw && d.math ? d.rw.score + d.math.score : null);
export const range = (s, w = 30, top = 800, low = 200) => [Math.max(low, s - w), Math.min(top, s + w)];
export const best = (done, test, sec) => Math.max(0, ...done.filter((d) => d.test === test && d[sec]).map((d) => d[sec].score));
export const fresh = (test, kind) => ({ test, kind, sec: KINDS[kind][0], mod: 1, path: null, i: 0, view: "q", ans: {}, x: {}, mark: {}, left: SEC[KINDS[kind][0]].min * 60, used: [], res: {}, start: Date.now() });
