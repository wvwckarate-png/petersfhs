// The Desmos Lab:  /sat/math/desmos (the map)   /sat/math/desmos/:move (lesson and drill)   /sat/math/desmos/sprint (10 mixed)
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Shell, { openDesmos } from "./Shell";
import Rich from "./Rich";
import Fig from "./Fig";
import { TYPE, newSeed } from "./types";
import { gridOk, rng } from "./lib";
import { recordMove, useProgress } from "./store";
import { LEVELS, MOVES, MOVE, NOT_DESMOS } from "./desmosMoves";

const HOME = "/sat/math/desmos", L = "ABCD";
const css = `
.dz-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(235px,1fr)); gap:10px; margin:12px 0 28px;} .dz-t{border:1.5px solid #DAD8D0; background:#fff; border-radius:14px; padding:13px 15px; text-decoration:none; color:#2A2350; min-height:98px; display:flex; flex-direction:column; justify-content:space-between; gap:9px;} .dz-t:hover{border-color:#8D83C4;} .dz-t b{line-height:1.3;} .dz-t span{font-size:14px; color:#5F5B73;} .dz-t.ok{background:#DDF1E2; border-color:#9FD1AE;} .dz-t.ok span{color:#1D6237; font-weight:800;}
.dz-q{background:#F7F6FC; border-radius:12px; padding:13px 17px; margin:0 0 16px !important; font-size:18px;} .dz-codes{display:flex; flex-wrap:wrap; gap:8px; margin:0 0 16px;} .sm ol.dz-steps{margin:0 0 14px; padding-left:24px;} .dz-steps li{margin:0 0 9px;} .dz-tip{background:#FFF8E8; border-radius:12px; padding:12px 17px; margin:0 !important;} .dz-cap{font-size:14px; color:#5F5B73; margin:0 0 14px !important;}
.dz-for a{color:#3D3470; font-weight:700;} .dz-no{margin:10px 0 0; padding-left:22px;} .dz-no li{margin:0 0 7px;}
.dz-in{font:500 21px 'IBM Plex Mono',monospace; width:170px; padding:11px 14px; border:1.5px solid #8D87A8; border-radius:10px; color:#2A2350; background:#fff;} .dz-ch{display:flex; gap:12px; align-items:center; width:100%; text-align:left; font:400 17.5px/1.5 'Nunito',sans-serif; color:#2B2A33; background:#fff; border:1.5px solid #CFCADF; border-radius:12px; padding:10px 14px; min-height:50px; margin:0 0 9px; cursor:pointer;} .dz-ch.on{border-color:#3D3470; background:#F3F1FB;} .dz-ch.good{border-color:#3E9A5C; background:#EAF6ED;} .dz-ch.bad{border-color:#C8603A; background:#FDF0E9;} .dz-ch:disabled{cursor:default; color:#2B2A33;}
.dz-fb{border-radius:12px; padding:13px 17px; margin:14px 0 0;} .dz-fb.y{background:#EAF6ED;} .dz-fb.n{background:#FDF0E9;} .dz-fb p{margin:5px 0 0;} .dz-clock{font:500 19px 'IBM Plex Mono',monospace; margin-left:auto; color:#2A2350;} .dz-big{font:800 38px/1.2 'Manrope',sans-serif; color:#2A2350;}
.dz-nav{display:flex; justify-content:space-between; gap:18px;} .dz-nav a{color:#3D3470; font-weight:800;}`;
const nice = (c) => c.replace(/\{x_1\}/g, "x₁").replace(/_1/g, "₁");
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const deal = (id) => { for (;;) { const q = MOVE[id].gen(rng(newSeed())); if (q && q.ok !== false) return { ...q, move: id }; } };
const ids = MOVES.map((m) => m.id), mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);

