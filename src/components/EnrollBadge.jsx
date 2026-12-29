// The badge on a course card. "Enroll" goes to the course's plan questions; once there is a plan it shows the belt and goes to today's work.
// It sits beside the card's own link, never inside it. x = one entry from lib/enroll.js courses().
import { Link } from "react-router-dom";
import { aim } from "../lib/enroll";
import Belt from "../hubs/sat/math/Belt";
const css = `.enr{display:inline-flex; align-items:center; gap:8px; min-height:38px; box-sizing:border-box; padding:4px 16px; border-radius:100px; font:800 14.5px/1.2 'Nunito',sans-serif; text-decoration:none; white-space:nowrap; background:#2E332E; color:#fff; transition:transform .15s,box-shadow .15s;} .enr:hover{transform:translateY(-1px); box-shadow:0 6px 14px rgba(30,40,30,.22);} .enr:focus-visible{outline:3px solid #D9A32B; outline-offset:2px;} .enr.on{background:#FFF6E0; color:#4A3B12; box-shadow:inset 0 0 0 1.5px #E3C77F; padding:4px 14px 4px 9px;} @media (prefers-reduced-motion:reduce){ .enr{transition:none;} }`;
export default function EnrollBadge({ x, className = "", style }) {
  if (!x) return null;
  return <><style>{css}</style><Link to={x.to} onClick={() => aim(x.id)} className={`enr${x.on ? " on" : ""} ${className}`} style={style} aria-label={x.on ? `Enrolled in ${x.name}. ${x.rank.label}. Open your plan` : `Enroll in ${x.name}`}>
    {x.on ? <><Belt name={x.rank.name} stripes={x.rank.stripes} width={58} label="" />Enrolled</> : <><svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.5 1.500v10M1.500 6.500h10" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" /></svg>Enroll</>}</Link></>;
}
