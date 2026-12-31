// The Reading and Writing course.
//   /sat/reading               the map            /sat/reading/mixed, /sat/reading/misses
//   /sat/reading/:type         a lesson           /sat/reading/:type/practice | check
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Shell from "../math/Shell";
import { STATUS } from "../math/store";
import Passage, { PCSS, Text } from "./Passage";
import NotFoundPage from "../../../NotFoundPage";
import { AREAS, FAST, TYPES, TYPE, Q } from "./types";
import { LESSON, MORE } from "./lessons";
import Memory from "../review/Memory";
import NextUp, { inOrder } from "../review/NextUp";
import Hook from "../review/Hook";
import Watch from "../Watch";
import LessonLink from "../LessonLink";
import { HOME_VIDEOS, RW_VIDEOS } from "../videos";
import { quip } from "../review/coach";
import { learn } from "../review/store";
import { build, missedIds, record, recordCheck, statusOf, useProgress } from "./store";

const HOME = "/sat/reading", L = "ABCD", PACE = 71; // the real test: 64 minutes for 54 questions, about 71 seconds each
const css = PCSS + `
.rd-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(235px,1fr)); gap:10px; margin:0 0 26px;} .rd-t{display:flex; flex-direction:column; justify-content:space-between; gap:12px; min-height:98px; border:1px solid; border-radius:14px; padding:13px 15px; text-decoration:none; color:#2B2A33; font-weight:700; line-height:1.35;} .rd-t small{font-size:14px; font-weight:800;} .rd-t:hover{box-shadow:0 3px 14px rgba(42,35,80,.13);} @media (max-width:520px){ .rd-grid{grid-template-columns:1fr;} .rd-t{flex-direction:row; align-items:center; min-height:0;} .rd-t small{text-align:right; flex-shrink:0; max-width:44%;} }
.rd-list{margin:10px 0 0; padding-left:24px;} .rd-list li{margin:0 0 9px;} .rd-basic{background:#FFF7E6; border-color:#EFD9A8;} .rd-trap li::marker{color:#B3431B;} .rd-pill{display:inline-block; border:1px solid; border-radius:100px; padding:4px 13px; font-size:14.5px; font-weight:800;}
.rd-table{width:100%; border-collapse:collapse; margin:16px 0 0; font-size:16px;} .rd-table th{text-align:left; font-size:14px; color:#5F5B73;} .rd-table td,.rd-table th{padding:9px 12px 9px 0; border-top:1px solid #E5E2F0; vertical-align:top; line-height:1.45;} .rd-table tr:first-child th{border:0;}
.rd-step{display:grid; grid-template-columns:34px minmax(0,1fr); gap:4px 13px; padding:12px 0; border-top:1px solid #E5E2F0;} .rd-step i{width:32px; height:32px; border-radius:50%; background:#3D3470; color:#fff; display:grid; place-items:center; font:800 15.5px 'Manrope',sans-serif;} .rd-step b.t{display:block; font:800 17px/1.4 'Manrope',sans-serif; color:#2A2350; padding-top:4px;} .rd-step p{margin:3px 0 0;} .rd-step s{color:#8A86A0;}
.rd-warm{list-style:none; margin:12px 0 0; padding:0;} .rd-warm>li{border-top:1px solid #E5E2F0; padding:13px 0;} .rd-warm>li:first-child{border:0;} .rd-warm p{margin:0 0 9px; font-size:17px; line-height:1.5;} .rd-warm button{font:800 15.5px 'Nunito',sans-serif; background:#fff; color:#2A2350; border:1.5px solid #CFC9E8; border-radius:100px; padding:8px 17px; min-height:42px; cursor:pointer;} .rd-warm button:hover:not(:disabled){border-color:#6F62B5;} .rd-warm button:disabled{cursor:default; color:#5F5B73;} .rd-warm button.good{background:#DDF1E2; border-color:#3E9A5C; color:#1D6237;} .rd-warm button.bad{background:#FCE6DA; border-color:#C8603A; color:#8A3B12;} .rd-warm em.w{display:block; font-style:normal; margin:9px 0 0; color:#4E4B5E;}
.rd-more>summary{cursor:pointer; font:800 19px 'Manrope',sans-serif; color:#2A2350;} .rd-more>div{margin-top:14px;} .rd-fast{align-self:flex-start; background:#FFF1D6; color:#6B4200; border-radius:100px; padding:2px 10px; font-size:13px; font-weight:800;}
.rd-go{background:#2A2350; color:#fff;} .rd-go h3{color:#fff;} .rd-go p{color:#DAD6EE;}
.rd-ch{display:flex; align-items:center; gap:14px; width:100%; text-align:left; font:400 17px/1.5 'Nunito',sans-serif; color:#2B2A33; background:#fff; border:1.5px solid #CFCADF; border-radius:12px; padding:11px 15px; min-height:52px; margin:0 0 10px; cursor:pointer;} .rd-ch:hover:not(:disabled){border-color:#6F62B5;} .rd-ch:disabled{cursor:default; color:#2B2A33;} .rd-ch i{flex-shrink:0; width:29px; height:29px; border:1.5px solid #8D87A8; border-radius:50%; display:grid; place-items:center; font-style:normal; font-weight:800; font-size:14.5px;}
.rd-ch.on{border-color:#3D3470; background:#F3F1FB;} .rd-ch.on i{background:#3D3470; color:#fff;} .rd-ch.good{border-color:#3E9A5C; background:#EAF6ED;} .rd-ch.good i{background:#2F7D49; border-color:#2F7D49; color:#fff;} .rd-ch.bad{border-color:#C8603A; background:#FDF0E9;} .rd-ch.bad i{background:#B3431B; border-color:#B3431B; color:#fff;}
.rd-fb{border-radius:14px; padding:15px 19px; margin:14px 0 0;} .rd-fb.y{background:#EAF6ED;} .rd-fb.n{background:#FDF0E9;} .rd-fb h3{font-size:18px; margin:0 0 6px;} .rd-fb p:last-child{margin:0;}
.rd-bar{display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px 16px; margin:0 0 14px;} .rd-bar h2{font-size:21px !important;} .rd-time{font:500 19px 'IBM Plex Mono',monospace; background:#fff; border:1px solid #D9D5EA; border-radius:10px; padding:5px 13px;} .rd-ask{font-weight:700; margin:4px 0 14px !important;}
.rd-link{color:#3D3470; font-weight:800;} .rd-nav{display:flex; justify-content:space-between; gap:10px; margin:20px 0 0;} .rd-score{font:800 40px/1.15 'Manrope',sans-serif; color:#2A2350;}`;
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const Page = (p) => <Shell title="SAT Reading and Writing" css={css} backTo={HOME} backLabel="← Reading map" {...p} />;

