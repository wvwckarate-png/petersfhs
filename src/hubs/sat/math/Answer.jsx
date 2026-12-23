// The answer choices, or the box for typed answers. T renders the text of a choice (math by default).
import Rich from "./Rich";
import { answered } from "./quiz";

const L = "ABCD";
export default function Answer({ q, value, onChange, locked, onEnter, T = Rich }) {
  if (q.ch) return <div role="group" aria-label="Answer choices">{q.ch.map((c, i) => {
    const cls = locked ? (i === q.ans ? " good" : i === value ? " bad" : "") : i === value ? " on" : "";
    return <button key={i} className={"qz-ch" + cls} disabled={locked} aria-pressed={i === value} onClick={() => onChange(i)}><i>{L[i]}</i><span><T>{c}</T></span></button>;
  })}</div>;
  return <div><label style={{ display: "block", fontWeight: 800, marginBottom: 6 }} htmlFor="qz-grid">Your answer</label>
    <input id="qz-grid" className="qz-grid" value={value ?? ""} disabled={locked} maxLength={7} autoComplete="off" autoCapitalize="off" spellCheck="false" onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && answered(value)) onEnter?.(); }} />
    <p className="qz-hint">Type a number, a decimal like 2.5, or a fraction like 7/3. No spaces, units or symbols.</p></div>;
}
