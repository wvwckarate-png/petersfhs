// Can every wrong choice's line be found, so it can be bold when a student picks it?  node --import ./scripts/ext-hook.mjs scripts/check-explanations.mjs
import { parts } from "../src/hubs/shared/explain.js";
const FULL = ["physics1/content.js", "physics1/exams.js", "physics2/content.js", "physics2/exams.js", "biology/content.js", "biology/exams.js", "chemistry/content.js", "chemistry/exams.js", "apush/content.js", "government/content.js"], PART = ["apes/content.js", "englang/content.js", "aplit/content.js"];
let bad = 0;
for (const f of [...FULL, ...PART]) {
  const m = await import(`../src/hubs/${f}`), seen = new Set(), qs = [];
  const dig = (x) => { if (!x || typeof x !== "object" || seen.has(x)) return; seen.add(x); if (Array.isArray(x.choices) && typeof x.explanation === "string") qs.push(x); else Object.values(x).forEach(dig); }; dig({ ...m });
  let ok = 0; const out = [];
  for (const q of qs) {
    const p = parts(q.explanation, q.correct), right = [q.correct].flat(), why = [];
    if (p.map((x) => x.text).join("").replace(/\s/g, "") !== q.explanation.replace(/\s/g, "")) why.push("text lost");
    q.choices.forEach((_, i) => { const L = "ABCDE"[i], hit = p.filter((x) => x.letters.includes(L)); if (right.includes(i) ? hit.length : hit.length !== 1) why.push(`${L}${right.includes(i) ? " (correct)" : ""} x${hit.length}`); });
    for (const x of p) for (const t of ["sub", "sup", "b", "i", "em", "strong"]) if (x.text.split(`<${t}>`).length !== x.text.split(`</${t}>`).length) why.push("tag cut " + t);
    for (const x of p) if (x.letters.length && [...x.text.matchAll(/\(([A-E])\) is (?:wrong|incorrect)/g)].some((y) => !x.letters.includes(y[1]))) why.push("two choices in one part");
    if (why.length) out.push([q.id, why.join(", "), q.explanation]); else ok++;
  }
  if (FULL.includes(f)) bad += out.length;
  console.log(f, `${ok} of ${qs.length}`, FULL.includes(f) ? "" : "(others have no line for each choice)"); if (FULL.includes(f)) out.slice(0, 12).forEach((o) => console.log("  ", o[0], "|", o[1], "|", o[2].slice(-500)));
}
console.log("bad", bad); process.exit(bad ? 1 : 0);
