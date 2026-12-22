import Rich from "./Rich";

const INK = "#2A2350", LINE = "#3D3470", GOLD = "#C46A00";
export default function Fig({ fig }) {
  if (!fig) return null;
  if (fig.kind === "table") return (
    <div className="sm-tablewrap"><table className="sm-table"><thead><tr>{fig.head.map((h, i) => <th key={i} scope="col"><Rich>{h}</Rich></th>)}</tr></thead>
      <tbody>{fig.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich>{c}</Rich></td>)}</tr>)}</tbody></table></div>
  );
  if (fig.kind === "graph") return <Graph {...fig} />;
  if (fig.kind === "bars") return <Bars {...fig} />;
  if (fig.kind === "dots") return <Dots {...fig} />;
  return <Draw {...fig} />;
}

function Graph({ x: [x0, x1], y: [y0, y1], stepX = 1, stepY = 1, curves = [], pts = [], dots = [], path, shade }) {
  const W = 320, H = 320, P = 18, sx = (x) => P + ((x - x0) / (x1 - x0)) * (W - 2 * P), sy = (y) => H - P - ((y - y0) / (y1 - y0)) * (H - 2 * P);
  const xs = [], ys = []; for (let i = x0; i <= x1; i += stepX) xs.push(i); for (let i = y0; i <= y1; i += stepY) ys.push(i);
  const line = (f) => { const d = []; let on = false; for (let i = 0; i <= 400; i++) { const x = x0 + ((x1 - x0) * i) / 400, y = f(x); if (y < y0 - 0.01 || y > y1 + 0.01) { on = false; continue; } d.push(`${on ? "L" : "M"}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`); on = true; } return d.join(""); };
  const clamp = (y) => Math.max(y0, Math.min(y1, y));
  const every = (n, step) => (n <= 13 * step ? 1 : 2);
  const ex = every(x1 - x0, stepX) * stepX, ey = every(y1 - y0, stepY) * stepY;
  const alt = pts.length ? `Graph with marked points ${pts.map((p) => `(${p[0]}, ${p[1]})`).join(", ")}` : dots.length ? `Scatterplot with points ${dots.map((p) => `(${p[0]}, ${p[1]})`).join(", ")} and a line of best fit` : "Graph on a coordinate grid";
  return (
    <svg className="sm-fig" viewBox={`0 0 ${W} ${H}`} width={W} role="img" aria-label={alt}>
      <rect width={W} height={H} fill="#fff" />
      {xs.map((v) => <line key={"x" + v} x1={sx(v)} x2={sx(v)} y1={sy(y0)} y2={sy(y1)} stroke="#E4E2EC" />)}
      {ys.map((v) => <line key={"y" + v} x1={sx(x0)} x2={sx(x1)} y1={sy(v)} y2={sy(v)} stroke="#E4E2EC" />)}
      {shade && <path d={`M${sx(x0)} ${sy(clamp(shade.f(x0)))}${Array.from({ length: 101 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 100; return `L${sx(x)} ${sy(clamp(shade.f(x)))}`; }).join("")}L${sx(x1)} ${sy(shade.up ? y1 : y0)}L${sx(x0)} ${sy(shade.up ? y1 : y0)}Z`} fill={LINE} opacity=".16" />}
      <line x1={sx(x0)} x2={sx(x1)} y1={sy(0)} y2={sy(0)} stroke={INK} strokeWidth="1.5" /><line y1={sy(y0)} y2={sy(y1)} x1={sx(0)} x2={sx(0)} stroke={INK} strokeWidth="1.5" />
      <g fontSize="10.5" fill="#4A4660" stroke="#fff" strokeWidth="3" paintOrder="stroke" fontFamily="Nunito, sans-serif">
        {xs.filter((v) => v && v % ex === 0 && v !== x1).map((v) => <text key={v} x={sx(v)} y={sy(0) + 12} textAnchor="middle">{v}</text>)}
        {ys.filter((v) => v && v % ey === 0 && v !== y1).map((v) => <text key={v} x={sx(0) - 5} y={sy(v) + 3.5} textAnchor="end">{v}</text>)}
        <text x={sx(x1) + 9} y={sy(0) + 4} textAnchor="middle" fontStyle="italic" fontSize="13">x</text><text x={sx(0)} y={sy(y1) - 6} textAnchor="middle" fontStyle="italic" fontSize="13">y</text>
      </g>
      {curves.map((c, i) => <path key={i} d={line(c.f)} fill="none" stroke={c.c ? GOLD : LINE} strokeWidth="2.6" />)}
      {path && <path d={path.map((p, i) => `${i ? "L" : "M"}${sx(p[0])} ${sy(p[1])}`).join("")} fill="none" stroke={LINE} strokeWidth="2.6" />}
      {pts.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r="4.5" fill={LINE} />)}
      {dots.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r="4.5" fill={GOLD} />)}
    </svg>
  );
}
function Bars({ title, labels, series, max, step }) {
  const W = 460, H = 270, L = 40, B = 206, T = 36, w = (W - L - 10) / labels.length, bw = Math.min(46, (w - 26) / series.length), y = (v) => B - (v / max) * (B - T), fill = [LINE, "#E8A33D", "#8FA3C9"];
  return (
    <svg className="sm-fig" viewBox={`0 0 ${W} ${H}`} width={W} role="img" fontFamily="Nunito, sans-serif" fill={INK} aria-label={`Bar graph. ${title}. ${labels.map((l, i) => `${l}: ${series.map((s) => `${s.name} ${s.v[i]}`).join(", ")}`).join(". ")}`}>
      <text x={W / 2} y="16" textAnchor="middle" fontSize="15" fontWeight="800">{title}</text>
      {Array.from({ length: max / step + 1 }, (_, i) => i * step).map((v) => <g key={v}><line x1={L} x2={W - 10} y1={y(v)} y2={y(v)} stroke={v ? "#DEDCE8" : INK} /><text x={L - 7} y={y(v) + 4} textAnchor="end" fontSize="12.5">{v}</text></g>)}
      {labels.map((l, i) => { const x = L + w * i + (w - bw * series.length) / 2; return <g key={l}>{series.map((s, k) => <g key={k}><rect x={x + k * bw} y={y(s.v[i])} width={bw - 3} height={B - y(s.v[i])} fill={fill[k]} /><text x={x + k * bw + (bw - 3) / 2} y={y(s.v[i]) - 4} textAnchor="middle" fontSize="12.5" fontWeight="700">{s.v[i]}</text></g>)}<text x={L + w * (i + 0.5)} y={B + 18} textAnchor="middle" fontSize="13.5">{l}</text></g>; })}
      {series.length > 1 && series.map((s, k) => <g key={k}><rect x={W / 2 - series.length * 55 + k * 110} y={H - 22} width="14" height="14" fill={fill[k]} /><text x={W / 2 - series.length * 55 + k * 110 + 20} y={H - 10} fontSize="13.5">{s.name}</text></g>)}
    </svg>
  );
}
function Dots({ from, counts, label }) {
  const W = 300, H = 150;
  return (
    <svg className="sm-fig" viewBox={`0 0 ${W} ${H}`} width={W} role="img" aria-label={`Dot plot. ${counts.map((n, i) => `${from + i}: ${n} dots`).join(", ")}`}>
      <line x1="20" x2="280" y1="110" y2="110" stroke={INK} strokeWidth="1.5" />
      {counts.map((n, i) => { const x = 46 + i * 52; return <g key={i}><line x1={x} x2={x} y1="106" y2="114" stroke={INK} /><text x={x} y="127" textAnchor="middle" fontSize="13" fill={INK}>{from + i}</text>{Array.from({ length: n }, (_, j) => <circle key={j} cx={x} cy={97 - j * 17} r="6" fill={LINE} />)}</g>; })}
      <text x="150" y="146" textAnchor="middle" fontSize="13" fill={INK}>{label}</text>
    </svg>
  );
}
function Draw({ w, h, items, alt }) {
  return (
    <svg className="sm-fig" viewBox={`0 0 ${w} ${h}`} width={w * 1.1} role="img" aria-label={alt} fontFamily="Nunito, sans-serif">
      {items.map(([k, a, b, c, d], i) => {
        const s = { stroke: INK, strokeWidth: 1.8 };
        if (k === "poly") return <polygon key={i} {...s} points={a.map((p) => p.join(",")).join(" ")} fill={b === "fill" ? "#DCD8F0" : b === "white" ? "#fff" : "none"} strokeLinejoin="round" />;
        if (k === "line") return <line key={i} {...s} x1={a} y1={b} x2={c} y2={d} />;
        if (k === "circle") return <circle key={i} {...s} cx={a} cy={b} r={c} fill={d === "white" ? "#fff" : "none"} />;
        if (k === "dot") return <circle key={i} cx={a} cy={b} r="3.5" fill={INK} />;
        if (k === "sq") return <path key={i} {...s} d={`M${a} ${b - 13}H${a + 13}V${b}`} fill="none" />;
        return <text key={i} x={a} y={b} textAnchor="middle" dominantBaseline="middle" fontSize={k === "name" ? 15 : 14} fontWeight={k === "name" ? 400 : 700} fontStyle={k === "name" ? "italic" : "normal"} fill={INK}>{c}</text>;
      })}
    </svg>
  );
}
