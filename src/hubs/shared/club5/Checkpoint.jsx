// The Wednesday checkpoint: a short timed test on the skills learned so far, at the real exam's pace. Nothing is marked right or wrong until it's handed in.
import { useEffect, useRef, useState } from "react";
import RichText from "../RichText";
import Explanation from "../Explanation";
import PracticeFigures from "../PracticeFigures";
import ChoiceHotkeys from "../ChoiceHotkeys";
import { StudyLink } from "../studyLinks";

const some = (n, one) => `${n} ${n === 1 ? one : `${one}s`}`, clockOf = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
const letter = (i) => String.fromCharCode(65 + i);

/** find(id) = { q, skill, unit }. onDone(answers) records the answers in the hub too. */
export default function Checkpoint({ c, name, o, find, store, onAnswers, onStudy, onHome, content, questions }) {
  const ids = o.ids.filter((id) => find(id)?.q), limit = c.check.minutes * 60, pace = limit / ids.length;
  const [at, setAt] = useState(() => Math.max(0, ids.findIndex((id) => o.a[id] === undefined))), [t, setT] = useState(o.t || 0), [ask, setAsk] = useState(false), [mark, setMark] = useState({}), box = useRef(null), secs = useRef(o.t || 0), sent = useRef(false);
  const done = !!o.res, q = find(ids[at])?.q, blank = ids.filter((id) => o.a[id] === undefined), marked = ids.filter((id) => mark[id]), left = limit - t;
  const hand = () => { if (sent.current) return; sent.current = true; store.handIn(name, (id) => ({ correct: find(id)?.q?.correct, skill: find(id)?.skill }), Math.min(secs.current, limit)); onAnswers(ids.filter((id) => o.a[id] !== undefined).map((id) => [find(id), o.a[id]])); };
  const handRef = useRef(hand); useEffect(() => { handRef.current = hand; });
  useEffect(() => {
    if (done) return undefined;
    const go = setInterval(() => { if (document.hidden) return; secs.current += 1; setT(secs.current); if (secs.current % 5 === 0) store.clock(name, secs.current); if (secs.current >= limit) handRef.current(); }, 1000);
    return () => { clearInterval(go); store.clock(name, secs.current); };
  }, [done, limit, name, store]);
  const go = (i) => { setAt(i); setAsk(false); box.current?.scrollIntoView({ block: "start" }); };
  if (done) return <Report {...{ c, o, ids, find, onStudy, onHome, content, questions }} />;
  const behind = t > (ids.length - blank.length + 2) * pace, spare = Math.round(left / 60);
  return <section className="c5-card c5-round" ref={box}><div className="c5-head"><h3>Checkpoint</h3><span className="c5-clock" data-low={left <= 180 || undefined} role="timer">{clockOf(left)} left</span></div>
    <div className="c5-map" role="group" aria-label="Questions">{ids.map((id, i) => <button key={id} type="button" aria-label={`Question ${i + 1}${o.a[id] === undefined ? "" : ", answered"}${mark[id] ? ", marked" : ""}`} aria-current={i === at && !ask ? "true" : undefined} data-s={mark[id] ? "mark" : o.a[id] === undefined ? "" : "in"} onClick={() => go(i)}>{i + 1}</button>)}</div>
    {ask ? <div className="c5-fb"><h3>Hand it in?</h3>
      {blank.length > 0 && <p className="c5-why"><b>{some(blank.length, "question")} still blank.</b> There's no penalty for guessing, so a blank is a point you're giving away. Put something down.</p>}
      {spare >= 2 ? <p className="c5-why"><b>You have {some(spare, "minute")} left.</b> Use them. {marked.length ? `Start with the ${marked.length === 1 ? "one" : marked.length} you marked: ${marked.map((id) => ids.indexOf(id) + 1).join(", ")}. ` : ""}Go back and check the graph questions first. Read the axes one more time and make sure you answered what it asked.</p> : <p className="c5-why">Time's about up. Nice job using all of it.</p>}
      <div className="c5-row"><button type="button" className="c5-btn soft" onClick={() => go(marked.length ? ids.indexOf(marked[0]) : blank.length ? ids.indexOf(blank[0]) : 0)}>Keep checking</button><button type="button" className="c5-btn" onClick={hand}>Hand it in</button></div></div>
      : <><p className="c5-tag">Question {at + 1} of {ids.length}{behind ? " · A little behind the clock. Pick your best answer, mark it, and move on." : ""}</p>
        <p className="c5-stem"><RichText text={q.stem} /></p><PracticeFigures q={q} colors={c.colors} /><ChoiceHotkeys q={q} onPick={(_, i) => { if (i < q.choices.length) store.choose(name, q.id, i); }} />
        <div className="c5-choices">{q.choices.map((x, i) => <button key={i} type="button" aria-pressed={o.a[q.id] === i} data-state={o.a[q.id] === i ? "picked" : ""} onClick={() => store.choose(name, q.id, i)}><b>{letter(i)}</b><span><RichText text={x} /></span></button>)}</div>
        <div className="c5-row"><button type="button" className="c5-flag" aria-pressed={!!mark[q.id]} onClick={() => setMark({ ...mark, [q.id]: !mark[q.id] })}>{mark[q.id] ? "⚑ Marked to check" : "⚐ Mark to check later"}</button><div className="c5-two">{at > 0 && <button type="button" className="c5-btn soft" onClick={() => go(at - 1)}>Back</button>}<button type="button" className="c5-btn" onClick={() => (at + 1 < ids.length ? go(at + 1) : (setAsk(true), box.current?.scrollIntoView({ block: "start" })))}>{at + 1 < ids.length ? "Next" : "Finish"}</button></div></div></>}
  </section>;
}

function Report({ c, o, ids, find, onStudy, onHome, content, questions }) {
  const { ok, n } = o.res, pct = Math.round((ok / n) * 100), miss = ids.filter((id) => !o.ok[id]), weak = {};
  for (const id of miss) { const k = find(id).skill; if (k) weak[k] = (weak[k] || 0) + 1; }
  const worst = Object.entries(weak).filter(([, x]) => x >= 2).map(([k]) => c.engine.SKILL[k].name);
  return <section className="c5-card c5-res"><h2>{pct >= c.five ? "That's the pace of a 5" : pct >= 50 ? "Good look at where you are" : "Now we know what to fix"}</h2>
    <p className="c5-lead">{ok} of {n} right in {clockOf(o.t || 0)}. {pct >= c.five ? "Mixed up, timed, no hints. That's exactly how the real one feels." : `On the real exam, about ${c.five}% right on this part is in the 5 range.`} {miss.length ? "Everything you missed comes back as a second chance." : "Not one miss."}{o.t && o.t < c.check.minutes * 60 * 0.7 && miss.length > 1 ? ` You had ${some(Math.round((c.check.minutes * 60 - o.t) / 60), "minute")} left over. Next time, spend them checking.` : ""}</p>
    {worst.length > 0 && <p className="c5-lead"><b>Look at again:</b> {worst.join("; ")}.</p>}
    {miss.length > 0 && <div style={{ marginTop: 16 }}><h3>What you missed</h3>{miss.map((id) => { const { q, unit } = find(id), a = o.a[id]; return <details key={id} className="c5-missed"><summary>Question {ids.indexOf(id) + 1}{a === undefined ? ", left blank" : ""}</summary><p className="c5-stem"><RichText text={q.stem} /></p><PracticeFigures q={q} colors={c.colors} />
      <div className="c5-choices">{q.choices.map((x, i) => <button key={i} type="button" disabled data-state={i === q.correct ? "right" : i === a ? "wrong" : "off"}><b>{letter(i)}</b><span><RichText text={x} /></span></button>)}</div>
      <div className="c5-fb"><p className="c5-why"><Explanation text={q.explanation} picked={a} correct={q.correct} /></p><StudyLink content={content} questions={questions} q={q} unitId={unit} onStudy={(u, sid) => onStudy(u, sid)} /></div></details>; })}</div>}
    <div className="c5-row"><span /><button type="button" className="c5-btn" onClick={() => onHome()}>Back to today</button></div></section>;
}
