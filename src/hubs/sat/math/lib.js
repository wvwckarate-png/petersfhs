// Tools the SAT math question patterns are built from.
//
// Text format used everywhere in the math course: ~...~ is math (LaTeX), **...** is bold. Dollar signs are just dollar signs.
// Every pattern is a function of a random source, so the same pattern gives a new question each time, and the same seed
// always gives the same question back (that is how missed questions are saved and shown again).
export const R = String.raw;

export function rng(seed) {
  let s = seed >>> 0;
  const next = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const int = (a, b) => a + Math.floor(next() * (b - a + 1));
  const r = {
    next, int,
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    nz: (a, b) => { let v; do v = int(a, b); while (v === 0); return v; },
    not: (a, b, ...bad) => { let v; do v = int(a, b); while (bad.includes(v)); return v; }, // an integer that avoids some values
    shuffle: (arr) => { const o = [...arr]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; },
  };
  return r;
}

export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const clean = (n) => Math.round(n * 1e9) / 1e9;
/** Plain number with thousands commas, for text. */
export const num = (n) => { const [i, d] = String(clean(Math.abs(n))).split("."); return (n < 0 ? "-" : "") + i.replace(/\B(?=(\d{3})+$)/g, ",") + (d ? "." + d : ""); };
/** Money: $12 or $12.50 */
export const usd = (n) => "$" + (Number.isInteger(clean(n)) ? num(n) : num(Math.floor(clean(n))) + "." + String(Math.round((clean(n) % 1) * 100)).padStart(2, "0"));
/** A fraction in lowest terms, as LaTeX. */
export const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : `${n < 0 ? "-" : ""}\\frac{${Math.abs(n)}}{${d}}`; };
/** " + 5" or " - 5" (nothing for 0). */
export const sg = (n) => (n === 0 ? "" : n < 0 ? ` - ${num(-n)}` : ` + ${num(n)}`);
/** Coefficient in front of a letter: 1 -> "", -1 -> "-". */
export const co = (n) => (n === 1 ? "" : n === -1 ? "-" : num(n));
/** poly([3,-5,2]) -> 3x^2 - 5x + 2 */
export function poly(cs, v = "x") {
  let out = "";
  cs.forEach((c, i) => {
    if (!c) return;
    const p = cs.length - 1 - i, body = p === 0 ? num(Math.abs(c)) : `${Math.abs(c) === 1 ? "" : num(Math.abs(c))}${v}${p > 1 ? `^${p}` : ""}`;
    out += out ? (c < 0 ? " - " : " + ") + body : (c < 0 ? "-" : "") + body;
  });
  return out || "0";
}
/** ax + by, as LaTeX */
export const two = (a, b, x = "x", y = "y") => `${co(a)}${x} ${b < 0 ? "-" : "+"} ${co(Math.abs(b))}${y}`;
/** sqrt(n) simplified: 12 -> 2\sqrt{3} */
export const root = (n, k = 1) => { let o = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; o *= i; } o *= k; return n === 1 ? String(o) : `${o === 1 ? "" : o === -1 ? "-" : o}\\sqrt{${n}}`; };

const show = (v) => (typeof v === "number" ? `~${num(v).replace(/,/g, "{,}")}~` : v);

/** Multiple choice. a = the answer, w = wrong answers (best traps first). Numbers are listed in order like the real test; the rest are shuffled. */
export function mc(r, { q, fig, a, w, ex, ok, keep }) {
  const seen = new Set([show(a)]), wrong = [];
  for (const x of w) { const s = show(x); if (wrong.length < 3 && !seen.has(s)) { seen.add(s); wrong.push(x); } }
  if (typeof a === "number") for (let k = 1; wrong.length < 3 && k < 40; k++) { // not enough different traps for these numbers: use near misses
    for (const x of [a + k, a - k]) { const s = show(x); if (wrong.length < 3 && !seen.has(s) && (a < 0 || x > 0)) { seen.add(s); wrong.push(x); } }
  }
  if (wrong.length < 3) return null; // two traps came out the same for these numbers: draw again
  const all = [a, ...wrong];
  const val = (x) => (typeof x === "string" && /^\$?[\d,.]+%?$/.test(x) ? Number(x.replace(/[$,%]/g, "")) : x);
  const order = keep ? keep.filter((x) => all.includes(x)) : all.every((x) => typeof val(x) === "number") ? [...all].sort((x, y) => val(x) - val(y)) : r.shuffle(all);
  return { q, fig, ch: order.map(show), ans: order.indexOf(a), ex, ok };
}
/** Student-produced response: type the answer in. a = number, or [n, d] for a fraction. */
export function gr({ q, fig, a, ex, ok }) {
  const v = Array.isArray(a) ? a[0] / a[1] : a;
  return { q, fig, grid: v, show: Array.isArray(a) ? `~${fr(a[0], a[1])}~` : show(a), ex, ok };
}

/** Does what the student typed match? Follows the real test's rules: fractions or decimals; a long decimal may be rounded or cut off, but must fill the box. */
export function gridOk(text, v) {
  const t = String(text || "").trim().replace(/,/g, "").replace(/−/g, "-").replace(/^\$|%$/g, "");
  let m, x;
  if ((m = /^(-?\d+)\/(\d+)$/.exec(t))) x = Number(m[1]) / Number(m[2]);
  else if (/^-?(\d+\.?\d*|\.\d+)$/.test(t)) x = Number(t);
  else return false;
  if (Math.abs(x - v) < 1e-9) return true;
  const d = (t.split(".")[1] || "").length;
  if (!d || t.includes("/") || t.replace("-", "").length < 5) return false; // like .6667 or 1.333
  const p = 10 ** d;
  return Math.abs(Math.round(v * p) / p - x) < 1e-9 || Math.abs(Math.trunc(v * p) / p - x) < 1e-9;
}
