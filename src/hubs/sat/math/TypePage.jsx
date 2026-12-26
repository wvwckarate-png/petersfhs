import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Shell, { openDesmos } from "./Shell";
import Rich from "./Rich";
import Fig from "./Fig";
import { AREAS, TYPES, TYPE, at as pick, make, newSeed } from "./types";
import { CRACK } from "./types/eight";
import Patch from "./Patch";
import { STATUS, statusOf, useProgress } from "./store";
import { MOVES } from "./desmosMoves";
import { MATH_VIDEOS } from "../videos";
import Watch from "../Watch";
import { inOrder } from "../review/NextUp";
import Memory from "../review/Memory";
import Hook from "../review/Hook";

const css = `
.tp-chip{display:inline-block; font-size:14px; font-weight:800; border:1px solid; border-radius:100px; padding:4px 13px;}
.tp-head{margin:0 0 20px;} .tp-head h2{margin:0 0 10px;}
.tp-sec h3{margin:0 0 12px;} .tp-sec ul,.tp-sec ol{margin:0; padding-left:24px;} .tp-sec li{margin:0 0 9px; padding-left:4px;} .tp-sec li::marker{font-weight:800; color:#6A6590;}
.tp-ex{border-top:1px solid #E5E2F0; margin-top:16px; padding-top:16px;}
.tp-ex .choices{list-style:none; padding:0; margin:0; display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:6px 18px;} .tp-ex .choices li{margin:0; padding:0;} .tp-ex .choices b{color:#6A6590; margin-right:8px;}
.tp-step{display:grid; grid-template-columns:auto minmax(0,1fr); gap:4px 14px; background:#F7F6FC; border-radius:12px; padding:13px 16px; margin:0 0 10px;} .tp-step>b{color:#3D3470; white-space:nowrap;} .tp-ans{background:#DDF1E2; color:#174E2C; border-radius:12px; padding:13px 16px; font-weight:800; margin:0 0 14px;}
.tp-basics{background:#FFF8E8; border-color:#EBD9AE;}
.tp-desmos{background:#F1F7F2; border-color:#CBE0CF;} .tp-desmos .codes{display:flex; flex-wrap:wrap; gap:8px; margin:0 0 14px;} .tp-desmos code{background:#fff; border-color:#BFD8C4;}
.tp-traps li::marker{color:#B3431B;}
.tp-go{background:#2A2350; color:#fff; border:0;} .tp-go h3{color:#fff; margin:0 0 6px;} .tp-go p{color:#DCD8F2;} .tp-go .sm-btn.lite{background:#fff;}
.tp-club{background:linear-gradient(160deg,#FFF7E2,#FFEFC8); border:2px solid #D9A32B;} .tp-clubtop{display:flex; gap:16px; align-items:center; margin:0 0 10px;} .tp-clubtop h3{margin:0;} .tp-clubtop p{margin:0 0 2px;} .tp-club ul{margin:12px 0 14px;} .tp-more{background:#fff; border-radius:12px; padding:13px 16px; margin:0 0 16px;} .tp-more summary{cursor:pointer; font-weight:800; color:#3D3470;} .tp-more[open] summary{margin:0 0 12px;}
.tp-nav{display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; font-weight:800; font-size:15.5px;} .tp-nav a{color:#3D3470; padding:8px 0;}`;
const L = "ABCD";

function Worked({ type, club }) {
  const order = useMemo(() => (club ? pick(type, 4) : [...pick(type, 1), ...pick(type, 2), ...pick(type, 3)]), [type, club]);
  const [at, setAt] = useState({ i: 0, seed: 4242 }), [shown, setShown] = useState(0);
  const q = useMemo(() => make(type.id, order[at.i % order.length], at.seed), [type, order, at]);
  const done = shown >= q.ex.length;
  return (
    <div>
      <div className="sm-q"><Fig fig={q.fig} /><p><Rich>{q.q}</Rich></p></div>
      <div aria-live="polite">{q.ex.slice(0, shown).map((e, i) => <div key={i} className="tp-step"><b>Step {i + 1}</b><div><Rich>{e}</Rich></div></div>)}
        {done && <div className="tp-ans">Answer: <Rich>{q.ch ? q.ch[q.ans] : q.show}</Rich></div>}</div>
      <div className="sm-row">{!done ? <button className="sm-btn" onClick={() => setShown(shown + 1)}>{shown ? "Next step" : "Show step 1"}</button> : <button className="sm-btn" onClick={() => { setAt({ i: at.i + 1, seed: newSeed() }); setShown(0); }}>Work through another one</button>}
        {!done && shown === 0 && <span style={{ color: "#5F5B73", fontSize: 15.5 }}>Try it on paper first.</span>}</div>
    </div>
  );
}

