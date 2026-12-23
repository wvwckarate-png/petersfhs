// Where one skill is on the spaced repetition ladder. Shown on lessons and after practice.
import { Link } from "react-router-dom";
import { dayDate, today } from "./schedule";
import { useReview } from "./store";

const css = `.mem{display:flex; flex-wrap:wrap; align-items:center; gap:8px 14px; background:#FFF8E8; border:1px solid #EBD9AE; border-radius:14px; padding:12px 16px; margin:0 0 18px; font-size:15.5px; line-height:1.45;} .mem ol{display:flex; gap:5px; list-style:none; margin:0; padding:0;} .mem li{font-weight:800; font-size:13.5px; border:1.5px solid #D9C48C; color:#6B4E07; background:#fff; border-radius:100px; padding:3px 10px;} .mem li.did{background:#2F7D49; border-color:#2F7D49; color:#fff;} .mem li.now{background:#E8A33D; border-color:#E8A33D; color:#2A1C00;} .mem a{color:#3D3470; font-weight:800;}`;
const DAYS = [0, 1, 3, 7];
export const when = (due, day = today()) => (due <= day ? "today" : due === day + 1 ? "tomorrow" : dayDate(due).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }));
export default function Memory({ id, done = false }) {
  const c = useReview().c[id];
  return <div className="mem"><style>{css}</style><ol aria-label="Review days">{DAYS.map((d, i) => <li key={d} className={!c ? "" : i <= c.step ? "did" : i === c.step + 1 ? "now" : ""}>Day {d}</li>)}</ol>
    <span>{!c ? "Finish the practice and this goes on your review schedule: tomorrow, day 3 and day 7."
      : c.step >= 3 ? <>Day 0, 1, 3 and 7 are done. It still pops up now and then so it stays put. Next: <b>{when(c.due)}</b>.</>
      : done && c.n === 0 ? <><b>Day 0 is done.</b> You'll see this again <b>{when(c.due)}</b>, right when your brain starts deleting it.</>
      : <>Next review: <b>{when(c.due)}</b>.</>} <Link to="/sat/today">Today's workout</Link></span></div>;
}
