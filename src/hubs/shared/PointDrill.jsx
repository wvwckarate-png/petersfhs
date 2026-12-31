// "What earns the point?" One part of a written question, with three sample answers. The student decides which ones earn the point, then sees why.
// A drill = { id, sec, title, ask, figures, answers: [{ t: the answer, ok: true if it earns the point, why }], rule: the one line to remember }.
import { useState } from "react";
import RichText from "./RichText";
import PracticeFigures from "./PracticeFigures";

const CSS = `.pdr{border:1px solid #E1DFD5; background:#fff; border-radius:16px; padding:20px 22px; margin:0 0 16px; font:400 16.5px/1.55 Nunito,sans-serif; color:#2E332E;} .pdr p{margin:0;} .pdr-k{font-weight:800; font-size:14.5px; color:var(--pd);} .pdr h3{margin:2px 0 8px; font-size:20px; line-height:1.3;} .pdr-ask{font-size:17px; margin:0 0 14px !important;}
.pdr ol{list-style:none; margin:14px 0 0; padding:0; display:grid; gap:12px;} .pdr li{border:2px solid #E1DFD5; border-radius:14px; padding:13px 16px; background:#FBFAF6;} .pdr li[data-s=yes]{border-color:#5E7A55; background:#EFF6EC;} .pdr li[data-s=no]{border-color:#D8B4A8; background:#FCF4F1;}
.pdr-b{display:flex; flex-wrap:wrap; gap:8px; margin-top:11px;} .pdr button{font:800 15px Nunito,sans-serif; min-height:44px; padding:8px 17px; border-radius:999px; border:2px solid #CFCDBF; background:#fff; color:#2E332E; cursor:pointer;} .pdr button:focus-visible{outline:3px solid #7A55B0; outline-offset:2px;}
.pdr-v{margin-top:9px !important; font-size:15.5px;} .pdr-rule{margin-top:16px !important; background:#FFF8E8; border-left:5px solid #D9A32B; border-radius:0 12px 12px 0; padding:12px 16px;} .pdr .pdr-go{margin-top:14px; background:var(--pd); border-color:var(--pd); color:#fff;}
@media (max-width:600px){ .pdr{padding:16px 14px;} .pdr-b button{flex:1;} }`;

export default function PointDrill({ d, colors, onDone, next, onNext }) {
  const [say, setSay] = useState({}), all = d.answers.every((_, i) => say[i] !== undefined);
  const pick = (i, v) => { const x = { ...say, [i]: v }; setSay(x); if (d.answers.every((_, j) => x[j] !== undefined)) onDone?.(d.id, d.answers.filter((a, j) => a.ok === x[j]).length, d.answers.length); };
  return <section className="pdr" style={{ "--pd": colors.accentDeep }}><style>{CSS}</style><p className="pdr-k">What earns the point?</p><h3>{d.title}</h3><p className="pdr-ask"><RichText text={d.ask} /></p><PracticeFigures q={d} colors={colors} />
    <p>Three students answered. You're the grader. Which ones get the point?</p>
    <ol>{d.answers.map((a, i) => { const v = say[i], shown = v !== undefined; return <li key={i} data-s={shown ? (a.ok ? "yes" : "no") : ""}><p>“<RichText text={a.t} />”</p>
      {shown ? <p className="pdr-v" role="status"><b>{v === a.ok ? "You're right. " : "Not quite. "}{a.ok ? "This earns the point." : "No point."}</b> <RichText text={a.why} /></p> : <div className="pdr-b"><button type="button" onClick={() => pick(i, true)}>Earns it</button><button type="button" onClick={() => pick(i, false)}>No point</button></div>}</li>; })}</ol>
    {all && <p className="pdr-rule"><b>Remember:</b> <RichText text={d.rule} /></p>}{all && onNext && <button type="button" className="pdr-go" onClick={onNext}>{next}</button>}</section>;
}

/** Every drill of one unit, for the FRQ Practice page. */
export function PointDrills({ list, colors, onDone }) {
  const [at, setAt] = useState(-1); if (!list?.length) return null; const d = list[at];
  return <div style={{ margin: "0 0 20px" }}>{d ? <PointDrill key={d.id} d={d} colors={colors} onDone={onDone} next={at + 1 < list.length ? "Next one" : "Done"} onNext={() => setAt(at + 1 < list.length ? at + 1 : -1)} />
    : <button type="button" onClick={() => setAt(0)} style={{ width: "100%", textAlign: "left", cursor: "pointer", border: `2px solid ${colors.accent}`, background: colors.pale, borderRadius: 16, padding: "15px 20px", font: "400 16px/1.45 Nunito, sans-serif", color: "#2E332E" }}><b style={{ display: "block", fontSize: 18 }}>What earns the point?</b>Warm up by grading three sample answers. {list.length} short {list.length === 1 ? "drill" : "drills"} in this unit.</button>}</div>;
}
