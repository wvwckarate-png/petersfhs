// The Desmos course:  /sat/math/desmos (the units)   /sat/math/desmos/:move (lesson and drill)   /sat/math/desmos/choose (which tool?)   /sat/math/desmos/sprint (the final: 10 mixed)
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Shell, { openDesmos } from "./Shell";
import Rich from "./Rich";
import Fig from "./Fig";
import { TYPE } from "./types";
import { gridOk } from "./lib";
import { recordMove, useProgress } from "./store";
import { CHOOSE, TOOLS } from "./desmosChoose";
import { learn, useReview } from "../review/store";
import { quip } from "../review/coach";
import Hook from "../review/Hook";
import Watch from "../Watch";
import { DESMOS_VIDEOS, HOME_VIDEOS } from "../videos";
import Memory from "../review/Memory";
import { MatDesmos } from "./Mat";
import { inOrder } from "../review/NextUp";
import { LEVELS, MOVES, MOVE, NOT_DESMOS, deal, nice } from "./desmosMoves";

const HOME = "/sat/math/desmos", L = "ABCD";
const css = `
.dz-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(235px,1fr)); gap:10px; margin:12px 0 28px;} .dz-t{border:1.5px solid #DAD8D0; background:#fff; border-radius:14px; padding:13px 15px; text-decoration:none; color:#2A2350; min-height:98px; display:flex; flex-direction:column; justify-content:space-between; gap:9px;} .dz-t:hover{border-color:#8D83C4;} .dz-t b{line-height:1.3;} .dz-t span{font-size:14px; color:#5F5B73;} .dz-t.ok{background:#DDF1E2; border-color:#9FD1AE;} .dz-t.ok span{color:#1D6237; font-weight:800;}
.dz-q{background:#F7F6FC; border-radius:12px; padding:13px 17px; margin:0 0 16px !important; font-size:18px;} .dz-codes{display:flex; flex-wrap:wrap; gap:8px; margin:0 0 16px;} .sm ol.dz-steps{margin:0 0 14px; padding-left:24px;} .dz-steps li{margin:0 0 9px;} .dz-tip{background:#FFF8E8; border-radius:12px; padding:12px 17px; margin:0 !important;} .dz-cap{font-size:14px; color:#5F5B73; margin:0 0 14px !important;}
.dz-for a{color:#3D3470; font-weight:700;} .dz-no{margin:10px 0 0; padding-left:22px;} .dz-no li{margin:0 0 7px;}
.dz-in{font:500 21px 'IBM Plex Mono',monospace; width:170px; padding:11px 14px; border:1.5px solid #8D87A8; border-radius:10px; color:#2A2350; background:#fff;} .dz-ch{display:flex; gap:12px; align-items:center; width:100%; text-align:left; font:400 17.5px/1.5 'Nunito',sans-serif; color:#2B2A33; background:#fff; border:1.5px solid #CFCADF; border-radius:12px; padding:10px 14px; min-height:50px; margin:0 0 9px; cursor:pointer;} .dz-ch.on{border-color:#3D3470; background:#F3F1FB;} .dz-ch.good{border-color:#3E9A5C; background:#EAF6ED;} .dz-ch.bad{border-color:#C8603A; background:#FDF0E9;} .dz-ch:disabled{cursor:default; color:#2B2A33;}
.dz-fb{border-radius:12px; padding:13px 17px; margin:14px 0 0;} .dz-fb.y{background:#EAF6ED;} .dz-fb.n{background:#FDF0E9;} .dz-fb p{margin:5px 0 0;} .dz-clock{font:500 19px 'IBM Plex Mono',monospace; margin-left:auto; color:#2A2350;} .dz-big{font:800 38px/1.2 'Manrope',sans-serif; color:#2A2350;}
.dz-nav{display:flex; justify-content:space-between; gap:18px;} .dz-nav a{color:#3D3470; font-weight:800;}`;
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const ids = MOVES.map((m) => m.id), mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);

