// Short helpers for writing Math tests 2 and up. Text format is the same as q.js, and " // " starts a new line in a question.
// M = multiple choice (right answer first), T = typed answer. The last function is an independent check used only by
// scripts/check-sat-math.mjs: it works the question out another way and must agree with exactly one choice.
export const R = String.raw;
const nl = (s) => s.replaceAll(" // ", "\n");
export const M = (type, q, ch, ex, check, more) => ({ type, q: nl(q), ch, ex: [].concat(ex), check, ...more });
export const T = (type, q, a, ex, check, more) => ({ type, q: nl(q), grid: Array.isArray(a) ? a[0] / a[1] : a, show: Array.isArray(a) ? `~\\frac{${a[0]}}{${a[1]}}~` : `~${a}~`, ex: [].concat(ex), check, ...more });
export const table = (head, ...rows) => ({ fig: { kind: "table", head, rows } });
export const graph = (x, y, curves, extra) => ({ fig: { kind: "graph", x, y, curves: curves.map((f) => ({ f })), ...extra } });

/** The size of a choice, so number choices can be listed from least to greatest like the real test. null = not a plain number. */
export function size(c) {
  const s = c.replace(/~|\$|%|\{,\}|,|\^\\circ/g, "").trim();
  const m = /^(-?)(?:\\frac\{(\d+)(\\pi)?\}\{(\d+)\}|([\d.]+)?(\\pi)?(?:\\sqrt\{(\d+)\})?)$/.exec(s);
  if (!m || !s) return null;
  return (m[1] ? -1 : 1) * (m[2] ? (m[2] / m[4]) * (m[3] ? Math.PI : 1) : (m[5] ? Number(m[5]) : 1) * (m[6] ? Math.PI : 1) * (m[7] ? Math.sqrt(m[7]) : 1));
}
function random(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** Gives ids (t2a1 ...) and puts the choices in place. Same seed, same order, always: never change a seed or reorder a list once it is live. */
export function build(n, seed, mods) {
  const out = {};
  Object.entries(mods).forEach(([mod, list], k) => {
    const r = random(seed * 10 + k), used = [0, 0, 0, 0];
    const set = list.map((q) => { if (!q.ch) return q; const v = q.ch.map(size); if (v.some((x) => x === null)) return q; const ch = [...q.ch].sort((a, b) => size(a) - size(b)), ans = ch.indexOf(q.ch[0]); used[ans]++; return { ...q, ch, ans }; });
    out[mod] = set.map((q, i) => {
      const id = `t${n}${"abc"[k]}${i + 1}`; if (!q.ch || q.ans !== undefined) return { ...q, id };
      const low = Math.min(...used), at = [0, 1, 2, 3].filter((j) => used[j] === low), ans = at[Math.floor(r() * at.length)]; used[ans]++;
      const w = q.ch.slice(1).map((c) => [r(), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); w.splice(ans, 0, q.ch[0]);
      return { ...q, id, ch: w, ans };
    });
  });
  return out;
}