export default function TypePage({ id }) {
  const t = TYPE[id], s = useProgress(), st = statusOf(s, id), mine = s.t[id];
  const samples = useMemo(() => [pick(t, 1)[0], pick(t, 3).at(-1)].map((k) => make(id, k, 90210)), [id, t]);
  const list = inOrder("m", TYPES), i = list.findIndex((x) => x.id === id), prev = list[i - 1], next = list[i + 1], moves = MOVES.filter((m) => m.for.includes(id));
  return (
    <Shell narrow css={css}>
      <div className="tp-head">
        <p className="sm-kick">{AREAS.find((a) => a.id === t.area).name}</p><h2>{t.name}</h2>
        <div className="sm-row"><span className="tp-chip" style={{ background: STATUS[st].bg, color: STATUS[st].ink, borderColor: STATUS[st].edge }}>{STATUS[st].label}</span>
          {mine && mine.tries > 0 && st !== "master" && <span style={{ fontSize: 15.5 }}>Best mastery check: {mine.best} of 5</span>}
          {(st === "ready" || st === "refresh") && <Link className="sm-btn" to={`/sat/math/${id}/check`}>Go straight to the mastery check</Link>}</div>
      </div>
      <Hook id={"m:" + id} /><Memory id={"m:" + id} />
      {t.basics && <section className="sm-card tp-sec tp-basics"><h3>New to this? Start here</h3>{t.basics.map((b, j) => <p key={j}><Rich>{b}</Rich></p>)}</section>}
      <section className="sm-card tp-sec"><h3>How to spot this play</h3><ul>{t.spot.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ul>
        {samples.map((q, j) => <div key={j} className="tp-ex"><p className="sm-kick">{j ? "A harder one" : "An easier one"}</p><Fig fig={q.fig} /><p><Rich>{q.q}</Rich></p>
          {q.ch ? <ul className="choices">{q.ch.map((c, k) => <li key={k}><b>{L[k]}</b><Rich>{c}</Rich></li>)}</ul> : <p style={{ color: "#5F5B73", fontSize: 15.5, margin: 0 }}>No choices on this one. You type in the answer.</p>}</div>)}</section>
      <section className="sm-card tp-sec"><h3>How to beat it</h3><ol>{t.method.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ol></section>
      <section className="sm-card tp-sec"><h3>Watch it played, step by step</h3><Worked key={id} type={t} /></section>
      <Watch key={"w" + id} ids={MATH_VIDEOS[id]} />
      <section className="sm-card tp-sec tp-desmos"><h3>{{ yes: "The Desmos way", check: "Desmos can help a little", no: "Skip Desmos on this one" }[t.desmos.use]}</h3>
        {t.desmos.type && <><p className="sm-kick">Type this to try it</p><div className="codes">{t.desmos.type.map((c) => <code key={c}>{c.replace(/_1|x_\{1\}|\{x_1\}/g, (m) => (m === "_1" ? "₁" : "x₁")).replace(/_/g, "")}</code>)}</div>{t.desmos.type.some((c) => c.includes("→")) && <p style={{ fontSize: 15 }}>→ means press the right arrow key.</p>}</>}
        <ol>{t.desmos.steps.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ol>
        {t.desmos.use !== "no" && <div className="sm-row" style={{ marginTop: 14 }}><button className="sm-btn lite" onClick={openDesmos}>Open the calculator</button></div>}{moves.length > 0 && <p style={{ margin: "14px 0 0" }}><b>Learn the move in the Desmos course:</b> {moves.map((m, j) => <span key={m.id}>{j ? ", " : ""}<Link to={`/sat/math/desmos/${m.id}`} style={{ color: "#3D3470", fontWeight: 800 }}>{m.name}</Link></span>)}</p>}</section>
      <section className="sm-card tp-sec tp-traps"><h3>How they'll try to trick you</h3><ul>{t.traps.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ul></section>
      <section className="sm-card tp-go"><h3>Your turn</h3><p>Practice is 10 questions, easy to hard, with coaching after each one. The mastery check is 5 new questions at game speed: 7 minutes 55 seconds, the real test's pace. Get all 5 to turn this green.</p>
        <div className="sm-row"><Link className="sm-btn gold" to={`/sat/math/${id}/practice`}>Practice 10 questions</Link><Link className="sm-btn lite" to={`/sat/math/${id}/check`}>Mastery check</Link></div></section>
      <section className="sm-card tp-sec tp-club" id="club"><div className="tp-clubtop"><Patch on={!!mine?.p} size={74} /><div><p className="sm-kick">The 800 Club</p><h3>{mine?.p ? "You own this patch" : st === "master" ? "You're ready for the hard ones" : "The last five questions on the test look like this"}</h3></div></div>
        <p>{st === "master" || mine?.p ? "Same position, different grip. You already know this move. They've changed one thing, and you have to adjust. This is what the end of the harder math module feels like." : "Learn the type and pass its mastery check first. Then come back here, because this is where the top scores are won."}</p>
        <ul>{CRACK[id].map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ul>
        <details className="tp-more"><summary>Work through a hard one, step by step</summary><Worked key={"c" + id} type={t} club /></details>
        <div className="sm-row"><Link className={st === "master" ? "sm-btn gold" : "sm-btn lite"} to={`/sat/math/${id}/club`}>{mine?.p ? "Play it again" : "Earn the 800 patch: 4 questions"}</Link><Link className="sm-btn lite" to="/sat/math/club">Your patch wall</Link></div></section>
      <nav className="tp-nav" aria-label="Other question types">{prev ? <Link to={`/sat/math/${prev.id}`}>← {prev.name}</Link> : <span />}{next ? <Link to={`/sat/math/${next.id}`}>{next.name} →</Link> : <span />}</nav>
    </Shell>
  );
}