export default function DesmosPage({ move }) {
  if (move === "choose") return <Shell title="The Desmos Course" css={css} narrow backTo={HOME} backLabel="← Desmos Course"><h2 style={{ marginBottom: 16 }}>Which tool?</h2><Choose /></Shell>;
  if (move === "sprint") return <Shell title="The Desmos Course" css={css} narrow calc backTo={HOME} backLabel="← Desmos Course"><Drill key="sprint" id="sprint" n={10} /></Shell>;
  return move ? <Lesson key={move} m={MOVE[move]} /> : <Home />;
}
const PARTS = [["The list", "Type here, one thing to a line. Press Enter for a new line."], ["The plus", "Adds a table. You'll want this for data."], ["The wrench", "Radians or Degrees, and how much of the graph you can see. Click it before question 1."], ["Zoom", "Can't see your graph? Press minus a few times. It's out there."], ["The grey dots", "Click a curve and dots appear at everything important: zeros, tops, bottoms, crossings. Click one to read it."], ["The keypad", "Buttons for square roots, absolute value and ~\\pi~, if you'd rather click than type."]];
function CalcMap() {
  const n = (x, y, k) => <g key={k}><circle cx={x} cy={y} r="14" fill="#E8A33D" stroke="#fff" strokeWidth="2" /><text x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="800" fill="#2A1C00">{k}</text></g>;
  return <svg viewBox="0 0 640 330" role="img" aria-label="A drawing of the Desmos calculator with its six important parts numbered" style={{ display: "block", width: "100%", height: "auto", border: "1px solid #D9D5EA", borderRadius: 12 }}><rect width="640" height="330" fill="#fff" /><rect width="640" height="34" fill="#14803F" /><text x="16" y="23" fontSize="16" fontWeight="800" fill="#fff">desmos</text><text x="96" y="22" fontSize="12.5" fill="#fff">Graphing Calculator, College Board Version</text>
    <rect y="34" width="226" height="34" fill="#EEEEF1" /><text x="17" y="59" fontSize="24" fill="#444">+</text><path d="M226,34V330" stroke="#BBB" /><rect y="68" width="226" height="46" fill="#F3F1FB" /><rect y="68" width="26" height="46" fill="#C8423A" /><rect y="114" width="26" height="46" fill="#2D70B3" /><path d="M0,114H226M0,160H226" stroke="#DDD" /><text x="40" y="97" fontSize="19" fontStyle="italic" fill="#222">y = x² − 4x + 2</text><text x="40" y="143" fontSize="19" fontStyle="italic" fill="#222">y = x − 3</text><rect x="10" y="294" width="48" height="26" rx="5" fill="#EEEEF1" stroke="#CCC" /><path d="M20,302h28M20,307h28M25,312h18" stroke="#555" strokeWidth="2" strokeDasharray="3 2.5" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M${246 + i * 40},34V330`} stroke="#EEE" />)}{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M226,${60 + i * 40}H640`} stroke="#EEE" />)}<path d="M326,34V330M226,180H640" stroke="#555" strokeWidth="1.6" /><path d="M310.9,34 Q406,486 501.1,34" fill="none" stroke="#C8423A" strokeWidth="3" /><path d="M297,329L592,34" fill="none" stroke="#2D70B3" strokeWidth="3" />
    <circle cx="406" cy="260" r="6" fill="#777" stroke="#fff" strokeWidth="1.5" /><rect x="604" y="42" width="28" height="28" rx="5" fill="#EEEEF1" stroke="#CCC" /><path d="M612,62l9,-9m0,0a5,5 0 1 1 4,4z" stroke="#444" strokeWidth="3" fill="none" /><rect x="604" y="78" width="28" height="50" rx="5" fill="#EEEEF1" stroke="#CCC" /><text x="618" y="99" textAnchor="middle" fontSize="19" fill="#444">+</text><text x="618" y="121" textAnchor="middle" fontSize="19" fill="#444">−</text>
    {n(203, 91, 1)}{n(52, 51, 2)}{n(586, 56, 3)}{n(586, 104, 4)}{n(430, 272, 5)}{n(78, 307, 6)}</svg>;
}
function Home() {
  const s = useProgress(), dz = s.dz || {}, ok = (m) => dz[m.id]?.ok, done = MOVES.filter(ok).length, plan = useReview().plan, next = inOrder("d", MOVES).find((m) => !ok(m)), sp = dz.sprint, all = done === MOVES.length;
  return (
    <Shell title="The Desmos Course" css={css}>
      <section className="sm-card"><h2>{all ? "You now own this calculator" : "The most powerful thing you're allowed to bring"}</h2><p className="sm-lead">Every game has equipment. In this one it's a graphing calculator, built right into the SAT and legal on every single math question. Most students use it to multiply. You're going to use it like a crowbar: {MOVES.length} moves, five units, one final exam. Learn a move, do it 3 times in a row, and it's yours.</p>
        <div style={{ height: 16, borderRadius: 9, background: "#EDEBF3", overflow: "hidden", margin: "18px 0 8px" }} aria-hidden="true"><div style={{ width: `${(done / MOVES.length) * 100}%`, height: "100%", background: "#3E9A5C" }} /></div><p><b>{done} of {MOVES.length} moves down</b>{sp?.ok ? <>, best final <b>{mmss(sp.best)}</b></> : ""}</p>
        <div className="sm-row">{plan && !all && <Link className="sm-btn" to="/sat/today">Today's workout</Link>}{!plan && next && <Link className="sm-btn" to={`${HOME}/${next.id}`}>{done ? "Next move" : "Start"}: {next.name}</Link>}<button className="sm-btn lite" onClick={openDesmos}>Open the calculator</button></div>
        <p style={{ margin: "14px 0 0", fontSize: 15.5, color: "#5F5B73" }}>It's the College Board's own version of Desmos, so what you practice here is what you'll see on test day. Use a computer if you can. The calculator sits right beside the lesson. The units below sort the moves by kind. You'll learn them in a different order, so each one shows up right beside the math it helps with.</p></section>
      <details className="sm-card" open={!done}><summary style={{ cursor: "pointer", font: "800 20px 'Manrope',sans-serif", color: "#2A2350" }}>Meet the calculator (one minute)</summary><div style={{ margin: "14px 0" }}><CalcMap /></div><ol className="dz-steps">{PARTS.map(([a, b]) => <li key={a}><b>{a}.</b> <Rich>{b}</Rich></li>)}</ol><p style={{ margin: 0 }}>Now open the real one and poke all six. You can't break it. People have tried.</p></details>
      <MatDesmos home={HOME} />
      {LEVELS.map((l) => { const ms = MOVES.filter((m) => m.lv === l.id), n = ms.filter(ok).length; return <section key={l.id}><h3 style={{ fontSize: 21 }}>{l.name}{n === ms.length ? " ✓" : ""}</h3><p style={{ margin: "2px 0 0", color: "#5F5B73" }}>{l.about}. {n} of {ms.length} done.</p><div className="dz-grid">{ms.map((m) => <Link key={m.id} className={ok(m) ? "dz-t ok" : "dz-t"} to={`${HOME}/${m.id}`}><b>{m.name}</b><span>{ok(m) ? `Done, best time ${mmss(dz[m.id].best)}` : m.saves}</span></Link>)}</div></section>; })}
      <section><h3 style={{ fontSize: 21 }}>Unit 6: Put it all together</h3><p style={{ margin: "2px 0 0", color: "#5F5B73" }}>Knowing the moves is half of it. Knowing which one, in three seconds, is the other half</p><div className="dz-grid"><Link className={dz.choose?.ok ? "dz-t ok" : "dz-t"} to={`${HOME}/choose`}><b>Which tool?</b><span>{dz.choose?.ok ? "Done, all 8" : "8 questions. Don't solve them. Just pick the weapon"}</span></Link><Link className={sp?.ok ? "dz-t ok" : "dz-t"} to={`${HOME}/sprint`}><b>The final exam</b><span>{sp?.ok ? `Passed, best time ${mmss(sp.best)}` : sp?.top ? `Best so far: ${sp.top} of 10` : "10 questions, any move, on the clock"}</span></Link></div></section>
      <Watch ids={HOME_VIDEOS.desmos} title="Watch the pros">Long guides worth your time. Start with the first one, and keep the calculator open so you can copy along.</Watch>
      <section className="sm-card"><h3>When to leave Desmos alone</h3><p style={{ margin: "4px 0 0" }}>A crowbar is a terrible toothbrush.</p><ul className="dz-no">{NOT_DESMOS.map(([a, b]) => <li key={a}><b>{a}.</b> <Rich>{b}</Rich></li>)}</ul></section>
    </Shell>
  );
}
function Choose() {
  const [round, setRound] = useState(0), qs = useMemo(() => mix(CHOOSE).slice(0, 8), [round]), [i, setI] = useState(0), [a, setA] = useState(""), [n, setN] = useState(0); // eslint-disable-line react-hooks/exhaustive-deps
  const again = () => { setRound(round + 1); setI(0); setA(""); setN(0); };
  if (i === 8) return <section className="sm-card" role="status"><div className="dz-big">{n} of 8</div><p style={{ margin: "4px 0 14px" }}>{n === 8 ? "You know when to swing and when to put it down. That's rarer than knowing the moves." : "You need all 8. Go again, the questions change."}</p><div className="sm-row"><button className={n === 8 ? "sm-btn lite" : "sm-btn"} onClick={again}>Go again</button><Link className={n === 8 ? "sm-btn" : "sm-btn lite"} to={n === 8 ? `${HOME}/sprint` : HOME}>{n === 8 ? "Take the final exam" : "All the moves"}</Link></div></section>;
  const [q, tool, why] = qs[i];
  return <section className="sm-card"><p className="sm-kick">Question {i + 1} of 8</p>{i === 0 && !a && <p style={{ color: "#5F5B73" }}>Don't solve it. Just say which tool gets there fastest.</p>}<p className="dz-q"><Rich>{q}</Rich></p><div role="group" aria-label="Tools">{Object.entries(TOOLS).map(([k, t]) => <button key={k} className={`dz-ch${a ? (k === tool ? " good" : k === a ? " bad" : "") : ""}`} disabled={!!a} onClick={() => { setA(k); const m = n + (k === tool ? 1 : 0); setN(m); if (i === 7) recordMove("choose", m, 8, 0); }}><Rich>{t}</Rich></button>)}</div>
    {a && <><div className={`dz-fb ${a === tool ? "y" : "n"}`} role="status"><b>{quip(a === tool, i)}</b><p><Rich>{why}</Rich></p></div><div className="sm-row" style={{ marginTop: 16 }}><button className="sm-btn" onClick={() => { setA(""); setI(i + 1); }}>{i < 7 ? "Next" : "See how you did"}</button></div></>}</section>;
}
function Lesson({ m }) {
  const list = inOrder("d", MOVES), i = list.indexOf(m), prev = list[i - 1], next = list[i + 1];
  return (
    <Shell title="The Desmos Course" css={css} narrow calc backTo={HOME} backLabel="← Desmos Course">
      <p className="sm-kick">{LEVELS[m.lv - 1].name}</p><h2 style={{ marginBottom: 4 }}>{m.name}</h2><p style={{ color: "#5F5B73", margin: "0 0 16px" }}>{m.saves}</p>
      <Hook id={"d:" + m.id} /><Memory id={"d:" + m.id} />
      <section className="sm-card"><p className="sm-kick">Watch it work once</p><p className="dz-q"><Rich>{m.q}</Rich></p><p className="sm-kick">Type this in the calculator</p><div className="dz-codes">{m.type.map((c) => <code key={c}>{nice(c)}</code>)}</div>{m.type.some((c) => c.includes("→")) && <p className="dz-cap">→ means press the right arrow key.</p>}
        <ol className="dz-steps">{m.steps.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ol>{m.fig && <><Fig fig={m.fig} /><p className="dz-cap">What you should see</p></>}
        <p className="dz-tip"><b>Tip:</b> <Rich>{m.tip}</Rich></p><div className="sm-row" style={{ marginTop: 16 }}><button className="sm-btn lite" onClick={openDesmos}>Open or close the calculator</button></div></section>
      <Watch key={"w" + m.id} ids={DESMOS_VIDEOS[m.id]}>The same move, shown on a screen by someone who does this all day.</Watch>
      <Drill key={m.id} id={m.id} n={3} />
      <p className="dz-for">Use it on: {m.for.map((f, j) => <span key={f}>{j ? ", " : ""}<Link to={`/sat/math/${f}`}>{TYPE[f].name}</Link></span>)}</p>
      <nav className="dz-nav" aria-label="Other moves">{prev ? <Link to={`${HOME}/${prev.id}`}>← {prev.name}</Link> : <span />}{next ? <Link to={`${HOME}/${next.id}`} style={{ textAlign: "right" }}>{next.name} →</Link> : <span />}</nav>
    </Shell>
  );
}
function Drill({ id, n }) {
  const sprint = id === "sprint", [round, setRound] = useState(0), [t0, setT0] = useState(0), [now, setNow] = useState(0), [i, setI] = useState(0), [a, setA] = useState(""), [locked, setLocked] = useState(false), [res, setRes] = useState([]);
  const qs = useMemo(() => (sprint ? mix(ids).slice(0, n) : Array(n).fill(id)).map(deal), [id, n, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const over = res.length === n && !locked, q = qs[i], secs = Math.round((now - t0) / 1000);
  useEffect(() => { if (!t0 || res.length === n) return undefined; const h = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(h); }, [t0, res.length, n]);
  const start = () => { setRound(round + 1); setI(0); setA(""); setLocked(false); setRes([]); setT0(Date.now()); setNow(Date.now()); };
  const right = q.ch ? a === q.ans : gridOk(a, q.grid), blank = a === "";
  const check = () => { if (locked || blank) return; const r = [...res, right]; setRes(r); setLocked(true); if (r.length === n) { const t = Date.now(); setNow(t); recordMove(id, r.filter(Boolean).length, n, Math.round((t - t0) / 1000)); if (!sprint && r.every(Boolean)) learn("d:" + id); } };
  const go = () => { setLocked(false); if (i < n - 1) { setI(i + 1); setA(""); } };
  const score = res.filter(Boolean).length;
  if (!t0) return <section className="sm-card"><h3>{sprint ? "The final exam" : "Now you do it"}</h3><p style={{ margin: "6px 0 14px" }}>{sprint ? "10 questions, each from a different move. Nobody tells you which one to use, which is exactly how the real thing works. All 10 to pass. Try to beat 8 minutes, then beat yourself." : "3 questions. Use the calculator even if you could do them in your head. We know you're smart. We're training your hands."}</p><button className="sm-btn gold" onClick={start}>Start</button></section>;
  if (over) return <section className="sm-card" role="status"><div className="dz-big">{score} of {n}</div><p style={{ margin: "4px 0 14px" }}>{score === n ? `All ${n}, in ${mmss(secs)}. ${sprint ? "Now beat it." : "This move is yours."}` : `You need all ${n}. Look at the steps again, then try new ones.`}</p><div className="sm-row"><button className={score === n ? "sm-btn lite" : "sm-btn"} onClick={start}>{score === n ? "Go again, faster" : "Try new ones"}</button>{sprint && <Link className="sm-btn lite" to={HOME}>All the moves</Link>}</div></section>;
  return (
    <section className="sm-card"><div className="sm-row" style={{ marginBottom: 12 }}><p className="sm-kick">Question {i + 1} of {n}</p><span className="dz-clock" role="timer">{mmss(secs)}</span></div><p style={{ fontSize: 18.5 }}><Rich>{q.q}</Rich></p>
      {q.ch ? <div role="group" aria-label="Answer choices">{q.ch.map((c, k) => <button key={k} className={`dz-ch${locked ? (k === q.ans ? " good" : k === a ? " bad" : "") : k === a ? " on" : ""}`} disabled={locked} aria-pressed={k === a} onClick={() => setA(k)}><b>{L[k]}</b><span><Rich>{c}</Rich></span></button>)}</div>
        : <><label htmlFor="dz-in" style={{ display: "block", fontWeight: 800, marginBottom: 6 }}>Your answer</label><input id="dz-in" className="dz-in" value={a} disabled={locked} maxLength={7} autoComplete="off" onChange={(e) => setA(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") check(); }} /></>}
      {locked && <div className={`dz-fb ${right ? "y" : "n"}`} role="status"><b>{quip(right, i + round)}{!right && <> The answer is <Rich>{q.ch ? L[q.ans] : q.show}</Rich>.</>}</b>{q.ex.map((e, k) => <p key={k}><Rich>{e}</Rich></p>)}{sprint && <p>The move: <Link style={{ color: "#3D3470", fontWeight: 800 }} to={`${HOME}/${q.move}`}>{MOVE[q.move].name}</Link></p>}</div>}
      <div className="sm-row" style={{ marginTop: 16 }}>{locked ? <button className="sm-btn" onClick={go}>{i < n - 1 ? "Next" : "See how you did"}</button> : <button className="sm-btn" disabled={blank} onClick={check}>Check</button>}</div></section>
  );
}
