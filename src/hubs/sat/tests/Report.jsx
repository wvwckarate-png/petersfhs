// The score report for one finished attempt.
import { useState } from "react";
import { Link } from "react-router-dom";
import Shell from "../math/Shell";
import Rich from "../math/Rich";
import { AREAS, TYPE } from "../math/types";
import { Stem, STEM } from "./Run";
import { TEST, answered, isRight, range } from "./store";

const css = STEM + `
.rp-top{display:flex; flex-wrap:wrap; gap:18px 44px; align-items:flex-end;} .rp-score{font:800 62px/1 'Manrope',sans-serif; color:#2A2350;} .rp-score small{font-size:20px; color:#5F5B73;}
.rp-area{display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 14px; margin:0 0 14px;} .rp-bar{grid-column:1/-1; height:11px; border-radius:99px; background:#ECEAF4; overflow:hidden;} .rp-bar i{display:block; height:100%; background:#3D3470; border-radius:99px;}
.rp-list{list-style:none; margin:0; padding:0;} .rp-list li{display:flex; flex-wrap:wrap; justify-content:space-between; gap:4px 16px; padding:11px 0; border-top:1px solid #E5E2F0;} .rp-list li:first-child{border:0;} .rp-list a,.rp-a{color:#3D3470; font-weight:800;}
.rp-q{padding:0;} .rp-q summary{cursor:pointer; padding:14px 20px; display:flex; gap:12px; align-items:center; font-weight:700; list-style:none;} .rp-q summary::-webkit-details-marker{display:none;} .rp-q summary::after{content:"Show"; margin-left:auto; color:#3D3470; font-weight:800; font-size:15px;} .rp-q[open] summary::after{content:"Hide";} .rp-q .in{padding:4px 20px 20px;}
.rp-tag{flex-shrink:0; min-width:70px; text-align:center; font-size:14px; font-weight:800; border-radius:100px; padding:3px 11px;} .rp-tag.y{background:#DDF1E2; color:#1D6237;} .rp-tag.n{background:#FCE6DA; color:#8A3B12;} .rp-tag.b{background:#ECEBE6; color:#50544F;}
.rp-ch{display:flex; gap:12px; align-items:center; border:1.5px solid #DAD7E6; border-radius:10px; padding:9px 13px; margin:0 0 8px;} .rp-ch.good{border-color:#3E9A5C; background:#EAF6ED;} .rp-ch.bad{border-color:#C8603A; background:#FDF0E9;} .rp-ch em{margin-left:auto; font-style:normal; font-weight:800; font-size:14px; white-space:nowrap;}
.rp-ex{background:#F6F5FC; border-radius:14px; padding:15px 19px; margin:14px 0 0;} .rp-ex ol{margin:8px 0 0; padding-left:22px;} .rp-ex li{margin:0 0 7px;}
.rp-f{font:800 14.5px 'Nunito',sans-serif; border:1px solid #CFC9E8; background:#fff; color:#3D3470; border-radius:100px; padding:9px 16px; min-height:40px; cursor:pointer;} .rp-f[aria-pressed=true]{background:#3D3470; color:#fff;}`;
const L = "ABCD", min = (s) => `${Math.floor(s / 60)} min ${s % 60} sec`;

