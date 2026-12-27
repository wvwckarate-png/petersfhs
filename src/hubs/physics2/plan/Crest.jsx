// The Club 5 crest: a shield with a drawn 5, electron orbits behind it, and seven marks at the point, one for each unit. A mark turns gold when its unit is won.
// Same gold and stitching as the 800 Club patch (sat/math/Patch.jsx).
// marks = seven true/false values, left to right in the order the units are learned. member: the finished crest, on black.
// moment: which mark (0 to 6) flies into place, or "member" (components/Moment.jsx).
import { useId } from "react";
import { Shine } from "../../../components/Moment";

const SHIELD = "M100 5C126 20 156 27 189 27V118C189 172 152 208 100 230C48 208 11 172 11 118V27C44 27 74 20 100 5Z";
const FIVE = "M71 71H131V90H89.5L87.5 103.5C93 100.7 98.5 99.5 104.5 99.5C125 99.5 138 112.5 138 131.5C138 152.5 122.5 166 100 166C85 166 73 160.5 64.5 150L78.5 136.5C84.5 143.8 91 147.3 99.5 147.3C111 147.3 118.3 141 118.3 131.8C118.3 122.5 111.5 116.8 101 116.8C93.5 116.8 87.8 119.3 83.5 124L66 119.5Z";
const MARKS = [[45, 158], [61, 174], [79, 187], [100, 197], [121, 187], [139, 174], [155, 158]];
const Mark = ({ x, y, on, deep }) => <path d={`M${x} ${y - 8}l6.6 8-6.6 8-6.6-8z`} fill={on ? (deep ? "#E3A92C" : "#FFD978") : deep ? "#fff" : "#14210F"} stroke={on ? (deep ? "#9A6A0C" : "#FFF3CF") : "#8C9A5A"} strokeWidth="1.5" />;
/** One mark by itself, for the list that explains them. */
export const MarkIcon = ({ on }) => <svg width="26" height="30" viewBox="0 0 17 20" aria-hidden="true" style={{ flexShrink: 0 }}><Mark x={8.5} y={10} on={on} deep /></svg>;
export default function Crest({ marks = [], member, size = 120, label, moment }) {
  const id = useId().replace(/[^\w-]/g, ""), on = (i) => member || !!marks[i], n = member ? 7 : marks.filter(Boolean).length, u = (k) => `url(#${id}${k})`;
  return (
    <svg width={size} viewBox="0 0 200 236" className={moment === undefined ? undefined : moment === "member" ? "mo-belt" : "mo-crest"} role={label === "" ? "presentation" : "img"} aria-label={label === "" ? undefined : label || (member ? "Club 5 crest, member" : `Club 5 crest, ${n} of 7 units won`)} aria-hidden={label === "" || undefined} style={{ flexShrink: 0, display: "block", height: "auto", ...(moment === undefined ? {} : { overflow: "visible" }) }}>
      <defs>
        <linearGradient id={id + "g"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9A8" /><stop offset=".45" stopColor="#D9A32B" /><stop offset=".7" stopColor="#F6D372" /><stop offset="1" stopColor="#A8730F" /></linearGradient>
        <linearGradient id={id + "f"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={member ? "#2B2A25" : "#3F6136"} /><stop offset="1" stopColor={member ? "#0E0E0C" : "#1B2C17"} /></linearGradient>
        <clipPath id={id + "c"}><path d={SHIELD} transform="translate(100 117) scale(.86) translate(-100 -117)" /></clipPath>
      </defs>
      <path d={SHIELD} fill={u("g")} stroke="#6E4A06" strokeWidth="2" />
      <path d={SHIELD} transform="translate(100 117) scale(.915) translate(-100 -117)" fill={u("f")} />
      <path d={SHIELD} transform="translate(100 117) scale(.86) translate(-100 -117)" fill="none" stroke="#F2C14E" strokeWidth="2.4" strokeDasharray="8 5" strokeLinecap="round" />
      <g clipPath={u("c")} fill="none" stroke="#F6D372" strokeWidth="1.8" opacity=".4">{[25, -25].map((a) => <ellipse key={a} cx="100" cy="118" rx="63" ry="19" transform={`rotate(${a} 100 118)`} />)}</g>
      <circle cx="43" cy="91.5" r="4" fill="#FFE9A8" /><circle cx="157" cy="91.5" r="4" fill="#FFE9A8" />
      <text x="101.5" y="58" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="22" letterSpacing="5" fill="#FFE9A8">CLUB</text>
      <path d={FIVE} fill="none" stroke={member ? "#0E0E0C" : "#1B2C17"} strokeWidth="11" strokeLinejoin="miter" /><path d={FIVE} fill={u("g")} stroke="#7A5106" strokeWidth="1" />
      {MARKS.map(([x, y], i) => <Mark key={i} x={x} y={y} on={on(i) && moment !== i} />)}
      {moment !== undefined && <><clipPath id={id + "s"}><path d={SHIELD} /></clipPath><Shine clip={u("s")} w={200} h={236} /></>}
      {MARKS[moment] && <><circle className="mo-flare" cx={MARKS[moment][0]} cy={MARKS[moment][1]} r="22" fill="none" stroke="#FFF3CF" strokeWidth="5" /><g className="mo-mark" style={{ "--dx": `${100 - MARKS[moment][0]}px`, "--dy": `${118 - MARKS[moment][1]}px` }}><Mark x={MARKS[moment][0]} y={MARKS[moment][1]} on /></g></>}
    </svg>
  );
}
