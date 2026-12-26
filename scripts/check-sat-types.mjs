// Runs every math question pattern many times: a clean question, four different choices, typed answers that fit the box, readable math,
// explanations that agree, and each 800-level pattern's own second check. Run: node --import ./scripts/ext-hook.mjs scripts/check-sat-types.mjs [times]
import katex from "katex";
import { TYPES, make } from "../src/hubs/sat/math/types/index.js";
import { CRACK } from "../src/hubs/sat/math/types/eight.js";
import { gridOk } from "../src/hubs/sat/math/lib.js";
const N = Number(process.argv[2] || 150), seen = new Set(), told = new Set(); let bad = 0, n = 0, pats = 0;
const text = (at, s) => { const p = String(s).split("~"); if (p.length % 2 === 0 || String(s).split("**").length % 2 === 0) return "unclosed: " + s; for (let i = 0; i < p.length; i++) { if (i % 2) { if (seen.has(p[i])) continue; seen.add(p[i]); try { katex.renderToString(p[i]); } catch { return "math: " + p[i]; } if (/undefined|NaN|Infinity|\+ -|- -|\+ \+|(^|[^\d.\\])1x|e-\d|\.\d{5,}/.test(p[i])) return "odd: " + p[i]; } else if (/(?<!is )\bundefined|NaN|\\|\^|\.\d{5,}/.test(p[i])) return "bare: " + p[i]; } return ""; };
const B = (k, m) => { bad++; if (told.has(k + m.slice(0, 5))) return; told.add(k + m.slice(0, 5)); console.log("PROBLEM", k, m); };
for (const t of TYPES) { t.T.forEach(([lv], k) => { pats++; const at = `${t.id}.${k} L${lv}`;
  for (let i = 0; i < (lv > 3 ? N * 2 : N); i++) { n++; let q; try { q = make(t.id, k, 1000 + i * 104729); } catch (e) { B(at, e.message); break; }
    if (q.ok === false) B(at, "check failed: " + q.q + " " + (q.show || q.ch[q.ans]));
    if (q.ch) { if (new Set(q.ch).size !== 4 || !(q.ans >= 0)) B(at, "choices " + q.ch.join(" | ")); } else { const s = String(Math.round(q.grid * 1e9) / 1e9); if (!/\\frac/.test(q.show) && (s.replace("-", "").length > 5 || !gridOk(s, q.grid))) B(at, "typed " + s); if (/\\frac/.test(q.show)) { const m = /\{(\d+)\}\{(\d+)\}/.exec(q.show); if ((m[1] + m[2]).length > 4 + (q.grid < 0 ? 1 : 0)) B(at, "fraction too long " + q.show); } }
    for (const s of [q.q, ...(q.ch || []), q.show || "", ...q.ex, ...(q.fig?.rows?.flat() || [])]) { const m = text(at, s); if (m) B(at, m); }
    if (/\b(choice|option) [A-D]\b/.test(q.ex.join(" "))) B(at, "letter in explanation"); }
  }); if (!CRACK[t.id]) B(t.id, "no 800-level tip"); else CRACK[t.id].forEach((s) => { const m = text(t.id, s); if (m) B(t.id, m); }); }
console.log(`${TYPES.length} types, ${pats} patterns, ${n} questions, problems: ${bad}`); process.exitCode = bad ? 1 : 0;
