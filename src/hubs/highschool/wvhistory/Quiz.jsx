// Questions: a round with an explanation after each one, and a full 50-question practice test that is graded at the end.
import { useEffect, useRef, useState } from "react";
import Explanation from "../../shared/Explanation";
import ChoiceHotkeys from "../../shared/ChoiceHotkeys";
import Md from "./Md";
import { Extra } from "./Show";
import { BOX, FIND, LESSON } from "./content";
import { UNIT_NAMES } from "./lessons";
import { answer, finish, mark } from "./store";
import { Tested } from "./Lesson";

const L = "ABCDE", GOOD = ["Right.", "Yes. That one's yours.", "Correct. The mountains approve.", "Got it.", "Right again. Somebody's been studying.", "Yep. On to the next."];
export function Question({ q, a, done, onPick }) {
  return <><p className="c5-stem"><Md t={q.stem} /></p><Extra x={q.extra} />{!done && <ChoiceHotkeys q={q} onPick={(_, i) => onPick(i)} />}
    <div className="c5-choices">{q.choices.map((c, i) => <button key={i} type="button" disabled={done} aria-pressed={done ? undefined : a === i} data-state={!done ? (a === i ? "picked" : "") : i === q.correct ? "right" : i === a ? "wrong" : "off"} onClick={() => onPick(i)}><b>{L[i]}</b><span><Md t={c} /></span></button>)}</div></>;
}
export function Why({ q, a, onLesson }) {
  const ok = a === q.correct;
  return <div className="c5-fb" role="status"><p className={ok ? "ok" : "no"}>{ok ? GOOD[q.id.length * 7 % GOOD.length] : a === undefined ? `You left this one blank. The answer is ${L[q.correct]}.` : `Not this time. The answer is ${L[q.correct]}. It'll come back for a second chance.`}</p><p className="c5-why"><Explanation text={q.explanation} picked={a ?? -1} correct={q.correct} /></p><button type="button" className="c5-link" onClick={() => onLesson(q.lesson)}>Go back to lesson {q.lesson}: {LESSON[q.lesson].title}</button></div>;
}
export function Round({ s, name, label, onLesson, onDone }) {
  const o = s.open[name], first = o.ids.findIndex((id) => o.a[id] === undefined), [at, setAt] = useState(first < 0 ? o.ids.length - 1 : first), box = useRef(null), id = o.ids[at], q = FIND[id], a = o.a[id], done = a !== undefined;
  useEffect(() => { if (!q) answer(name, id, -1); }, [q, name, id]); // a question that has since been retired never blocks a round
  const on = () => { if (at + 1 < o.ids.length) { setAt(at + 1); box.current?.scrollIntoView({ block: "start" }); } else onDone(); };
  if (!q) return <section className="c5-card"><p>This question was replaced.</p><button type="button" className="c5-btn" onClick={on}>Next</button></section>;
  return <section className="c5-card c5-round" ref={box}><div className="c5-head"><h3>{label}</h3><span>Question {at + 1} of {o.ids.length}</span></div>
    <div className="c5-dots" aria-hidden="true">{o.ids.map((x, i) => <i key={x} data-s={o.a[x] === undefined ? (i === at ? "now" : "") : o.ok[x] ? "ok" : "no"} />)}</div>
    {s.owe[id] && !done && <p className="c5-tag">Second chance: you missed this one before</p>}
    <Question q={q} a={a} done={done} onPick={(i) => { if (!done) answer(name, id, i); }} />
    {done && <><Why q={q} a={a} onLesson={onLesson} /><div className="c5-row"><span /><button type="button" className="c5-btn" onClick={on}>{at + 1 < o.ids.length ? "Next question" : "See how it went"}</button></div></>}</section>;
}
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
export function Test({ s, name, title, onLesson, onLeave }) {
  const o = s.open[name], [at, setAt] = useState(() => (o.res ? 0 : Math.max(0, o.ids.findIndex((id) => o.a[id] === undefined)))), [sec, setSec] = useState(o.sec || 0), [hide, setHide] = useState(false), [sure, setSure] = useState(false), [look, setLook] = useState(-1), t = useRef(sec);
  useEffect(() => { if (o.res) return undefined; const h = setInterval(() => { t.current++; setSec(t.current); if (t.current % 15 === 0) mark(name, null, null, t.current); }, 1000); return () => clearInterval(h); }, [name, o.res]);
  const n = o.ids.length, left = o.ids.filter((id) => o.a[id] === undefined).length;
  if (o.res) return <Report o={o} title={title} look={look} setLook={setLook} onLesson={onLesson} onLeave={onLeave} />;
  const id = o.ids[at], q = FIND[id];
  return <><div className="wv-tbar"><span>{title}</span><span>{hide ? "" : t.current > 2700 ? `${clock(sec)} (over 45 minutes, keep going)` : `${clock(sec)} of 45:00`} <button type="button" className="c5-link" style={{ color: "#FFD978", marginLeft: 8 }} onClick={() => setHide(!hide)}>{hide ? "Show the clock" : "Hide"}</button></span></div>
    <section className="c5-card"><div className="c5-head"><h3>Question {at + 1} of {n}</h3><span>{left ? `${left} left to answer` : "All answered"}</span></div><Question q={q} a={o.a[id]} onPick={(i) => { mark(name, id, i, t.current); setSure(false); }} />
      <div className="c5-row"><button type="button" className="c5-btn soft" disabled={!at} onClick={() => setAt(at - 1)}>Back</button>{at + 1 < n ? <button type="button" className="c5-btn" disabled={o.a[id] === undefined} onClick={() => setAt(at + 1)}>{o.a[id] === undefined ? "Pick an answer first" : "Next question"}</button> : <button type="button" className="c5-btn" disabled={left > 0} onClick={() => (sure ? finish(name, t.current) : setSure(true))}>{sure ? "Yes, grade it" : "Hand it in"}</button>}</div>
      {sure && <p className="c5-lead">Once you hand it in, your answers are locked. Want to look back at any first?</p>}
      <p className="c5-lead" style={{ fontSize: 15.5 }}>Just like the real test, you can go back and change an answer, but you can't skip ahead. Not sure? Cross out the silly ones and pick the best of what's left.</p>
      <div className="wv-qs" role="group" aria-label="Questions">{o.ids.map((x, i) => <button key={x} type="button" data-s={o.a[x] === undefined ? "" : "a"} aria-current={i === at ? "step" : undefined} disabled={o.a[x] === undefined && i !== at && o.ids.slice(0, i).some((y) => o.a[y] === undefined)} onClick={() => setAt(i)} aria-label={`Question ${i + 1}`}>{i + 1}</button>)}</div></section>
    <button type="button" className="c5-link" onClick={() => { mark(name, null, null, t.current); onLeave(); }}>Save and finish later</button></>;
}
function Report({ o, title, look, setLook, onLesson, onLeave }) {
  const { ok, n } = o.res, u = {}; for (const id of o.ids) { const x = (u[FIND[id].unit] ||= [0, 0]); x[1]++; if (o.ok[id]) x[0]++; }
  const miss = o.ids.filter((id) => !o.ok[id]), boxes = [...new Set(miss.map((id) => FIND[id].box).filter(Boolean))].slice(0, 6), q = look >= 0 && FIND[o.ids[look]];
  return <><section className="c5-card"><p className="c5-kick">{title}, finished in {clock(o.sec || 0)}</p><p className="wv-big">{ok} of {n}</p><p className="c5-lead">{ok >= 45 ? "That's a horseshoe kind of score. Frame it. Then clear the few you missed." : ok >= 38 ? "Strong. You know this state. The misses below are the cheapest points you'll ever pick up." : ok >= 28 ? "Good start. More than half is already in your head. The list below shows where the rest is hiding." : "Now you know exactly what to work on, and that's what a practice test is for. Start with the lowest bars."} Everything you missed comes back in your reviews.</p>
    <ul className="wv-bars">{Object.entries(u).sort((a, b) => a[0] - b[0]).map(([k, [a, b]]) => <li key={k}><span>{k}. {UNIT_NAMES[k]}</span><i><b style={{ width: `${(a / b) * 100}%` }} /></i><span>{a} of {b}</span></li>)}</ul>
    <h3 style={{ marginTop: 22 }}>Look at any question</h3><div className="wv-qs">{o.ids.map((x, i) => <button key={x} type="button" data-s={o.ok[x] ? "ok" : "no"} aria-current={i === look ? "step" : undefined} aria-label={`Question ${i + 1}, ${o.ok[x] ? "right" : "missed"}`} onClick={() => setLook(i)}>{i + 1}</button>)}</div>
    {q && <div style={{ marginTop: 18 }}><h3>Question {look + 1}</h3><Question q={q} a={o.a[q.id]} done /><Why q={q} a={o.a[q.id]} onLesson={onLesson} /></div>}<div className="c5-row"><span /><button type="button" className="c5-btn" onClick={onLeave}>Done</button></div></section>
    {boxes.length > 0 && <section className="c5-card"><h3>Read {boxes.length === 1 ? "this" : "these"} before you go</h3><p className="c5-lead">{miss.length} {miss.length === 1 ? "miss" : "misses"}. These boxes cover {miss.length > boxes.length ? "the first few" : "them"}.</p>{boxes.map((b) => <Tested key={b} t={BOX[b]} />)}</section>}</>;
}