export default function RwPage() {
  const { a, b } = useParams(), { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  if (!a) return <Home />;
  if ((a === "mixed" || a === "misses") && !b) return <Quiz key={a} mode={a} />;
  if (!Object.hasOwn(TYPE, a)) return <NotFoundPage />;
  if (!b) return <Lesson t={TYPE[a]} />;
  return b === "practice" || b === "check" ? <Quiz key={pathname} mode={b} id={a} /> : <NotFoundPage />;
}

function Home() {
  const s = useProgress(), done = TYPES.filter((t) => statusOf(s, t.id) === "master").length, miss = missedIds(s).filter((id) => Q[id]).length;
  const by = (k) => inOrder("r", TYPES).find((t) => statusOf(s, t.id) === k), go = by("refresh") || by("ready") || by("learn") || by("new");
  const word = { refresh: "Refresh", ready: "Take the check", learn: "Keep going", new: "Start" };
  return (
    <Page backTo="/sat" backLabel="← SAT Hub">
      <section className="sm-card"><h2>Reading and Writing, in {TYPES.length} skills</h2><p className="sm-lead">Every text on the real test is short, with one question each. Learn what each one wants, practice it, then get 5 out of 5 on its mastery check. Short on time? Start with the {FAST.length} marked <b>Fast points</b>. Most are rules you learn once, and they cover about half the section.</p>
        <p style={{ margin: "14px 0" }}><b>{done} of {TYPES.length} mastered</b></p>
        <div className="sm-row">{go ? <Link className="sm-btn" to={`${HOME}/${go.id}${statusOf(s, go.id) === "ready" ? "/check" : ""}`}>{word[statusOf(s, go.id)]}: {go.name}</Link> : <Link className="sm-btn" to="/sat/tests">All mastered. Take a practice test</Link>}
          <Link className="sm-btn lite" to={`${HOME}/mixed`}>Mixed review</Link>{miss > 0 && <Link className="sm-btn lite" to={`${HOME}/misses`}>Redo my misses ({miss})</Link>}</div>
        <p style={{ margin: "14px 0 0", fontSize: 15.5, color: "#5F5B73" }}>Taking a practice test also fills in this map: types you get right are marked “Ready for the check.”</p></section>
      {AREAS.map((x) => <section key={x.id}><h3 style={{ fontSize: 21 }}>{x.name}</h3><p style={{ margin: "2px 0 12px", color: "#5F5B73" }}>{x.about}</p><div className="rd-grid">{TYPES.filter((t) => t.area === x.id).map((t) => { const st = STATUS[statusOf(s, t.id)]; return <Link key={t.id} className="rd-t" to={`${HOME}/${t.id}`} style={{ background: st.bg, borderColor: st.edge }}><span>{t.name}</span>{FAST.includes(t.id) && <span className="rd-fast">Fast points</span>}<small style={{ color: st.ink }}>{st.label}</small></Link>; })}</div></section>)}
      <Watch ids={HOME_VIDEOS.rw} title="Watch the big picture">Strategy for the whole section. Good before you start, and good again the week before the test.</Watch>
    </Page>
  );
}
const List = ({ items, ol, cls = "" }) => { const E = ol ? "ol" : "ul"; return <E className={`rd-list ${cls}`}>{items.map((x, i) => <li key={i}><Text>{x}</Text></li>)}</E>; };
const Basics = ({ l }) => <><List items={l.basics} />{l.table && <div style={{ overflowX: "auto" }}><table className="rd-table"><thead><tr>{l.table[0].map((x) => <th key={x}>{x}</th>)}</tr></thead><tbody>{l.table.slice(1).map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}><Text>{x}</Text></td>)}</tr>)}</tbody></table></div>}</>;
/** A full question: pick an answer first, then see how a strong reader gets there, one step at a time. */
function Worked({ w }) {
  const [a, setA] = useState(undefined), [n, setN] = useState(0), end = n >= w.steps.length, q = { ...w, ans: w.a };
  return <><div style={{ marginTop: 10 }}><Passage q={q} /></div><p className="rd-ask">{w.q}</p><Choices q={q} a={a} locked={end} onPick={setA} />
    {w.steps.slice(0, n).map(([title, text], i) => <div key={i} className="rd-step"><i>{i + 1}</i><div><b className="t"><Text>{title}</Text></b><p><Text>{text}</Text></p></div></div>)}
    {!end && <div className="sm-row" style={{ marginTop: 14 }}><button className="sm-btn" disabled={a === undefined} onClick={() => setN(n + 1)}>{n ? "Next step" : "Show me how to think it through"}</button>{a === undefined && <span style={{ color: "#5F5B73" }}>Pick an answer first. A guess is fine.</span>}</div>}
    {end && <p role="status" style={{ margin: "12px 0 0", fontWeight: 700 }}>{a === w.a ? "You had it. Now you know why, too." : `The answer is ${L[w.a]}. Getting it wrong here is free.`}</p>}</>;
}
function Warm({ list }) {
  const [got, setGot] = useState({});
  return <ul className="rd-warm">{list.map(([text, opts, right, why], i) => <li key={i}><p><Text>{text}</Text></p><div className="sm-row" style={{ gap: 8 }}>{opts.map((o, k) => <button key={k} disabled={got[i] !== undefined} className={got[i] === undefined ? "" : k === right ? "good" : k === got[i] ? "bad" : ""} onClick={() => setGot({ ...got, [i]: k })}><Text>{o}</Text></button>)}</div>{got[i] !== undefined && <em className="w" role="status"><b>{got[i] === right ? "Yes." : "Not quite."}</b> <Text>{why}</Text></em>}</li>)}</ul>;
}
function Lesson({ t }) {
  const s = useProgress(), st = STATUS[statusOf(s, t.id)], [open, setOpen] = useState(false), i = TYPES.indexOf(t), prev = TYPES[i - 1], nx = TYPES[i + 1], l = LESSON[t.id];
  useEffect(() => { setOpen(false); }, [t]);
  return (
    <Page narrow><p className="sm-kick">{AREAS.find((x) => x.id === t.area).name}</p><h2 style={{ marginBottom: 8 }}>{t.name}</h2><p><span className="rd-pill" style={{ background: st.bg, color: st.ink, borderColor: st.edge }}>{st.label}</span> <span style={{ marginLeft: 8, color: "#5F5B73" }}>{t.share}</span></p>
      <Hook id={"r:" + t.id} /><Memory id={"r:" + t.id} />
      <section className="sm-card"><h3>The basics, from zero</h3><Basics l={l} /></section>
      <section className="sm-card"><h3>What it looks like on the test</h3><List items={t.spot} /></section>
      <section className="sm-card"><h3>The method</h3><List ol items={t.method} /></section>
      <section className="sm-card rd-basic"><h3>A short one</h3><div style={{ marginTop: 10 }}><Passage q={{ p: t.demo[0] }} /></div>{open ? <div className="rd-fb y"><Text>{t.demo[1]}</Text></div> : <button className="sm-btn" onClick={() => setOpen(true)}>Show how to think it through</button>}</section>
      <section className="sm-card"><h3>Now a real one, step by step</h3><Worked key={"k" + t.id} w={l.worked} /></section>
      <section className="sm-card"><h3>Warm up</h3><p style={{ margin: "4px 0 0", color: "#5F5B73" }}>Quick taps. Nothing here counts.</p><Warm key={"q" + t.id} list={l.warm} /></section>
      <Watch key={"w" + t.id} ids={RW_VIDEOS[t.id]}>A different voice helps. Pause when the question appears and pick your answer first.</Watch>
      <section className="sm-card"><h3>Traps to watch for</h3><List items={t.traps} cls="rd-trap" /></section>
      {(MORE[t.id] || []).map(([id, name]) => <details key={id} className="sm-card rd-more"><summary>{name}</summary><div><Basics l={LESSON[id]} /><h3 style={{ margin: "20px 0 0" }}>Step by step</h3><Worked w={LESSON[id].worked} /><h3 style={{ margin: "22px 0 0" }}>Warm up</h3><Warm list={LESSON[id].warm} /></div></details>)}
      <section className="sm-card rd-go"><h3>Your turn</h3><p style={{ margin: "6px 0 16px" }}>Practice is 7 questions, explained as you go. The mastery check is 5 questions in {mmss(5 * PACE)}, the real test's pace. Get all 5 to turn this green.</p><div className="sm-row"><Link className="sm-btn gold" to={`${HOME}/${t.id}/practice`}>Practice 7 questions</Link><Link className="sm-btn lite" to={`${HOME}/${t.id}/check`}>Mastery check</Link></div></section>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 20 }}>{prev ? <Link className="rd-link" to={`${HOME}/${prev.id}`}>← {prev.name}</Link> : <span />}{nx && <Link className="rd-link" style={{ textAlign: "right" }} to={`${HOME}/${nx.id}`}>{nx.name} →</Link>}</div>
    </Page>
  );
}

