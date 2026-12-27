// The student's belt, on every SAT page except the practice tests. Wide screens: a small badge in the empty space beside the lesson.
// Everywhere else (and when the calculator is open): a little tag in a thin strip that stays at the top of the screen, so it never covers the work. It updates the moment a patch is earned.
import { Link } from "react-router-dom";
import Belt from "./Belt";
import { TYPES } from "./types";
import { rank } from "./club";
import { useProgress } from "./store";

const css = `
.rk{font-family:'Nunito',sans-serif; text-decoration:none; box-sizing:border-box;} .rk *{box-sizing:border-box;} .rk:focus-visible{outline:3px solid #E8A33D; outline-offset:2px;}
.rk-rail{position:sticky; top:26px; height:0; z-index:2; max-width:1060px; margin:0 auto; display:none;} .rk-rail.narrow{max-width:820px;} .rk-rail.hub{max-width:none; top:96px;}
.rk-side{position:absolute; left:calc(100% + 20px); top:0; width:146px; display:block; background:#2A2350; border-radius:18px; padding:7px; box-shadow:0 6px 18px rgba(42,35,80,.2); transition:transform .15s;} .rk-side:hover{transform:translateY(-2px);}
.rk-in{display:block; border:1.5px dashed #C79A35; border-radius:13px; padding:7px 7px 9px; text-align:center;} .rk-in>i{display:grid; place-items:center; background:#FFF3D6; border-radius:8px; padding:9px 6px; margin-bottom:8px;}
.rk-in b{display:block; font:800 15px/1.25 'Manrope',sans-serif; color:#FFD978;} .rk-in span{display:block; font-size:12.5px; line-height:1.3; color:#E6E2F6; margin-top:2px;}
.rk-tag{display:inline-flex; align-items:center; gap:8px; background:#FFF3D6; border:1.5px solid #E3C77F; border-radius:100px; padding:4px 14px 4px 10px; min-height:36px; font-size:14px; font-weight:800; color:#2A2350; white-space:nowrap;} .rk-tag:hover{border-color:#C79A35;}
@media (min-width:1300px){ .rk-rail.hub{display:block;} .rk-home{display:none;} } @media (min-width:1170px){ .rk-rail.narrow{display:block;} .rk-rail.narrow~main .rk-tag,.rk-rail.narrow~main .sm-top.solo{display:none;} } @media (min-width:1410px){ .rk-rail{display:block;} .rk-rail~main .rk-tag,.rk-rail~main .sm-top.solo{display:none;} }
.sm main>.sm-top{position:sticky; top:0; z-index:5; background:#FAFAF7; margin:-16px 0 8px; padding:4px 0; box-shadow:0 7px 7px -7px rgba(42,35,80,.22);} html:has(.sm-top){scroll-padding-top:60px;}
@media (min-width:1170px){ .sm .rk-rail.narrow~main>.sm-top{position:static; box-shadow:none;} } @media (min-width:1410px){ .sm .rk-rail~main>.sm-top{position:static; box-shadow:none;} }
.rk-bar{margin-left:auto;} .rk-under{display:none;} /* the vocabulary pages: in the bar, or under it on a phone */
@media (max-width:620px){ .rk-bar{display:none;} .rk-under{display:flex; justify-content:flex-end; margin:-10px 0 12px;} .rk-tag{padding:4px 9px;} .rk-tag span{display:none;} } @media (prefers-reduced-motion:reduce){ .rk-side{transition:none;} }`;

/** side: the badge for the margin (Shell.jsx puts it beside the page); otherwise the small tag. */
export default function Rank({ side }) {
  const s = useProgress(), r = rank(TYPES.filter((t) => s.t[t.id]?.p).length, TYPES.length), n = r.next?.need;
  const next = r.next ? `${n} ${n === 1 ? "patch" : "patches"} to ${r.next.what}` : "Every patch earned", say = `Your rank: ${r.label}. ${next}. Open the 800 Club`, belt = (w) => <Belt name={r.name} stripes={r.stripes} width={w} label="" />;
  if (!side) return <><style>{css}</style><Link className="rk rk-tag" to="/sat/math/club" aria-label={say} title={next}>{belt(78)}<span>{r.label}</span></Link></>;
  return <><style>{css}</style><Link className="rk rk-side" to="/sat/math/club" aria-label={say}><span className="rk-in"><i>{belt(112)}</i><b>{r.name} belt</b>{r.stripes > 0 && <span>{r.stripes} {r.stripes === 1 ? "stripe" : "stripes"}</span>}<span>{next}</span></span></Link></>;
}
