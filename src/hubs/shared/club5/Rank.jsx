// The belt that stays in view. RankTag: always in the hub's top bar. RankBadge: on wide screens, a floating badge beside My Plan (the tag steps aside).
// c = the course (plan/course.js), store = its saved progress (plan/store.js).
// Both show nothing until the plan is started, and both open the Belts page.
import Belt from "../../sat/math/Belt";
import { recolor } from "./tint";

const KEY = (c) => `c5-belts-${c.id}`;
export const beltsEvent = (c) => `${c.id}-belts`;
/** True once, right after a belt was pressed. */
export const takeBelts = (c) => { try { const v = sessionStorage.getItem(KEY(c)); sessionStorage.removeItem(KEY(c)); return !!v; } catch { return false; } };
export const openBelts = (c) => { try { sessionStorage.setItem(KEY(c), "1"); } catch { /* private window */ } window.dispatchEvent(new Event(beltsEvent(c))); };
const css = `
.rk2{font-family:'Nunito',sans-serif; cursor:pointer; box-sizing:border-box;} .rk2:focus-visible{outline:3px solid #7A55B0; outline-offset:2px;}
.rk2-tag{display:inline-flex; align-items:center; gap:8px; background:#FFF6E0; border:1.5px solid #E3C77F; border-radius:100px; padding:3px 13px 3px 9px; min-height:36px; font-size:13.5px; font-weight:800; color:#2E3B29; white-space:nowrap;} .rk2-tag:hover{border-color:#C79A35;} .rk2-tag.cell{display:none;}
.rk2-rail{position:sticky; top:0; height:0; z-index:3; display:none;} .rk2-side{position:absolute; left:calc(100% + 16px); top:0; width:132px; border:0; background:#33472C; border-radius:18px; padding:6px; box-shadow:0 6px 18px rgba(40,56,34,.22); transition:transform .15s;} .rk2-side:hover{transform:translateY(-2px);}
.rk2-in{display:block; border:1.5px dashed #D3AC52; border-radius:13px; padding:6px 6px 9px; text-align:center;} .rk2-in>i{display:grid; place-items:center; background:#FFF6E0; border-radius:8px; padding:9px 5px; margin-bottom:7px;} .rk2-in b{display:block; font:800 15px/1.25 'Manrope',sans-serif; color:#FFDF8A;} .rk2-in span{display:block; font-size:12.5px; font-weight:600; line-height:1.3; color:#E8F0E3; margin-top:2px;}
@media (min-width:1360px){ .rk2-rail{display:block;} .on-plan .rk2-tag{display:none;} }
@media (max-width:760px){ .rk2-tag.top{display:none;} .rk2-tag.cell{display:inline-flex; justify-content:center; padding:1px 8px; min-height:0;} }
@media (prefers-reduced-motion:reduce){ .rk2-side{transition:none;} }`;
const say = (r, { club }) => (r.next ? `${r.next.need} ${r.next.need === 1 ? "skill" : "skills"} to ${r.next.what}` : r.name === "Black" ? `${club} member` : `Almost ${club}`);

/** where: "top" (in the bar) or "cell" (phones: the open spot after the page buttons). */
export function RankTag({ c, store, where, onOpen }) {
  const s = store.usePlan(); if (!s.plan) return null; const r = c.engine.rank(s);
  return <><style>{recolor(css, c.tint)}</style><button type="button" className={`rk2 rk2-tag ${where}`} onClick={() => { openBelts(c); onOpen(); }} aria-label={`Your rank: ${r.label}. ${say(r, c.words)}. See your belts`} title={say(r, c.words)}><Belt name={r.name} stripes={r.stripes} width={where === "top" ? 70 : 62} label="" />{where === "top" && r.name + " belt"}</button></>;
}
export function RankBadge({ c, store }) {
  const s = store.usePlan(); if (!s.plan) return null; const r = c.engine.rank(s);
  return <div className="rk2-rail"><style>{recolor(css, c.tint)}</style><button type="button" className="rk2 rk2-side" onClick={() => openBelts(c)} aria-label={`Your rank: ${r.label}. ${say(r, c.words)}. See your belts`}><span className="rk2-in"><i><Belt name={r.name} stripes={r.stripes} width={104} label="" /></i><b>{r.name} belt</b>{r.stripes > 0 && <span>{r.stripes} {r.stripes === 1 ? "stripe" : "stripes"}</span>}<span>{say(r, c.words)}</span></span></button></div>;
}
