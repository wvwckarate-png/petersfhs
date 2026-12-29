// The little round button in the upper right corner of a course card. A plus means "enroll" and goes to the course's plan questions;
// once there is a plan it becomes a gold star and goes to today's work. The words show when the mouse is on it.
// It sits beside the card's own link, never inside it, so the card needs position: relative and some room at the top right. x = one entry from lib/enroll.js courses().
import { Link } from "react-router-dom";
import { aim } from "../lib/enroll";
const css = `.enr{position:absolute; right:11px; top:11px; z-index:2; width:34px; height:34px; box-sizing:border-box; border-radius:50%; display:grid; place-items:center; background:#fff; color:#4C564F; border:1.5px solid #BFC6BA; text-decoration:none; transition:transform .15s,background .15s,color .15s,border-color .15s;} .enr::before{content:""; position:absolute; inset:-7px; border-radius:50%;} .enr>svg{display:block; position:relative;}
.enr:hover{background:#2E332E; border-color:#2E332E; color:#fff; transform:scale(1.08);} .enr:focus-visible{outline:3px solid #D9A32B; outline-offset:2px;} .enr.on{background:#FFF3D2; border-color:#DDB04A; color:#C98A12;} .enr.on:hover{background:#FFE7A8; color:#A86F08;}
.enr>span{position:absolute; right:calc(100% + 8px); top:50%; transform:translateY(-50%); background:#2E332E; color:#fff; font:800 13.5px/1 'Nunito',sans-serif; padding:8px 12px; border-radius:9px; white-space:nowrap; opacity:0; visibility:hidden; pointer-events:none; transition:opacity .12s;} .enr:hover>span,.enr:focus-visible>span{opacity:1; visibility:visible;} @media (hover:none){ .enr>span{display:none;} } @media (prefers-reduced-motion:reduce){ .enr,.enr>span{transition:none;} }`;
export default function EnrollBadge({ x }) {
  if (!x) return null;
  return <><style>{css}</style><Link to={x.to} onClick={() => aim(x.id)} className={`enr${x.on ? " on" : ""}`} aria-label={x.on ? `Enrolled in ${x.name}. ${x.rank.label}. Open your plan` : `Enroll in ${x.name}`}>
    {x.on ? <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.500.95-4.700 4.600 1.100 6.450L12 17.450 6.200 20.500l1.100-6.450-4.700-4.600 6.500-.95z" fill="currentColor" stroke="currentColor" strokeWidth="1.600" strokeLinejoin="round" /></svg>
      : <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path d="M7.500 1.800v11.400M1.800 7.500h11.400" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" /></svg>}<span aria-hidden="true">{x.on ? `Enrolled, ${x.rank.label.toLowerCase()}` : "Enroll"}</span></Link></>;
}
