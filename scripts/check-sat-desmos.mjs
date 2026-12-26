// Checks the 800-level Day 7 question for every Desmos move: every move has one, its math is taught by then, the text is clean, and the answer
// is right when worked out a second way straight from the question's words. Run: node --import ./scripts/ext-hook.mjs scripts/check-sat-desmos.mjs [times]
import katex from "katex";
import { MOVES } from "../src/hubs/sat/math/desmosMoves.js";
import { HARD, dealHard } from "../src/hubs/sat/math/desmosHard.js";
import { CHOOSE, TOOLS } from "../src/hubs/sat/math/desmosChoose.js";
import { TYPE } from "../src/hubs/sat/math/types/index.js";
import { gridOk } from "../src/hubs/sat/math/lib.js";
import { PATH } from "../src/hubs/sat/review/path.js";
import { DESMOS_VIDEOS, MATH_VIDEOS, VIDEOS } from "../src/hubs/sat/videos.js";
const N = Number(process.argv[2] || 400), told = new Set(), seen = new Set(); let bad = 0, n = 0;
const B = (k, m) => { bad++; if (!told.has(k + m.slice(0, 6))) { told.add(k + m.slice(0, 6)); console.log("PROBLEM", k, m); } };
const at = (id) => PATH.findIndex((x) => (x.id || x) === id), near = (a, b) => Math.abs(a - b) < 1e-6;
const clean = (k, s) => { const p = String(s).split("~"); if (p.length % 2 === 0 || String(s).split("**").length % 2 === 0) B(k, "unclosed: " + s); if (/undefined|NaN|null|\+ -|- -|--/.test(s)) B(k, "odd text: " + s);
  p.forEach((x, i) => { if (i % 2 && !seen.has(x)) { seen.add(x); try { katex.renderToString(x); } catch { B(k, "math: " + x); } } }); };
const js = (t) => { let s = t.replace(/\\left|\\right/g, ""), was; do { was = s; s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))").replace(/\\sqrt\{([^{}]*)\}/g, "Math.sqrt($1)"); } while (s !== was);
  return s.replace(/(\d)\\pi/g, "$1*PI").replace(/\\pi/g, "PI").replace(/\\(sin|cos)/g, "*Math.$1").replace(/PI/g, "Math.PI").replace(/\^/g, "**").replace(/\\cdot/g, "*").replace(/(\d)(x|y)\b/g, "$1*$2"); };
const calc = (t, v = {}) => new Function(...Object.keys(v), `return ${js(t).replace(/-x\*\*2/g, "-(x**2)")}`)(...Object.values(v));
const pts = (s) => [...s.matchAll(/\((-?\d+), (-?\d+)\)/g)].map((m) => [+m[1], +m[2]]), value = (q) => (q.ch ? q.ch[q.ans] : q.grid);
const SECOND = {
  settings: (q) => near(calc(q.q.split("~")[1]), q.grid), arrow: (q) => near(calc(q.q.split("~")[1]), q.grid),
  points: (q) => { const P = pts(q.q), hits = q.ch.filter((c) => { const [l, r] = c.split("~")[1].split("="); return P.every(([x, y]) => near(calc(l, { x, y }), +r)); }), first = q.ch.filter((c) => { const [l, r] = c.split("~")[1].split("="); return near(calc(l, { x: P[0][0], y: P[0][1] }), +r); }); return hits.length === 1 && hits[0] === value(q) && first.length === 4; },
  distance: (q) => { const [[a, b], [c, d]] = pts(q.q); return near((Math.hypot(a - c, b - d) / 2) ** 2, q.grid); },
  choices: (q) => { const [l, r] = q.q.split("~")[1].split("="), hits = q.ch.filter((c) => near(calc(l, { x: calc(c.split("~")[1]) }), +r)); return hits.length === 1 && hits[0] === value(q); },
};
for (const m of MOVES) { const all = HARD[m.id]; if (!all) { B(m.id, "no 800-level question"); continue; }
  for (const e of all) if (typeof e[0] === "string") { if (TYPE[e[0]]?.T[e[1]]?.[0] !== 4) B(m.id, `${e[0]}.${e[1]} isn't an 800-level pattern`); if (at("m:" + e[0]) > at("d:" + m.id) + 3) B(m.id, `${e[0]} is taught too late (${at("m:" + e[0])}, the move is ${at("d:" + m.id)})`); }
  for (let i = 0; i < N; i++) { n++; const q = dealHard(m.id, 5000 + i * 104729 + (i % 2)); if (q.level !== 4 || q.ok === false) B(m.id, "check failed: " + q.q); [q.q, ...(q.ch || []), q.show || "", ...q.ex].forEach((s) => clean(m.id, s));
    if (q.ch ? new Set(q.ch).size !== 4 || !(q.ans >= 0) : !Number.isFinite(q.grid) || !(/\\frac/.test(q.show) || gridOk(String(Math.round(q.grid * 1e9) / 1e9), q.grid))) B(m.id, "answer " + (q.ch || q.show));
    if (/\b(choice|option) [A-D]\b/.test(q.ex.join(" "))) B(m.id, "letter in explanation"); if (typeof all[0][0] !== "string" && !SECOND[m.id]) B(m.id, "no second check"); if (SECOND[m.id] && !SECOND[m.id](q)) B(m.id, "second check: " + q.q + " " + value(q)); } }
Object.keys(HARD).forEach((k) => MOVES.some((m) => m.id === k) || B(k, "not a move"));
CHOOSE.forEach(([q, t, w]) => { if (!TOOLS[t]) B("choose", "tool " + t); clean("choose", q); clean("choose", w); }); if (new Set(CHOOSE.map((x) => x[0])).size !== CHOOSE.length) B("choose", "repeat");
for (const [k, ids] of [...Object.entries(DESMOS_VIDEOS), ...Object.entries(MATH_VIDEOS)]) ids.forEach((v) => VIDEOS[v] || B(k, "video " + v)); Object.keys(TYPE).forEach((t) => MATH_VIDEOS[t] || B(t, "no video"));
console.log(`${MOVES.length} moves, ${n} hard questions, ${CHOOSE.length} tool questions, problems: ${bad}`); process.exitCode = bad ? 1 : 0;
