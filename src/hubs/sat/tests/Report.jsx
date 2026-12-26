// The score report for one finished attempt: total, section scores, areas, what to study, and every question.
import { useState } from "react";
import { Link } from "react-router-dom";
import Shell from "../math/Shell";
import Rich from "../math/Rich";
import { AREAS as M_AREAS, TYPE as M_TYPE } from "../math/types";
import { MOVES } from "../math/desmosMoves";
import { useReview, update as saveReview } from "../review/store";
import { AREAS as R_AREAS, TYPE as R_TYPE } from "../rw/types";
import LessonLink from "../LessonLink";
import Passage, { PCSS, Text } from "../rw/Passage";
import { Stem, STEM } from "./Run";
import { SEC, TEST, answered, isRight, range, total } from "./store";

const css = STEM + PCSS + `
.rp-top{display:flex; flex-wrap:wrap; gap:18px 44px; align-items:flex-end;} .rp-score{font:800 62px/1 'Manrope',sans-serif; color:#2A2350;} .rp-score small{font-size:20px; color:#5F5B73;} .rp-two{display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:14px; margin:18px 0 0;} .rp-two>div{background:#F6F5FC; border-radius:14px; padding:14px 18px;} .rp-two b.n{font:800 32px/1.2 'Manrope',sans-serif; color:#2A2350; display:block;}
.rp-area{display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 14px; margin:0 0 14px;} .rp-bar{grid-column:1/-1; height:11px; border-radius:99px; background:#ECEAF4; overflow:hidden;} .rp-bar i{display:block; height:100%; background:#3D3470; border-radius:99px;}
.rp-list{list-style:none; margin:0; padding:0;} .rp-list li{display:flex; flex-wrap:wrap; justify-content:space-between; gap:4px 16px; padding:11px 0; border-top:1px solid #E5E2F0;} .rp-list li:first-child{border:0;} .rp-list a,.rp-a{color:#3D3470; font-weight:800;}
.rp-q{padding:0;} .rp-q summary{cursor:pointer; padding:14px 20px; display:flex; gap:12px; align-items:center; font-weight:700; list-style:none;} .rp-q summary::-webkit-details-marker{display:none;} .rp-q summary::after{content:"Show"; margin-left:auto; color:#3D3470; font-weight:800; font-size:15px;} .rp-q[open] summary::after{content:"Hide";} .rp-q .in{padding:4px 20px 20px;}
.rp-tag{flex-shrink:0; min-width:70px; text-align:center; font-size:14px; font-weight:800; border-radius:100px; padding:3px 11px;} .rp-tag.y{background:#DDF1E2; color:#1D6237;} .rp-tag.n{background:#FCE6DA; color:#8A3B12;} .rp-tag.b{background:#ECEBE6; color:#50544F;}
.rp-ch{display:flex; gap:12px; align-items:center; border:1.5px solid #DAD7E6; border-radius:10px; padding:9px 13px; margin:0 0 8px;} .rp-ch.good{border-color:#3E9A5C; background:#EAF6ED;} .rp-ch.bad{border-color:#C8603A; background:#FDF0E9;} .rp-ch em{margin-left:auto; font-style:normal; font-weight:800; font-size:14px; white-space:nowrap;}
.rp-ex{background:#F6F5FC; border-radius:14px; padding:15px 19px; margin:14px 0 0;} .rp-ex ol{margin:8px 0 0; padding-left:22px;} .rp-ex li{margin:0 0 7px;}
.rp-f{font:800 14.5px 'Nunito',sans-serif; border:1px solid #CFC9E8; background:#fff; color:#3D3470; border-radius:100px; padding:9px 16px; min-height:40px; cursor:pointer;} .rp-f[aria-pressed=true]{background:#3D3470; color:#fff;}`;
const WHY = [["know", "Didn't know how"], ["read", "Misread it"], ["slip", "Careless slip"], ["time", "Ran out of time"], ["trap", "Fell for the trap"]];
const FIX = { know: "Learn the lesson, and let Today's workout bring it back until it sticks.", read: "Before you answer, reread the last line and say out loud what they want. Underline it on your scratch paper.", slip: "You knew it. Let Desmos do the arithmetic, and spend your last five minutes redoing the easy ones.", time: "Skip sooner. Thirty seconds stuck means guess, mark it, and move on.", trap: "Slow down on the last two choices. Ask what mistake each wrong one was built from." };
const L = "ABCD", min = (s) => `${Math.floor(s / 60)} min ${s % 60} sec`;
const movesFor = (s, id) => (s === "math" ? MOVES.filter((m) => m.for.includes(id)) : []);
const KIT = { math: { areas: M_AREAS, type: M_TYPE, to: "/sat/math/", T: Rich }, rw: { areas: R_AREAS, type: R_TYPE, to: "/sat/reading/", T: Text } };

