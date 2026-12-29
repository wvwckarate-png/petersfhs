// The Horseshoe Club crest: a gold horseshoe with the mountains and the sunrise inside it, and 13 stars along the point of the shield, one for each unit.
// Same gold and stitching as the Club 5 crest and the 800 Club patch. This is our own badge, not the state's pin.
// stars = 13 true/false values in unit order. member: the finished crest, on black. moment: which star (0 to 12) flies in, or "member" (components/Moment.jsx).
import { useId } from "react";
import { Shine } from "../../../components/Moment";

const SHIELD = "M100 5C126 20 156 27 189 27V118C189 172 152 208 100 230C48 208 11 172 11 118V27C44 27 74 20 100 5Z";
// A real shoe, points up so the luck stays in: long straight branches, square-cut heels, a heavy toe, a crease and square nail holes.
const OUT = "M64.5 60.5C58.6 77 55.4 93 56 108C57.2 138 74 162 100 162C126 162 142.8 138 144 108C144.6 93 141.4 77 135.5 60.5";
const IN = "L118.6 65.5C123.6 80 125.6 94 124.8 107C123.6 126.5 114 139.5 100 139.5C86 139.5 76.4 126.5 75.2 107C74.4 94 76.4 80 81.4 65.5";
const SHOE = `${OUT}${IN}Z`, HOLE = `M81.4 65.5${"C76.4 80 74.4 94 75.2 107C76.4 126.5 86 139.5 100 139.5C114 139.5 123.6 126.5 124.8 107C125.6 94 123.6 80 118.6 65.5"}Z`;
const CREASE = ["M69.6 74C66.2 86 65 97 65.6 108C66.6 124 72.4 137 81.6 144.6", "M130.4 74C133.8 86 135 97 134.4 108C133.4 124 127.6 137 118.4 144.6"];
const NAILS = [[68.2, 79.5, 14], [65.7, 95.5, 3], [66.6, 112, -7], [71.6, 128, -23]].flatMap(([x, y, r]) => [[x, y, r], [200 - x, y, -r]]);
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
        <linearGradient id={id + "y"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={member ? "#4A3A17" : "#2C7F8C"} stopOpacity="0" /><stop offset=".3" stopColor={member ? "#4A3A17" : "#2C7F8C"} /><stop offset=".72" stopColor="#F3B562" /></linearGradient>
        <clipPath id={id + "c"}><path d={HOLE} /></clipPath>
        <clipPath id={id + "t"}><rect x="-20" y="-20" width="240" height="121" /></clipPath>
      </defs>
      <path d={SHIELD} fill={u("g")} stroke="#6E4A06" strokeWidth="2" />
      <path d={SHIELD} transform="translate(100 117) scale(.915) translate(-100 -117)" fill={u("f")} />
      <path d={SHIELD} transform="translate(100 117) scale(.86) translate(-100 -117)" fill="none" stroke="#F2C14E" strokeWidth="2.2" strokeDasharray="8 5" strokeLinecap="round" clipPath={u("t")} />
      <g clipPath={u("c")}><rect x="70" y="62" width="60" height="80" fill={u("y")} /><circle cx="100" cy="108" r="9.5" fill="#FFE9A8" /><g stroke="#FFE9A8" strokeWidth="1.6" opacity=".75">{[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI + (i * Math.PI) / 6; return <path key={i} d={`M${(100 + Math.cos(a) * 13).toFixed(1)} ${(108 + Math.sin(a) * 13).toFixed(1)}L${(100 + Math.cos(a) * 20).toFixed(1)} ${(108 + Math.sin(a) * 20).toFixed(1)}`} />; })}</g>
        <path d="M70 118L82 104L90 112L102 100L114 113L121 106L130 117V142H70Z" fill={member ? "#5B4D26" : "#2F6B4F"} /><path d="M70 128L84 116L97 125L111 113L130 127V142H70Z" fill={member ? "#2B2412" : "#16402F"} /></g>
      <path d={SHOE} fill="none" stroke={member ? "#0E0E0C" : "#0C2A31"} strokeWidth="6" strokeLinejoin="miter" /><path d={SHOE} fill={u("g")} stroke="#6E4A06" strokeWidth="1.1" strokeLinejoin="miter" />
      <path d="M66.2 63.2C60.4 79 57.4 94 58 108C59.2 136.5 75.4 160 100 160" fill="none" stroke="#FFF3CF" strokeWidth="1.3" opacity=".9" /><path d="M100 160C124.6 160 140.8 136.5 142 108C142.6 94 139.6 79 133.8 63.2" fill="none" stroke="#7A5106" strokeWidth="1.3" opacity=".55" />
      {CREASE.map((d) => <path key={d} d={d} fill="none" stroke="#8A5C0A" strokeWidth="3.4" />)}{NAILS.map(([x, y, r]) => <rect key={`${x}${y}`} x={x - 2} y={y - 3} width="4" height="6" fill="#3E2803" transform={`rotate(${r} ${x} ${y})`} />)}
      <text x="100" y="54.5" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="16.5" letterSpacing="1.8" fill="#FFE9A8">HORSESHOE</text>
      <text x="100" y="177" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="15" letterSpacing="4" fill="#FFE9A8">CLUB</text>
      {STARS.map(([x, y], i) => <Star key={i} x={x} y={y} on={on(i) && moment !== i} />)}
      {moment !== undefined && <><clipPath id={id + "s"}><path d={SHIELD} /></clipPath><Shine clip={u("s")} w={200} h={236} /></>}
      {STARS[moment] && <><circle className="mo-flare" cx={STARS[moment][0]} cy={STARS[moment][1]} r="22" fill="none" stroke="#FFF3CF" strokeWidth="5" /><g className="mo-mark" style={{ "--dx": `${100 - STARS[moment][0]}px`, "--dy": `${118 - STARS[moment][1]}px` }}><Star x={STARS[moment][0]} y={STARS[moment][1]} on /></g></>}
    </svg>
  );
}
