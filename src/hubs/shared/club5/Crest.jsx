// The Club 5 crest (and the 4.0 Club's, for college courses): a shield with a drawn 5 or 4.0, the subject's symbol behind it (electron orbits, a DNA helix or a carbon ring), and a row of marks at the point, one for each unit. A mark turns gold when its unit is won.
// Same gold and stitching as the 800 Club patch (sat/math/Patch.jsx).
// c = the course (plan/course.js). marks = true/false values, left to right in the order the units are learned. member: the finished crest, on black.
// moment: which mark (0, 1, 2...) flies into place, or "member" (components/Moment.jsx).
import { useId } from "react";
import { Shine } from "../../../components/Moment";
import { recolor } from "./tint";

const SHIELD = "M100 5C126 20 156 27 189 27V118C189 172 152 208 100 230C48 208 11 172 11 118V27C44 27 74 20 100 5Z";
const FIVE = "M71 71H131V90H89.5L87.5 103.5C93 100.7 98.5 99.5 104.5 99.5C125 99.5 138 112.5 138 131.5C138 152.5 122.5 166 100 166C85 166 73 160.5 64.5 150L78.5 136.5C84.5 143.8 91 147.3 99.5 147.3C111 147.3 118.3 141 118.3 131.8C118.3 122.5 111.5 116.8 101 116.8C93.5 116.8 87.8 119.3 83.5 124L66 119.5Z";
const ROW = {
  5: [[56, 170], [77, 186], [100, 194], [123, 186], [144, 170]],
  6: [[50, 163], [68, 179], [89, 190], [111, 190], [132, 179], [150, 163]],
  7: [[45, 158], [61, 174], [79, 187], [100, 197], [121, 187], [139, 174], [155, 158]],
  8: [[38, 145], [52, 164], [69, 180], [89, 192], [111, 192], [131, 180], [148, 164], [162, 145]],
  9: [[37, 139], [47, 159], [62, 175], [80, 187], [100, 196], [120, 187], [138, 175], [153, 159], [163, 139]],
};
// The 4.0: each shape is drawn once, holes included (evenodd)
const FOUR = "M81 77V127H91V143H81V160H62V143H31V128L58 77ZM62 100L48 127H62ZM97 142H113V160H97ZM144 75C162 75 172 91 172 118C172 145 162 162 144 162C126 162 116 145 116 118C116 91 126 75 144 75ZM144 92C137 92 134.5 101 134.5 118C134.5 136 137 145 144 145C151 145 153.5 136 153.5 118C153.5 101 151 92 144 92Z";
// Any other number of units: marks an even distance apart along the bottom edge of the shield. More than ten make a second row above the first.
const EDGE = Array.from({ length: 41 }, (_, i) => { const t = i / 40, u = 1 - t, b = (p, q, r, e) => u * u * u * p + 3 * u * u * t * q + 3 * u * t * t * r + t * t * t * e; return [b(0, 38, 63.5, 65), b(200, 184, 158, 118)]; });
const along = (d, w, up) => { for (let i = 1; i < EDGE.length; i++) { const [a, b] = [EDGE[i - 1], EDGE[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l) return [(a[0] + ((b[0] - a[0]) * d) / l) * w, a[1] + ((b[1] - a[1]) * d) / l - up]; d -= l; } return [EDGE[40][0] * w, EDGE[40][1] - up]; };
const line = (n, w, up) => Array.from({ length: n }, (_, i) => { const d = (i - (n - 1) / 2) * 16.5, [x, y] = along(Math.abs(d), w, up); return [Math.round(100 + Math.sign(d) * x), Math.round(y)]; });
const rowOf = (n) => (ROW[n] ||= n <= 10 ? line(n, 1, 0) : [...line(Math.ceil(n / 2) + (n > 13 ? 1 : 0), 1, 0), ...line(Math.floor(n / 2) - (n > 13 ? 1 : 0), 0.84, 20)]);
// two strands crossing three times across the shield, with rungs between them
const HX = Array.from({ length: 45 }, (_, i) => 27 + i * 3.32), wave = (s) => HX.map((x, i) => `${i ? "L" : "M"}${x.toFixed(1)} ${(118 + s * 24 * Math.sin((x - 27) / 23.2)).toFixed(1)}`).join("");
const HELIX = [wave(1), wave(-1), ...Array.from({ length: 13 }, (_, i) => 33 + i * 11.2).filter((x) => Math.abs(Math.sin((x - 27) / 23.2)) > 0.35).map((x) => { const y = 24 * Math.sin((x - 27) / 23.2); return `M${x.toFixed(1)} ${(118 - y).toFixed(1)}V${(118 + y).toFixed(1)}`; })];
const hexagon = (r) => Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"}${(100 + r * Math.sin((i * Math.PI) / 3)).toFixed(1)} ${(119 - r * Math.cos((i * Math.PI) / 3)).toFixed(1)}`).join("") + "Z";
const RING = [hexagon(55), "M148 91.5L172 78M52 91.5L28 78M148 146.5L170 159M52 146.5L30 159"];
// a leaf with its veins, a five-pointed star, and a courthouse front
const LEAF = ["M100 188C38 160 34 96 100 62C166 96 162 160 100 188Z", "M100 62V200", ...[88, 106, 124, 142, 160].flatMap((y, i) => { const w = [20, 34, 40, 36, 22][i]; return [`M100 ${y + 14}L${100 - w} ${y}`, `M100 ${y + 14}L${100 + w} ${y}`]; })];
const star = (r) => Array.from({ length: 10 }, (_, i) => { const k = i % 2 ? r * 0.4 : r, a = (i * Math.PI) / 5; return `${i ? "L" : "M"}${(100 + k * Math.sin(a)).toFixed(1)} ${(122 - k * Math.cos(a)).toFixed(1)}`; }).join("") + "Z";
const COLUMNS = ["M28 92L100 62L172 92Z", "M34 100H166", "M30 164H170M24 172H176", ...[42, 62, 82, 106, 126, 146].map((x) => `M${x} 102V162M${x + 12} 102V162`)];
function Motif({ kind }) {
  if (kind === "helix") return HELIX.map((d) => <path key={d} d={d} />);
  if (kind === "ring") return <>{RING.map((d) => <path key={d} d={d} />)}<circle cx="100" cy="119" r="60" strokeDasharray="3 5" /></>;
  if (kind === "arcs") return <>{[62, 48, 34].map((r) => <path key={r} d={`M${100 - r * 1.15} 168Q100 ${168 - r * 3} ${100 + r * 1.15} 168`} />)}<path d="M24 168H176" />{[-46, -26, 0, 26, 46].map((x) => <circle key={x} cx={100 + x} cy={75 + (x * x) / 55} r="2.6" fill="#F6D372" />)}</>;
  if (kind === "leaf") return <>{LEAF.map((d) => <path key={d} d={d} />)}</>;
  if (kind === "pulse") return <>{["M20 122H62L72 100L86 158L102 72L118 140L128 122H180", "M20 134H58M134 134H180"].map((d) => <path key={d} d={d} />)}<circle cx="100" cy="119" r="62" strokeDasharray="3 5" /></>;
  if (kind === "star") return <>{[64, 50].map((r) => <path key={r} d={star(r)} />)}<circle cx="100" cy="120" r="70" strokeDasharray="2 6" /></>;
  if (kind === "columns") return <>{COLUMNS.map((d) => <path key={d} d={d} />)}</>;
  return [25, -25].map((a) => <ellipse key={a} cx="100" cy="118" rx="63" ry="19" transform={`rotate(${a} 100 118)`} />);
}
const Mark = ({ x, y, on, deep, off = "#14210F", rim = "#8C9A5A" }) => <path d={`M${x} ${y - 8}l6.6 8-6.6 8-6.6-8z`} fill={on ? (deep ? "#E3A92C" : "#FFD978") : deep ? "#fff" : off} stroke={on ? (deep ? "#9A6A0C" : "#FFF3CF") : rim} strokeWidth="1.5" />;
/** One mark by itself, for the list that explains them. */
export const MarkIcon = ({ on, c }) => <svg width="26" height="30" viewBox="0 0 17 20" aria-hidden="true" style={{ flexShrink: 0 }}><Mark x={8.5} y={10} on={on} deep rim={recolor("#8C9A5A", c?.tint)} /></svg>;
export default function Crest({ c = {}, marks = [], member, size = 120, label, moment }) {
  const MARKS = rowOf(c.units || 7), club = c.words?.club || "Club 5", four = club === "4.0 Club", SIGN = four ? FOUR : FIVE, total = MARKS.length, field = (x) => (member ? x : recolor(x, c.tint)), edge = member ? "#0E0E0C" : field("#1B2C17");
  const id = useId().replace(/[^\w-]/g, ""), on = (i) => member || !!marks[i], n = member ? total : marks.filter(Boolean).length, u = (k) => `url(#${id}${k})`;
  return (
    <svg width={size} viewBox="0 0 200 236" className={moment === undefined ? undefined : moment === "member" ? "mo-belt" : "mo-crest"} role={label === "" ? "presentation" : "img"} aria-label={label === "" ? undefined : label || (member ? `${club} crest, member` : `${club} crest, ${n} of ${total} units won`)} aria-hidden={label === "" || undefined} style={{ flexShrink: 0, display: "block", height: "auto", ...(moment === undefined ? {} : { overflow: "visible" }) }}>
      <defs>
        <linearGradient id={id + "g"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9A8" /><stop offset=".45" stopColor="#D9A32B" /><stop offset=".7" stopColor="#F6D372" /><stop offset="1" stopColor="#A8730F" /></linearGradient>
        <linearGradient id={id + "f"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={member ? "#2B2A25" : field("#3F6136")} /><stop offset="1" stopColor={edge} /></linearGradient>
        <clipPath id={id + "c"}><path d={SHIELD} transform="translate(100 117) scale(.86) translate(-100 -117)" /></clipPath>
      </defs>
      <path d={SHIELD} fill={u("g")} stroke="#6E4A06" strokeWidth="2" />
      <path d={SHIELD} transform="translate(100 117) scale(.915) translate(-100 -117)" fill={u("f")} />
      <path d={SHIELD} transform="translate(100 117) scale(.86) translate(-100 -117)" fill="none" stroke="#F2C14E" strokeWidth="2.4" strokeDasharray="8 5" strokeLinecap="round" />
      <g clipPath={u("c")} fill="none" stroke="#F6D372" strokeWidth="1.8" opacity=".4"><Motif kind={c.motif} /></g>
      {(!c.motif || c.motif === "orbits") && <><circle cx="43" cy="91.5" r="4" fill="#FFE9A8" /><circle cx="157" cy="91.5" r="4" fill="#FFE9A8" /></>}
      <text x="102.5" y={four ? 56 : 58} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="22" letterSpacing="5" fill="#FFE9A8">CLUB</text>
      <g transform={four ? "translate(27.5 13.5) scale(.725)" : undefined}><path d={SIGN} fill="none" stroke={edge} strokeWidth={four ? 8 : 11} strokeLinejoin="miter" /><path d={SIGN} fill={u("g")} fillRule="evenodd" stroke="#7A5106" strokeWidth="1" /></g>
      {MARKS.map(([x, y], i) => <Mark key={i} x={x} y={y} on={on(i) && moment !== i} off={field("#14210F")} rim={field("#8C9A5A")} />)}
      {moment !== undefined && <><clipPath id={id + "s"}><path d={SHIELD} /></clipPath><Shine clip={u("s")} w={200} h={236} /></>}
      {MARKS[moment] && <><circle className="mo-flare" cx={MARKS[moment][0]} cy={MARKS[moment][1]} r="22" fill="none" stroke="#FFF3CF" strokeWidth="5" /><g className="mo-mark" style={{ "--dx": `${100 - MARKS[moment][0]}px`, "--dy": `${118 - MARKS[moment][1]}px` }}><Mark x={MARKS[moment][0]} y={MARKS[moment][1]} on /></g></>}
    </svg>
  );
}
