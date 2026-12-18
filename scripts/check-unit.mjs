// Checks one College Hub unit file and writes an HTML preview with its structures rendered.
// usage: node --import ./scripts/ext-hook.mjs scripts/check-unit.mjs <course> <NN> [previewDir]
// - renders every {{mol|rxn|svg}} token (errors are listed)
// - compares questions/cards with the committed version: existing items must keep their position and stem/term
//   (saved progress is keyed by position), new items must be appended
// - quality rules: no letter references in explanations, correct answer not systematically the longest, no duplicate stems
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { molSvg, rxnSvg } from "./lib/structures.mjs";
import { handSvg } from "./lib/handdrawn.mjs";
import { buildCourseContent, expandStructs } from "../src/hubs/college/builders.js";
import { getEngineCSS } from "../src/hubs/shared/engineStyles.js";

const [course, nn, outDir] = process.argv.slice(2);
const rel = `src/hubs/college/${course}/unit${nn}.js`;
const file = path.resolve(rel);
const unit = (await import(pathToFileURL(file).href + "?t=" + Date.now())).default;
const problems = [], notes = [];

// structures
const TOKEN = /\{\{(mol|rxn|svg):([\s\S]+?)\}\}/g;
const structs = {};
function walk(v, f) {
  if (typeof v === "string") f(v);
  else if (Array.isArray(v)) v.forEach((x) => walk(x, f));
  else if (v && typeof v === "object") {
    if (typeof v.mol === "string") f(`{{mol:${v.mol}}}`);
    if (typeof v.rxn === "string") f(`{{rxn:${v.rxn}}}`);
    if (typeof v.svg === "string") f(`{{svg:${v.svg}}}`);
    if (Array.isArray(v.mols)) v.mols.forEach(([smi]) => f(smi.startsWith("svg:") ? `{{${smi}}}` : `{{mol:${smi}}}`));
    Object.values(v).forEach((x) => walk(x, f));
  }
}
walk(unit, (s) => { for (const [, kind, spec] of s.matchAll(TOKEN)) { const k = `${kind}:${spec}`; if (structs[k]) continue;
  try { structs[k] = kind === "mol" ? molSvg(spec.trim()) : kind === "svg" ? handSvg(spec) : rxnSvg(spec); }
  catch (e) { problems.push(`structure ${k.slice(0, 90)} -> ${e.message}`); } } });

// tokens with an unknown prefix (e.g. {{CCO}} missing "mol:") would show as raw text
walk(unit, (str) => { for (const m of str.matchAll(/\{\{([^}:]*?)(:|\}\})/g)) { if (!["mol", "rxn", "svg", "fig", "wp", "html"].includes(m[1])) problems.push(`token without a known prefix: {{${m[1].slice(0, 40)}...`); } });

// {{html:id}} must name one of this unit's own figures (unit.figs)
walk({ ...unit, figs: undefined }, (str) => { for (const m of str.matchAll(/\{\{html:([^}]+)\}\}/g)) { if (!unit.figs || !unit.figs[m[1]]) problems.push(`{{html:${m[1]}}} has no entry in unit.figs`); } });
if (unit.figs) Object.entries(unit.figs).forEach(([id, h]) => { if (typeof h !== "string" || !h.trim().startsWith("<")) problems.push(`unit.figs.${id} is not an HTML string`); });

