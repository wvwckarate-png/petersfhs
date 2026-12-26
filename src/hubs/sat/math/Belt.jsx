// A tied jiu-jitsu belt with its stripes on the bar at one end (black bar, or red on a black belt).
const CLOTH = { White: ["#FFFFFF", "#C9C5D6"], Blue: ["#2F63C4", "#1E4796"], Purple: ["#7A3FB0", "#552A80"], Brown: ["#7A4A25", "#543116"], Black: ["#23212B", "#5B5768"] };
export default function Belt({ name, stripes = 0, width = 150, dim, label }) {
  const [c, e] = CLOTH[name], s = { fill: c, stroke: e, strokeWidth: 1.6, strokeLinejoin: "round" };
  return (
    <svg width={width} viewBox="0 0 150 68" role="img" aria-label={label || `${name} belt${stripes ? `, ${stripes} ${stripes === 1 ? "stripe" : "stripes"}` : ""}`} style={{ flexShrink: 0, display: "block", maxWidth: "100%", height: "auto", opacity: dim ? 0.55 : 1 }}>
      <rect x="2" y="9" width="146" height="17" rx="3" {...s} /><path d="M4 17.500H146" stroke={e} strokeWidth="1" strokeDasharray="4 3" opacity=".55" />
      <path d="M69 22 47 56 62 60 82 26Z" {...s} />
      <g transform="translate(76 20) rotate(33)"><rect x="0" y="0" width="60" height="15" rx="2" {...s} /><rect x="22" y="0" width="31" height="15" fill={name === "Black" ? "#C22A2A" : "#17151D"} />{Array.from({ length: stripes }, (_, k) => <rect key={k} x={25.5 + k * 6.6} y="0" width="3.600" height="15" fill="#fff" />)}</g>
      <rect x="64" y="5" width="23" height="25" rx="5" {...s} /><path d="M67 24 84 11" stroke={e} strokeWidth="1.300" opacity=".7" />
    </svg>
  );
}
