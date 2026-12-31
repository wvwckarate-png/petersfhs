// Checks the Reading and Writing course pools (types1/2.js + more1/2.js): ids in order, four different choices, blanks, clean text, no repeated
// passages (also against the practice tests), and how often the right answer is clearly the longest. Run: node --import ./scripts/ext-hook.mjs scripts/check-sat-pools.mjs
import { TYPES } from "../src/hubs/sat/rw/types.js";
const short = ["words", "trans", "bound", "commas", "colons", "form", "tense", "verbform", "pronouns", "apos", "modifiers"], seen = new Map(), ids = new Set(); let bad = 0, n = 0; const B = (...a) => { bad++; console.log("PROBLEM", ...a); };
const key = (q) => q.p.replace(/^While researching.*\n- /, "").replace(/^\*\*Text 1\*\*\n|^The following text is from .*\n/, "").slice(0, 38);
for (let k = 1; k <= 6; k++) for (const qs of Object.values((await import(`../src/hubs/sat/tests/rw${k}.js`)).default)) for (const q of qs) seen.set(key(q), q.id);
for (const t of TYPES) {
  let long = 0;
  t.T.forEach((q, i) => { if (!q) return; n++; const all = [q.p, q.q, ...q.ch, ...q.ex];
    if (q.type !== t.id || ids.has(q.id)) B("id", q.id); ids.add(q.id); if (seen.has(key(q))) B("repeat", q.id, seen.get(key(q))); seen.set(key(q), q.id);
    if (new Set(q.ch).size !== 4 || q.ch.some((c) => !c)) B("choices", q.id); if (q.ex.join("").length < 25) B("explanation", q.id);
    if (["infer", ...short].includes(t.id) && !/______/.test(q.p)) B("blank", q.id);
    if (all.some((s) => /undefined|--|—\s| - |  |"|[a-z]'[A-Z]/.test(s.replace(/^- /gm, "")) || s.split("**").length % 2 === 0)) B("text", q.id);
    if (/\b(first|second|third|fourth|last)( two)? (choice|quotation|option|answer)s?\b/i.test([].concat(q.ex).join(" "))) B("explanation depends on the order of the choices", q.id);
    if (q.p.split("<<").length !== q.p.split(">>").length || (/underlined/.test(q.q) !== /<</.test(q.p))) B("underline", q.id);
    if (t.id === "data" && (!q.fig || !q.q.includes(q.fig.kind === "table" ? "table" : "graph"))) B("figure", q.id);
    if (q.p.split(/\s+/).length > 155) B("too long", q.id);
    if (!short.includes(t.id) && q.ch.every((c, j) => !j || c.length * 1.08 < q.ch[0].length)) long++;
  });
  console.log(t.id, t.T.length, short.includes(t.id) ? "" : `right answer clearly longest ${long}`);
}
console.log(n, "questions, problems:", bad); process.exitCode = bad ? 1 : 0;
