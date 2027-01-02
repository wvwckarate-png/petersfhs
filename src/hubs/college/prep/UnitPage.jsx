// One preview unit, step by step: predict, the big picture, the ideas, play, words, exit check, teach it back.
import { cross } from "./gym-o";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Txt from "./Txt";
import Shell, { Ask, Fig, WK, Worked, mix } from "./ui";
import { GYM } from "./gym";
import { loadUnit } from "./load";
import { today } from "../../sat/review/schedule";
import { learn, read, saw, unit, usePrep } from "./store";

export const css = WK + `.up-steps{display:flex; flex-wrap:wrap; gap:7px; margin:0 0 18px;} .up-steps button{font:800 14.5px 'Nunito',sans-serif; border:1.5px solid #C3CCDA; background:#fff; color:#46536A; border-radius:100px; padding:7px 14px; min-height:38px; cursor:pointer;} .up-steps .ok{background:#E9F6EE; border-color:#9CCDB0; color:#1E5E3E;} .up-steps button[aria-current]{background:#002855; border-color:#002855; color:#fff;}
.up-moves{background:#F1EBFB; border-left:7px solid #5B3FA0; border-radius:14px; padding:15px 20px; margin:16px 0;} .up-moves b.t{display:block; font:800 16px 'Manrope',sans-serif; color:#4A3288; margin-bottom:6px;} .up-moves ol{margin:0; padding-left:24px;} .up-moves li{margin:0 0 7px; padding-left:4px;} .up-moves li::marker{font-weight:800; color:#5B3FA0;}
.up-lie{display:block; width:100%; text-align:left; font:inherit; background:#fff; border:0; border-bottom:1px solid #E2E6EE; padding:13px 15px; cursor:pointer; color:#26313F;} .up-lie:first-child{border-radius:13px 13px 0 0;} .up-lie:last-child{border:0; border-radius:0 0 13px 13px;} .up-lie:not(:disabled):hover{background:#F6F8FC;} .up-lie.bad{background:#FDEEE6;} .up-lie.good{background:#E9F6EE;} .up-lies{border:1.5px solid #C3CCDA; border-radius:14px; margin:12px 0;}
.up-ord{display:grid; gap:8px; margin:12px 0;} .up-ord button{display:flex; gap:12px; align-items:center; text-align:left; font:inherit; border:1.5px solid #C3CCDA; border-radius:12px; background:#fff; color:#26313F; padding:10px 14px; min-height:48px; cursor:pointer;} .up-ord button i{flex:none; width:29px; height:29px; border-radius:50%; background:#E6EBF3; display:grid; place-items:center; font:800 14.5px 'Nunito',sans-serif; color:#002855;} .up-ord .on{background:#E9F6EE; border-color:#9CCDB0;} .up-ord .on i{background:#2F855A; color:#fff;} .up-ord .no{border-color:#C2410C; background:#FDEEE6;}
.up-words{display:grid; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:10px; margin:16px 0;} .up-w{font:inherit; text-align:left; border:1.5px solid #C3CCDA; background:#fff; color:#26313F; border-radius:14px; padding:13px 16px; min-height:104px; cursor:pointer; line-height:1.42; font-size:16.5px;} .up-w b{font:800 17.5px 'Manrope',sans-serif; color:#002855; display:block;} .up-w.open{background:#F6F8FC;} .up-w.know{background:#E9F6EE; border-color:#9CCDB0;}
.up-t{width:100%; min-height:190px; font:inherit; border:1.5px solid #8795AB; border-radius:14px; padding:14px 16px; background:#fff; color:#26313F;} .up-keys{display:flex; flex-wrap:wrap; gap:7px; margin:12px 0;} .up-keys span{border-radius:100px; border:1.5px solid #C3CCDA; padding:4px 13px; font-weight:800; font-size:15px; color:#5E6B7F;} .up-keys .y{background:#2F855A; border-color:#2F855A; color:#fff;}
.cp-look{display:inline-flex; align-items:center; gap:9px; text-align:left; font:800 16px/1.3 'Nunito',sans-serif; color:#002855; background:#fff; border:1.5px solid #002855; border-radius:12px; padding:10px 15px; min-height:44px; cursor:pointer;} .cp-look:hover{background:#F1F5FB;} .cp-looked{background:#fff; border:1.5px solid #C3CCDA; border-radius:14px; padding:16px 18px; margin:10px 0 0;}
.up-tg{margin:16px 0 0;} .up-tg>b{font:800 16px 'Manrope',sans-serif; color:#4A3288;} .up-tg ol{list-style:none; margin:7px 0 0; padding:0; display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:7px;} .up-tg button{display:flex; gap:11px; align-items:center; width:100%; text-align:left; font:700 16px/1.3 'Nunito',sans-serif; color:#26313F; background:#fff; border:1.5px solid #C3CCDA; border-radius:12px; padding:8px 12px; min-height:46px; cursor:pointer;} .up-tg button:hover{border-color:#002855;} .up-tg button[aria-current]{background:#002855; border-color:#002855; color:#fff;} .up-tg i{flex:none; width:27px; height:27px; border-radius:50%; background:#E6EBF3; color:#002855; display:grid; place-items:center; font:800 14px 'Nunito',sans-serif;} .up-tg i.y{background:#2F855A; color:#fff;}
.up-pen{margin:0; padding-left:24px;} .up-pen li{padding:12px 0 12px 4px; border-top:1px solid #E2E6EE;} .up-pen li:first-child{border:0;} .up-pen li::marker{font-weight:800; color:#002855;} .up-pen p{margin:0 0 9px;}
.cp ul.dot{margin:0 0 14px; padding-left:24px;} .cp ul.dot li{margin-bottom:6px;}`;
/** "Review this idea": opens the part of the unit a question came from, right under the answer, so the quiz keeps its place. k = idea number, or "d0" for a Tutor time skill. */
export function Look({ u, k }) {
  const [open, setOpen] = useState(false), drill = String(k)[0] === "d", x = drill ? u.drills[k.slice(1)] : u.ideas[k];
  if (!x) return null;
  return <div style={{ margin: "14px 0 0" }}><button className="cp-look" aria-expanded={open} onClick={() => setOpen(!open)}><span aria-hidden="true">📖</span><span>{open ? "Close" : "Review this"}: <Txt>{x.t}</Txt></span></button>
    {open && <div className="cp-looked">{x.p.map((p) => <p key={p}><Txt>{p}</Txt></p>)}{drill ? <><div className="up-moves"><b className="t">The recipe</b><ol>{x.moves.map((m) => <li key={m}><Txt>{m}</Txt></li>)}</ol></div>{x.fig && <Fig u={u} id={x.fig[0]} cap={x.fig[1]} />}</> : <>{x.fig && <Fig u={u} id={x.fig[0]} cap={x.fig[1]} />}{x.fig2 && <Fig u={u} id={x.fig2[0]} cap={x.fig2[1]} />}{x.more?.map((p) => <p key={p}><Txt>{p}</Txt></p>)}</>}{x.ex && <Worked ex={x.ex} />}
      {x.stick && <div className="cp-stick"><b className="t">Make it stick</b><Txt>{x.stick}</Txt></div>}{(x.trap || x.oops) && <div className="cp-trap"><b className="t">{drill ? "The classic oops" : "Where people lose points"}</b><Txt>{x.trap || x.oops}</Txt></div>}</div>}</div>;
}
/** The exit check and reviews use every question on an idea except the first, which is the prediction. Least recently seen first. */
export const pick = (u, i, n) => { const s = read().seen; return mix(u.ideas[i].qs.map((q, k) => ({ q, i, u, k, id: `${u.id}.${i}.${k}` })).slice(1)).sort((a, b) => (s[a.id] || 0) - (s[b.id] || 0)).slice(0, n); };

