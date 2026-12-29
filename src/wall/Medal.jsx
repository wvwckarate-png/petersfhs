// A medal for the Wall of Fame: a coin on a ribbon. metal: 1 bronze, 2 silver, 3 gold, 4 gold with a laurel and a deep blue face.
// Same light, edges and lettering as the 800 Club patch and the club crests.
import { useId } from "react";
import { Shine } from "../components/Moment";

const METAL = {
  1: { hi: "#F6CFA6", mid: "#B8733A", lo: "#E0A06A", dark: "#7A431B", face: ["#D89A64", "#8E5227"], ink: "#FFF1E2", line: "#5E3212" },
  2: { hi: "#FFFFFF", mid: "#A3ADB8", lo: "#E3E8ED", dark: "#6B7580", face: ["#C6CED6", "#7C8792"], ink: "#FFFFFF", line: "#4C555F" },
  3: { hi: "#FFE9A8", mid: "#D9A32B", lo: "#F6D372", dark: "#A8730F", face: ["#E7B741", "#A06C0C"], ink: "#FFFBEA", line: "#6E4A06" },
  4: { hi: "#FFE9A8", mid: "#D9A32B", lo: "#F6D372", dark: "#A8730F", face: ["#2C5C8F", "#0F2747"], ink: "#FFE9A8", line: "#6E4A06" },
};
export const METAL_NAME = { 1: "Bronze", 2: "Silver", 3: "Gold", 4: "Top medal" };
const RIBBON = { AP: ["#3F6136", "#2B4526"], SAT: ["#4A3F86", "#2A2350"], "High School": ["#1F6470", "#0F3C45"], College: ["#0B3A73", "#002855"], "Jiu-Jitsu": ["#B93A24", "#7E2414"], "All subjects": ["#A63A2B", "#6F2219"] };
const ribbon = (area) => RIBBON[area] || (/^AP/.test(area) ? RIBBON.AP : /^SAT/.test(area) ? RIBBON.SAT : /^College/.test(area) ? RIBBON.College : RIBBON["High School"]);
const EDGE = Array.from({ length: 72 }, (_, i) => { const a = (i * Math.PI) / 36, r = i % 2 ? 42.4 : 44.5; return `${(50 + r * Math.cos(a)).toFixed(1)},${(84 + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
const LEAF = "M0 0C3.6-2.6 4-7.4 0-11C-4-7.4-3.6-2.6 0 0Z";
const LAUREL = [28, 48, 68, 88, 108].flatMap((d) => [1, -1].map((s) => { const a = ((90 + s * d) * Math.PI) / 180; return [50 + 32.5 * Math.cos(a), 84 + 32.5 * Math.sin(a), s * d + (s > 0 ? -72 : 72) + 180]; }));

export default function Medal({ m, size = 104, moment }) {
  const id = "md" + useId().replace(/[^\w-]/g, ""), u = (k) => `url(#${id}${k})`, c = METAL[m.metal], [r1, r2] = ribbon(m.area), n = m.face.length, big = { 1: 33, 2: 31, 3: 26, 4: 22, 5: 20 }[n] || 18;
  return (
    <svg width={size} viewBox="0 0 100 132" className={moment ? "mo-patch" : undefined} role="img" aria-label={`${METAL_NAME[m.metal]}: ${m.title}`} style={{ flexShrink: 0, display: "block", height: "auto", ...(moment ? { overflow: "visible" } : {}) }}>
      <defs>
        <linearGradient id={id + "e"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.hi} /><stop offset=".45" stopColor={c.mid} /><stop offset=".7" stopColor={c.lo} /><stop offset="1" stopColor={c.dark} /></linearGradient>
        <linearGradient id={id + "f"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.face[0]} /><stop offset="1" stopColor={c.face[1]} /></linearGradient>
        <clipPath id={id + "c"}><polygon points={EDGE} /></clipPath>
      </defs>
      <path d="M22 0H46L62 46H42Z" fill={r2} /><path d="M27.5 0H32L49 46H45.5Z" fill="#fff" opacity=".28" />
      <path d="M78 0H54L38 46H58Z" fill={r1} /><path d="M72.5 0H68L51 46H54.5Z" fill="#fff" opacity=".45" />
      <rect x="43" y="36" width="14" height="8" rx="2" fill={u("e")} stroke={c.line} strokeWidth=".8" />
      <polygon points={EDGE} fill={u("e")} stroke={c.line} strokeWidth=".9" strokeLinejoin="round" />
      <circle cx="50" cy="84" r="37" fill={u("f")} stroke={c.line} strokeWidth=".9" /><path d="M16.6 76A34.4 34.4 0 0 1 83.4 76" fill="none" stroke={c.hi} strokeWidth="1.2" opacity=".75" />
      {m.metal === 4 ? LAUREL.map(([x, y, r], i) => <path key={i} d={LEAF} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)}) translate(0 5.5) scale(.86)`} fill="#E9BE4E" />) : <circle cx="50" cy="84" r="32.5" fill="none" stroke={c.hi} strokeWidth="1" strokeDasharray=".1 3.3" strokeLinecap="round" opacity=".9" />}
      <g textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fill={c.ink} stroke={c.line} strokeWidth="2.2" strokeLinejoin="round" paintOrder="stroke">
        <text x="50" y={82 + big * 0.36 + (m.small ? -2.5 : 2)} fontSize={big} letterSpacing="-.6">{m.face}</text>{m.small && <text x="50" y="103.5" fontSize={m.small.length > 8 ? 7.4 : 8.6} strokeWidth="1.6">{m.small}</text>}
      </g>
      {moment && <Shine clip={u("c")} w={100} h={132} />}
    </svg>
  );
}