export default function DesmosPage({ move }) {
  if (move === "sprint") return <Shell title="Desmos Lab" css={css} narrow calc backTo={HOME} backLabel="← Desmos Lab"><Drill key="sprint" id="sprint" n={10} /></Shell>;
  return move ? <Lesson key={move} m={MOVE[move]} /> : <Home />;
}
function Home() {
  const s = useProgress(), dz = s.dz || {}, done = MOVES.filter((m) => dz[m.id]?.ok).length, next = MOVES.find((m) => !dz[m.id]?.ok), sp = dz.sprint;
  return (
    <Shell title="Desmos Lab" css={css}>
      <section className="sm-card"><h2>The calculator is the cheat code</h2><p className="sm-lead">Desmos is built into the SAT, and it is allowed on every math question. These {MOVES.length} moves turn many of them into 20 seconds of typing. You learn each move, then use it on 3 questions. Get all 3 to turn it green.</p>
        <p style={{ margin: "14px 0" }}><b>{done} of {MOVES.length} moves down</b>{sp?.ok ? <>, best sprint <b>{mmss(sp.best)}</b></> : ""}</p>
        <div className="sm-row">{next && <Link className="sm-btn" to={`${HOME}/${next.id}`}>{done ? "Next" : "Start"}: {next.name}</Link>}<Link className={next ? "sm-btn lite" : "sm-btn"} to={`${HOME}/sprint`}>Sprint: 10 mixed questions</Link><button className="sm-btn lite" onClick={openDesmos}>Open the calculator</button></div>
        <p style={{ margin: "14px 0 0", fontSize: 15.5, color: "#5F5B73" }}>This is Desmos's own College Board version, the one inside the test. Use a computer if you can, so the calculator sits beside the question.</p></section>
      {LEVELS.map((l) => <section key={l.id}><h3 style={{ fontSize: 21 }}>{l.name}</h3><p style={{ margin: "2px 0 0", color: "#5F5B73" }}>{l.about}</p><div className="dz-grid">{MOVES.filter((m) => m.lv === l.id).map((m) => <Link key={m.id} className={dz[m.id]?.ok ? "dz-t ok" : "dz-t"} to={`${HOME}/${m.id}`}><b>{m.name}</b><span>{dz[m.id]?.ok ? `Done, best time ${mmss(dz[m.id].best)}` : m.saves}</span></Link>)}</div></section>)}
      <section className="sm-card"><h3>When to leave Desmos alone</h3><ul className="dz-no">{NOT_DESMOS.map(([a, b]) => <li key={a}><b>{a}.</b> <Rich>{b}</Rich></li>)}</ul></section>
    </Shell>
  );
}
function Lesson({ m }) {
  const i = MOVES.indexOf(m), prev = MOVES[i - 1], next = MOVES[i + 1];
  return (
    <Shell title="Desmos Lab" css={css} narrow calc backTo={HOME} backLabel="← Desmos Lab">
      <p className="sm-kick">{LEVELS[m.lv - 1].name}</p><h2 style={{ marginBottom: 4 }}>{m.name}</h2><p style={{ color: "#5F5B73", margin: "0 0 16px" }}>{m.saves}</p>
      <section className="sm-card"><p className="dz-q"><Rich>{m.q}</Rich></p><p className="sm-kick">Type this in the calculator</p><div className="dz-codes">{m.type.map((c) => <code key={c}>{nice(c)}</code>)}</div>{m.type.some((c) => c.includes("→")) && <p className="dz-cap">→ means press the right arrow key.</p>}
        <ol className="dz-steps">{m.steps.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ol>{m.fig && <><Fig fig={m.fig} /><p className="dz-cap">What you should see</p></>}
        <p className="dz-tip"><b>Tip:</b> <Rich>{m.tip}</Rich></p><div className="sm-row" style={{ marginTop: 16 }}><button className="sm-btn lite" onClick={openDesmos}>Open or close the calculator</button></div></section>
      <Drill id={m.id} n={3} />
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
  const check = () => { if (locked || blank) return; const r = [...res, right]; setRes(r); setLocked(true); if (r.length === n) { const t = Date.now(); setNow(t); recordMove(id, r.filter(Boolean).length, n, Math.round((t - t0) / 1000)); } };
  const go = () => { setLocked(false); if (i < n - 1) { setI(i + 1); setA(""); } };
  const score = res.filter(Boolean).length;
  if (!t0) return <section className="sm-card"><h3>{sprint ? "Sprint" : "Now you do it"}</h3><p style={{ margin: "6px 0 14px" }}>{sprint ? "10 questions, each from a different move. Nobody tells you which one to use. Try to beat 8 minutes, then beat your own time." : "3 questions. Use the calculator, even if you could do them in your head. The goal is fast hands."}</p><button className="sm-btn gold" onClick={start}>Start</button></section>;
  if (over) return <section className="sm-card" role="status"><div className="dz-big">{score} of {n}</div><p style={{ margin: "4px 0 14px" }}>{score === n ? `All ${n}, in ${mmss(secs)}. ${sprint ? "Now beat it." : "This move is green."}` : `You need all ${n}. Look at the steps again, then try new ones.`}</p><div className="sm-row"><button className={score === n ? "sm-btn lite" : "sm-btn"} onClick={start}>{score === n ? "Go again, faster" : "Try new ones"}</button>{sprint && <Link className="sm-btn lite" to={HOME}>All the moves</Link>}</div></section>;
  return (
    <section className="sm-card"><div className="sm-row" style={{ marginBottom: 12 }}><p className="sm-kick">Question {i + 1} of {n}</p><span className="dz-clock" role="timer">{mmss(secs)}</span></div><p style={{ fontSize: 18.5 }}><Rich>{q.q}</Rich></p>
      {q.ch ? <div role="group" aria-label="Answer choices">{q.ch.map((c, k) => <button key={k} className={`dz-ch${locked ? (k === q.ans ? " good" : k === a ? " bad" : "") : k === a ? " on" : ""}`} disabled={locked} aria-pressed={k === a} onClick={() => setA(k)}><b>{L[k]}</b><span><Rich>{c}</Rich></span></button>)}</div>
        : <><label htmlFor="dz-in" style={{ display: "block", fontWeight: 800, marginBottom: 6 }}>Your answer</label><input id="dz-in" className="dz-in" value={a} disabled={locked} maxLength={7} autoComplete="off" onChange={(e) => setA(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") check(); }} /></>}
      {locked && <div className={`dz-fb ${right ? "y" : "n"}`} role="status"><b>{right ? "Right" : <>Not this time. The answer is <Rich>{q.ch ? L[q.ans] : q.show}</Rich>.</>}</b>{q.ex.map((e, k) => <p key={k}><Rich>{e}</Rich></p>)}{sprint && <p>The move: <Link style={{ color: "#3D3470", fontWeight: 800 }} to={`${HOME}/${q.move}`}>{MOVE[q.move].name}</Link></p>}</div>}
      <div className="sm-row" style={{ marginTop: 16 }}>{locked ? <button className="sm-btn" onClick={go}>{i < n - 1 ? "Next" : "See how you did"}</button> : <button className="sm-btn" disabled={blank} onClick={check}>Check</button>}</div></section>
  );
}
