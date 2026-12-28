// The calculator, docked beside the page: Desmos's own "College Board Version", the one built into the test.
// Any page can open or close it with openDesmos() (it sends the "sat-calc" event). Once opened it stays loaded, so work isn't lost.
import { useEffect, useState } from "react";

export const CALC_URL = "https://www.desmos.com/testing/collegeboard/graphing";
export const openDesmos = () => window.dispatchEvent(new Event("sat-calc"));
const css = `
.cd{position:fixed; z-index:950; background:#fff; display:flex; flex-direction:column; box-shadow:0 0 30px rgba(20,16,50,.28); left:0; top:0; bottom:0; width:46vw;} .cd.shut{display:none;}
.cd-top{display:flex; align-items:center; gap:4px; background:#1E1A33; color:#fff; padding:4px 6px 4px 14px; font:800 15px 'Nunito',sans-serif;} .cd-top b{margin-right:auto;} .cd-top button,.cd-top a{display:inline-flex; align-items:center; font:800 14px 'Nunito',sans-serif; color:#fff; background:none; border:0; border-radius:8px; padding:9px 11px; min-height:40px; cursor:pointer; text-decoration:none;} .cd-top button:hover,.cd-top a:hover{background:#3D3470;}
.cd iframe{flex:1; width:100%; border:0;}
@media (max-width:999px){ .cd{width:100%; top:auto; height:56dvh;} }`;
const push = `@media (min-width:1000px){ aside.tm.left{left:calc(46vw + 10px);} .sm .rk-rail{display:none !important;} .sm .rk-rail~main .rk-tag{display:inline-flex !important;} .sm .rk-rail~main .sm-top.solo{display:flex !important;} .sm .rk-rail~main>.sm-top{position:sticky !important;} .sm:not(.tr){padding-left:calc(46vw + 24px) !important;} .tr .tr-body{margin-left:46vw;} .cd.test{top:78px; bottom:72px;} } @media (max-width:999px){ .tm{--tm-floor:calc(56dvh + 8px);} .sm:not(.tr){padding-bottom:60dvh !important;} .cd.test{bottom:66px; height:50dvh;} .tr .tr-body{margin-bottom:calc(50dvh + 0px);} }`;
export default function CalcDock({ test = false, start = false }) {
  const [open, setOpen] = useState(() => start && window.innerWidth >= 1000), [loaded, setLoaded] = useState(open);
  useEffect(() => { const h = () => { setLoaded(true); setOpen((o) => !o); }; window.addEventListener("sat-calc", h); return () => window.removeEventListener("sat-calc", h); }, []);
  if (!loaded) return null;
  return <><style>{css + (open ? push : "")}</style><aside className={`cd${test ? " test" : ""}${open ? "" : " shut"}`} aria-label="Calculator"><div className="cd-top"><b>Calculator</b>{!test && <a href={CALC_URL} target="_blank" rel="noreferrer">Own window</a>}<button onClick={() => setOpen(false)}>Close</button></div><iframe title="Desmos graphing calculator, College Board version" src={CALC_URL} /></aside></>;
}