function Quiz({ mode, id }) {
  const [round, setRound] = useState(0), [begun, setBegun] = useState(mode !== "check"), qs = useMemo(() => build(mode, id, Q), [mode, id, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const back = id ? { backTo: `${HOME}/${id}`, backLabel: "← Lesson" } : {};
  if (!qs.length) return <Page narrow><section className="sm-card"><h2>Nothing to redo</h2><p className="sm-lead">Questions you miss are saved here until you get them right.</p></section></Page>;
  return <Page narrow {...back}>{begun ? <Run key={round} {...{ mode, id, qs }} again={() => { setRound(round + 1); setBegun(mode !== "check"); window.scrollTo(0, 0); }} />
    : <section className="sm-card"><h2>Mastery check: {TYPE[id].name}</h2><ul className="rd-list" style={{ marginBottom: 18 }}><li>5 questions in {mmss(5 * PACE)}.</li><li>You need all 5. If you miss one, look at why, then try again.</li></ul><button className="sm-btn" onClick={() => setBegun(true)}>Start</button></section>}</Page>;
}
function Choices({ q, a, locked, onPick }) {
  return <div role="group" aria-label="Answer choices">{q.ch.map((c, k) => <button key={k} className={`rd-ch${locked ? (k === q.ans ? " good" : k === a ? " bad" : "") : k === a ? " on" : ""}`} aria-pressed={k === a} disabled={locked} onClick={() => onPick(k)}><i>{L[k]}</i><span><Text>{c}</Text></span></button>)}</div>;
}
const Why = ({ q }) => q.ex.map((e, i) => <p key={i}><Text>{e}</Text></p>);
function Run({ mode, id, qs, again }) {
  const check = mode === "check", [i, setI] = useState(0), [ans, setAns] = useState({}), [locked, setLocked] = useState(false), [done, setDone] = useState(false);
  const [end] = useState(() => Date.now() + qs.length * PACE * 1000), [left, setLeft] = useState(qs.length * PACE), [late, setLate] = useState(false), saved = useRef(false), top = useRef(null), live = useRef(ans);
  const q = qs[i], a = ans[i], last = i === qs.length - 1; live.current = ans;
  const finish = () => { if (saved.current) return; saved.current = true; if (check) { qs.forEach((x, j) => record(x, live.current[j] === x.ans, mode)); recordCheck(id, qs.filter((x, j) => live.current[j] === x.ans).length, qs.length); } if (mode === "practice" || (check && qs.every((x, j) => live.current[j] === x.ans))) learn("r:" + id); setDone(true); window.scrollTo(0, 0); };
  const fin = useRef(finish); fin.current = finish;
  useEffect(() => { if (!check || done) return undefined; const h = setInterval(() => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(s); if (!s) { setLate(true); fin.current(); } }, 500); return () => clearInterval(h); }, [check, done, end]);
  const go = (j) => { setI(j); setLocked(false); if (top.current?.getBoundingClientRect().top < 0) top.current.scrollIntoView(); };
  if (done) {
    const score = qs.filter((x, j) => ans[j] === x.ans).length, all = score === qs.length;
    return <><section className="sm-card" role="status"><div className="rd-score">{score} of {qs.length}</div><p className="sm-lead">{check ? all ? "Mastered. This type is green on your map." : late ? "Time ran out. You need all 5 inside the time." : "You need all 5. Read why, then try again." : all ? "All right. Nice work." : "Read the ones you missed. They are saved in “Redo my misses.”"}</p>
      <div className="sm-row" style={{ marginTop: 16 }}>{mode === "practice" && <Link className="sm-btn" to={`${HOME}/${id}/check`}>Mastery check</Link>}{check && all && <NextUp id={"r:" + id} word="Next type" />}{!(check && all) && mode !== "misses" && <button className={check || !id ? "sm-btn" : "sm-btn lite"} onClick={again}>{check ? "Try again" : "Do another set"}</button>}<Link className="sm-btn lite" to={HOME}>Reading map</Link></div></section>{id && (!check || all) && <Memory id={"r:" + id} done />}
      {qs.map((x, j) => ans[j] !== x.ans && <section key={j} className="sm-card"><p className="sm-kick">Question {j + 1}, {TYPE[x.type].name}</p><Passage q={x} /><p className="rd-ask">{x.q}</p><Choices q={x} a={ans[j]} locked /><div className="rd-fb n"><Why q={x} /></div><LessonLink to={`${HOME}/${x.type}`} name={TYPE[x.type].name} /></section>)}</>;
  }
  const lock = () => { record(q, a === q.ans, mode); setLocked(true); };
  return <div ref={top}><div className="rd-bar"><h2>{check ? "Mastery check: " : mode === "practice" ? "Practice: " : ""}{id ? TYPE[id].name : mode === "mixed" ? "Mixed review" : "Redo my misses"}</h2>{check && <span className="rd-time" role="timer">{mmss(left)}</span>}</div>
    <section className="sm-card"><p className="sm-kick">Question {i + 1} of {qs.length}</p><Passage q={q} /><p className="rd-ask">{q.q}</p><Choices q={q} a={a} locked={locked} onPick={(k) => setAns({ ...ans, [i]: k })} />
      {locked && <div className={`rd-fb ${a === q.ans ? "y" : "n"}`} role="status"><h3>{quip(a === q.ans, i)}{a !== q.ans && ` The answer is ${L[q.ans]}.`}</h3><Why q={q} /><LessonLink to={`${HOME}/${q.type}`} name={TYPE[q.type].name} /></div>}
      <div className="rd-nav">{check && i > 0 ? <button className="sm-btn lite" onClick={() => go(i - 1)}>Back</button> : <span />}{!check && !locked ? <button className="sm-btn" disabled={a === undefined} onClick={lock}>Check answer</button> : last ? <button className="sm-btn gold" onClick={finish}>{check ? "Finish" : "See results"}</button> : <button className="sm-btn" onClick={() => go(i + 1)}>{check ? "Next" : "Next question"}</button>}</div></section></div>;
}
