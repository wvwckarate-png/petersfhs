// Shared look and small pieces of the College Prep previews.
import { useMemo, useState } from "react";
import HubTopBar from "../../../components/HubTopBar";
import { quip } from "../../sat/review/coach";
import Txt from "./Txt";

const CSS = `
.cp{overflow-x:clip; min-height:100vh; box-sizing:border-box; width:100%; background:#FAFAF7; padding:40px 24px 96px; font-family:'Nunito',sans-serif; color:#26313F; text-align:left; font-size:17.5px; line-height:1.62;} .cp *{box-sizing:border-box;}
.cp main{max-width:860px; margin:0 auto;} .cp main.wide{max-width:1040px;} .cp h1,.cp h2,.cp h3{font-family:'Manrope',sans-serif; font-weight:800; color:#002855; line-height:1.25; margin:0;} .cp main h2{font-size:27px;} .cp h3{font-size:20px;} .cp p{margin:0 0 13px;}
.cp-card{background:#fff; border:1px solid #E2E6EE; border-radius:18px; padding:26px 28px; margin:0 0 18px;} .cp-lead{font-size:18.5px; color:#46536A; margin:8px 0 0 !important; max-width:66ch;} .cp-kick{font-size:14.5px; font-weight:800; color:#7A5A00; margin:0 0 5px !important;}
.cp-btn{font-family:'Nunito',sans-serif; font-weight:800; font-size:16px; line-height:1.3; border:0; border-radius:100px; padding:12px 24px; min-height:46px; background:#002855; color:#fff; cursor:pointer; text-decoration:none; display:inline-flex; align-items:center; justify-content:center; text-align:center;} .cp-btn:hover{background:#0B3A73;} .cp-btn:disabled{opacity:.45; cursor:default;} .cp-btn.lite{background:#E6EBF3; color:#002855;} .cp-btn.lite:hover{background:#D5DEEC;} .cp-btn.gold{background:#EAAA00; color:#231A00;} .cp-btn.gold:hover{background:#D99E00;}
.cp-row{display:flex; flex-wrap:wrap; gap:10px; align-items:center;} .cp button:focus-visible,.cp a:focus-visible,.cp input:focus-visible,.cp textarea:focus-visible,.cp summary:focus-visible{outline:3px solid #EAAA00; outline-offset:2px;}
.cp-chem{white-space:nowrap;} .cp-chem sub,.cp-chem sup{font-size:.72em; line-height:0;} .cp-m .katex{font-size:1.08em;} .cp-m{overflow-wrap:normal;}
.cp-fig{margin:18px 0; } .cp-fig svg{width:100% !important; height:auto !important;} .cp-fig figcaption{font-size:15.5px; line-height:1.5; color:#46536A; margin:9px 2px 0;}
.cp-ch{display:flex; gap:13px; align-items:center; width:100%; text-align:left; font:inherit; font-size:17px; line-height:1.45; background:#fff; color:#26313F; border:1.5px solid #C3CCDA; border-radius:13px; padding:11px 15px; margin:0 0 9px; min-height:50px; cursor:pointer;} .cp-ch:not(:disabled):hover{border-color:#002855; background:#F6F8FC;} .cp-ch i{flex:none; width:28px; height:28px; border-radius:50%; border:1.5px solid #8795AB; display:grid; place-items:center; font:800 14px 'Nunito',sans-serif; color:#46536A;} .cp-ch.good{border-color:#2F855A; background:#E9F6EE;} .cp-ch.good i{background:#2F855A; border-color:#2F855A; color:#fff;} .cp-ch.bad{border-color:#C2410C; background:#FDEEE6;} .cp-ch.bad i{background:#C2410C; border-color:#C2410C; color:#fff;}
.cp-fb{border-radius:14px; padding:15px 19px; margin:14px 0 0;} .cp-fb.y{background:#E9F6EE;} .cp-fb.n{background:#FDEEE6;} .cp-fb h3{font-size:18px; margin-bottom:5px;} .cp-fb p:last-child{margin:0;}
.cp-fig img{display:block; max-width:100%; max-height:520px; margin:0 auto; border-radius:12px; background:#fff;} .cp-fig .cp-credit{font-size:12.5px; line-height:1.4; color:#5E6B7F; margin:7px 0 0; text-align:center;} .cp-credit a{color:inherit;}
.cp-mol{vertical-align:middle; max-width:100%; margin:2px 3px;} .cp-ch .cp-mol{margin:0;} .cp-stem{font-size:18.5px; line-height:1.55; font-weight:600; margin:0 0 15px !important; white-space:pre-line;}
.cp-stick,.cp-trap{border-radius:14px; padding:14px 19px; margin:16px 0;} .cp-stick{background:#FFF3CC; border-left:7px solid #EAAA00;} .cp-trap{background:#FDEEE6; border-left:7px solid #C2410C;} .cp-stick b.t,.cp-trap b.t{display:block; font-family:'Manrope',sans-serif; font-size:15px; margin-bottom:2px;} .cp-stick b.t{color:#6B4E00;} .cp-trap b.t{color:#8F2F06;}
.cp-big{font:800 40px/1.1 'Manrope',sans-serif; color:#002855;}
@media (max-width:620px){ .cp{padding-left:13px; padding-right:13px; font-size:17px;} .cp-card{padding:20px 17px;} .cp main h2{font-size:23px;} .cp .hub-bar-inner h1{font-size:13px !important; line-height:1.2 !important;} .cp .hub-bar-inner a{white-space:nowrap;} .cp-fig{overflow-x:auto;} .cp-fig svg{min-width:560px;} }`;
export default function Shell({ title, backTo = "/college", backLabel = "← College", css = "", wide, children }) {
  return <div className="cp"><style>{CSS + css}</style><HubTopBar title={title} tag="College Prep · Peters Family Homeschool" titleColor="#002855" tagColor="#5E6B7F" border="#E2E6EE" pillBg="#E6EBF3" pillColor="#002855" backTo={backTo} backLabel={backLabel} /><main className={wide ? "wide" : ""}>{children}</main></div>;
}
export function Fig({ u, id, cap }) {
  const h = id && u.figs[id]; if (!h) return null;
  return <figure className="cp-fig"><div dangerouslySetInnerHTML={{ __html: h }} />{cap && <figcaption><Txt>{cap}</Txt></figcaption>}</figure>;
}
export const mix = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
/** One multiple-choice question: q = [stem, [right, wrong, wrong, wrong], why]. quiet = say only right or wrong (for predictions). onDone(right) fires once. */
export function Ask({ q, n = 0, quiet, onDone, children }) {
  const ch = useMemo(() => mix(q[1]), [q]), [a, setA] = useState(null), right = a === q[1][0];
  return <div><p className="cp-stem"><Txt>{q[0]}</Txt></p><div role="group" aria-label="Answer choices">{ch.map((c, i) => <button key={c} className={`cp-ch${a === null ? "" : c === q[1][0] && (!quiet || right) ? " good" : c === a ? " bad" : ""}`} disabled={a !== null} onClick={() => { setA(c); onDone?.(c === q[1][0]); }}><i>{"ABCD"[i]}</i><span><Txt>{c}</Txt></span></button>)}</div>
    {quiet && a === null && <button className="cp-btn lite" onClick={() => { setA(""); onDone?.(false); }}>No idea yet</button>}
    {a !== null && (quiet ? <div className={`cp-fb ${right ? "y" : "n"}`} role="status"><p><b>{right ? "Right. You already have a grip on this one." : "Not yet, and that's fine. Now your brain is curious, so the answer will stick when we get there."}</b></p></div>
      : <div className={`cp-fb ${right ? "y" : "n"}`} role="status"><h3>{quip(right, n)}</h3><p><Txt>{q[2]}</Txt></p></div>)}
    {a !== null && children}</div>;
}
/** A worked problem that shows one step at a time: ex = { q, s: [[what to do, the work, note?], ...], a, chk? }. */
export function Worked({ ex }) {
  const [n, setN] = useState(1), end = n > ex.s.length;
  return <div className="wk"><p className="cp-kick">Watch one, step by step</p><p className="cp-stem"><Txt>{ex.q}</Txt></p><ol>{ex.s.slice(0, n).map(([h, w, note], i) => <li key={i}><b><Txt>{h}</Txt></b>{w && <div className="wk-w"><Txt>{w}</Txt></div>}{note && <div className="wk-n"><Txt>{note}</Txt></div>}</li>)}</ol>
    {!end ? <button className="cp-btn lite" onClick={() => setN(n + 1)}>{n < ex.s.length ? `Say what comes next, then show step ${n + 1}` : "Show the answer"}</button> : <div className="wk-a" role="status"><b><Txt>{ex.a}</Txt></b>{ex.chk && <span><Txt>{ex.chk}</Txt></span>}</div>}</div>;
}
export const WK = `.gm-in{font:800 19px 'Nunito',sans-serif; width:210px; max-width:100%; border:2px solid #8795AB; border-radius:12px; padding:11px 14px; min-height:50px; background:#fff; color:#26313F;} .gm-pic{background:#fff; border:1px solid #DCE4F0; border-radius:14px; padding:14px; margin:0 0 14px; text-align:center;} .gm-pic svg{max-width:100%; height:auto; transform:none;} .wk{background:#F6F8FC; border:1px solid #DCE4F0; border-radius:16px; padding:18px 20px; margin:18px 0;} .wk ol{list-style:none; counter-reset:s; margin:0 0 14px; padding:0;} .wk li{counter-increment:s; position:relative; padding:0 0 16px 46px;} .wk li::before{content:counter(s); position:absolute; left:0; top:0; width:31px; height:31px; border-radius:50%; background:#002855; color:#fff; font:800 15.5px 'Manrope',sans-serif; display:grid; place-items:center;} .wk li:not(:last-child)::after{content:""; position:absolute; left:14px; top:36px; bottom:5px; width:3px; background:#EAAA00; border-radius:2px;} .wk-w{background:#fff; border:1.5px solid #C9D6E8; border-radius:11px; padding:12px 15px; margin:8px 0 0; font-size:18px; overflow-x:auto;} .wk-n{font-size:16px; color:#46536A; margin-top:7px;} .wk-a{background:#002855; color:#fff; border-radius:12px; padding:13px 18px; font-size:18px;} .wk-a span{display:block; font-size:16px; color:#D7E2F2; margin-top:3px;} @media (max-width:560px){ .wk{padding:15px 13px;} .wk li{padding-left:40px;} .wk-w{font-size:16.5px; padding:10px 11px;} }`;
