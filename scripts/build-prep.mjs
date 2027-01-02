// College Prep previews: copies the pictures each unit uses out of the full courses, writes the unit list, and checks every unit.
// Run after editing anything in src/hubs/college/prep/units:   node --import ./scripts/ext-hook.mjs scripts/build-prep.mjs
// Organic units (o = CHEM 233, r = CHEM 234) draw their own pictures: "@sn2" is a spec in scripts/prep-figs/o.mjs or r.mjs, and {{SMILES}} anywhere in the text is a small molecule.
// Every mechanism is tested: applying its arrows to one step must give exactly the next step.
// A photo from the full course is "p:<figure id>" (src/hubs/college/figures.js); its credit line is added here.
// A picture id is "section.block" in the matching full unit ("3.1"), or "b05:3.2" for a picture from another unit.
import fs from "node:fs";
import katex from "katex";
import { expandStructs, figCredit } from "../src/hubs/college/builders.js";
import { FIGS } from "../src/hubs/college/figures.js";
import { chem, macros } from "../src/hubs/college/prep/chem.js";
import { checkMech, drawFig, inline } from "./lib/orgo-figs.mjs";
import { bank, canon, check as checkBank } from "./prep-figs/bank.mjs";
const P = new URL("../src/hubs/college/prep/", import.meta.url), C = { c: "chem115", b: "bio115", a: "bio117", d: "chem116", o: "orgchem1", r: "orgchem2", p: "phys101", q: "phys102", s: "physiology" }, full = {}, st = {};
const load = async (k) => (full[k] ||= (await import(`../src/hubs/college/${C[k[0]]}/unit${k.slice(1)}.js`)).default);
const own = {}; for (const k of ["o", "r"]) own[k] = (await import(`./prep-figs/${k}.mjs`)).default;
st.a = {}; st.d = {}; st.p = {}; st.q = {}; for (const k of ["c", "b", "s"]) st[k] = (await import(`../src/hubs/college/${C[k]}/structures.generated.js`)).default;
fs.writeFileSync(new URL("bank.generated.js", P), "// Made by scripts/build-prep.mjs from scripts/prep-figs/bank.mjs. Do not edit.\nexport default " + JSON.stringify(bank()) + ";\n");
const { GYM } = await import("../src/hubs/college/prep/gym.js"), usedOwn = new Set();
let bad = 0, nd = 0, ndq = 0, nq = 0, nw = 0, longest = 0; const no = (m) => { bad++; console.log("PROBLEM", m); }, list = [];
checkBank().forEach(no);
fs.mkdirSync(new URL("figs/", P), { recursive: true });
for (const f of fs.readdirSync(new URL("units/", P)).filter((x) => /^[abcdopqrs]\d\d\.js$/.test(x)).sort((a, b) => ("cbadorpqs".indexOf(a[0]) - "cbadorpqs".indexOf(b[0]) || a.localeCompare(b)))) {
  const key = f.slice(0, 3), id = key[0] + Number(key.slice(1)), u = { ...(await import(new URL("units/" + f, P))).default }, figs = {}, src = await load(key), used = [u.fig, u.draw?.fig, ...u.ideas.flatMap((x) => [x.fig?.[0], x.fig2?.[0]])].filter(Boolean);
  const df = new URL("drills/" + f, P); if (fs.existsSync(df)) { u.drills = (await import(df)).default; used.push(...u.drills.map((x) => x.fig?.[0]).filter(Boolean)); const ats = u.drills.map((x) => x.at).filter((x) => x !== undefined); if (ats.length && (ats.length !== u.drills.length || new Set(ats).size !== ats.length || u.drills.some((x) => !x.g))) no(`${id}: every lesson needs its own place (at) and a group (g)`); }
  for (const x of new Set(used)) {
    if (x[0] === "@") { const f = own[key[0]][x.slice(1)]; if (!f) { no(`${id}: no picture ${x}`); continue; } usedOwn.add(key[0] + x); if (f.mech) checkMech(x, f).forEach((m) => no(`${id}: ${m}`)); try { figs[x] = drawFig(x, f); } catch (e) { no(`${id}: ${x}: ${e.message}`); } continue; }
    if (x.startsWith("p:")) { const f = FIGS[x.slice(2)]; if (!f) { no(`${id}: no photo ${x}`); continue; } figs[x] = `<img src="${f.src}" alt="${f.alt.replace(/"/g, "&quot;")}" loading="lazy" /><p class="cp-credit">${figCredit(f)}</p>`; continue; }
    const [k, sb] = x.includes(":") ? x.split(":") : [key, x], [s, b] = sb.split(".").map(Number), b0 = (await load(k)).sections[s]?.blocks[b], h0 = b0?.html || (b0?.svg && st[k[0]][`svg:${b0.svg}`]), h = h0 && expandStructs(h0, st[k[0]]), m = h && /<svg[\s\S]*<\/svg>/.exec(h);
    if (!m) { no(`${id}: no picture ${x}`); continue; }
    if (/figure missing|structure missing/.test(m[0])) no(`${id}: picture ${x} has a missing part`);
    const tag = `${key}_${x.replace(/\W/g, "_")}_`; figs[x] = m[0].replace(/\bid="([^"]+)"/g, `id="${tag}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${tag}$1)`).replace(/href="#([^"]+)"/g, `href="#${tag}$1"`);
  }
  for (const [, m] of JSON.stringify(u).matchAll(/\{\{(.+?)\}\}/g)) { const sm = JSON.parse(`"${m}"`); try { figs["m:" + sm] ||= inline(sm); } catch (e) { no(`${id}: bad molecule ${sm}`); } }
  fs.writeFileSync(new URL("figs/" + f, P), "// Made by scripts/build-prep.mjs from the full course. Do not edit.\nexport default " + JSON.stringify(figs) + ";\n");
  // ---- checks
  if (u.n !== Number(key.slice(1))) no(`${id}: number`); if (u.name !== src.name && !u.renamed) no(`${id}: name "${u.name}" is not "${src.name}"`);
  if (!(u.ideas.length >= 3 && u.ideas.length <= 6)) no(`${id}: ${u.ideas.length} ideas`); if (u.words.length < 16) no(`${id}: only ${u.words.length} words`); if (new Set(u.words.map((w) => w[0])).size !== u.words.length) no(`${id}: a word is listed twice`);
  if (!u.q || !u.open?.length || !u.story?.length || !u.lie || !u.teach || !u.draw) no(`${id}: a part is missing`); if (!(u.lie?.bad >= 0 && u.lie.bad < u.lie.lines.length)) no(`${id}: lie`);
  for (const g of u.gym || []) if (!GYM[g]) no(`${id}: gym ${g}`); for (const [w] of u.words) if (/\./.test(w)) no(`${id}: a word can't contain a period: ${w}`);
  if (!(u.teach?.keys.length >= 5)) no(`${id}: teach keys`); else for (const k of u.teach.keys) if (!k.slice(1).concat(k[0]).some((w) => u.teach.model.toLowerCase().includes(w.toLowerCase()))) no(`${id}: the model answer never says "${k[0]}"`);
  const stems = new Set();
  u.ideas.forEach((x, i) => { if (!x.t || !x.p?.length || !x.ask || !x.ans) no(`${id}.${i}: a part is missing`); if (x.qs.length < 4) no(`${id}.${i}: only ${x.qs.length} questions`);
    x.qs.forEach((q, k) => { nq++; const [s, ch, why] = q, w = `${id}.${i}.${k}`; if (ch?.length !== 4 || new Set(ch).size !== 4) no(`${w}: choices`); if (!why || why.length < 20) no(`${w}: explanation`); if (stems.has(s)) no(`${w}: same question twice`); stems.add(s); if (/choice [A-D]\b|\b(first|last|second) choice|above|below/i.test(why) && /choice/i.test(why)) no(`${w}: explanation points at a position`); const L = ch.map((c) => c.length); if (L[0] > 1.25 * Math.max(...L.slice(1)) && L[0] > 24) { longest++; if (process.argv[2] === "-v") console.log("  long right answer", w); } }); });
  for (const [i, x] of (u.drills || []).entries()) { const at = `${id}.d${i}`; if (!x.t || !x.p?.length || !(x.moves?.length >= 3) || !x.ex?.s?.length || !x.ex.a || !x.oops) no(`${at}: a part is missing`); if (x.gym && !(GYM[x.gym]?.c === key[0])) no(`${at}: gym ${x.gym}`); if (x.qs.length < 4) no(`${at}: only ${x.qs.length} problems`); nd++; for (const p of x.pencil || []) if (p.length !== 3 || p.some((t) => !t)) no(`${at}: pencil problem`);
    if (x.qs.some((q) => q[3] && !(Array.isArray(q[3]) && q[3].length))) no(`${at}: hints`);
    x.qs.forEach((q, k) => { ndq++; const [s, ch, why] = q, w = `${at}.${k}`; if (ch?.length !== 4 || new Set(ch).size !== 4) no(`${w}: choices`); const ms = ch.map((c) => /^\{\{(.+)\}\}$/.exec(c)?.[1]); if (ms.every(Boolean) && new Set(ms.map(canon)).size !== 4) no(`${w}: two choices are the same molecule`); if (!why || why.length < 20) no(`${w}: explanation`); if (stems.has(s)) no(`${w}: same question twice`); stems.add(s); if (/choice [A-D]\b|\b(first|last|second) choice/i.test(why)) no(`${w}: explanation points at a position`); const L = ch.map((c) => c.length); if (L[0] > 1.25 * Math.max(...L.slice(1)) && L[0] > 24) longest++; }); }
  nw += u.words.length;
  (function walk(o, at) { if (typeof o === "string") { o = o.replace(/\{\{.+?\}\}/g, "MOL"); if ((o.split("~").length - 1) % 2 || (o.split("**").length - 1) % 2 || (o.split("`").length - 1) % 2) no(`${id} ${at}: unclosed mark in "${o.slice(0, 80)}"`); if (/undefined|[A-Za-z)]\d(?!\d*(′|\.|,|$|\s|-|\)))/.test("") || /—/.test(o)) no(`${id} ${at}: dash in "${o.slice(0, 60)}"`); if (/\u0007|\u0008|\u000b|\u000c/.test(o) || /\t/.test(o)) no(`${id} ${at}: a backslash was lost in "${o.slice(0, 60)}"`); o.split(/`[^`]*`/).join("").split("~").forEach((p, i) => { if (i % 2) try { katex.renderToString(p, { strict: "ignore", macros: macros() }); } catch (e) { no(`${id} ${at}: ${p} ${e.message.slice(0, 80)}`); } }); for (const [, c] of o.matchAll(/`([^`]*)`/g)) chem(c); const plain = o.replace(/`[^`]*`|~[^~]*~/g, ""); const mm = /\b(H2O|CO2|O2|N2|NH3|CH4|H2|NADPH2|FADH2|Na\+|K\+|Cl-|Ca2\+|H\+|NAD\+|NADP\+)(?![\w])/.exec(plain); if (mm) no(`${id} ${at}: formula without backticks: ${mm[0]} in "${o.slice(0, 70)}"`); } else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) walk(v, at ? at + "." + k : k); })(u, "");
  list.push({ id, n: u.n, name: u.name, q: u.q, ideas: u.ideas.map((x) => x.t.replace(/[*~`]/g, "")) });
}
for (const [id, g] of Object.entries(GYM)) if (list.some((u) => u.id === g.c + g.u)) { const u = (await import(new URL(`units/${g.c}${String(g.u).padStart(2, "0")}.js`, P))).default; if (!u.gym?.includes(id)) no(`gym skill ${id} is not linked from ${g.c}${g.u}`); }
for (const k of ["o", "r"]) for (const x of Object.keys(own[k])) if (!usedOwn.has(k + "@" + x)) console.log(`  unused picture ${k}: ${x}`);
fs.writeFileSync(new URL("index.generated.js", P), "// Made by scripts/build-prep.mjs. Do not edit.\nexport const UNITS = " + JSON.stringify(list, null, 1) + ";\n");
console.log(`${list.length} units, ${nq} questions (right answer clearly longest in ${longest}), ${nw} words, ${nd} tutor skills with ${ndq} problems, ${bad} problems found`); process.exit(bad ? 1 : 0);