/** One Tutor time problem for the exit check, least recently seen first */
const pickDrill = (u, i) => { const s = read().seen; return mix(u.drills[i].qs.map((q, k) => ({ q, i: `d${i}`, u, k, id: `${u.id}.d${i}.${k}` }))).sort((a, b) => (s[a.id] || 0) - (s[b.id] || 0))[0]; };

export default function UnitPage({ c, id, list }) {
  const [u, setU] = useState(null), [err, setErr] = useState(false);
  useEffect(() => { loadUnit(id).then(setU, () => setErr(true)); }, [id]);
  useEffect(() => { if (u?.ideas.some((x) => x.lab)) import("../labs"); }, [u]); // the interactive labs load only where a unit uses one
  const meta = list.find((x) => x.id === id);
  return <Shell title={`Unit ${meta.n}: ${meta.name}`} css={css} backTo={`/college/${c.id}`} backLabel="← All units">{u ? <Unit c={c} u={u} meta={meta} list={list} /> : <p>{err ? "This unit didn't load. Check your connection, then refresh the page." : "Loading…"}</p>}</Shell>;
}
function Unit({ c, u, meta, list }) {
  const s = usePrep(), me = s.u[u.id] || { step: 0 }, steps = useMemo(() => [["pre", "Predict"], ["pic", "Big picture"], ...u.ideas.map((x, i) => ["i" + i, `Idea ${i + 1}`]), ...(u.drills?.length ? [["tutor", "Tutor time"]] : []), ["play", "Play"], ["words", "Words"], ["exit", "Exit check"], ["teach", "Teach it"]], [u]);
  const [at, setAt] = useState(() => (me.done ? 0 : Math.min(me.step, steps.length - 1))), k = steps[at][0];
  const [lesson, setLesson] = useState(-1), go = (n, l = -1) => { setLesson(l); unit(u.id, (x) => { x.step = Math.max(x.step || 0, n); }); setAt(n); window.scrollTo(0, 0); }, next = () => go(at + 1), P = { c, u, me, next, meta, list };
  return <><nav className="up-steps" aria-label="Steps in this unit">{steps.map(([x, t], i) => <button key={x} className={i < (me.step || 0) || me.done ? "ok" : ""} aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>{t}</button>)}</nav>
    {k === "pre" ? <Predict {...P} /> : k === "pic" ? <Picture {...P} /> : k[0] === "i" ? <Idea key={k} {...P} i={Number(k.slice(1))} /> : k === "tutor" ? <Tutor key={lesson} {...P} first={lesson} /> : k === "play" ? <Play {...P} /> : k === "words" ? <Words {...P} /> : k === "exit" ? <Exit {...P} go={go} /> : <Teach {...P} />}</>;
}
function Predict({ u, next, meta }) {
  const [i, setI] = useState(-1), [ok, setOk] = useState({}), n = u.ideas.length, had = Object.values(ok).filter(Boolean).length;
  if (i < 0) return <section className="cp-card"><p className="cp-kick">The question for this unit</p><h2>{meta.q}</h2>{u.open.map((p) => <p key={p} style={{ marginTop: 13 }}><Txt>{p}</Txt></p>)}{u.link && <p><Txt>{u.link}</Txt></p>}<p><b>First, {n} predictions.</b> You haven't been taught this yet. Guess anyway.</p><button className="cp-btn gold" onClick={() => setI(0)}>Make my predictions</button></section>;
  if (i >= n) return <section className="cp-card" role="status"><div className="cp-big">{had} of {n}</div><p className="cp-lead">{had === n ? "You came in hot. The ideas will go fast, so spend your energy on the worked examples." : had > n / 2 ? "Good start. You already have hooks for most of this." : "Perfect. That's what a preview is for: being wrong now, in your own house, where nobody's grading."}</p><ul className="dot" style={{ marginTop: 14 }}>{u.ideas.map((x, j) => <li key={j}><Txt>{x.t}</Txt>: <b>{ok[j] ? "you have a head start" : "new to you"}</b></li>)}</ul><button className="cp-btn" onClick={next}>Show me the big picture</button></section>;
  return <section className="cp-card"><p className="cp-kick">Prediction {i + 1} of {n}</p><Ask key={i} quiet q={u.ideas[i].qs[0]} onDone={(r) => { setOk({ ...ok, [i]: r }); unit(u.id, (x) => { (x.pre ||= {})[i] ??= r; }); }}><p style={{ margin: "16px 0 0" }}><button className="cp-btn" onClick={() => setI(i + 1)}>{i < n - 1 ? "Next prediction" : "See where you stand"}</button></p></Ask></section>;
}
const Picture = ({ u, next, meta }) => <section className="cp-card"><p className="cp-kick">The whole unit in one picture</p><h2>{meta.q}</h2><Fig u={u} id={u.fig} cap={u.cap} />{u.story.map((p) => <p key={p}><Txt>{p}</Txt></p>)}<h3 style={{ margin: "20px 0 8px" }}>What you're about to own</h3><ul className="dot">{u.ideas.map((x) => <li key={x.t}><Txt>{x.t}</Txt></li>)}</ul><button className="cp-btn" onClick={next}>Start with idea 1</button></section>;
function Idea({ u, i, next, me }) {
  const x = u.ideas[i], [on, setOn] = useState(false), [extra, setExtra] = useState(null), last = i === u.ideas.length - 1;
  const done = (k, r) => { saw(`${u.id}.${i}.${k}`); learn([`i:${u.id}.${i}`]); setOn(true); if (!r && k === 1 && x.qs[3]) setExtra(3); };
  return <section className="cp-card"><p className="cp-kick">Idea {i + 1} of {u.ideas.length}{me.pre?.[i] ? ". You predicted this one right, so move quickly" : ""}</p><h2><Txt>{x.t}</Txt></h2><div style={{ marginTop: 13 }}>{x.p.map((p) => <p key={p}><Txt>{p}</Txt></p>)}</div>
    {x.fig && <Fig u={u} id={x.fig[0]} cap={x.fig[1]} />}{x.fig2 && <Fig u={u} id={x.fig2[0]} cap={x.fig2[1]} />}{x.lab && <college-lab name={x.lab} />}{x.more?.map((p) => <p key={p}><Txt>{p}</Txt></p>)}{x.ex && <Worked ex={x.ex} />}
    {x.stick && <div className="cp-stick"><b className="t">Make it stick</b><Txt>{x.stick}</Txt></div>}{x.trap && <div className="cp-trap"><b className="t">Where people lose points</b><Txt>{x.trap}</Txt></div>}
    <h3 style={{ margin: "24px 0 12px" }}>Your turn</h3><Ask q={x.qs[1]} n={i} onDone={(r) => done(1, r)} />{extra && <div style={{ marginTop: 26 }}><h3 style={{ marginBottom: 12 }}>One more, so it lands</h3><Ask q={x.qs[extra]} n={i + 3} onDone={(r) => done(extra, r)} /></div>}
    {on && <p style={{ margin: "20px 0 0" }}><button className="cp-btn" onClick={next}>{last ? (u.drills?.length ? "Now sit down with the tutor" : "Now play with it") : `On to idea ${i + 2}`}</button></p>}</section>;
}
/** Tutor time: a skill as a recipe, one solved together, then his turn. */
/** Tutor time lessons in teaching order. The list in the file never changes order, because saved question ids are positions in it. */
const inOrder = (D) => D.map((d, i) => [d.at ?? i + 1, i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const tried = (u, seen, i) => u.drills[i].qs.every((_, k) => seen[`${u.id}.d${i}.${k}`]);
function Tutor({ c, u, next, first }) {
  const D = u.drills, order = useMemo(() => inOrder(D), [D]), s = usePrep(), [n, setN] = useState(() => { const f = order.indexOf(first); return f >= 0 ? f : Math.max(0, order.findIndex((i) => !tried(u, s.seen, i))); });
  const i = order[n], last = n === order.length - 1, to = (x) => { setN(x); window.scrollTo(0, 0); }, done = order.filter((x) => tried(u, s.seen, x)).length, long = D.length > 4;
  const btn = (x, j) => <button key={x} className={`cp-btn${j === n ? "" : " lite"}`} aria-current={j === n ? "true" : undefined} onClick={() => to(j)}>{j + 1}. {D[x].t}</button>;
  const groups = long ? [...new Set(order.map((x) => D[x].g))] : [];
  return <><section className="cp-card"><p className="cp-kick">Tutor time</p><h2>Now learn to do it with your hands</h2><p className="cp-lead">Understanding is watching someone ride a bike. This is the bike. {D.length === 1 ? "One skill" : `${["", "", "Two", "Three", "Four"][D.length] || D.length} skills`}: the recipe, one we do together, then you drive.</p>
    {long ? <><p style={{ margin: "14px 0 0" }}><b>{done} of {D.length} done.</b> Don't do them all in one sitting. Two or three a day is plenty, and this page remembers where you stopped.</p>{groups.map((g) => <div key={g} className="up-tg"><b>{g}</b><ol>{order.map((x, j) => D[x].g === g && <li key={x}><button aria-current={j === n ? "true" : undefined} onClick={() => to(j)}><i className={tried(u, s.seen, x) ? "y" : ""}>{tried(u, s.seen, x) ? "✓" : j + 1}</i><span>{D[x].t}</span></button></li>)}</ol></div>)}</>
      : D.length > 1 && <div className="cp-row" style={{ marginTop: 14 }}>{order.map(btn)}</div>}</section>
    <Skill key={i} c={c} u={u} x={D[i]} i={i} n={n} next={last ? next : () => to(n + 1)} label={last ? "Done. Let's play" : `Next skill: ${D[order[n + 1]].t}`} /></>;
}
function Skill({ c, u, x, i, n: place, next, label }) {
  const [j, setJ] = useState(0), [res, setRes] = useState([]), n = x.qs.length, got = res.filter(Boolean).length;
  return <><section className="cp-card"><p className="cp-kick">Skill {place + 1} of {u.drills.length}{x.k ? `. ${/^Ch/.test(x.k) ? `Goes with Klein, ${x.k}` : x.k}` : ""}</p><h2><Txt>{x.t}</Txt></h2><div style={{ marginTop: 13 }}>{x.p.map((p) => <p key={p}><Txt>{p}</Txt></p>)}</div>
    <div className="up-moves"><b className="t">The recipe</b><ol>{x.moves.map((m) => <li key={m}><Txt>{m}</Txt></li>)}</ol></div>{x.fig && <Fig u={u} id={x.fig[0]} cap={x.fig[1]} />}{x.pic && <div style={{ textAlign: "center", overflowX: "auto" }} dangerouslySetInnerHTML={{ __html: cross(x.pic) }} />}<Worked ex={x.ex} /><div className="cp-trap"><b className="t">The classic oops</b><Txt>{x.oops}</Txt></div></section>
    {x.pencil && <Pencil list={x.pencil} />}
    <section className="cp-card">{j < n ? <><p className="cp-kick">You drive. Problem {j + 1} of {n}</p><Ask key={j} q={x.qs[j]} n={i * 4 + j} hints onDone={(r) => { saw(`${u.id}.d${i}.${j}`); setRes([...res, r]); }}><p style={{ margin: "16px 0 0" }}><button className="cp-btn" onClick={() => setJ(j + 1)}>{j < n - 1 ? "Next problem" : "How did I do?"}</button></p></Ask></>
      : <div role="status"><div className="cp-big">{got} of {n}</div><p className="cp-lead">{got === n ? "Clean sweep. You could teach this. In fact, in a few minutes you will." : got >= n - 1 ? "One slipped away. That's how you find out which step you were skipping." : "Good. Now you know this one needs another lap. Reread the recipe, then go again. Nobody gets the bike right the first time."}</p><div className="cp-row" style={{ marginTop: 16 }}><button className="cp-btn" onClick={next}><Txt>{label}</Txt></button><button className="cp-btn lite" onClick={() => { setJ(0); setRes([]); }}>Go again</button>{x.gym && <Link className="cp-btn lite" to={`/college/${c.id}/gym/${x.gym}`}>More reps: {GYM[x.gym].name}</Link>}</div></div>}</section></>;
}
/** Problems to draw on paper, then check against the answer. */
function Pencil({ list }) {
  const [open, setOpen] = useState({});
  return <section className="cp-card"><p className="cp-kick">Pencil problems</p><h3>Draw these on paper first</h3><p style={{ margin: "6px 0 4px" }}>Picking an answer isn't the same as making one, and exams want you to make one. Draw it, then check.</p><ol className="up-pen">{list.map(([q, a, why], i) => <li key={q}><p>Draw <Txt>{q}</Txt>.</p>{open[i] ? <div className="cp-fb y" role="status"><p><Txt>{a}</Txt></p><p><Txt>{why}</Txt></p></div> : <button className="cp-btn lite" onClick={() => setOpen({ ...open, [i]: 1 })}>I drew it. Let me check</button>}</li>)}</ol></section>;
}
function Lie({ x }) {
  const [a, setA] = useState(null);
  return <section className="cp-card"><p className="cp-kick">Spot the lie</p><h3><Txt>{x.who}</Txt></h3><p style={{ margin: "6px 0 0" }}>Exactly one line is wrong. Click it.</p><div className="up-lies">{x.lines.map((l, i) => <button key={i} className={`up-lie${a === null ? "" : i === x.bad ? " good" : i === a ? " bad" : ""}`} disabled={a !== null} onClick={() => setA(i)}><Txt>{l}</Txt></button>)}</div>{a !== null && <div className={`cp-fb ${a === x.bad ? "y" : "n"}`} role="status"><h3>{a === x.bad ? "Caught it." : "That one's true. The lie is in green."}</h3><p><Txt>{x.why}</Txt></p></div>}</section>;
}
function Order({ x }) {
  const items = useMemo(() => { let m = mix(x.items); if (m.every((t, i) => t === x.items[i])) m = [...m.slice(1), m[0]]; return m; }, [x]), [on, setOn] = useState([]), [no, setNo] = useState(null), all = on.length === x.items.length;
  return <section className="cp-card"><p className="cp-kick">Put it in order</p><h3><Txt>{x.q}</Txt></h3><p style={{ margin: "6px 0 0" }}>Click what happens first, then second, and so on.</p><div className="up-ord">{items.map((t) => { const n = on.indexOf(t); return <button key={t} className={n >= 0 ? "on" : no === t ? "no" : ""} disabled={n >= 0} onClick={() => { if (t === x.items[on.length]) { setOn([...on, t]); setNo(null); } else setNo(t); }}><i>{n >= 0 ? n + 1 : ""}</i><span><Txt>{t}</Txt></span></button>; })}</div>{no && <p role="status" style={{ color: "#8F2F06", fontWeight: 800 }}>Not that one yet. What has to happen before it?</p>}{all && <div className="cp-fb y" role="status"><p><b>That's the order.</b> {x.why && <Txt>{x.why}</Txt>}</p></div>}</section>;
}
function Draw({ u, x }) {
  const [open, setOpen] = useState(false);
  return <section className="cp-card"><p className="cp-kick">Draw it from memory</p><h3><Txt>{x.q}</Txt></h3><p style={{ margin: "6px 0 14px" }}>Paper, pencil, two minutes. Ugly is fine. Stick figures have carried science for centuries.</p>{!open ? <button className="cp-btn lite" onClick={() => setOpen(true)}>I drew it. Let me check</button> : <><p><b>Your drawing should have:</b></p><ul className="dot">{x.list.map((t) => <li key={t}><Txt>{t}</Txt></li>)}</ul><Fig u={u} id={x.fig} /><p>Add whatever you missed in a different color. Those are the parts to look at tomorrow.</p></>}</section>;
}
const Play = ({ c, u, next }) => <>{u.lie && <Lie x={u.lie} />}{u.order && <Order x={u.order} />}{u.draw && <Draw u={u} x={u.draw} />}{u.gym?.length > 0 && <section className="cp-card"><p className="cp-kick">The skill gym</p><h3>Get your reps in</h3><p style={{ margin: "6px 0 14px" }}>This unit has skills you learn with your hands. Get 3 in a row on each. New numbers every time.</p><div className="cp-row">{u.gym.map((g) => <Link key={g} className="cp-btn lite" to={`/college/${c.id}/gym/${g}`}>{GYM[g].name}</Link>)}</div></section>}<button className="cp-btn" onClick={next}>On to the words</button></>;
function Words({ u, next }) {
  const [open, setOpen] = useState({}), [know, setKnow] = useState({}), n = Object.keys(know).length, all = u.words.length;
  return <section className="cp-card"><p className="cp-kick">{all} words</p><h2>The words lecture will assume you know</h2><p style={{ marginTop: 10 }}>Read a word, say what it means, then tap to check. Tap once more when you've got it.</p><div className="up-words">{u.words.map(([w, d]) => <button key={w} className={`up-w${know[w] ? " know" : open[w] ? " open" : ""}`} aria-expanded={!!open[w]} onClick={() => (open[w] ? setKnow({ ...know, [w]: 1 }) : setOpen({ ...open, [w]: 1 }))}><b><Txt>{w}</Txt></b>{open[w] && <Txt>{d}</Txt>}</button>)}</div>
    <div className="cp-row"><button className="cp-btn" disabled={n < all} onClick={() => { learn(u.words.map(([w]) => `w:${u.id}.${w}`)); next(); }}>Take the exit check</button>{n < all && <span style={{ color: "#46536A" }}>{n} of {all}</span>}</div></section>;
}
function Exit({ c, u, me, next, list, go }) {
  const [round, setRound] = useState(0), [qs, setQs] = useState(null), [j, setJ] = useState(0), [res, setRes] = useState([]);
  useEffect(() => { // two questions on each idea, plus three from units already finished
    let live = true; const s = read(), old = mix(list.filter((x) => x.id !== u.id && s.u[x.id]?.done)).slice(0, 3);
    Promise.all(old.map((x) => loadUnit(x.id).catch(() => null))).then((us) => { if (live) setQs([...mix([...u.ideas.flatMap((_, i) => pick(u, i, 2)), ...mix((u.drills || []).map((_, i) => pickDrill(u, i))).slice(0, 6)]), ...us.filter(Boolean).map((o) => pick(o, Math.floor(Math.random() * o.ideas.length), 1)[0])]); });
    return () => { live = false; };
  }, [round, u, list]);
  if (!qs) return <p>Loading…</p>;
  if (j >= qs.length) {
    const n = res.filter(Boolean).length, pct = Math.round((n / qs.length) * 100), pass = pct >= 80, miss = [...new Set(qs.filter((q, i) => !res[i]).map((q) => (q.u.id === u.id ? q.i : -1)))];
    return <section className="cp-card" role="status"><div className="cp-big">{n} of {qs.length}</div><p className="cp-lead">{pass ? "That's a pass. When this shows up on a lecture slide, you'll be the one nodding." : "Not there yet, and now you know exactly where. 80% passes. Reread what's below and go again, with different questions."}</p>{miss.length > 0 && <><p style={{ margin: "14px 0 6px" }}><b>Look again at:</b></p><ul className="dot">{miss.map((i) => <li key={i}>{i < 0 ? "A question from an earlier unit. It'll come back in your daily review" : <button className="cp-look" onClick={() => (i[0] === "d" ? go(u.ideas.length + 2, Number(i.slice(1))) : go(i + 2))}><span aria-hidden="true">📖</span><Txt>{i[0] === "d" ? `Tutor time: ${u.drills[i.slice(1)].t}` : `Idea ${i + 1}: ${u.ideas[i].t}`}</Txt></button>}</li>)}</ul></>}<div className="cp-row" style={{ marginTop: 16 }}>{(pass || me.best >= 80) && <button className="cp-btn" onClick={next}>Last step: teach it</button>}<button className={pass ? "cp-btn lite" : "cp-btn"} onClick={() => { setQs(null); setJ(0); setRes([]); setRound(round + 1); }}>Go again</button></div></section>;
  }
  const q = qs[j];
  return <section className="cp-card"><p className="cp-kick">Exit check, question {j + 1} of {qs.length}{q.u.id !== u.id ? `. A blast from Unit ${q.u.n}` : ""}</p><Ask key={q.id + round} q={q.q} n={j} onDone={(r) => { const all = [...res, r]; setRes(all); saw(q.id); if (j === qs.length - 1) unit(u.id, (x) => { x.best = Math.max(x.best || 0, Math.round((all.filter(Boolean).length / qs.length) * 100)); if (x.best >= 80) x.done ||= today(); }); }}><Look u={q.u} k={q.i} /><p style={{ margin: "16px 0 0" }}><button className="cp-btn" onClick={() => setJ(j + 1)}>{j < qs.length - 1 ? "Next" : "See how you did"}</button></p></Ask></section>;
}
function Teach({ c, u, me, list, meta }) {
  const [t, setT] = useState(me.teach || ""), [open, setOpen] = useState(false), low = t.toLowerCase(), hit = (k) => k.slice(1).concat(k[0]).some((w) => low.includes(w.toLowerCase())), nx = list.find((x) => x.n === meta.n + 1), n = u.teach.keys.filter(hit).length;
  return <section className="cp-card"><p className="cp-kick">Teach it back</p><h2><Txt>{u.teach.q}</Txt></h2><p style={{ marginTop: 10 }}>No notes. Write like you're explaining it to a smart friend who skipped class. If you get stuck, that's the part you don't know yet, which is the entire point of doing this.</p>
    <textarea className="up-t" aria-label="Your explanation" value={t} onChange={(e) => setT(e.target.value)} onBlur={() => unit(u.id, (x) => { x.teach = t; })} placeholder="Okay, so basically…" />
    {!open ? <button className="cp-btn" style={{ marginTop: 12 }} disabled={t.trim().split(/\s+/).length < 25} onClick={() => { unit(u.id, (x) => { x.teach = t; }); setOpen(true); }}>Check my explanation</button> : <div role="status"><p style={{ margin: "14px 0 0" }}><b>You used {n} of the {u.teach.keys.length} key ideas.</b> {n < u.teach.keys.length ? "Work the grey ones in, above, and watch them turn green." : "All of them. Nicely done."}</p><div className="up-keys">{u.teach.keys.map((k) => <span key={k[0]} className={hit(k) ? "y" : ""}><Txt>{k[0]}</Txt></span>)}</div><div className="cp-stick"><b className="t">One good answer</b><Txt>{u.teach.model}</Txt></div>
      <p>{me.done ? "This unit is on your review schedule: tomorrow, day 3, day 7." : "Pass the exit check to finish this unit."}</p><div className="cp-row">{nx && <Link className="cp-btn" to={`/college/${c.id}/${nx.n}`}>Next: {nx.name}</Link>}<Link className="cp-btn lite" to={`/college/${c.full}`}>Go deeper in the full course</Link></div></div>}
    {!open && t.trim().split(/\s+/).length < 25 && <p style={{ margin: "10px 0 0", color: "#46536A" }}>At least 25 words. You've written {t.trim() ? t.trim().split(/\s+/).length : 0}.</p>}</section>;
}