// append-only check against git HEAD
let old = null;
try {
  const src = execSync(`git show HEAD:${rel}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  const tmp = path.resolve(`scripts/.check-unit-old-${course}-${nn}.mjs`);
  fs.writeFileSync(tmp, src); old = (await import(pathToFileURL(tmp).href + "?t=" + Date.now())).default; fs.unlinkSync(tmp);
} catch { notes.push("no committed version (new unit)"); }
if (old) {
  // null = retired on purpose (keeps later positions); only a shortened array is a real removal
  old.questions.forEach((q, i) => { const n = unit.questions[i];
    if (!q || n === null) return;
    if (!n) problems.push(`question ${i + 1} removed`);
    else { if (n[1] !== q[1]) problems.push(`question ${i + 1} stem changed`);
      if (JSON.stringify(n[2]) !== JSON.stringify(q[2])) problems.push(`question ${i + 1} choices changed`); } });
  old.cards.forEach((c, i) => { const n = unit.cards[i];
    if (!c || n === null) return;
    if (!n) problems.push(`card ${i + 1} removed`); else if (n[0] !== c[0]) problems.push(`card ${i + 1} term changed`);
    else if (c[3] && !n[3]) problems.push(`card ${i + 1} example (4th element) dropped`); else if (c[3] && n[3] !== c[3]) notes.push(`card ${i + 1} example text edited (fine if it fixes an error)`); });
  { const ed = []; old.cards.forEach((c, i) => { const n = unit.cards[i]; if (n && c && c[2] && n[2] !== c[2]) ed.push(i + 1); });
    if (ed.length) notes.push(`card notes edited (check each still belongs to its own card): ${ed.join(", ")}`);
    const shifted = old.cards.filter((c, i) => c && c[2] && unit.cards[i + 1] && unit.cards[i + 1][2] === c[2]).length;
    if (shifted >= 2) problems.push(`${shifted} card notes appear shifted to the next card`); 
    const mshift = old.cards.filter((c, i) => c && unit.cards[i + 1] && unit.cards[i + 1][1] === c[1] && unit.cards[i] && unit.cards[i][1] !== c[1]).length;
    if (mshift >= 2) problems.push(`${mshift} card meanings appear shifted to the next card`); }
  const oldIds = old.sections.map((s) => s.id), newIds = unit.sections.map((s) => s.id);
  oldIds.forEach((id) => { if (!newIds.includes(id)) problems.push(`section ${id} removed`); });
  notes.push(`questions ${old.questions.length} -> ${unit.questions.length}; cards ${old.cards.length} -> ${unit.cards.length}; sections ${oldIds.length} -> ${newIds.length}`);
}
// quality
const stems = new Set(); let longest = 0;
unit.questions.forEach((q, i) => {
  if (q === null) return;
  const [topic, stem, ch, ex] = q;
  if (!topic || !stem || !Array.isArray(ch) || ch.length !== 4 || !ex) problems.push(`question ${i + 1} malformed`);
  if (stems.has(stem)) problems.push(`question ${i + 1} duplicate stem`); stems.add(stem);
  if (/\b(choice|option|answer)\s*\(?[A-D]\)?\b|(?<![A-Za-z])\([A-D]\)/.test(ex)) problems.push(`question ${i + 1} explanation refers to a letter`);
  if (ex.length < 50) problems.push(`question ${i + 1} explanation too short`);
  if (Array.isArray(ch)) {
    const norm = ch.map((c) => String(c).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").replace(/[.\s]+$/, "").trim());
    if (new Set(norm).size !== norm.length) problems.push(`question ${i + 1} has two identical choices`);
    if (/\b(first|second|third|fourth|last|final|top|bottom) (choice|option|answer|setup|pairing|statement|value|expression|listed)s?\b/i.test(ex)) problems.push(`question ${i + 1} explanation refers to a choice by position`);
  }
  const L = ch.map((c) => c.replace(/<[^>]+>|\{\{[^}]+\}\}/g, "").length);
  if (L[0] > Math.max(...L.slice(1))) longest++;
});
const liveQ = unit.questions.filter(Boolean).length;
const share = liveQ ? longest / liveQ : 0;
if (share > 0.3) problems.push(`correct answer strictly longest in ${(share * 100).toFixed(0)}% of questions (keep under 30%)`);
unit.cards.forEach((c, i) => { if (c === null) return; if (!c[0] || !c[1]) problems.push(`card ${i + 1} malformed`); });
// build + preview
try {
  const C = buildCourseContent({ orgchem1: "Organic Chemistry 1", orgchem2: "Organic Chemistry 2", bio115: "Principles of Biology", bio117: "Introductory Physiology", chem115: "Fundamentals of Chemistry 1", chem116: "Fundamentals of Chemistry 2" }[course] || course, [unit], structs);
  const html = C.STUDY_CONTENT[unit.id];
  if (/structure missing/.test(html)) problems.push("study HTML has a missing structure");
  if (outDir) {
    const tpl = fs.readFileSync("src/hubs/college/CourseHubTemplate.jsx", "utf8");
    const extra = tpl.slice(tpl.indexOf("const EXTRA_CSS = `") + 19, tpl.indexOf("`;", tpl.indexOf("const EXTRA_CSS = `"))).replace(/\\\\/g, "\\");
    const colors = { sage: "#002855", sageDeep: "#001B3A", sagePale: "#E8EEF6", sagePill: "#C9D6E8", sky: "#3E7CB1", skyPale: "#EAF2F9", violet: "#6B4FA0", violetPale: "#F1ECF8" };
    fs.mkdirSync(outDir, { recursive: true });
    const out = path.join(outDir, `${course}-unit${nn}.html`);
    // questions that carry a picture or walkthrough, rendered so they can be screenshotted
    const qv = unit.questions.map((q, i) => [i, q]).filter(([, q]) => q && /\{\{(html|fig|svg|mol|rxn):/.test(q[1] + q[3]));
    const qHtml = qv.length ? `<h2>Questions with visuals (preview only)</h2>` + qv.map(([i, q]) => `<div style="border:1px solid #ddd;border-radius:12px;padding:12px;margin:14px 0"><b>Q${i + 1}.</b> ${expandStructs(q[1], C.STRUCTS)}<ol type="a">${q[2].map((c) => `<li>${expandStructs(c, C.STRUCTS)}</li>`).join("")}</ol><div style="white-space:pre-line;background:#f6f8fc;padding:8px;border-radius:8px">${expandStructs(q[3], C.STRUCTS)}</div></div>`).join("") : "";
    fs.writeFileSync(out, `<!doctype html><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Manrope:wght@600;800&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet"><style>${getEngineCSS(colors)}${extra} body{max-width:900px;margin:0 auto;padding:20px;font-family:Nunito,sans-serif;background:#fffdf8} details{display:block} details>.sol-content,details .a-content{display:block}</style><div data-study-pane>${html.replace(/<details/g, "<details open")}${qHtml}</div>`);
    notes.push(`preview: ${out}`);
  }
} catch (e) { problems.push(`build failed: ${e.message}`); }
console.log(`${course} unit ${nn}: ${unit.sections.length} sections, ${unit.questions.filter(Boolean).length} questions, ${unit.cards.filter(Boolean).length} cards, ${Object.keys(structs).length} structures`);
notes.forEach((n) => console.log("  - " + n));
console.log(problems.length ? `${problems.length} PROBLEMS:\n` + problems.map((p) => "  ! " + p).join("\n") : "OK: no problems");
