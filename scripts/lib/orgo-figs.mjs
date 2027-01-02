// Pictures for the organic chemistry previews: mechanisms with curved arrows, molecule cards, reaction maps, decision charts and tables.
// Used only by scripts/build-prep.mjs (specs live in scripts/prep-figs/o.mjs and r.mjs); the browser gets finished SVG.
//   { mech: [{ t, n, m: [SMILES | { s, r: [a, b, degrees], fx, fy, dx, dy, gap }], a: [arrows], skip }], cols }
//        atoms are named by map number ([OH-:1]). Arrows: "1>2" lone pair on 1 makes a bond to 2 · "2-3>3" bond becomes a lone pair on 3 · "1-2>3" the bond's electrons, held by 2, make a bond to 3
//        "1-2>2-3" the bond slides over · "1>1-2" lone pair becomes a pi bond · "r..." one-electron arrow · a trailing +20 or -20 sets which side it bows to.
//        checkMech() applies the arrows of each panel and compares the result with the next panel, atom by atom.
//        tag: { 2: "3 H" } writes a label beside atom 2. v: "y" or "n" shows a check or a cross in place of the step number.
//   { grid: [[SMILES | "svg:..." | "rxn:...", title, note]], cols }   { menu: SMILES, name, rows: [[reagents, SMILES, note]] }
//   { flow: [[question, answer if yes, color?, "yes" label?]], end: [text, color?] }   { table: [headers], rows: [[cell | "m:SMILES"]], w: [column shares] }
import OCL from "openchemlib";
import { handSvg } from "./handdrawn.mjs";
import { molSvgParts, rxnSvg } from "./structures.mjs";

