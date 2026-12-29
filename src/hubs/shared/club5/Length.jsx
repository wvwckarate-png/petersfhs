// "How long do you want this to take?": a number of weeks, or the real test date. Used when a student enrolls, and to change a plan later.
// value = { weeks, test: "YYYY-MM-DD" }: weeks is 0 when an exact date was picked. from = the first day of the plan (a day number).
import { useState } from "react";
const iso = (d) => new Date(d * 864e5).toISOString().slice(0, 10);
export const LENGTHS = [6, 8, 12, 16, 20];
export const endOf = (from, weeks) => iso(from + weeks * 7);
const css = `.ln5{display:flex; flex-wrap:wrap; gap:9px;} .ln5 button{font:800 16px 'Nunito',sans-serif; min-height:46px; padding:9px 18px; border-radius:14px; border:2px solid #CFCDBF; background:#fff; color:#2E332E; cursor:pointer;} .ln5 button[aria-pressed=true]{background:#2E332E; border-color:#2E332E; color:#fff;} .ln5 button:focus-visible,.ln5-d input:focus-visible{outline:3px solid #D9A32B; outline-offset:2px;} .ln5-d{display:block; margin:12px 0 0; font-weight:800; font-size:16px;} .ln5-d input{display:block; margin-top:5px; font:700 17px 'Nunito',sans-serif; border:2px solid #CFCDBF; border-radius:12px; padding:9px 12px; min-height:46px; background:#fff; color:#2E332E;}`;
export default function Length({ value, onChange, from, day, lengths = LENGTHS, dateLabel = "I know the test date" }) {
  const [exact, setExact] = useState(!!value.test && !value.weeks);
  return <><style>{css}</style><div className="ln5" role="group" aria-label="How long the plan is">{lengths.map((w) => <button key={w} type="button" aria-pressed={!exact && value.weeks === w} onClick={() => { setExact(false); onChange({ weeks: w, test: endOf(from, w) }); }}>{w} weeks</button>)}
    <button type="button" aria-pressed={exact} onClick={() => { setExact(true); if (value.weeks) onChange({ weeks: 0, test: "" }); }}>{dateLabel}</button></div>
    {exact && <label className="ln5-d">Test date<input type="date" value={value.test || ""} min={iso(day + 7)} onChange={(e) => onChange({ weeks: 0, test: e.target.value })} /></label>}</>;
}
