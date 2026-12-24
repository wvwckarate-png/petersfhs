// The still picture behind the home page and hub headers: layered mountain ridges at first light, drawn once from fixed
// numbers (nothing moves, nothing is downloaded). Each hub has its own colors. Decoration only, so it is hidden from screen readers.
const W = 1600, H = 288;
const TONES = {
  home: { sky: ["#BFD8E2", "#E3E9DF", "#FBE3BC"], sun: "#FFF3D6", ridges: ["#B4CBC9", "#8DB0AE", "#618E8B", "#3B6B69", "#1F4745"] },
  ap: { sky: ["#CFE3D6", "#E8EEDC", "#FAEBC4"], sun: "#FFF6DC", ridges: ["#BAD0B6", "#96B690", "#6E9668", "#4B7547", "#2F5230"] },
  sat: { sky: ["#C5C1E6", "#E3D6EA", "#FFDCB0"], sun: "#FFF0CF", ridges: ["#BBB3DA", "#978DC4", "#7064A6", "#4C4183", "#2A2350"] },
  college: { sky: ["#BCD0E6", "#DFE5E6", "#FFE3A0"], sun: "#FFF4CC", ridges: ["#ABC0D8", "#7E9CBF", "#4F749F", "#264F7F", "#002855"] },
  dojo: { sky: ["#0E1218", "#232833", "#5A2E2A"], ridges: ["#4A3438", "#33303A", "#22262F", "#171B22", "#0F1216"] }, // night; the ensō hangs where the sun would be
};
// height of ridge i at x: a few waves added together, taller and slower for the far ridges
const line = (i, x) => {
  const base = 118 + i * 34, a = 26 - i * 3.500, p = i * 2.35 + 0.6;
  return base + a * Math.sin(x / (250 - i * 22) + p) + a * 0.45 * Math.sin(x / (97 - i * 7) + p * 2.1) + a * 0.14 * Math.sin(x / 31 + p * 3.7);
};
const path = (i) => { let d = `M0 ${H}`; for (let x = 0; x <= W; x += 10) d += `L${x} ${line(i, x).toFixed(1)}`; return `${d}L${W} ${H}Z`; };
const PATHS = [0, 1, 2, 3, 4].map(path);
// pines along the nearest ridge, thicker toward the edges so the middle stays open
const PINES = Array.from({ length: 74 }, (_, k) => { const r = (n) => { const v = Math.sin(k * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v); }; const side = r(1) < 0.5, x = side ? r(2) ** 1.5 * 620 : W - r(2) ** 1.5 * 620; return { x, h: 22 + r(3) * 30 }; });
const pine = ({ x, h }) => { const y = line(4, x) + 5, w = h * 0.24; return `M${(x - w).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y - h).toFixed(1)}L${(x + w).toFixed(1)} ${y.toFixed(1)}Z`; };
// a few more on either side of the house, so the tree line still shows on a narrow phone screen
const NEAR = [[588, 40], [611, 27], [640, 46], [662, 31], [690, 38], [712, 25], [892, 24], [915, 41], [938, 30], [966, 47], [990, 34], [1016, 26]].map(([x, h]) => ({ x, h }));
const FOREST = [...PINES, ...NEAR].map(pine).join("");

export default function Ridges({ tone = "home", house }) {
  const t = TONES[tone], hx = 806, hy = line(3, hx) + 3;
  return (
    <svg className="ridges" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={`sky-${tone}`} x1="0" y1="0" x2="0" y2="1">{t.sky.map((c, i) => <stop key={c} offset={[0, 0.42, 0.68][i]} stopColor={c} />)}</linearGradient></defs>
      <rect width={W} height={H - 24} fill={`url(#sky-${tone})`} />
      {t.sun && <circle className="ridge-sun" cx={tone === "home" ? 930 : 1250} cy="84" r="37" fill={t.sun} />}
      {PATHS.map((d, i) => <g key={i}><path d={d} fill={t.ridges[i]} />
        {i === 3 && house && <g transform={`translate(${hx} ${hy.toFixed(1)})`}><path d="M-22 6V-17L0-34 22-17V6Z" fill="#17302F" /><path d="M-28-13 0-36 28-13" fill="none" stroke="#17302F" strokeWidth="5" strokeLinejoin="round" /><path d="M10-40h7v12h-7z" fill="#17302F" /><path d="M-13-13h9v9h-9zM4-13h9v9H4z" fill="#FFD27A" /></g>}
        {i === 4 && <path d={FOREST} fill={t.ridges[4]} />}</g>)}
    </svg>
  );
}

/** The same picture as a still backdrop: it stays put under the header while the page scrolls over it. */
export function Scenery({ tone = "home", house }) {
  return <div className="scenery" style={{ background: TONES[tone].ridges[4] }} aria-hidden="true"><Ridges tone={tone} house={house} /></div>;
}

/** The header band on a hub page: the ridges, a title and one line of text. */
export function HubHero({ tone, title, children }) {
  return <div className={`hub-hero tone-${tone}`}><Scenery tone={tone} /><div className="hub-hero-in"><h2>{title}</h2><p>{children}</p></div></div>;
}
