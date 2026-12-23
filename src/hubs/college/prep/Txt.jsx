// Text for the College Prep previews: **bold**, *italic*, `chemistry` (`H2O`, `SO4^2-`, `2H2 + O2 -> 2H2O`), ~LaTeX~ (\cancel works; \A{} \B{} \C{} \D{} colour a number so it can be followed).
import { Fragment, memo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { chem, macros } from "./chem";

/** Drawings of molecules used inside text as {{SMILES}}. load.js fills this when a unit loads. */
export const MOLS = new Map();

const cache = new Map();
const tex = (s) => { if (!cache.has(s)) cache.set(s, katex.renderToString(s.replace(/\\frac/g, "\\dfrac").replace(/(\d),(?=\d{3})/g, "$1{,}"), { throwOnError: false, strict: "ignore", macros: macros() })); return cache.get(s); };
const Chem = ({ s }) => <span className="cp-chem">{chem(s).map(([k, t], i) => (k === "sub" ? <sub key={i}>{t}</sub> : k === "sup" ? <sup key={i}>{t}</sup> : <Fragment key={i}>{t}</Fragment>))}</span>;
const it = (t) => t.split("*").map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p));
export default memo(function Txt({ children }) {
  return String(children).split("**").map((b, i) => {
    const inner = b.split(/(\{\{.+?\}\}|~[^~]+~|`[^`]+`)/).map((p, j) => (/^\{\{/.test(p) ? <span key={j} dangerouslySetInnerHTML={{ __html: MOLS.get(p.slice(2, -2)) || "" }} /> : /^~/.test(p) ? <span key={j} className="cp-m" dangerouslySetInnerHTML={{ __html: tex(p.slice(1, -1)) }} /> : /^`/.test(p) ? <Chem key={j} s={p.slice(1, -1)} /> : <Fragment key={j}>{it(p)}</Fragment>));
    return i % 2 ? <b key={i}>{inner}</b> : <Fragment key={i}>{inner}</Fragment>;
  });
});
