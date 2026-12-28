// The Horseshoe Club crest: a gold horseshoe with the mountains and the sunrise inside it, and 13 stars along the point of the shield, one for each unit.
// Same gold and stitching as the Club 5 crest and the 800 Club patch. This is our own badge, not the state's pin.
// stars = 13 true/false values in unit order. member: the finished crest, on black. moment: which star (0 to 12) flies in, or "member" (components/Moment.jsx).
import { useId } from "react";
import { Shine } from "../../../components/Moment";

const SHIELD = "M100 5C126 20 156 27 189 27V118C189 172 152 208 100 230C48 208 11 172 11 118V27C44 27 74 20 100 5Z";
const SHOE = "M66.5 137.5C56 126 51.5 114 51.5 101C51.5 73 72 53.5 100 53.5C128 53.5 148.5 73 148.5 101C148.5 114 144 126 133.5 137.5L118 128C125 119.5 128 111 128 101.5C128 85 116.5 73.5 100 73.5C83.5 73.5 72 85 72 101.5C72 111 75 119.5 82 128Z";
const FLIP = "translate(0 191) scale(1 -1)"; // ends up, so the luck stays in
const NAILS = [[62.5, 117], [59.8, 99.5], [66.2, 82.2], [81.5, 68.5], [118.5, 68.5], [133.8, 82.2], [140.2, 99.5], [137.5, 117]];
export const STARS = [[30, 118], [32.5, 137], [40, 155], [51.5, 171], [66, 184.5], [82.5, 195.5], [100, 204], [117.5, 195.5], [134, 184.5], [148.5, 171], [160, 155], [167.5, 137], [170, 118]];
const star = (x, y, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.44 : r; return `${i ? "L" : "M"}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join("") + "Z";
const Star = ({ x, y, on, r = 9.2 }) => <path d={star(x, y, r)} fill={on ? "#FFD978" : "#0F2E35"} stroke={on ? "#FFF3CF" : "#6F9AA0"} strokeWidth="1.2" strokeLinejoin="round" />;
export const StarIcon = ({ on }) => <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}><path d={star(12, 12.5, 10.5)} fill={on ? "#E3A92C" : "#fff"} stroke={on ? "#9A6A0C" : "#8FAEB2"} strokeWidth="1.5" strokeLinejoin="round" /></svg>;
export default function Crest({ stars = [], member, size = 120, label, moment }) {
  const id = "wv" + useId().replace(/[^\w-]/g, ""), on = (i) => member || !!stars[i], n = member ? 13 : stars.filter(Boolean).length, u = (k) => `url(#${id}${k})`;
  return (
    <svg width={size} viewBox="0 0 200 236" className={moment === undefined ? undefined : moment === "member" ? "mo-belt" : "mo-crest"} role={label === "" ? "presentation" : "img"} aria-label={label === "" ? undefined : label || (member ? "Horseshoe Club crest, member" : `Horseshoe Club crest, ${n} of 13 stars lit`)} aria-hidden={label === "" || undefined} style={{ flexShrink: 0, display: "block", height: "auto", ...(moment === undefined ? {} : { overflow: "visible" }) }}>
      <defs>
        <linearGradient id={id + "g"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9A8" /><stop offset=".45" stopColor="#D9A32B" /><stop offset=".7" stopColor="#F6D372" /><stop offset="1" stopColor="#A8730F" /></linearGradient>
        <linearGradient id={id + "f"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={member ? "#2B2A25" : "#1F6470"} /><stop offset="1" stopColor={member ? "#0E0E0C" : "#0C2A31"} /></linearGradient>
        <linearGradient id={id + "y"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={member ? "#4A3A17" : "#2C7F8C"} /><stop offset="1" stopColor="#F3B562" /></linearGradient>
        <clipPath id={id + "c"}><path d="M72 89.5C72 106 83.5 117.5 100 117.5C116.5 117.5 128 106 128 89.5C128 79 125 71 118 62.5L112 60H88L82 62.5C75 71 72 79 72 89.5Z" /></clipPath>
        <clipPath id={id + "t"}><rect x="-20" y="-20" width="240" height="121" /></clipPath>
      </defs>
      <path d={SHIELD} fill={u("g")} stroke="#6E4A06" strokeWidth="2" />
      <path d={SHIELD} transform="translate(100 117) scale(.915) translate(-100 -117)" fill={u("f")} />
      <path d={SHIELD} transform="translate(100 117) scale(.86) translate(-100 -117)" fill="none" stroke="#F2C14E" strokeWidth="2.2" strokeDasharray="8 5" strokeLinecap="round" clipPath={u("t")} />
      <g transform="translate(0 17)">
        <g clipPath={u("c")}><rect x="66" y="54" width="68" height="70" fill={u("y")} /><circle cx="100" cy="88" r="11" fill="#FFE9A8" /><g stroke="#FFE9A8" strokeWidth="1.8" opacity=".75" strokeLinecap="round">{[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI + (i * Math.PI) / 6; return <path key={i} d={`M${(100 + Math.cos(a) * 15).toFixed(1)} ${(88 + Math.sin(a) * 15).toFixed(1)}L${(100 + Math.cos(a) * 24).toFixed(1)} ${(88 + Math.sin(a) * 24).toFixed(1)}`} />; })}</g>
          <path d="M66 99L80 85L89 93L103 80L116 94L124 87L136 99V126H66Z" fill={member ? "#5B4D26" : "#2F6B4F"} /><path d="M66 110L82 97L96 107L112 94L136 110V126H66Z" fill={member ? "#2B2412" : "#16402F"} /></g>
        <g transform={FLIP}><path d={SHOE} fill="none" stroke={member ? "#0E0E0C" : "#0C2A31"} strokeWidth="7" strokeLinejoin="round" /><path d={SHOE} fill={u("g")} stroke="#7A5106" strokeWidth="1.2" strokeLinejoin="round" /><path d="M65 124C59.5 116 57.5 109 57.5 101C57.5 77 75.5 60 100 60C124.5 60 142.5 77 142.5 101C142.5 109 140.5 116 135 124" fill="none" stroke="#FFF3CF" strokeWidth="1.3" opacity=".7" />{NAILS.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.3" fill="#5A3B05" />)}</g>
      </g>
      <text x="100" y="54.5" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="16.5" letterSpacing="1.8" fill="#FFE9A8">HORSESHOE</text>
      <text x="100" y="177" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="15" letterSpacing="4" fill="#FFE9A8">CLUB</text>
      {STARS.map(([x, y], i) => <Star key={i} x={x} y={y} on={on(i) && moment !== i} />)}
      {moment !== undefined && <><clipPath id={id + "s"}><path d={SHIELD} /></clipPath><Shine clip={u("s")} w={200} h={236} /></>}
      {STARS[moment] && <><circle className="mo-flare" cx={STARS[moment][0]} cy={STARS[moment][1]} r="22" fill="none" stroke="#FFF3CF" strokeWidth="5" /><g className="mo-mark" style={{ "--dx": `${100 - STARS[moment][0]}px`, "--dy": `${118 - STARS[moment][1]}px` }}><Star x={STARS[moment][0]} y={STARS[moment][1]} on /></g></>}
    </svg>
  );
}
