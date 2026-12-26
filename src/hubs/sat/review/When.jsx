// "When is your test?" A date if the student knows it, or a number of weeks if not. Used on the SAT Hub card and in the plan's settings.
import { dayDate } from "./schedule";

const p2 = (n) => String(n).padStart(2, "0");
export const iso = (d) => { const x = dayDate(d); return `${x.getFullYear()}-${p2(x.getMonth() + 1)}-${p2(x.getDate())}`; };
const WEEKS = [4, 6, 8, 10, 12, 16];
const css = `.wh{display:grid; grid-template-columns:minmax(0,1fr); gap:11px; border:0; padding:0; margin:0; min-width:0; font-family:'Nunito',sans-serif;} .wh legend{padding:0; margin:0 0 7px; font-weight:800; font-size:15.5px; color:#2A2350;}
.wh-row{display:flex; flex-wrap:wrap; gap:8px;} .wh button{font:800 15.5px 'Nunito',sans-serif; min-height:46px; padding:9px 17px; border-radius:100px; border:1.5px solid #8D87A8; background:#fff; color:#3D3470; cursor:pointer;} .wh button[aria-pressed=true]{background:#3D3470; border-color:#3D3470; color:#fff;} .wh button:focus-visible,.wh input:focus-visible{outline:3px solid #E8A33D; outline-offset:2px;}
.wh label{display:grid; gap:5px; font-weight:800; font-size:15px; color:#2A2350; justify-items:start;} .wh input{box-sizing:border-box; font:400 17px 'Nunito',sans-serif; border:1.5px solid #8D87A8; border-radius:10px; padding:9px 13px; min-height:46px; background:#fff; color:#2A2350;}`;
/** value: { mode: "" | "date" | "frame", test, frame }; onChange gets the same shape. */
export default function When({ value: v, onChange, day }) {
  return <fieldset className="wh"><style>{css}</style><legend>When are you taking the SAT?</legend>
    <div className="wh-row"><button type="button" aria-pressed={v.mode === "date"} onClick={() => v.mode !== "date" && onChange({ mode: "date", test: "", frame: 0 })}>I know my test date</button><button type="button" aria-pressed={v.mode === "frame"} onClick={() => v.mode !== "frame" && onChange({ mode: "frame", test: "", frame: 0 })}>Not sure yet, give me a time frame</button></div>
    {v.mode === "date" && <label>Test date<input type="date" min={iso(day + 1)} value={v.test} onChange={(e) => onChange({ mode: "date", test: e.target.value, frame: 0 })} /></label>}
    {v.mode === "frame" && <div><p style={{ margin: "0 0 7px", fontWeight: 800, fontSize: 15, color: "#2A2350" }}>How long do you want to take?</p><div className="wh-row">{WEEKS.map((w) => <button key={w} type="button" aria-pressed={v.frame === w} onClick={() => onChange({ mode: "frame", test: iso(day + w * 7), frame: w })}>{w} weeks</button>)}</div></div>}
  </fieldset>;
}
