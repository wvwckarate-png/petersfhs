// One lesson: a hook, the story with pictures, stops that wait for an answer, the "This Gets Tested" boxes, a memory trick, the trap, and then the questions.
import { useState } from "react";
import Md from "./Md";
import { Drawing, Fig, Line, MapFig, Table, Viz } from "./Show";
import { shuffle } from "./content";
import { testedFor } from "./tested";
import { VIZ } from "./visuals";

const YES = ["Yes. Look at you.", "Right.", "Exactly.", "That's it.", "Correct, and you didn't even hesitate."], NO = ["Not quite. That's why we stop and check.", "Close, but no golden horseshoe.", "Nope, and lots of people pick that one.", "Not this time. Read this part, it's worth it."];
export function Tested({ t }) { return <div className="key-idea"><span className="tag-label idea">This Gets Tested: {t[1]}</span><p><Md t={t[2]} /></p></div>; }
function Ask({ s, k, id, done, onDone }) {
  const opts = shuffle(s.a.map((text, i) => ({ text, ok: i === 0 })), `${id}${k}`), [mine, setMine] = useState(null), got = mine !== null || done, right = mine === null || opts[mine].ok;
  return <div className="wv-ask"><h3>Your turn</h3><p><Md t={s.ask} /></p><div className="c5-choices">{opts.map((o, i) => <button key={i} type="button" disabled={got} data-state={!got ? "" : o.ok ? "right" : i === mine ? "wrong" : "off"} onClick={() => { setMine(i); onDone(); }}><span><Md t={o.text} /></span></button>)}</div>
    {got && <p className="say" role="status">{mine !== null && <b>{right ? YES[k % YES.length] : NO[k % NO.length]}</b>}<Md t={s.why} /></p>}</div>;
}
export default function Lesson({ l, asked, onAsked, learned, children }) {
  const boxes = testedFor(l.id), out = []; let k = 0, open = true;
  l.steps.forEach((s, i) => {
    if (!open) return;
    if (s.ask) { const n = k++, done = learned || n < asked; out.push(<Ask key={i} s={s} k={n} id={l.id} done={done} onDone={() => onAsked(n + 1)} />); if (!done) open = false; }
    else if (s.p) out.push(<p key={i}><Md t={s.p} /></p>);
    else if (s.list) out.push(<ul key={i}>{s.list.map((x, j) => <li key={j}><Md t={x} /></li>)}</ul>);
    else if (s.table) out.push(<Table key={i} t={s.table} />);
    else if (s.order) out.push(<Line key={i} of={s.order} />);
    else if (s.fig) out.push(<Fig key={i} id={s.fig} cap={s.cap} />);
    else if (s.svg) out.push(<Drawing key={i} id={s.svg} cap={s.cap} />);
    else if (s.map) out.push(<MapFig key={i} kind={Object.keys(s.map)[0]} cap={s.cap} />);
    if (open) (VIZ[l.id] || []).filter((v) => v[0] === i).forEach((v) => out.push(<Viz key={`v${i}`} v={v[1]} />));
    if (open) boxes.filter((b) => b[3] === i).forEach((b) => out.push(<Tested key={b[0]} t={b} />));
  });
  const all = l.steps.filter((s) => s.ask).length;
  return <article className="wv-les"><p className="c5-kick">Unit {l.unit}, lesson {l.id}</p><h2>{l.title}</h2><p className="wv-hook"><Md t={l.hook} /></p>{out}
    {open ? <>{boxes.filter((b) => b[3] >= l.steps.length).map((b) => <Tested key={b[0]} t={b} />)}
      {l.trick && <div className="heylook"><span className="heylook-label" /><p><Md t={l.trick} /></p></div>}
      {l.trap && <div className="trap"><span className="tag-label trap">Watch Out For This</span><p><Md t={l.trap} /></p></div>}{children}</> : <p className="c5-kick" style={{ margin: 0 }}>Answer that one to keep going. Stop {Math.min(k, all)} of {all}.</p>}</article>;
}
