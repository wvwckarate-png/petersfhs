// The big card at the top of the SAT Hub: the student's prep plan, and what it says for today.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSession, onSession } from "../../../lib/cloud";
import { skill } from "./path";
import { today } from "./schedule";
import { build } from "./plan";
import { when } from "./Memory";
import { useReview } from "./store";

const css = `.pc{box-sizing:border-box; display:flex; flex-wrap:wrap; align-items:center; gap:18px 28px; background:#FFF6E0; border:3px solid #E8A33D; color:#2A2350; border-radius:22px; padding:26px 30px; text-decoration:none; box-shadow:0 14px 38px rgba(20,14,50,.42); min-height:150px; margin:0 0 14px;} .pc:hover{background:#FFF1CF;} .pc:focus-visible{outline:4px solid #fff; outline-offset:3px;}
.pc>div{flex:1 1 340px; min-width:0;} .pc h2{font:800 31px/1.2 'Manrope',sans-serif; margin:0; color:#2A2350;} .pc p{font-size:17.5px; line-height:1.5; margin:7px 0 0; color:#4A3B12;} .pc-go{background:#3D3470; color:#fff; font-weight:800; font-size:18px; border-radius:100px; padding:15px 30px;}
@media (max-width:620px){ .pc{padding:20px;} .pc h2{font-size:25px;} .pc-go{flex:1 1 100%; text-align:center;} }`;
export default function PlanCard() {
  const s = useReview(), day = today(), P = build(s, day), [who, setWho] = useState(() => getSession()?.name);
  useEffect(() => onSession((x) => setWho(x?.name)), []);
  const names = (P?.learn[day] || []).map((id) => skill(id).name), due = (P?.review[day] || []).length, days = P ? P.test - day : 0;
  return <Link to="/sat/plan" className="pc"><style>{css}</style><div><h2>{who ? `${who}'s` : "My"} SAT Prep Plan</h2>
    {!P ? <p>Put in your test date and get a calendar of what to learn and what to review, every day until the test.</p>
      : <><p><b>{days} {days === 1 ? "day" : "days"} to the test. {P.total - P.left.length} of {P.total} skills learned{P.ahead > 0 && !P.late.length ? `, ${P.ahead} ${P.ahead === 1 ? "day" : "days"} ahead` : ""}.</b></p>
        <p>{names.length ? <>Learn today: <b>{names.join(", ")}</b>.</> : P.did.length ? "Today's new skills are done." : P.left.length ? `No new skills today. The next ones come ${when(P.nextNew, day)}.` : "Every skill is learned."}{due > 0 && ` ${due} ${due === 1 ? "review" : "reviews"} due.`}</p></>}</div>
    <span className="pc-go">{P ? "Open my plan" : "Make my plan"}</span></Link>;
}
