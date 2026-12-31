// Checks the Reading and Writing half of the practice tests: the official mix and order, balanced letters, clean text, no repeats,
// and that the right answer isn't usually the longest one. Run: node --import ./scripts/ext-hook.mjs scripts/check-sat-reading.mjs 1 2
const want = { words: 4, purpose: 2, cross: 1, ideas: 2, evidence: 2, data: 1, infer: 2, bound: 4, form: 3, trans: 3, synth: 3 }, order = Object.keys(want), short = ["words", "bound", "form", "trans"];
const seen = new Map(); let bad = 0; const B = (...a) => { bad++; console.log("PROBLEM", ...a); };
const start = (q) => q.p.replace(/^While researching.*\n- /, "").replace(/^\*\*Text 1\*\*\n|^The following text is from .*\n/, "").slice(0, 38);
for (const n of process.argv.slice(2)) for (const [mod, qs] of Object.entries((await import(`../src/hubs/sat/tests/rw${n}.js`)).default)) {
  const kind = (t) => ({ commas: "bound", colons: "bound", tense: "form", verbform: "form", pronouns: "form", apos: "form", modifiers: "form" })[t] || t, count = {}, letters = [0, 0, 0, 0], long = [];
  for (const q of qs) {
    count[kind(q.type)] = (count[kind(q.type)] || 0) + 1; letters[q.ans]++;
    for (const k of [q.id, start(q)]) { if (seen.has(k)) B("repeat", q.id, seen.get(k)); seen.set(k, q.id); }
    if (new Set(q.ch).size !== 4 || q.ch.some((c) => !c)) B("choices", q.id); if (!q.q) B("no question", q.id);
    if (["infer", ...short].includes(kind(q.type)) !== /______/.test(q.p) && !["evidence", "data"].includes(q.type)) B("blank", q.id);
    if ([q.p, ...q.ch, ...q.ex].some((s) => /undefined|--| - |  |[a-z]"/.test(s.replace(/^- /gm, "")))) B("text", q.id);
    if (/\b(first|second|third|fourth|last)( two)? (choice|quotation|option|answer)s?\b/i.test([].concat(q.ex).join(" "))) B("explanation depends on the order of the choices", q.id);
    if (q.p.split("<<").length !== q.p.split(">>").length || (q.type === "purpose" && /underlined/.test(q.q) !== /<</.test(q.p))) B("underline", q.id);
    if (q.p.split("**").length % 2 === 0 || q.ex.some((e) => e.split("**").length % 2 === 0)) B("bold", q.id);
    if (q.type === "data" && !q.fig) B("figure", q.id); if (q.fig && !q.q.includes(q.fig.kind === "table" ? "table" : "graph")) B("figure name", q.id);
    if (q.p.split(/\s+/).length > 155) B("too long", q.id); if (q.ch.some((c, i) => i !== q.ans && q.ex.join(" ").includes(`Choice ${"ABCD"[i]}`))) B("letter in the explanation", q.id);
    if (!short.includes(kind(q.type)) && q.ch.every((c, i) => i === q.ans || c.length * 1.08 < q.ch[q.ans].length)) long.push(q.id);
  }
  if (qs.some((q, i) => i && order.indexOf(kind(q.type)) < order.indexOf(kind(qs[i - 1].type)))) B("order", n, mod); if (order.some((t) => count[t] !== want[t])) B("mix", n, mod, count);
  if (long.length > 4) B("right answer clearly longest too often", n, mod, long.join(" "));
  console.log(`test ${n} ${mod}: letters ${letters.join("/")}, right answer clearly longest ${long.length} of 13 ${long.join(" ")}`);
}
console.log("problems:", bad); process.exitCode = bad ? 1 : 0;