export default function Report({ r, first }) {
  const [all, setAll] = useState(false), t = TEST[r.test], m1 = t.math.m1, m2 = t.math[r.path], qs = [...m1, ...m2], [lo, hi] = range(r.score);
  const missed = qs.filter((q) => !isRight(q, r.ans[q.id])), byType = {}; missed.forEach((q) => { byType[q.type] = (byType[q.type] || 0) + 1; });
  const list = Object.entries(byType).sort((a, b) => b[1] - a[1]), blank = qs.filter((q) => !answered(r.ans[q.id])).length;
  return (
    <Shell narrow title="Score report" css={css} backTo="/sat/tests" backLabel="← Practice tests">
      <section className="sm-card"><p className="sm-kick">{t.name}, {new Date(r.at).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</p>
        <div className="rp-top"><div><h2 style={{ fontSize: 19 }}>Estimated Math score</h2><div className="rp-score">{r.score} <small>out of 800</small></div></div>
          <div><b>Likely range: {lo} to {hi}</b><br />{r.m1 + r.m2} of 44 right</div></div>
        <p style={{ margin: "16px 0 0" }}>Module 1: <b>{r.m1} of 22</b> in {min(r.used[0])}. Module 2, the <b>{r.path === "hard" ? "harder" : "easier"}</b> version: <b>{r.m2} of 22</b> in {min(r.used[1])}.{blank ? ` ${blank} left blank.` : ""}</p>
        <p style={{ margin: "8px 0 0", color: "#5F5B73", fontSize: 15.5 }}>{r.path === "hard" ? "A strong module 1 earned the harder module 2, which is the way to the top scores." : "The easier module 2 tops out near 590. Getting about 14 or more right in module 1 opens the harder one and the higher scores."} The College Board doesn't publish its scoring, so this is an estimate.{!first && " You had seen some of these questions before, so this score may run high."}</p></section>
      <section className="sm-card"><h3 style={{ margin: "0 0 14px" }}>By area</h3>{AREAS.map((a) => { const x = qs.filter((q) => TYPE[q.type].area === a.id), ok = x.filter((q) => isRight(q, r.ans[q.id])).length; return <div key={a.id} className="rp-area"><span>{a.name}</span><b>{ok} of {x.length}</b><span className="rp-bar"><i style={{ width: `${(ok / x.length) * 100}%` }} /></span></div>; })}</section>
      {list.length > 0 && <section className="sm-card"><h3>What to study next</h3><p style={{ margin: "4px 0 8px" }}>These are the question types you missed. Open each lesson, then pass its mastery check.</p><ul className="rp-list">{list.map(([id, n]) => <li key={id}><Link to={`/sat/math/${id}`}>{TYPE[id].name}</Link><span>{n} missed</span></li>)}</ul></section>}
      <div className="sm-row" style={{ margin: "26px 0 14px" }}><h3 style={{ marginRight: "auto" }}>Your answers</h3><button className="rp-f" aria-pressed={!all} onClick={() => setAll(false)}>Missed ({missed.length})</button><button className="rp-f" aria-pressed={all} onClick={() => setAll(true)}>All 44</button></div>
      {[[1, m1], [2, m2]].map(([m, mod]) => { const show = mod.filter((q) => all || missed.includes(q)); return show.length > 0 && <div key={m}><p className="sm-kick" style={{ margin: "14px 0 8px !important" }}>Module {m}</p>{show.map((q) => { const a = r.ans[q.id], ok = isRight(q, a), did = answered(a); return (
        <details key={q.id} className="sm-card rp-q"><summary><span className={`rp-tag ${ok ? "y" : did ? "n" : "b"}`}>{ok ? "Right" : did ? "Missed" : "Blank"}</span><span>{mod.indexOf(q) + 1}. {TYPE[q.type].name}</span></summary><div className="in"><Stem q={q} />
          {q.ch ? q.ch.map((c, k) => <div key={k} className={`rp-ch${k === q.ans ? " good" : k === a ? " bad" : ""}`}><b>{L[k]}</b><span><Rich>{c}</Rich></span>{k === q.ans ? <em>{k === a ? "Your answer, right" : "Right answer"}</em> : k === a ? <em>Your answer</em> : null}</div>) : <p>You typed: <b>{did ? a : "nothing"}</b>. Right answer: <b><Rich>{q.show}</Rich></b></p>}
          <div className="rp-ex"><b>How to do it</b><ol>{q.ex.map((e, i) => <li key={i}><Rich>{e}</Rich></li>)}</ol></div><p style={{ margin: "12px 0 0" }}><Link className="rp-a" to={`/sat/math/${q.type}`}>Open the lesson</Link></p></div></details>); })}</div>; })}
      {!missed.length && !all && <p>Nothing missed. A perfect section.</p>}
    </Shell>
  );
}
