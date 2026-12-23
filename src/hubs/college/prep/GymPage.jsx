// The skill gym: endless practice with fresh numbers, worked steps after every answer. Three in a row puts a skill on the review schedule.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { quip } from "../../sat/review/coach";
import { GYM, close, makeRep } from "./gym";
import { loadBank } from "./load";
import { learn, update, usePrep } from "./store";
import Txt, { MOLS } from "./Txt";
import Shell, { WK, mix } from "./ui";

const css = WK + `.gm{display:grid; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:12px;} .gm a{background:#fff; border:1.5px solid #C3CCDA; border-radius:14px; padding:15px 18px; text-decoration:none; color:#26313F; line-height:1.45; font-size:16px;} .gm a:hover{border-color:#002855;} .gm a.ok{background:#E9F6EE; border-color:#9CCDB0;} .gm b{display:block; font:800 17.5px/1.3 'Manrope',sans-serif; color:#002855;} .gm-run{display:flex; gap:7px;} .gm-run i{width:19px; height:19px; border-radius:50%; border:2px solid #B9C4D4;} .gm-run .on{background:#2F855A; border-color:#2F855A;}`;
export function GymHome({ c }) {
  const s = usePrep(), list = Object.entries(GYM).filter(([, g]) => g.c === c.k);
  return <Shell title="Skill gym" css={css} backTo={`/college/${c.id}`} backLabel="← All units" wide><section className="cp-card"><h2>Pick a machine</h2><p className="cp-lead">Get 3 in a row and the skill turns green and joins your daily review. Every answer comes with the full working, so a miss is just a free lesson.</p></section><div className="gm">{list.map(([id, g]) => <Link key={id} className={s.gym[id]?.ok ? "ok" : ""} to={`/college/${c.id}/gym/${id}`}><b>{g.name}{s.gym[id]?.ok ? " ✓" : ""}</b>Unit {g.u}. {g.about}</Link>)}</div></Shell>;
}
export function GymSkill({ c, id }) {
  const g = GYM[id], [k, setK] = useState(0), [run, setRun] = useState(0), s = usePrep(), me = s.gym[id] || {};
  return <Shell title="Skill gym" css={css} backTo={`/college/${c.id}/gym`} backLabel="← Gym"><section className="cp-card"><div className="cp-row" style={{ justifyContent: "space-between", marginBottom: 6 }}><h2>{g.name}</h2><div className="gm-run" role="img" aria-label={`${Math.min(run, 3)} in a row`}>{[0, 1, 2].map((i) => <i key={i} className={i < run ? "on" : ""} />)}</div></div><div className="cp-stick" style={{ marginTop: 10 }}><b className="t">The move</b><Txt>{g.tip}</Txt></div>
    <Rep key={k} g={g} n={k} onDone={(ok) => { const r = ok ? run + 1 : 0; setRun(r); update((x) => { const o = (x.gym[id] ||= { n: 0, best: 0 }); o.n++; o.best = Math.max(o.best, r); if (r >= 3) o.ok = 1; }); if (r === 3) learn(["g:" + id]); }} next={() => setK(k + 1)} />
    {run >= 3 && <div className="cp-fb y" role="status"><p><b>{run} in a row.</b> {run === 3 ? "It's on your review schedule now. Keep going, or go try another one." : "Now you're just showing off."}</p></div>}{me.ok && run < 3 ? <p style={{ margin: "14px 0 0", color: "#46536A" }}>You've already earned this one. Best run: {me.best}.</p> : null}</section></Shell>;
}
/** One gym question: a number to type, or choices. */
export function Rep(p) {
  const org = "or".includes(p.g.c), [ok, setOk] = useState(!org), [err, setErr] = useState(false);
  useEffect(() => { let on = true; if (org) loadBank().then(() => on && setOk(true), () => on && setErr(true)); return () => { on = false; }; }, [org]);
  return ok ? <Ask {...p} /> : <p>{err ? "The drawings didn't load. Check your connection and refresh the page." : "Sharpening the pencils…"}</p>;
}
function Ask({ g, n, onDone, next }) {
  const [q] = useState(() => { const x = makeRep(g); return { ...x, ch: x.ch && mix(x.ch), right: x.ch?.[0] }; }), [a, setA] = useState(""), [done, setDone] = useState(false);
  const ok = q.ch ? a === q.right : close(a, q.a, q.exact), check = (v) => { if (done || v === "") return; setA(v); setDone(true); onDone(q.ch ? v === q.right : close(v, q.a, q.exact)); };
  return <div><p className="cp-stem"><Txt>{q.q}</Txt></p>{q.mol && <div className="gm-pic" dangerouslySetInnerHTML={{ __html: MOLS.get(q.mol) }} />}{q.svg && <div className="gm-pic" dangerouslySetInnerHTML={{ __html: q.svg }} />}
    {q.ch ? q.ch.map((c, i) => <button key={c} className={`cp-ch${!done ? "" : c === q.right ? " good" : c === a ? " bad" : ""}`} disabled={done} onClick={() => check(c)}><i>{"ABCD"[i]}</i><span><Txt>{c}</Txt></span></button>)
      : <form className="cp-row" onSubmit={(e) => { e.preventDefault(); check(a.trim()); }}><input className="gm-in" aria-label="Your answer" inputMode="text" autoComplete="off" value={a} disabled={done} onChange={(e) => setA(e.target.value)} placeholder={q.exact ? "" : "like 0.25 or 3.1e-5"} />{q.unit && <b><Txt>{q.unit}</Txt></b>}{!done && <button className="cp-btn" disabled={!a.trim()}>Check</button>}</form>}
    {done && <><div className={`cp-fb ${ok ? "y" : "n"}`} role="status"><h3>{quip(ok, n)}{!q.ch && !ok && <> The answer is <Txt>{`${q.show} ${q.unit || ""}`}</Txt>.</>}</h3></div><div className="wk" style={{ marginTop: 12 }}><ol>{q.s.map(([h, w], i) => <li key={i}><b><Txt>{h}</Txt></b>{w && <div className="wk-w"><Txt>{w}</Txt></div>}</li>)}</ol></div><button className="cp-btn" onClick={next}>Next</button></>}</div>;
}
