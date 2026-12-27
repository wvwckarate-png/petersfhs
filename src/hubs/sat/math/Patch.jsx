// The 800 Club patch: a gold sewn-on badge. on = earned; otherwise a grey outline waiting for it. The Club 5 crest (physics2/plan/Crest.jsx) uses the same gold and stitching.
import { useId } from "react";
import { Shine } from "../../../components/Moment";

const EDGE = Array.from({ length: 48 }, (_, i) => { const a = (i * Math.PI) / 24, r = i % 2 ? 45 : 49; return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
const STAR = "M50 17l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z";
export default function Patch({ on = true, size = 64, label, moment }) { // moment: stamped down and sewn on (components/Moment.jsx)
  const id = useId().replace(/[^\w-]/g, ""), u = (k) => `url(#${id}${k})`;
  const [edge, face, ring, ink] = on ? [u("g"), u("f"), "#F2C14E", u("t")] : ["#CFCBDD", "#F4F2F9", "#BDB8D0", "#9A94B4"];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={moment ? "mo-patch" : undefined} role="img" aria-label={label || (on ? "800 patch, earned" : "800 patch, not earned yet")} style={{ flexShrink: 0, ...(moment ? { overflow: "visible" } : {}) }}>
      {on && <defs>
        <linearGradient id={id + "g"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9A8" /><stop offset=".45" stopColor="#D9A32B" /><stop offset=".7" stopColor="#F6D372" /><stop offset="1" stopColor="#A8730F" /></linearGradient>
        <radialGradient id={id + "f"} cx=".5" cy=".3" r=".75"><stop offset="0" stopColor="#4A3F86" /><stop offset=".6" stopColor="#2A2350" /><stop offset="1" stopColor="#171230" /></radialGradient>
        <linearGradient id={id + "t"} x1="0" y1="14" x2="0" y2="74" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFF0C2" /><stop offset="1" stopColor="#F0B93C" /></linearGradient>
      </defs>}
      <polygon points={EDGE} fill={edge} stroke={on ? "#7A5106" : "none"} strokeWidth=".8" strokeLinejoin="round" /><circle cx="50" cy="50" r="41" fill={face} stroke={on ? "#7A5106" : "none"} strokeWidth="1" /><circle cx="50" cy="50" r="36.5" fill="none" stroke={ring} strokeWidth="1.8" strokeDasharray="4.5 3" strokeLinecap="round" mask={moment ? u("m") : undefined} />
      {moment && <><mask id={id + "m"} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><circle className="mo-sew" cx="50" cy="50" r="36.5" fill="none" stroke="#fff" strokeWidth="5" pathLength="100" strokeDasharray="100" transform="rotate(-90 50 50)" /></mask><clipPath id={id + "c"}><polygon points={EDGE} /></clipPath></>}
      <text x="50" y="58" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="27" letterSpacing="-.5" fill={ink}>800</text><text x="51.2" y="71.5" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="10.5" letterSpacing="2.6" fill={ink}>CLUB</text>
      <path d={STAR} fill={ink} className={moment ? "mo-star" : undefined} />{moment && <g style={{ "--sh": "1.5s" }}><Shine clip={u("c")} w={100} h={100} /></g>}
    </svg>
  );
}
