// Checks the West Virginia history course. Run: node --import ./scripts/ext-hook.mjs scripts/check-wvhistory.mjs
import { existsSync } from "node:fs";
import { BANK, FIND, LESSON, ORDER, SPREAD, TESTS, UNITS } from "../src/hubs/highschool/wvhistory/content.js";
import { STANDARDS } from "../src/hubs/highschool/wvhistory/standards.js";
import { TESTED } from "../src/hubs/highschool/wvhistory/tested.js";
import * as N from "../src/hubs/highschool/wvhistory/lessons.js";
import { FIGS } from "../src/hubs/highschool/wvhistory/figs.js";
import { COUNTIES } from "../src/hubs/highschool/wvhistory/geo.js";
import * as E from "../src/hubs/highschool/wvhistory/engine.js";
import { VIZ } from "../src/hubs/highschool/wvhistory/visuals.js";
import { readFileSync } from "node:fs";
import { parts } from "../src/hubs/shared/explain.js";

const bad = [], no = (ok, msg) => { if (!ok) bad.push(msg); }, eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
no(eq(N.ORDER, ORDER), "lessons.js order differs from the units"); for (const id of ORDER) no(N.NAMES[id] === LESSON[id].title, `lessons.js name ${id}`); for (const u of UNITS) no(N.UNIT_NAMES[u.id] === u.name, `unit name ${u.id}`);
const all = Object.values(FIND), pos = [0, 0, 0, 0, 0]; let longest = 0;
for (const q of all) {
  pos[q.correct]++; no(q.choices.length === 5 && new Set(q.choices.map((c) => c.toLowerCase())).size === 5, `${q.id}: five different choices`); no(LESSON[q.lesson], `${q.id}: lesson ${q.lesson}`);
  const p = parts(q.explanation, q.correct); no(p.length === 5 && p.slice(1).every((x) => x.letters.length === 1), `${q.id}: explanation splits into ${p.length}`);
  no(!/[–—]/.test(q.stem + q.explanation + q.choices.join()), `${q.id}: long dash`); no(!/\bbecause (It|He|She|They)\b/.test(q.explanation), `${q.id}: capital after because`); no(!/\.\.$/m.test(q.explanation), `${q.id}: double period`);
  const len = q.choices.map((c) => c.length); if (len[q.correct] > 1.2 * Math.max(...len.filter((_, i) => i !== q.correct)) && len[q.correct] > 14) longest++;
  if (q.extra?.map) no(["states", "phys", "rivers", "density", "counties", "battle", "roads", "civil", "travel"].includes(q.extra.map.kind) && (q.extra.map.hi || []).every((c) => COUNTIES.some((x) => x[0] === c)), `${q.id}: map`);
}
for (const id of ORDER) { no(BANK[id].length >= 2, `${id}: only ${BANK[id].length} questions`); const l = LESSON[id]; no(l.hook && l.trick && l.trap, `${id}: hook, trick or trap missing`); no(l.steps.some((s) => s.ask), `${id}: no stops`); for (const s of l.steps) { if (s.fig) no(FIGS[s.fig] && existsSync(`public/wv-history/${s.fig}.jpg`), `${id}: picture ${s.fig}`); if (s.ask) no(s.a.length >= 3 && s.why, `${id}: stop`); if (s.svg) no(["rainshadow", "atlatl", "village"].includes(s.svg), `${id}: drawing`); } }
const art = readFileSync("src/hubs/highschool/wvhistory/Drawings.jsx", "utf8"); for (const [id, list] of Object.entries(VIZ)) for (const [i, v] of list) no(LESSON[id] && i < LESSON[id].steps.length && (v.order || v.map || v.chart || art.includes(`\n  ${v.svg}: `)) && (v.order || v.cap), `${id}: extra picture after step ${i}`);
const std = STANDARDS.flatMap((g) => g[1]), taught = new Set(std.flatMap((x) => x[2])); for (let i = 1; i <= 26; i++) no(std.some((x) => x[0] === `SS.8.${i}` && x[2].length), `standard SS.8.${i} has no lesson`); for (const id of taught) no(LESSON[id], `standards: lesson ${id}`); for (const id of ORDER) no(taught.has(id), `${id}: not under any standard`);
const boxes = new Set(all.map((q) => q.box)), ids = new Set(); let untested = 0;
for (const [id, title, text, step, qs] of TESTED) { const l = LESSON[id.slice(0, -1)], u = UNITS.find((x) => x.id === id.split(".")[0]); no(l && !ids.has(id), `box ${id}`); ids.add(id); no(title && text && step < l.steps.length, `box ${id}: step ${step} of ${l?.steps.length}`); no(qs.length && qs.every((n) => u.questions[n - 1]), `box ${id}: practice questions`); if (!boxes.has(id)) untested++; }
for (const q of all) if (q.box) no(ids.has(q.box), `${q.id}: box ${q.box}`);
for (const t of TESTS) { no(t.ids.length === 50, `${t.id}: ${t.ids.length} questions`); const n = UNITS.map((u) => t.ids.filter((id) => FIND[id].unit === u.id).length); no(eq(n, SPREAD), `${t.id}: spread ${n}`); } no(SPREAD.reduce((a, b) => a + b) === 50, "spread");
for (const [i, u] of UNITS.entries()) no(u.lessons.flatMap((l) => BANK[l.id]).length >= SPREAD[i], `unit ${u.id}: too few for a mixed test`);
no(COUNTIES.length === 55 && COUNTIES.reduce((n, c) => n + c[2], 0) === 1793716, "counties");
for (const [n, t] of [["tested", TESTED], ["units", UNITS]]) for (const m of JSON.stringify(t).matchAll(/"((?:[^"\\]|\\.)*)"/g)) no(!m[1].replace(/(\*{1,3})[^*]+\1/g, "").includes("*"), `${n}: stray * in ${m[1].slice(0, 70)}`);
// the plan, simulated: every review passed, then a student who misses some and skips days
const D = E.dayOf("2026-12-28");
function run({ pass, skip }) {
  const s = structuredClone(E.EMPTY); s.plan = E.newPlan(s, { by: E.BY, start: D, test: E.TEST }, D); let most = 0, weeks = 0; const test = E.dayOf(E.TEST);
  for (let d = D; d < test; d++) {
    if (skip(d)) continue; const P = E.build(s, d); most = Math.max(most, P.due.length); const L = (s.log[d] = { n: 0, r: 0, x: 0, q: 1, ok: 1 });
    for (const x of P.due) { s.c[x.id] = E.advance(s.c[x.id], pass(x.id, d), d); L.r++; } for (const id of P.now) { s.c[id] = E.start(d); L.n++; }
    if (E.extra(s, E.build(s, d), d, d) === "test") weeks++;
  }
  return { s, most, weeks, r: E.rank(s), rep: E.wvReport(s, test - 1) };
}
const A = run({ pass: () => "pass", skip: () => false }), B = run({ pass: (id, d) => ((d * 7 + id.length * 3 + Number(id.split(".")[1])) % 5 ? "pass" : "miss"), skip: (d) => d % 4 === 0 });
no(A.r.won === ORDER.length && A.r.lit === 13 && A.most <= E.CAP && A.weeks >= 7, `perfect run: ${A.r.won} won, ${A.weeks} tests, ${A.most} reviews`); no(Object.keys(B.s.c).length === ORDER.length && B.most <= E.CAP, `rough run: ${Object.keys(B.s.c).length} learned`); no(A.rep && B.rep, "report");
console.log(`${ORDER.length} lessons, ${all.length} questions, ${TESTED.length} boxes (${untested} not yet on a practice test), answer spots ${pos.join("/")}, right answer clearly the longest ${Math.round((longest / all.length) * 100)}%`); console.log(`plan: perfect run wins ${A.r.won}, ends as ${A.r.label}, ${A.weeks} test Saturdays; rough run wins ${B.r.won}`);
no(longest / all.length < 0.15, "too many right answers stand out by length"); console.log(bad.length ? `bad: ${bad.length}\n${bad.slice(0, 40).join("\n")}` : "bad: none"); process.exit(bad.length ? 1 : 0);
