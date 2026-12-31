// Every map in the West Virginia course, drawn from geo.js. Kinds: states, phys, rivers, density, counties, battle, roads, civil, travel.
// lines = [[number, color, [[lon, lat], ...], { w: width, dash, at: which point gets the number }]] for highways.
// plain = no names (test questions), hi = [counties to shade], marks = named places (see visuals.js), pts = [[label, lon, lat]] extra marks. onPick(county) makes the counties buttons (Map Lab); paint = { county: color }.
import { useState } from "react";
import { COUNTIES, RIVERS, STATES, at } from "./geo.js";

export const PHYS = {
  "Potomac Section": ["#F3B562", "Jefferson,Berkeley,Morgan,Hampshire,Mineral,Hardy"],
  "Allegheny Highlands": ["#7FA98C", "Preston,Tucker,Grant,Pendleton,Randolph,Pocahontas,Greenbrier,Monroe,Summers,Mercer,Raleigh"],
  "Ohio River Valley": ["#7DB3D5", "Hancock,Brooke,Ohio,Marshall,Wetzel,Tyler,Pleasants,Wood,Jackson,Mason,Cabell,Wayne"],
  "Allegheny Plateau": ["#D9C79A", ""],
};
export const TRAVEL = {
  "Eastern Panhandle": ["#F3B562", "Berkeley,Jefferson,Morgan"], "Potomac Highlands": ["#7FA98C", "Grant,Hampshire,Hardy,Mineral,Pendleton,Pocahontas,Randolph,Tucker"],
  "Mountain Lakes": ["#7DB3D5", "Braxton,Clay,Gilmer,Lewis,Nicholas,Upshur,Webster"], "Mountaineer Country": ["#E8D36B", "Barbour,Doddridge,Harrison,Marion,Monongalia,Preston,Taylor"],
  "Northern Panhandle": ["#C8A2C8", "Brooke,Hancock,Marshall,Ohio,Tyler,Wetzel"], "Mid-Ohio Valley": ["#9CCFC0", "Calhoun,Jackson,Pleasants,Ritchie,Roane,Wirt,Wood"],
  "Metro Valley": ["#E99C8B", "Cabell,Kanawha,Mason,Putnam"], "Hatfield-McCoy Mountains": ["#B7A58C", "Boone,Lincoln,Logan,Mingo,Wayne"], "New River/Greenbrier Valley": ["#A9C77E", "Fayette,Greenbrier,McDowell,Mercer,Monroe,Raleigh,Summers,Wyoming"],
};
const find = (set, n) => Object.entries(set).find(([, [, l]]) => l.split(",").includes(n));
export const travelOf = (n) => find(TRAVEL, n)?.[0];
const DENS = [[200, "#154650", "200 or more"], [100, "#3F8590", "100 to 199"], [50, "#8FC0C6", "50 to 99"], [0, "#E1EFF0", "fewer than 50"]];
const CITY = { Charleston: [-81.63, 38.35], Huntington: [-82.44, 38.42], Wheeling: [-80.72, 40.06], Parkersburg: [-81.56, 39.27], Morgantown: [-79.96, 39.63] };
const LAB = { "Potomac Section": [-78.35, 39.32], "Allegheny Highlands": [-79.95, 38.55], "Allegheny Plateau": [-80.95, 38.62], "Ohio River Valley": [-81.62, 39.12] };
const RLAB = [["Ohio", -82.12, 39.12], ["Potomac", -77.75, 39.68], ["Kanawha", -82.02, 38.52], ["New", -80.75, 37.86], ["Greenbrier", -80.02, 37.96], ["Gauley", -80.75, 38.12], ["Elk", -80.98, 38.56], ["Monongahela", -80.42, 39.68], ["Cheat", -79.55, 39.3], ["Little Kanawha", -81.08, 39.13], ["Guyandotte", -82.0, 37.98], ["Tug Fork", -82.5, 37.72], ["Big Sandy", -82.78, 38.28], ["Shenandoah", -77.72, 38.98], ["South Branch", -78.98, 38.95]];
const ROADS = [["1", "#B5482A", [[-78.76, 39.65], [-79.4, 39.72], [-80.0, 39.92], [-80.72, 40.06]]], ["2", "#2F6B8E", [[-78.16, 39.18], [-78.76, 39.34], [-79.3, 39.3], [-80.02, 39.34], [-80.34, 39.28], [-81.0, 39.25], [-81.56, 39.27]]], ["3", "#5B7F3A", [[-79.07, 38.15], [-79.6, 38.42], [-79.87, 38.84], [-80.23, 38.99], [-80.47, 39.04], [-81.0, 39.1], [-81.56, 39.27]]], ["4", "#7A4B94", [[-79.8, 37.8], [-80.45, 37.8], [-81.1, 38.05], [-81.63, 38.35], [-82.1, 38.42], [-82.6, 38.4]]]];
const KEY = ["National Road", "Northwestern Turnpike", "Staunton-Parkersburg Turnpike", "James River and Kanawha Turnpike"];
const WAR = [["Philippi", -80.04, 39.15, "June 3, 1861"], ["Rich Mountain", -79.93, 38.87, "July 11, 1861"], ["Scary Creek", -81.85, 38.43, "July 17, 1861"], ["Carnifex Ferry", -80.94, 38.21, "Sept. 10, 1861"], ["Droop Mountain", -80.27, 38.11, "Nov. 6, 1863"]];
const P = (p) => p.map(([x, y], i) => `${i ? "L" : "M"}${at(x, y).map((v) => v.toFixed(1)).join(" ")}`).join("");
const T = ({ x, y, s = 16, a = "middle", c = "#22343A", w = 800, children }) => <text x={x} y={y} fontSize={s} textAnchor={a} fontWeight={w} fill={c} stroke="#fff" strokeWidth={s / 4.5} strokeLinejoin="round" paintOrder="stroke" fontFamily="Nunito,sans-serif" pointerEvents="none">{children}</text>;
const Dot = ({ p, n, c = "#B5482A", a = "start", dx = 10, dy = 5, s = 16 }) => { const [x, y] = at(...p); return <g><circle cx={x} cy={y} r="6.5" fill={c} stroke="#fff" strokeWidth="2" />{n && <T x={x + dx} y={y + dy} a={a} s={s}>{n}</T>}</g>; };

