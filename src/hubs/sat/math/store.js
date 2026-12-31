// Saved progress for the SAT math course: one key, "sat-math-v1" (never rename it).
// { t: { [typeId]: { s, at, tries, best, n, ok } }, miss: [[typeId, pattern, seed]], area: {}, diag: {}, dz: { [Desmos move]: { ok: 1, best: seconds } }, n, ok, ts }
//   club: { drill | bank: { tries, best, secs: time of the best one } }, the 800 Club's two timed sets
//   club also has mod1 and mod2 (whole modules), each with at: when it was last finished. pts: [{ at, ok, n }], finished checkpoints, oldest first
//   p: day the 800 patch was earned (milliseconds)
//   s: "learn" (working on it) | "ready" (got it right on the placement test) | "master" (5 out of 5) | "refresh" (mastered, then missed later)
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { gridOk } from "./lib";

export const KEY = "sat-math-v1";
const EMPTY = { t: {}, miss: [], area: {}, diag: {}, dz: {}, n: 0, ok: 0, ts: 0 };
export const read = () => { try { return { ...EMPTY, ...JSON.parse(storage.getSync(KEY)) }; } catch { return { ...EMPTY }; } };
// Always starts from what is saved right now, so two open tabs don't undo each other.
export const update = (fn) => { const s = structuredClone(read()); fn(s); s.ts = Date.now(); storage.setSync(KEY, JSON.stringify(s)); window.dispatchEvent(new Event("sat-math")); return s; };

export function useProgress() {
  const [s, set] = useState(read);
  const load = useCallback(() => set(read()), []);
  useEffect(() => {
    window.addEventListener("sat-math", load); window.addEventListener("storage", load); window.addEventListener("focus", load);
    const off = onSession(load);
    return () => { window.removeEventListener("sat-math", load); window.removeEventListener("storage", load); window.removeEventListener("focus", load); off(); };
  }, [load]);
  return s;
}

export const STATUS = {
  new: { label: "Not started", bg: "#F1F0EC", ink: "#5E6360", edge: "#DAD8D0" },
  learn: { label: "Learning", bg: "#FFF3D6", ink: "#7A5200", edge: "#EBCB82" },
  ready: { label: "Ready for the check", bg: "#E4ECFB", ink: "#264B8F", edge: "#B4C8EE" },
  refresh: { label: "Needs a refresh", bg: "#FCE6DA", ink: "#8A3B12", edge: "#EDB797" },
  master: { label: "Mastered", bg: "#DDF1E2", ink: "#1D6237", edge: "#9FD1AE" },
};
export const statusOf = (s, id) => (s.t[id] && s.t[id].s) || "new";

const same = (m, q) => m[0] === q.type && m[1] === q.k && m[2] === q.seed;
const T = (s, id) => (s.t[id] ||= { s: "new", n: 0, ok: 0, tries: 0, best: 0 });

/** Record one answered question (used by every kind of quiz). mode decides what a right or wrong answer does to the map. */
export function record(q, right, mode) {
  update((s) => {
    const t = T(s, q.type);
    s.n++; t.n++; if (right) { s.ok++; t.ok++; }
    const i = s.miss.findIndex((m) => same(m, q));
    if (!right && i < 0) s.miss = [...s.miss, [q.type, q.k, q.seed]].slice(-120);
    if (right && i >= 0) s.miss.splice(i, 1);
    if (mode === "diagnostic") { if (t.s !== "master") t.s = right ? "ready" : "learn"; }
    else if (t.s === "new") t.s = "learn";
    else if (t.s === "master" && !right && !(q.level > 3) && (mode === "mixed" || mode === "area")) t.s = "refresh";
    t.at = Date.now();
  });
}
export function recordCheck(id, score, total) {
  update((s) => { const t = T(s, id); t.tries++; t.best = Math.max(t.best, score); if (score === total) { t.s = "master"; t.mastered = Date.now(); } else if (t.s === "new" || t.s === "ready") t.s = "learn"; });
}
/** The 800 patch: all 4 of a type's hardest questions right. Once earned it stays. */
export const recordPatch = (id, score, total) => update((s) => { const t = T(s, id); if (t.s === "new") t.s = "learn"; if (score === total && !t.p) t.p = Date.now(); });
/** A finished 800 Club timed set (kind = "drill" or "bank"). More right is better; the same score in less time is better too. */
export const recordClub = (kind, score, secs) => update((s) => { const c = ((s.club ||= {})[kind] ||= { tries: 0, best: -1, secs: 0 }); c.tries++; c.at = Date.now(); if (score > c.best || (score === c.best && secs < c.secs)) { c.best = score; c.secs = secs; } });
/** A finished checkpoint (15 questions from the skills learned so far). */
export const recordPoint = (ok, n) => update((s) => { s.pts = [...(s.pts || []), { at: Date.now(), ok, n }].slice(-40); });
export const recordArea = (id, score, total) => update((s) => { const a = s.area[id]; if (!a || score / total > a.score / a.total) s.area[id] = { score, total, at: Date.now() }; });
export const recordDiag = (id, score, total) => update((s) => { s.diag[id] = { score, total, at: Date.now() }; });
/** A finished practice test: what was missed goes back on the map as something to learn or refresh. */
export function recordTest(qs, ans) {
  update((s) => qs.forEach((q) => {
    const a = ans[q.id], right = a !== undefined && a !== "" && (q.ch ? a === q.ans : gridOk(a, q.grid));
    if (right) return;
    const t = T(s, q.type); if (t.s === "new" || t.s === "ready") t.s = "learn"; else if (t.s === "master") t.s = "refresh";
  }));
}
/** A drill in the Desmos course: 3 out of 3, "choose" (8), or "sprint" (the final, 10). The best time is kept. */
export const recordMove = (id, right, of, secs) => update((s) => { s.dz ||= {}; const m = (s.dz[id] ||= { tries: 0 }); m.tries++; m.at = Date.now(); m.top = Math.max(m.top || 0, right); if (right === of) { m.ok = 1; m.best = Math.min(m.best || 9999, secs); } });