function Leaks({ why, wid, missed }) {
  const c = {}; missed.forEach((q) => { const w = why[wid(q)]; if (w) c[w] = (c[w] || 0) + 1; }); const n = Object.values(c).reduce((a, b) => a + b, 0), top = WHY.filter(([w]) => c[w]).sort((a, b) => c[b[0]] - c[a[0]]);
  return <section className="sm-card"><h3>Where the points leaked out</h3>{n ? <><p style={{ margin: "6px 0 0" }}>{n} of {missed.size} misses tagged.</p><ul className="rp-list">{top.map(([w, name], i) => <li key={w}><span><b>{name}: {c[w]}</b>{i === 0 && <><br />{FIX[w]}</>}</span></li>)}</ul></> : <p style={{ margin: "6px 0 0" }}>Open each question you missed below and tap why you missed it. A careless slip and a missing skill cost the same point, but they have completely different cures. This tells you which one you have.</p>}</section>;
}
export default function Report({ r, first }) {
  const [all, setAll] = useState(false), t = TEST[r.test], secs = ["rw", "math"].filter((s) => r[s]), sum = total(r), one = secs[0], main = sum ?? r[one].score, [lo, hi] = sum ? range(sum, 50, 1600, 400) : range(main);
  const why = useReview().why, wid = (q) => `${r.at}:${q}`, setWhy = (q, k) => saveReview((s) => { if (s.why[wid(q)] === k) delete s.why[wid(q)]; else s.why[wid(q)] = k; });
  const parts = secs.map((s) => ({ s, k: KIT[s], res: r[s], mods: [t[s].m1, t[s][r[s].path]] }));
  const missed = new Set(parts.flatMap((p) => p.mods.flat()).filter((q) => !isRight(q, r.ans[q.id])).map((q) => q.id)), n = parts.reduce((x, p) => x + p.mods.flat().length, 0);
  return (
    <Shell narrow free belt={false} title="Score report" css={css} backTo="/sat/tests" backLabel="← Practice tests">
      <section className="sm-card"><p className="sm-kick">{t.name}, {new Date(r.at).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</p>
        <div className="rp-top"><div><h2 style={{ fontSize: 19 }}>Estimated {sum ? "SAT" : SEC[one].name} score</h2><div className="rp-score">{main} <small>out of {sum ? "1600" : "800"}</small></div></div><b>Likely range: {lo} to {hi}</b></div>
        <div className="rp-two">{parts.map(({ s, res }) => <div key={s}>{SEC[s].name}<b className="n">{res.score}</b>Module 1: {res.m1} of {SEC[s].n} in {min(res.used[0])}<br />Module 2 ({res.path === "hard" ? "harder" : "easier"}): {res.m2} of {SEC[s].n} in {min(res.used[1])}</div>)}</div>
        <p style={{ margin: "16px 0 0", color: "#5F5B73", fontSize: 15.5 }}>{parts.some((p) => p.res.path === "easy") ? `The easier module 2 tops out near 590 for that section. About ${parts.filter((p) => p.res.path === "easy").map((p) => `${SEC[p.s].hard} right in ${SEC[p.s].name} module 1`).join(" and ")} opens the harder one and the higher scores.` : "A strong module 1 earned the harder module 2, which is the way to the top scores."} The College Board doesn't publish its scoring, so this is an estimate.{!first && " You had seen some of these questions before, so this score may run high."}</p></section>
      {parts.map(({ s, k, mods }) => { const qs = mods.flat(), by = {}; qs.filter((q) => missed.has(q.id)).forEach((q) => { by[q.type] = (by[q.type] || 0) + 1; }); const list = Object.entries(by).sort((a, b) => b[1] - a[1]); return <section key={s} className="sm-card"><h3 style={{ margin: "0 0 14px" }}>{SEC[s].name} by area</h3>
        {k.areas.map((a) => { const x = qs.filter((q) => k.type[q.type].area === a.id), ok = x.filter((q) => !missed.has(q.id)).length; return <div key={a.id} className="rp-area"><span>{a.name}</span><b>{ok} of {x.length}</b><span className="rp-bar"><i style={{ width: `${(ok / x.length) * 100}%` }} /></span></div>; })}
        {list.length > 0 && <><h3 style={{ margin: "24px 0 4px" }}>What to study next</h3><p style={{ margin: "0 0 8px" }}>Open each lesson, then pass its mastery check.</p><ul className="rp-list">{list.map(([id, c]) => <li key={id}><Link to={k.to + id}>{k.type[id].name}</Link><span>{c} missed</span></li>)}</ul>{(() => { const count = {}; list.forEach(([id, c]) => movesFor(s, id).forEach((m) => { count[m.id] = (count[m.id] || 0) + c; })); const top = MOVES.filter((m) => count[m.id]).sort((a, b) => count[b.id] - count[a.id]).slice(0, 3); return top.length > 0 && <><h3 style={{ margin: "24px 0 4px" }}>Desmos moves to practice</h3><p style={{ margin: "0 0 8px" }}>These fit the question types you missed most.</p><ul className="rp-list">{top.map((m) => <li key={m.id}><Link to={`/sat/math/desmos/${m.id}`}>{m.name}</Link><span>{m.saves}</span></li>)}</ul></>; })()}</>}</section>; })}
      {missed.size > 0 && <Leaks {...{ why, wid, missed }} />}
      <div className="sm-row" style={{ margin: "26px 0 14px" }}><h3 style={{ marginRight: "auto" }}>Your answers</h3><button className="rp-f" aria-pressed={!all} onClick={() => setAll(false)}>Missed ({missed.size})</button><button className="rp-f" aria-pressed={all} onClick={() => setAll(true)}>All {n}</button></div>
      {parts.map(({ s, k, mods }) => mods.map((mod, m) => { const show = mod.filter((q) => all || missed.has(q.id)); return show.length > 0 && <div key={s + m}><p className="sm-kick" style={{ margin: "14px 0 8px !important" }}>{SEC[s].name}, module {m + 1}</p>{show.map((q) => { const a = r.ans[q.id], ok = !missed.has(q.id), did = answered(a); return (
        <details key={q.id} className="sm-card rp-q"><summary><span className={`rp-tag ${ok ? "y" : did ? "n" : "b"}`}>{ok ? "Right" : did ? "Missed" : "Blank"}</span><span>{mod.indexOf(q) + 1}. {k.type[q.type].name}</span></summary><div className="in">{q.p !== undefined ? <><Passage q={q} /><p style={{ fontWeight: 700 }}>{q.q}</p></> : <Stem q={q} />}
          {q.ch ? q.ch.map((c, j) => <div key={j} className={`rp-ch${j === q.ans ? " good" : j === a ? " bad" : ""}`}><b>{L[j]}</b><span><k.T>{c}</k.T></span>{j === q.ans ? <em>{j === a ? "Your answer, right" : "Right answer"}</em> : j === a ? <em>Your answer</em> : null}</div>) : <p>You typed: <b>{did ? a : "nothing"}</b>. Right answer: <b><Rich>{q.show}</Rich></b></p>}
          <div className="rp-ex"><b>{s === "math" ? "How to do it" : "Why"}</b>{q.ex.length > 1 ? <ol>{q.ex.map((e, i) => <li key={i}><k.T>{e}</k.T></li>)}</ol> : <p style={{ margin: "6px 0 0" }}><k.T>{q.ex[0]}</k.T></p>}</div>{!ok && <div style={{ margin: "14px 0 0" }}><b>Why did you miss it?</b><div className="sm-row" style={{ gap: 7, marginTop: 7 }}>{WHY.map(([w, n]) => <button key={w} className="rp-f" aria-pressed={why[wid(q.id)] === w} onClick={() => setWhy(q.id, w)}>{n}</button>)}</div></div>}<LessonLink to={k.to + q.type} name={k.type[q.type].name} />{movesFor(s, q.type).length > 0 && <p style={{ margin: "8px 0 0" }}>Desmos moves for this type: {movesFor(s, q.type).map((m, i) => <span key={m.id}>{i ? ", " : ""}<Link className="rp-a" to={`/sat/math/desmos/${m.id}`}>{m.name}</Link></span>)}</p>}</div></details>); })}</div>; }))}
      {!missed.size && !all && <p>Nothing missed. A perfect score.</p>}
    </Shell>
  );
}