export default function StateMap({ kind, plain, hi = [], pts = [], marks = [], lines = [], onPick, paint = {}, label }) {
  const [on, setOn] = useState(null), names = kind === "counties" && !plain && !onPick, wide = ["states", "battle", "wide"].includes(kind);
  const phys = (n) => (find(PHYS, n) || ["", PHYS["Allegheny Plateau"]])[1][0];
  const fill = (c) => paint[c[0]] || (hi.includes(c[0]) ? "#E8A33D" : kind === "phys" ? phys(c[0]) : kind === "travel" ? find(TRAVEL, c[0])[1][0] : kind === "density" ? DENS.find(([m]) => c[2] / c[3] >= m)[1] : names && on === c[0] ? "#F6D08A" : kind === "counties" || onPick ? "#F4F8F3" : "#DCE9DD");
  const river = ["states", "rivers", "battle", "civil", "wide"].includes(kind), legend = kind === "phys" && !plain ? Object.entries(PHYS).map(([n, [c]]) => [c, n]) : kind === "travel" && !plain ? Object.entries(TRAVEL).map(([n, [c]]) => [c, n]) : kind === "density" ? DENS.map(([, c, n]) => [c, `${n} people`]) : kind === "roads" ? ROADS.map(([n, c], i) => [c, plain ? `Road ${n}` : `${n}. ${KEY[i]}`]) : null;
  const cur = on && COUNTIES.find((c) => c[0] === on);
  return <div className="wm"><svg viewBox={wide ? "-170 -130 1050 900" : "-14 -12 744 672"} role={onPick ? "group" : "img"} aria-label={label || `Map of West Virginia: ${kind}`}>
    {wide && <rect x="-170" y="-130" width="1050" height="900" fill="#EDF3F5" />}
    {wide && Object.entries(STATES).map(([k, d]) => k !== "WV" && <path key={k} d={d} fill="#F7F3E8" stroke="#B9B29E" strokeWidth="1.6" />)}
    {COUNTIES.map((c) => <path key={c[0]} d={c[5]} fill={fill(c)} stroke={river || kind === "roads" ? "#C3D3C5" : "#7D938A"} strokeWidth={river ? 0.7 : 1.1} className={onPick ? "pick" : undefined}
      {...(onPick ? { role: "button", tabIndex: -1, "aria-label": "A county", onClick: () => onPick(c[0]) } : names ? { onMouseEnter: () => setOn(c[0]), onClick: () => setOn(c[0]) } : {})} />)}
    <path d={STATES.WV} fill="none" stroke="#154650" strokeWidth="2.4" strokeLinejoin="round" pointerEvents="none" />
    {river && Object.entries(RIVERS).map(([n, d]) => <path key={n} d={d} fill="none" stroke="#2F7FB5" strokeWidth={kind === "rivers" ? (["Ohio", "Kanawha", "Potomac", "New", "Monongahela"].includes(n) ? 4 : 2.6) : 2} strokeLinecap="round" strokeLinejoin="round" pointerEvents="none" />)}
    {kind === "states" && <>{[["OHIO", 60, 130], ["PENNSYLVANIA", 560, 60], ["MARYLAND", 650, 155], ["VIRGINIA", 640, 480], ["KENTUCKY", -80, 560]].map(([n, x, y]) => <T key={n} x={x} y={y} s={26} c="#5B5236">{n}</T>)}<T x={300} y={400} s={30} c="#154650">WEST VIRGINIA</T><T x={245} y={-25} s={19}>Northern Panhandle</T><T x={775} y={235} s={19}>Eastern</T><T x={775} y={256} s={19}>Panhandle</T><path d="M262 -15L292 25M760 216L715 205" stroke="#22343A" strokeWidth="2" /></>}
    {kind === "phys" && !plain && Object.entries(LAB).map(([n, p]) => { const [x, y] = at(...p), w = n.split(" "); return <T key={n} x={x} y={y} s={17}>{w.map((q, i) => <tspan key={q} x={x} dy={i ? 19 : 0}>{q}</tspan>)}</T>; })}
    {kind === "rivers" && !plain && <>{RLAB.map(([n, x, y]) => { const [a, b] = at(x, y); return <T key={n} x={a} y={b} s={16} c="#1B5E8A">{n}</T>; })}<Dot p={[-81.19, 38.16]} /><Dot p={[-80.15, 39.48]} /><Dot p={[-77.73, 39.32]} /></>}
    {(kind === "density" || (kind === "counties" && !plain && !onPick)) && Object.entries(CITY).map(([n, p]) => <Dot key={n} p={p} n={kind === "density" ? n : ""} c="#E8A33D" a={n === "Morgantown" ? "start" : "start"} dy={n === "Huntington" ? 22 : 5} dx={n === "Huntington" ? 2 : 10} />)}
    {names && cur && <T x={cur[6]} y={cur[7] + 5} s={17}>{cur[0]}</T>}
    {kind === "roads" && ROADS.map(([n, c, p]) => { const [x, y] = at(...p[Math.floor(p.length / 2)]); return <g key={n}><path d={P(p)} fill="none" stroke="#fff" strokeWidth="8" strokeLinejoin="round" /><path d={P(p)} fill="none" stroke={c} strokeWidth="4.5" strokeLinejoin="round" /><circle cx={x} cy={y} r="13" fill={c} stroke="#fff" strokeWidth="2" /><text x={x} y={y + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff" fontFamily="Nunito,sans-serif">{n}</text></g>; })}
    {kind === "roads" && !plain && <><Dot p={[-80.72, 40.06]} n="Wheeling" c="#154650" /><Dot p={[-81.56, 39.27]} n="Parkersburg" c="#154650" dy={-12} dx={-20} /><Dot p={[-81.63, 38.35]} n="Charleston" c="#154650" dy={24} dx={-30} /></>}
    {kind === "battle" && <><path d={P([[-80.45, 37.8], [-80.9, 37.98], [-81.2, 38.15], [-81.63, 38.35], [-81.9, 38.6], [-82.14, 38.84]])} fill="none" stroke="#B5482A" strokeWidth="5" strokeDasharray="12 8" strokeLinecap="round" /><Dot p={[-80.45, 37.8]} n="Camp Union (Lewisburg)" dy={26} dx={-10} s={22} /><Dot p={[-82.14, 38.84]} n="Point Pleasant" a="end" dx={-12} s={22} /><T x={at(-82.5, 39.6)[0]} y={at(-82.5, 39.6)[1]} s={22} c="#5B5236">Shawnee towns</T></>}
    {kind === "civil" && !plain && WAR.map(([n, x, y, d]) => { const [a, b] = at(x, y); return <g key={n}><Dot p={[x, y]} n={n} s={18} /><T x={a + 10} y={b + 22} s={14} w={700}>{d}</T></g>; })}
    {lines.map(([n, c, p, { w = 5, dash, at: k = Math.floor(p.length / 2) } = {}]) => { const [x, y] = at(...p[k]); return <g key={n}>{!dash && <path d={P(p)} fill="none" stroke="#fff" strokeWidth={w + 3.5} strokeLinejoin="round" strokeLinecap="round" />}<path d={P(p)} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash ? "9 7" : undefined} strokeLinejoin="round" strokeLinecap={dash ? "butt" : "round"} /><rect x={x - 17} y={y - 13} width="34" height="26" rx="7" fill={c} stroke="#fff" strokeWidth="2" /><text x={x} y={y + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff" fontFamily="Nunito,sans-serif">{n}</text></g>; })}
    {marks.map(([n, x, y, o = {}]) => { const { a = "start", dx = a === "middle" ? 0 : 11, dy = 5, s: size = 16, c, sub, dot } = o, [X, Y] = at(x, y); return <g key={n + x}>{dot !== false && <Dot p={[x, y]} c={c} />}<T x={X + (dot === false ? 0 : dx)} y={Y + dy} a={a} s={size} c={dot === false ? c : undefined}>{n}</T>{sub && <T x={X + (dot === false ? 0 : dx)} y={Y + dy + size} a={a} s={size * 0.8} w={700}>{sub}</T>}</g>; })}
    {hi.length === 0 && pts.map(([n, x, y]) => { const [a, b] = at(x, y); return n === "★" ? <text key={n} x={a} y={b + 12} textAnchor="middle" fontSize="36" fill="#B5482A" stroke="#fff" strokeWidth="1.5">★</text> : <g key={n}><circle cx={a} cy={b} r="16" fill="#154650" stroke="#fff" strokeWidth="2.5" /><text x={a} y={b + 7} textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff" fontFamily="Nunito,sans-serif">{n}</text></g>; })}
  </svg>
    {names && <p className="wm-now" aria-live="polite">{cur ? <><b>{cur[0]} County.</b> Seat: {cur[1]}. {cur[2].toLocaleString()} people in 2020. Founded in {cur[4]}.</> : "Point at a county, or tap it."}</p>}
    {legend && <ul className="wm-key">{legend.map(([c, n]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul>}</div>;
}