const W = 760, NAVY = "#002855", INK = "#26313F", GREY = "#46536A", RED = "#C2183F", F = "font-family=\"Nunito, sans-serif\"";
const PAL = { blue: ["#E8F0FA", "#1F5FA8"], green: ["#E9F6EE", "#1E6B41"], gold: ["#FFF3CC", "#7A5A00"], red: ["#FDEEE6", "#A33A08"], purple: ["#F1EBFB", "#5B3FA0"], grey: ["#F3F5F9", "#46536A"] };
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), n1 = (x) => Math.round(x * 10) / 10;
const rich = (t) => esc(t).split("**").map((p, i) => (i % 2 ? `<tspan font-weight="800">${p}</tspan>` : p)).join("");
const wide = (t, s) => [...String(t).replace(/\*\*/g, "")].reduce((w, c) => w + (/[A-Z₀-₉⁺⁻mwMW]/.test(c) ? 0.64 : /[ilj.,:;|' ]/.test(c) ? 0.3 : 0.53), 0) * s;
const wrap = (t, w, s) => { const out = []; for (const par of String(t).split("\n")) { let l = ""; for (const x of par.split(" ")) { if (l && wide(l + " " + x, s) > w) { out.push(l); l = x; } else l = l ? l + " " + x : x; } out.push(l); } let open = false; return out.map((l) => { const k = l.split("**").length - 1, r = (open ? "**" : "") + l; if (k % 2) open = !open; return open ? r + "**" : r; }); };
const text = (x, y, t, { s = 14, c = INK, a = "start", b = 400 } = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-size="${s}" fill="${c}" text-anchor="${a}" font-weight="${b}" ${F}>${rich(t)}</text>`;
const para = (x, y, t, w, o = {}) => { const s = o.s || 14, l = wrap(t, w, s); return [l.map((p, i) => text(x, y + i * s * 1.32, p, o)).join(""), l.length * s * 1.32]; };
const box = (x, y, w, h, [bg, bd] = ["#fff", "#C9D6E8"], r = 12) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" fill="${bg}" stroke="${bd}" stroke-width="1.3"/>`;
const svg = (h, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}" width="${W}" height="${Math.ceil(h)}" viewBox="0 0 ${W} ${Math.ceil(h)}">${body}</svg>`;
const head = (x1, y1, dx, dy, c, s = 8, half) => { const l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, bx = x1 - ux * s, by = y1 - uy * s, p = [[x1, y1], [bx - uy * s * 0.5, by + ux * s * 0.5], half ? [bx, by] : [bx + uy * s * 0.5, by - ux * s * 0.5]]; return `<polygon points="${p.map((q) => q.map(n1).join(",")).join(" ")}" fill="${c}"/>`; };

// ---- mechanisms
const parseA = (a) => { const m = /^(r?)(\d+)(?:-(\d+))?>(\d+)(?:-(\d+))?([+-]\d+)?$/.exec(a); if (!m) throw new Error("bad arrow " + a); return { one: !!m[1], a: +m[2], b: m[3] && +m[3], c: +m[4], d: m[5] && +m[5], bend: m[6] && +m[6] }; };
// The parser drops explicit hydrogens, so a numbered H travels as astatine and gets its own letter back when drawn.
const spec = (m) => { const x = typeof m === "string" ? { s: m } : { ...m }; x.s = x.s.replace(/\[H([+-]?:\d+)\]/g, "[At$1]"); return x; };
/** Atoms (by map number) with charge and total hydrogens, and bonds with orders. */
export function graph(panel) {
  const at = {}, bo = {};
  for (const x of panel.m) { const mol = OCL.Molecule.fromSmiles(spec(x).s); mol.ensureHelperArrays(OCL.Molecule.cHelperNeighbours);
    for (let i = 0; i < mol.getAllAtoms(); i++) { const k = mol.getAtomMapNo(i); if (!k) continue; if (at[k]) throw new Error("map number used twice: " + k); at[k] = { q: mol.getAtomCharge(i), h: mol.getImplicitHydrogens(i) + [...Array(mol.getAllConnAtoms(i)).keys()].filter((j) => mol.getAtomicNo(mol.getConnAtom(i, j)) === 1 && !mol.getAtomMapNo(mol.getConnAtom(i, j))).length, e: mol.getAtomLabel(i).replace("At", "H") }; }
    for (let i = 0; i < mol.getAllBonds(); i++) { const a = mol.getAtomMapNo(mol.getBondAtom(0, i)), b = mol.getAtomMapNo(mol.getBondAtom(1, i)); if (a && b) bo[[a, b].sort((p, q) => p - q).join("-")] = mol.getBondOrder(i); } }
  return { at, bo };
}
export function checkMech(name, f) {
  const bad = [];
  f.mech.forEach((p, i) => {
    const nx = f.mech[i + 1], g = graph(p); for (const x of p.a || []) { const r = parseA(x); for (const k of [r.a, r.b, r.c, r.d]) if (k && !g.at[k]) bad.push(`${name} step ${i + 1}: no atom ${k}`); if (r.b && !g.bo[[r.a, r.b].sort((s, t) => s - t).join("-")]) bad.push(`${name} step ${i + 1}: no bond ${r.a}-${r.b}`); }
    if (bad.length || !nx || p.skip || !p.a?.length || p.a.some((x) => x[0] === "r")) return;
    const add = (a, b, d) => { const k = [a, b].sort((s, t) => s - t).join("-"); g.bo[k] = (g.bo[k] || 0) + d; };
    for (const x of p.a) { const { a, b, c, d } = parseA(x);
      if (!b) { const to = d ? (c === a ? d : c) : c; add(a, to, 1); g.at[a].q++; g.at[to].q--; }
      else { add(a, b, -1); const to = d ? (c === b ? d : d === b ? c : 0) : c; if (!to) { bad.push(`${name} step ${i + 1}: arrow ${x}: name the shared atom second`); continue; } if (to === a || to === b) { g.at[to].q--; g.at[to === a ? b : a].q++; } else { add(b, to, 1); g.at[a].q++; g.at[to].q--; } } }
    const h = graph(nx);
    for (const k of Object.keys(h.at)) { const u = g.at[k], v = h.at[k]; if (!u) { if (!nx.adds?.includes(+k)) bad.push(`${name} step ${i + 2}: atom ${k} appears from nowhere`); continue; } if (u.e !== v.e) bad.push(`${name} step ${i + 2}: atom ${k} changes from ${u.e} to ${v.e}`); if (u.q !== v.q) bad.push(`${name} step ${i + 2}: atom ${k} (${v.e}) should have charge ${u.q}, drawn ${v.q}`); if (u.h !== v.h) bad.push(`${name} step ${i + 2}: atom ${k} (${v.e}) had ${u.h} H, now ${v.h}`); }
    for (const k of new Set([...Object.keys(g.bo), ...Object.keys(h.bo)])) { const [a, b] = k.split("-"); if (h.at[a] && h.at[b] && g.at[a] && g.at[b] && (g.bo[k] || 0) !== (h.bo[k] || 0)) bad.push(`${name} step ${i + 2}: bond ${k} should have order ${g.bo[k] || 0}, drawn ${h.bo[k] || 0}`); }
    if (!nx.drops) for (const k of Object.keys(g.at)) if (!h.at[k]) bad.push(`${name} step ${i + 2}: atom ${k} (${g.at[k].e}) vanished (add drops: true if it is meant to be left out)`);
  });
  return bad;
}
const Z = 1.6; // drawing scale: a 24 px bond becomes about 38 px
function place(panel, prev) {
  const list = panel.m.map(spec), mol = OCL.Molecule.fromSmiles(list.map((x) => x.s).join(".")); mol.ensureHelperArrays(OCL.Molecule.cHelperCIP); mol.inventCoordinates?.(); mol.ensureHelperArrays(OCL.Molecule.cHelperCIP);
  const N = mol.getAllAtoms(), id = {}, adj = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) if (mol.getAtomMapNo(i)) id[mol.getAtomMapNo(i)] = i;
  for (let i = 0; i < mol.getAllBonds(); i++) { const a = mol.getBondAtom(0, i), b = mol.getBondAtom(1, i); adj[a].push(b); adj[b].push(a); }
  const avg = mol.getAllBonds() ? mol.getAverageBondLength() : 1; let x0 = 0; const boxes = [], tails = []; // tails: hydrogens to write beside a carbon that is spelled out (lab: { 2: "H₃" })
  for (const x of list) {
    const first = /:(\d+)\]/.exec(x.s); if (!first) throw new Error("every molecule in a mechanism needs a numbered atom: " + x.s);
    const seen = new Set([id[first[1]]]), st = [...seen]; while (st.length) for (const b of adj[st.pop()]) if (!seen.has(b)) { seen.add(b); st.push(b); }
    let P = [...seen].map((i) => [i, mol.getAtomX(i) / avg, mol.getAtomY(i) / avg]);
    if (x.r) { const [a, b, deg] = x.r, A = P.find((p) => p[0] === id[a]), B = P.find((p) => p[0] === id[b]), th = (-deg * Math.PI) / 180 - Math.atan2(B[2] - A[2], B[1] - A[1]), c = Math.cos(th), s = Math.sin(th); P = P.map(([i, u, v]) => [i, u * c - v * s, u * s + v * c]); }
    if (x.fx) P = P.map(([i, u, v]) => [i, -u, v]); if (x.fy) P = P.map(([i, u, v]) => [i, u, -v]);
    const xs = P.map((p) => p[1]), ys = P.map((p) => p[2]), l = Math.min(...xs), r = Math.max(...xs), t = Math.min(...ys), b = Math.max(...ys), gap = x.gap ?? 1.7;
    if (boxes.length) x0 += gap; const ox = x0 - l + (x.dx || 0), oy = -(t + b) / 2 + (x.dy || 0);
    for (const [i, u, v] of P) { mol.setAtomX(i, u + ox); mol.setAtomY(i, v + oy); } x0 += r - l; boxes.push(1);
  }
  for (const x of list) { const ks = [...x.s.matchAll(/:(\d+)\]/g)].map((m) => +m[1]), lab = { ...x.lab }; if (ks.length === 2 && !x.lab) for (const k of ks) if (mol.getAtomLabel(id[k]) === "C" && adj[id[k]].length === 1 && !mol.getAtomCharge(id[k]) && mol.getImplicitHydrogens(id[k]) === 3) lab[k] = "H₃"; for (const [k, t] of Object.entries(lab)) tails.push([id[k], t]); }
  mol.setStereoBondsFromParity(); for (let i = 0; i < N; i++) mol.setAtomMapNo(i, 0, false);
  const raw = mol.toSVG(1600, 900, "m", { suppressChiralText: true, suppressCIPParity: true, suppressESR: true, strokeWidth: 1.4 }), pos = []; for (const m of raw.matchAll(/id="m:Atom:(\d+)"[^>]*cx="([\d.]+)" cy="([\d.]+)"/g)) pos[+m[1]] = [+m[2], +m[3]];
  let inner = raw.replace(/<style>[\s\S]*?<\/style>/g, "").replace(/<(line|circle)[^>]*class="event"[^>]*\/>/g, "").replace(/\n\s*/g, ""); inner = inner.slice(inner.indexOf(">") + 1, inner.lastIndexOf("</svg>")).replace(/<text x="([\d.]+)"([^>]*)fill="[^"]*">At</g, (_, x, m) => `<text x="${+x + 1.5}"${m}fill="rgb(0,0,0)">H<`);
  for (const [i, t] of tails) { const lf = adj[i].some((j) => pos[j][0] > pos[i][0] + 6); inner += `<circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="8" fill="#fff"/><text x="${pos[i][0]}" y="${n1(pos[i][1] + 4.7)}" text-anchor="middle" font-size="14" fill="rgb(0,0,0)">C</text><text x="${n1(pos[i][0] + (lf ? -5.5 : 5.5))}" y="${n1(pos[i][1] + 4.7)}" text-anchor="${lf ? "end" : "start"}" font-size="14" fill="rgb(0,0,0)">${t}</text>`; if (lf) pos.push([pos[i][0] - 22, pos[i][1]]); }
  // Put each charge in the clear: next to its atom, off every bond, letter and other charge.
  const segs = adj.flatMap((l, i) => l.filter((j) => j > i).map((j) => [pos[i], pos[j]])).filter(([a, b]) => a && b), words = [...inner.matchAll(/<text x="([\d.]+)" y="([\d.]+)"([^>]*)>([^<]*)</g)].filter((m) => !/^[+-]$/.test(m[4])).map((m) => { const w = m[4].length * (/font-size="9"/.test(m[3]) ? 5.5 : 10), x = +m[1] - (/anchor="middle"/.test(m[3]) ? w / 2 : /anchor="end"/.test(m[3]) ? w : 0); return [x, +m[2] - 10.5, x + w, +m[2] + 0.5]; });
  const toSeg = (x, y, [[a, b], [c, d]]) => { const u = c - a, v = d - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); return Math.hypot(x - a - t * u, y - b - t * v); };
  const charged = [...Array(N).keys()].filter((i) => mol.getAtomCharge(i));
  const spot = (X, Y, sign) => { const mine = charged.filter((i) => mol.getAtomCharge(i) > 0 === (sign === "+")); let c = pos[mine[0] ?? 0], best = null; for (const i of mine) if (pos[i] && Math.hypot(pos[i][0] - X, pos[i][1] - Y) < Math.hypot(c[0] - X, c[1] - Y)) c = pos[i]; for (const r of [11.5, 13.5, 16, 19, 23]) for (let k = 0; k < 24; k++) { const x = c[0] + r * Math.cos((k * Math.PI) / 12), y = c[1] + r * Math.sin((k * Math.PI) / 12); let q = r * 0.5 + Math.hypot(x - X, y - Y) * 0.05; for (const j of adj[pos.indexOf(c)] || []) if (pos[j]) q += 1.6 * ((x - c[0]) * (pos[j][0] - c[0]) + (y - c[1]) * (pos[j][1] - c[1])) / (r * Math.hypot(pos[j][0] - c[0], pos[j][1] - c[1])); for (const g of segs) q += Math.max(0, 7.5 - toSeg(x, y, g)) * 4; for (const w of words) { const dx = Math.max(w[0] - x, 0, x - w[2]), dy = Math.max(w[1] - y, 0, y - w[3]); q += Math.max(0, 5.4 - Math.hypot(dx, dy)) * 5; } for (const h of chg) q += Math.max(0, 11 - Math.hypot(x - h[0], y - h[1])) * 4; if (!best || q < best[0]) best = [q, x, y]; } return best.slice(1); };
  const chg = []; inner = inner.replace(/<text x="([\d.]+)" y="([\d.]+)"([^>]*)>([+-])<\/text>/g, (_, x, y, m, c) => { let X = +x + 5, Y = +y - 4; const col = /fill="([^"]+)"/.exec(m)?.[1] || "#000"; [X, Y] = spot(X, Y, c); chg.push([X, Y]); return `<circle cx="${n1(X)}" cy="${n1(Y)}" r="4.6" fill="#fff" stroke="${col}" stroke-width="1"/><path d="M${n1(X - 2.4)} ${n1(Y)}h4.8${c === "+" ? `M${n1(X)} ${n1(Y - 2.4)}v4.8` : ""}" stroke="${col}" stroke-width="1.1"/>`; });
  const nums = [...inner.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]*)</g)].map((m) => [+m[1], +m[2], m[3].length * 9]), X = pos.map((p) => p[0]).concat(nums.map((q) => q[0]), nums.map((q) => q[0] + q[2])), Y = pos.map((p) => p[1]).concat(nums.map((q) => q[1]), nums.map((q) => q[1] - 10));
  const at = {}; for (const [k, i] of Object.entries(id)) at[k] = { chg, p: pos[i], nb: adj[i].map((j) => pos[j]), hy: mol.getAtomLabel(i) !== "C" || tails.some((t) => t[0] === i) };
  const glow = []; if (prev) { const g = graph(prev).bo, h = graph(panel).bo; for (const k of Object.keys(h)) if ((g[k] || 0) < h[k] && k.split("-").every((q) => graph(prev).at[q])) glow.push(k.split("-").map((q) => at[q].p)); }
  return { inner, at, glow, segs, l: Math.min(...X) - 6, r: Math.max(...X) + 6, t: Math.min(...Y) - 8, b: Math.max(...Y) + 8 };
}
function arrow(str, at) {
  const A = parseA(str), P = (k) => at[k].p, mid = (a, b) => [(P(a)[0] + P(b)[0]) / 2, (P(a)[1] + P(b)[1]) / 2], tgt = A.d ? mid(A.c, A.d) : P(A.c), src = A.b ? mid(A.a, A.b) : P(A.a);
  const dx = tgt[0] - src[0], dy = tgt[1] - src[1], L = Math.hypot(dx, dy) || 1; let nx = dy / L, ny = -dx / L; if (ny > 0.05 || (Math.abs(ny) <= 0.05 && nx < 0)) { nx = -nx; ny = -ny; } // bow upward unless told otherwise
  const bend = A.bend ?? Math.max(15, Math.min(34, L * 0.42)), sg = Math.sign(bend), c0 = [(src[0] + tgt[0]) / 2 + nx * bend, (src[1] + tgt[1]) / 2 + ny * bend]; let s = src, dots = "";
  if (!A.b && A.d) { const o = P(A.a), fl = A.bend === undefined && at[A.a].chg.some((q) => Math.hypot(o[0] + nx * 12 - q[0], o[1] + ny * 12 - q[1]) < 10.5) ? -1 : 1, u = [nx * sg * fl, ny * sg * fl], S = [o[0] + u[0] * 12, o[1] + u[1] * 12], C = [src[0] * 0.35 + tgt[0] * 0.65 + u[0] * 27, src[1] * 0.35 + tgt[1] * 0.65 + u[1] * 27], E = [tgt[0] + u[0] * 4.5, tgt[1] + u[1] * 4.5], v = [E[0] - C[0], E[1] - C[1]], vl = Math.hypot(...v) || 1; return { s: `${[-3, 3].map((k) => `<circle cx="${n1(S[0] + u[1] * k)}" cy="${n1(S[1] - u[0] * k)}" r="1.9" fill="${RED}"/>`).join("")}<path d="M${n1(S[0] + u[0] * 3)} ${n1(S[1] + u[1] * 3)} Q${n1(C[0])} ${n1(C[1])} ${n1(E[0] - (v[0] / vl) * 5)} ${n1(E[1] - (v[1] / vl) * 5)}" fill="none" stroke="${RED}" stroke-width="1.9" stroke-linecap="round"/>${head(E[0], E[1], v[0], v[1], RED, 7.5, A.one)}`, pt: [C] }; }
  if (!A.b) { const nb = at[A.a].nb, want = [dx / L + nx * sg * 0.9, dy / L + ny * sg * 0.9]; let best, bs = -9; for (let k = 0; k < 16; k++) { const v = [Math.cos((k * Math.PI) / 8), Math.sin((k * Math.PI) / 8)]; let sc = v[0] * want[0] + v[1] * want[1]; for (const q of nb) { const w = [q[0] - src[0], q[1] - src[1]], l = Math.hypot(...w); const d = (v[0] * w[0] + v[1] * w[1]) / l; if (d > 0.55) sc -= 3; } if (Math.abs(v[1]) < 0.3) sc -= 1.2; for (const q of at[A.a].chg) if (Math.hypot(src[0] + v[0] * 12 - q[0], src[1] + v[1] * 12 - q[1]) < 10.5) sc -= 2.5; if (sc > bs) { bs = sc; best = v; } }
    s = [src[0] + best[0] * 11.5, src[1] + best[1] * 11.5]; dots = [-3, 3].slice(0, A.one ? 1 : 2).map((o) => `<circle cx="${n1(s[0] - best[1] * (A.one ? 0 : o))}" cy="${n1(s[1] + best[0] * (A.one ? 0 : o))}" r="1.9" fill="${RED}"/>`).join(""); s = [s[0] + best[0] * 3.5, s[1] + best[1] * 3.5]; }
  else s = [src[0] + nx * sg * 3, src[1] + ny * sg * 3];
  if (A.b && !A.d && (A.c === A.a || A.c === A.b)) { const o = [tgt[0] - src[0], tgt[1] - src[1]], ol = Math.hypot(...o), u = [o[0] / ol, o[1] / ol]; c0[0] = src[0] + nx * sg * 21 + u[0] * 5; c0[1] = src[1] + ny * sg * 21 + u[1] * 5; const e = [tgt[0] + nx * sg * 11 + u[0] * 1, tgt[1] + ny * sg * 11 + u[1] * 1], v = [e[0] - c0[0], e[1] - c0[1]], vl = Math.hypot(...v), e2 = [e[0] - (v[0] / vl) * 5, e[1] - (v[1] / vl) * 5]; return { s: `<path d="M${n1(s[0])} ${n1(s[1])} Q${n1(c0[0])} ${n1(c0[1])} ${n1(e2[0])} ${n1(e2[1])}" fill="none" stroke="${RED}" stroke-width="1.9" stroke-linecap="round"/>${head(e[0], e[1], v[0], v[1], RED, 7.5, A.one)}`, pt: [[c0[0], c0[1]]] }; }
  const back = [c0[0] - tgt[0], c0[1] - tgt[1]], bl = Math.hypot(...back) || 1, off = A.d ? 3.5 : at[A.c].hy ? 10.5 : 6, e = [tgt[0] + (back[0] / bl) * off, tgt[1] + (back[1] / bl) * off], h = head(e[0], e[1], e[0] - c0[0], e[1] - c0[1], RED, 7.5, A.one), el = Math.hypot(e[0] - c0[0], e[1] - c0[1]) || 1, e2 = [e[0] - ((e[0] - c0[0]) / el) * 5, e[1] - ((e[1] - c0[1]) / el) * 5];
  return { s: `${dots}<path d="M${n1(s[0])} ${n1(s[1])} Q${n1(c0[0])} ${n1(c0[1])} ${n1(e2[0])} ${n1(e2[1])}" fill="none" stroke="${RED}" stroke-width="1.9" stroke-linecap="round"/>${h}`, pt: [c0, s].map((q) => [(q[0] + (src[0] + tgt[0]) / 2) / 2, (q[1] + (src[1] + tgt[1]) / 2) / 2]) };
}
const badge = (x, y, ok) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="12.5" fill="${ok ? "#2F855A" : "#C2410C"}"/><path d="${ok ? `M${n1(x - 5.5)} ${n1(y + 0.5)}l4 4.5l7.5 -9` : `M${n1(x - 4.5)} ${n1(y - 4.5)}l9 9m0 -9l-9 9`}" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
/** A small label beside an atom, placed in the widest open space around it. */
function tagAt(at, k, t, segs, done) {
  const o = at[k]; if (!o) throw new Error("tag on a missing atom " + k); const w = t.length * 5.9 + 9, h = 14.5, [X, Y] = o.p; let best = null;
  const hit = (x, y, m) => x > m[0] - w / 2 - 1 && x < m[0] + w / 2 + 1 && y > m[1] - h / 2 - 1 && y < m[1] + h / 2 + 1;
  for (const r of [14, 17, 20, 24, 28]) for (let i = 0; i < 24; i++) { const th = (i * Math.PI) / 12, c = [X + Math.cos(th) * (r + (o.hy ? 4 : 0) + Math.abs(Math.cos(th)) * (w / 2 - 6)), Y + Math.sin(th) * (r + (o.hy ? 4 : 0))]; let q = r + (o.nb.length ? Math.max(...o.nb.map((b) => (Math.cos(th) * (b[0] - X) + Math.sin(th) * (b[1] - Y)) / Math.hypot(b[0] - X, b[1] - Y))) * 7 : 0);
    for (const [a, b] of segs) for (let u = 0; u <= 1; u += 0.1) if (hit(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, c)) q += 25; for (const p of Object.values(at)) if (p.hy && hit(p.p[0], p.p[1], [c[0], c[1]])) q += 40; else if (p.hy && Math.abs(p.p[0] - c[0]) < w / 2 + 9 && Math.abs(p.p[1] - c[1]) < h / 2 + 7) q += 40; for (const g of o.chg) if (Math.abs(g[0] - c[0]) < w / 2 + 6 && Math.abs(g[1] - c[1]) < h / 2 + 6) q += 40; for (const { b } of done) if (c[0] + w / 2 > b[0] && c[0] - w / 2 < b[2] && c[1] + h / 2 > b[1] && c[1] - h / 2 < b[3]) q += 40; for (const p of Object.values(at)) if (p !== o && Math.hypot(p.p[0] - c[0], p.p[1] - c[1]) < Math.hypot(X - c[0], Y - c[1]) + 4) q += 12; if (!best || q < best[0]) best = [q, c]; }
  const [x, y] = best[1]; return { b: [x - w / 2 - 3, y - h / 2 - 3, x + w / 2 + 3, y + h / 2 + 3], s: `<rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${h}" rx="7.2" fill="#FFF3CC" stroke="#EAAA00" stroke-width="0.9"/><text x="${n1(x)}" y="${n1(y + 3.6)}" ${F} text-anchor="middle" font-size="10.2" font-weight="800" fill="#5C4300">${esc(t)}</text>` };
}
function mech(f, name) {
  const cols = f.cols || (f.mech.length === 4 || f.mech.length === 2 ? 2 : Math.min(3, f.mech.length)), g = 14, w = (W - g * (cols - 1)) / cols, D = f.mech.map((p, i) => { const d = place(p, i && !p.fresh ? f.mech[i - 1] : null), ar = (p.a || []).map((x) => arrow(x, d.at)); for (const q of ar.flatMap((x) => x.pt)) { d.l = Math.min(d.l, q[0] - 6); d.r = Math.max(d.r, q[0] + 6); d.t = Math.min(d.t, q[1] - 6); d.b = Math.max(d.b, q[1] + 6); } const tags = []; for (const [k, t] of Object.entries(p.tag || {})) tags.push(tagAt(d.at, k, t, d.segs, tags)); for (const q of tags) { d.l = Math.min(d.l, q.b[0]); d.t = Math.min(d.t, q.b[1]); d.r = Math.max(d.r, q.b[2]); d.b = Math.max(d.b, q.b[3]); } return { ...d, ar, tags }; });
  let y = 2, out = "";
  for (let i = 0; i < D.length; i += cols) {
    const row = D.slice(i, i + cols).map((d, k) => ({ d, p: f.mech[i + k], n: i + k + 1 })), rw = row.map(({ d }) => Math.min(Z, (w - 18) / (d.r - d.l))), bh = Math.max(...row.map(({ d }, k) => (d.b - d.t) * rw[k])), th = Math.max(...row.map(({ p }) => wrap(p.t, w - 52, 15).length)) * 20, nh = Math.max(...row.map(({ p }) => (p.n ? wrap(p.n, w - 28, 13.5).length * 13.5 * 1.32 : 0))), H = 16 + Math.max(th, 24) + 8 + bh + 12 + nh + 12;
    row.forEach(({ d, p, n }, k) => { const x = k * (w + g), z = rw[k]; if (z < 0.92) console.log(`  note: ${name} panel ${n} is squeezed to ${z.toFixed(2)}`);
      out += box(x + 0.7, y, w - 1.4, H) + (p.v ? badge(x + 24, y + 24, p.v === "y") : `<circle cx="${n1(x + 24)}" cy="${n1(y + 24)}" r="12.5" fill="${NAVY}"/>` + text(x + 24, y + 29, n, { s: 14, c: "#fff", a: "middle", b: 800 })) + para(x + 44, y + 29, p.t, w - 52, { s: 15, c: NAVY, b: 800 })[0];
      const cx = x + w / 2 - ((d.l + d.r) / 2) * z, cy = y + 16 + Math.max(th, 24) + 8 + bh / 2 - ((d.t + d.b) / 2) * z;
      out += `<g transform="translate(${n1(cx)} ${n1(cy)}) scale(${n1(z * 100) / 100})">${d.glow.map(([a, b]) => `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="#FFD75E" stroke-width="11" stroke-linecap="round"/>`).join("")}${d.inner}${d.ar.map((q) => q.s).join("")}${d.tags.map((q) => q.s).join("")}</g>`;
      if (p.n) out += para(x + w / 2, y + H - nh - 12 + 11, p.n, w - 28, { s: 13.5, c: GREY, a: "middle" })[0]; });
    y += H + g;
  }
  return svg(y - g + 2, out, "Mechanism, step by step");
}
// ---- everything else
function art(s, maxW, maxH, up = 1.25) {
  let p; if (/^(svg|rxn):/.test(s)) { const r = s[0] === "s" ? handSvg(s.slice(4)) : rxnSvg(s.slice(4)), w = +/width="([\d.]+)/.exec(r)[1], h = +/height="([\d.]+)/.exec(r)[1]; p = { w, h, vb: /viewBox="([^"]+)"/.exec(r)[1], inner: r.slice(r.indexOf(">") + 1, r.lastIndexOf("</svg>")) }; } else p = molSvgParts(s);
  const z = Math.min(up, maxW / p.w, maxH / p.h); return { w: p.w * z, h: p.h * z, at: (x, y) => `<svg x="${n1(x)}" y="${n1(y)}" width="${n1(p.w * z)}" height="${n1(p.h * z)}" viewBox="${p.vb}">${p.inner}</svg>` };
}
function grid(f) {
  const cols = f.cols || 3, g = 12, w = (W - g * (cols - 1)) / cols, C = f.grid.map(([s, t, n, c]) => ({ a: art(s, w - 20, f.max || 150, f.up), t, n, c, tl: wrap(t, w - 20, 15.5).length, nl: n ? wrap(n, w - 22, 13.5).length : 0 })); let y = 2, out = "";
  for (let i = 0; i < C.length; i += cols) { const row = C.slice(i, i + cols), ah = Math.max(...row.map((c) => c.a.h)), th = Math.max(...row.map((c) => c.tl)) * 20.5, nh = Math.max(...row.map((c) => c.nl)) * 17.8, H = 12 + ah + 8 + th + nh + 12, sh = f.center ? (W - row.length * w - (row.length - 1) * g) / 2 : 0;
    row.forEach((c, k) => { const x = sh + k * (w + g); out += box(x + 0.7, y, w - 1.4, H, c.c ? [PAL[c.c][0], PAL[c.c][1]] : undefined) + c.a.at(x + w / 2 - c.a.w / 2, y + 12 + (ah - c.a.h) / 2) + para(x + w / 2, y + 12 + ah + 22, c.t, w - 20, { s: 15.5, c: NAVY, a: "middle", b: 800 })[0] + (c.n ? para(x + w / 2, y + 12 + ah + 22 + th - 1, c.n, w - 22, { s: 13.5, c: GREY, a: "middle" })[0] : ""); }); y += H + g; }
  return svg(y - g + 2, out, f.label || f.grid.map((c) => c[1]).join(", "));
}
function menu(f) {
  const LW = f.lw || 170, AW = f.aw || 210, a = art(f.menu, LW - 24, 130), R = f.rows.map(([r, s, n]) => ({ r, n, a: art(s, 190, 92, 1.15) })), hs = R.map((r) => Math.max(56, r.a.h + 14, wrap(r.r, AW - 26, 13.5).length * 18 + 26, wrap(r.n || "", W - LW - AW - 215, 13.5).length * 18 + 16)), H = hs.reduce((p, q) => p + q, 0) + 4; let y = 2;
  let out = box(1, H / 2 - a.h / 2 - 24, LW - 10, a.h + 48, PAL.gold) + a.at((LW - 10) / 2 - a.w / 2, H / 2 - a.h / 2 - 14) + text((LW - 10) / 2, H / 2 + a.h / 2 + 14, f.name, { s: Math.min(14.5, (LW - 22) / (f.name.length * 0.56)), c: NAVY, a: "middle", b: 800 });
  const sx = LW + 8; out += `<line x1="${LW - 9}" y1="${n1(H / 2)}" x2="${sx}" y2="${n1(H / 2)}" stroke="${NAVY}" stroke-width="2"/><line x1="${sx}" y1="${n1(2 + hs[0] / 2)}" x2="${sx}" y2="${n1(H - 2 - hs[hs.length - 1] / 2)}" stroke="${NAVY}" stroke-width="2"/>`;
  R.forEach((r, i) => { const c = y + hs[i] / 2, l = wrap(r.r, AW - 26, 13.5), x2 = LW + AW; if (i) out += `<line x1="${sx + 12}" y1="${n1(y)}" x2="${W - 4}" y2="${n1(y)}" stroke="#E2E6EE"/>`; out += `<line x1="${sx}" y1="${n1(c)}" x2="${x2 - 6}" y2="${n1(c)}" stroke="${NAVY}" stroke-width="2"/>` + head(x2, c, 1, 0, NAVY, 10); l.forEach((t, k) => { out += text((sx + x2) / 2, c + (l.length > 2 && k >= Math.ceil(l.length / 2) ? 17 + (k - Math.ceil(l.length / 2)) * 17 : -7 - ((l.length > 2 ? Math.ceil(l.length / 2) : l.length) - 1 - k) * 17), t, { s: 13.5, c: "#8F2F06", a: "middle", b: 800 }); }); out += r.a.at(x2 + 105 - r.a.w / 2, c - r.a.h / 2); if (r.n) { const nl = wrap(r.n, W - x2 - 215, 13.5); nl.forEach((t, k) => { out += text(x2 + 210, c + 5 - ((nl.length - 1) / 2 - k) * 17.8, t, { s: 13.5, c: GREY }); }); } y += hs[i]; });
  return svg(H, out, `Reactions of ${f.name}`);
}
function flow(f) {
  let y = 2, out = ""; const QW = 330, AX = 430, AW = W - AX - 2;
  f.flow.forEach(([q, a, c = "blue", yes = "yes", no = "no"]) => { const qh = wrap(q, QW - 30, 15.5).length * 20.5 + 24, ah = wrap(a, AW - 30, 15).length * 19.8 + 24, h = Math.max(qh, ah), m = y + h / 2; out += box(2, y + (h - qh) / 2, QW, qh, ["#F6F8FC", NAVY]) + para(2 + QW / 2, y + (h - qh) / 2 + 27, q, QW - 30, { s: 15.5, c: NAVY, a: "middle", b: 800 })[0] + `<line x1="${QW + 2}" y1="${n1(m)}" x2="${AX - 8}" y2="${n1(m)}" stroke="${NAVY}" stroke-width="2"/>` + head(AX, m, 1, 0, NAVY, 10) + text((QW + AX) / 2, m - 8, yes, { s: 14, c: "#1E6B41", a: "middle", b: 800 }) + box(AX, y + (h - ah) / 2, AW, ah, PAL[c]) + para(AX + AW / 2, y + (h - ah) / 2 + 26, a, AW - 30, { s: 15, a: "middle" })[0]; const b = y + (h + qh) / 2; y += h + 34; out += `<line x1="${QW / 2}" y1="${n1(b)}" x2="${QW / 2}" y2="${n1(y - 8)}" stroke="${NAVY}" stroke-width="2"/>` + head(QW / 2, y, 0, 1, NAVY, 10) + text(QW / 2 + 12, y - 14, no, { s: 14, c: "#A33A08", b: 800 }); });
  const [t, c = "gold"] = f.end, h = wrap(t, QW - 30, 15).length * 19.8 + 24; out += box(2, y, QW, h, PAL[c]) + para(2 + QW / 2, y + 26, t, QW - 30, { s: 15, a: "middle" })[0];
  return svg(y + h + 2, out, "Decision chart");
}
function table(f) {
  const sh = f.w || f.table.map(() => 1), tot = sh.reduce((p, q) => p + q, 0), cw = sh.map((s) => (s / tot) * (W - 2)), xs = cw.map((_, i) => 1 + cw.slice(0, i).reduce((p, q) => p + q, 0)); let y = 1, out = "";
  const rowOf = (r, hd) => { const C = r.map((c, i) => (/^m:/.test(c) ? { a: art(c.slice(2), cw[i] - 16, f.max || 90, 1.1) } : { l: wrap(c, cw[i] - 20, 14.5) })), h = Math.max(...C.map((c) => (c.a ? c.a.h + 12 : c.l.length * 19 + 17))); return [h, C, hd]; };
  [rowOf(f.table, 1), ...f.rows.map((r) => rowOf(r))].forEach(([h, C, hd], k) => { out += `<rect x="1" y="${n1(y)}" width="${W - 2}" height="${n1(h)}" fill="${hd ? NAVY : k % 2 ? "#fff" : "#F6F8FC"}"/>`; C.forEach((c, i) => { out += c.a ? c.a.at(xs[i] + cw[i] / 2 - c.a.w / 2, y + (h - c.a.h) / 2) : c.l.map((t, j) => text(i ? xs[i] + cw[i] / 2 : xs[i] + 12, y + h / 2 + 5 - ((c.l.length - 1) / 2 - j) * 19, t, { s: 14.5, c: hd ? "#fff" : i ? INK : NAVY, a: i ? "middle" : "start", b: hd || !i ? 800 : 400 })).join(""); }); y += h; });
  return svg(y + 1, out + `<rect x="1" y="1" width="${W - 2}" height="${n1(y - 1)}" fill="none" stroke="#B9C4D4" rx="4"/>`, "Table: " + f.table.join(", "));
}
/** The library's bright element colors (chlorine green, for one) are hard to read on white, so darken them. */
const calm = (h) => h.replace(/rgb\((\d+),(\d+),(\d+)\)/g, (m, r, g, b) => (0.3 * r + 0.59 * g + 0.11 * b > 105 ? `rgb(${Math.round(r * 0.5)},${Math.round(g * 0.5)},${Math.round(b * 0.5)})` : m));
const draw = (name, f) => { if (typeof f === "string") return grid({ grid: [[f, "", ""]], cols: 1, max: 330, up: 1.5 }); return f.mech ? mech(f, name) : f.grid ? grid(f) : f.menu ? menu(f) : f.flow ? flow(f) : table(f); };
export const drawFig = (name, f) => calm(draw(name, f));
/** A small molecule for use inside a sentence or an answer choice. */
// Alkenes whose shape is not the point are drawn trans instead of with a crossed double bond.
const DRAW_AS = { "CC=CCCC": "C/C=C/CCC", "CC(N)=CC": "C/C(N)=C/C", "CCC=CO": "CC/C=C/O", "CC=CC=C": "C/C=C/C=C", "CC=CCBr": "C/C=C/CBr", "BrCC=CCBr": "BrC/C=C/CBr", "C=CC=CC=CC=C": "C=C/C=C/C=C/C=C", "C=CC=CC=C": "C=C/C=C/C=C", "CC=Nc1ccccc1": "C/C=N/c1ccccc1", "CCC=C(C)C=O": "CC/C=C(C)/C=O", "CC(=O)C=Cc1ccccc1": "CC(=O)/C=C/c1ccccc1", "CCN=C(C)Cl": "CC/N=C(C)/Cl", "CCC=CC": "CC/C=C/C", "CC=CC": "C/C=C/C", "CC=CBr": "C/C=C/Br", "CCC(C)=CC": "CC/C(C)=C/C", "CC=CC=O": "C/C=C/C=O", "C1=CC=CC=CC=C1": "C1=C\\C=C/C=C\\C=C/1" };
/** Redraws the tiny + and - signs as circled charges, in the clearest spot around their atom, and grows the picture to fit. */
function bigCharges(p) {
  const T = [...p.inner.matchAll(/<text x="([\d.]+)" y="([\d.]+)"([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ all: m[0], x: +m[1], y: +m[2], t: m[4], col: /fill="([^"]+)"/.exec(m[3])?.[1] || "#000", small: /font-size="9"/.test(m[3]) })), sign = T.filter((t) => t.small && /^\d?[+-]$/.test(t.t)); if (!sign.length) return p;
  const words = T.filter((t) => !sign.includes(t)).map((t) => ({ ...t, w: t.t.length * (t.small ? 5.5 : 10.5), h: t.small ? 7 : 10.5 })), segs = [...p.inner.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].map((m) => m.slice(1).map(Number)), done = []; let [X, Y, W2, H2] = p.vb.split(" ").map(Number), R = X + W2, B = Y + H2, inner = p.inner;
  for (const c of sign) {
    const o = words.filter((t) => !t.small && !/^H$/.test(t.t)).sort((a, b) => Math.hypot(a.x + a.w - c.x, a.y - 5 - c.y) - Math.hypot(b.x + b.w - c.x, b.y - 5 - c.y))[0], cx = o.x + o.w / 2, cy = o.y - 5.1, r0 = c.t.length > 1 ? 6 : 4.6; let best = null;
    for (const r of [11.5, 13, 15, 17.5]) for (let k = 0; k < 24; k++) { const x = cx + r * Math.cos((k * Math.PI) / 12), y = cy + r * Math.sin((k * Math.PI) / 12); let q = r * 0.6 + Math.hypot(x - c.x - 3, y - c.y + 4) * 0.06;
      for (const [a, b, d, e] of segs) { const u = d - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1))); q += Math.max(0, 7.4 - Math.hypot(x - a - t * u, y - b - t * v)) * 4; }
      for (const w of words) { const dx = Math.max(w.x - x, 0, x - w.x - w.w), dy = Math.max(w.y - w.h - y, 0, y - w.y); q += Math.max(0, 5.4 - Math.hypot(dx, dy)) * 5; } for (const d of done) q += Math.max(0, 11 - Math.hypot(x - d[0], y - d[1])) * 4; if (!best || q < best[0]) best = [q, x, y]; }
    const [, x, y] = best; done.push([x, y]); X = Math.min(X, x - r0 - 1.5); Y = Math.min(Y, y - r0 - 1.5); R = Math.max(R, x + r0 + 1.5); B = Math.max(B, y + r0 + 1.5);
    inner = inner.replace(c.all, `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r0}" fill="#fff" stroke="${c.col}" stroke-width="1"/>${c.t.length > 1 ? `<text x="${n1(x)}" y="${n1(y + 3)}" text-anchor="middle" font-size="8.5" font-weight="800" fill="${c.col}">${c.t.replace("-", "−")}</text>` : `<path d="M${n1(x - 2.4)} ${n1(y)}h4.8${c.t === "+" ? `M${n1(x)} ${n1(y - 2.4)}v4.8` : ""}" stroke="${c.col}" stroke-width="1.2" fill="none"/>`}`);
  }
  return { ...p, inner, vb: [X, Y, R - X, B - Y].map(n1).join(" "), w: n1(R - X), h: n1(B - Y) };
}
export function inline(s) { s = DRAW_AS[s] || s; const p = bigCharges(molSvgParts(s, { plain: true })), z = Math.min(1.15, 190 / p.w, 96 / p.h); return calm(`<svg class="cp-mol" role="img" aria-label="Chemical structure" width="${n1(p.w * z)}" height="${n1(p.h * z)}" viewBox="${p.vb}">${p.inner}</svg>`); }
