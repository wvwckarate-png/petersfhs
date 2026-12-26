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
  if (fig.kind === "hist") return <Hist {...fig} />;
  if (fig.kind === "box") return <Box {...fig} />;
  if (fig.kind === "trend") return <Trend {...fig} />;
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
function Hist({ from, width, counts, label, side }) {
  const W = 400, H = 262, L = 46, B = 205, T = 14, n = counts.length, w = (W - L - 20) / n, max = Math.max(...counts) + 1, y = (v) => B - (v / max) * (B - T);
  return (
    <svg className="sm-fig" viewBox={`0 0 ${W} ${H}`} width={W} role="img" fontFamily="Nunito, sans-serif" fontSize="13" fill={INK} aria-label={`Histogram. ${counts.map((c, i) => `${from + i * width} to ${from + (i + 1) * width}: ${c}`).join(", ")}`}>
      {Array.from({ length: max + 1 }, (_, v) => <g key={v}><line x1={L} x2={W - 20} y1={y(v)} y2={y(v)} stroke={v ? "#DEDCE8" : INK} /><text x={L - 7} y={y(v) + 4} textAnchor="end">{v}</text></g>)}
      {counts.map((c, i) => <rect key={i} x={L + i * w} y={y(c)} width={w} height={B - y(c)} fill={LINE} stroke="#fff" strokeWidth="1.5" />)}
      {Array.from({ length: n + 1 }, (_, i) => <text key={i} x={L + i * w} y={B + 18} textAnchor="middle">{from + i * width}</text>)}
      <text x={(L + W - 20) / 2} y={H - 14} textAnchor="middle" fontWeight="700">{label}</text><text x="14" y={(T + B) / 2} textAnchor="middle" fontWeight="700" transform={`rotate(-90 14 ${(T + B) / 2})`}>{side}</text>
    </svg>
  );
}
function Box({ v, v2, names = [], from, to, step, label }) {
  const W = 460, L = names.length ? 34 : 16, rows = v2 ? [v, v2] : [v], A = 24 + rows.length * 62, x = (n) => L + ((n - from) / (to - from)) * (W - L - 18), s = { stroke: INK, strokeWidth: 1.8 };
  return (
    <svg className="sm-fig" viewBox={`0 0 ${W} ${A + 46}`} width={W} role="img" fontFamily="Nunito, sans-serif" fontSize="12.5" fill={INK} aria-label={`Box plot. ${rows.map((q, i) => `${names[i] ? names[i] + ": " : ""}least ${q[0]}, first quartile ${q[1]}, median ${q[2]}, third quartile ${q[3]}, greatest ${q[4]}`).join(". ")}`}>
      {Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step).map((n) => <g key={n}><line x1={x(n)} x2={x(n)} y1="8" y2={A} stroke={n % 5 ? "#EFEDF5" : "#CFCBDD"} /><line {...s} x1={x(n)} x2={x(n)} y1={A - 4} y2={A + 4} />{n % 5 === 0 && <text x={x(n)} y={A + 19} textAnchor="middle">{n}</text>}</g>)}
      <line {...s} x1={L} x2={W - 18} y1={A} y2={A} />
      {rows.map((q, i) => { const y = 42 + i * 62; return <g key={i}><line {...s} x1={x(q[0])} x2={x(q[4])} y1={y} y2={y} />{[0, 4].map((k) => <line key={k} {...s} x1={x(q[k])} x2={x(q[k])} y1={y - 9} y2={y + 9} />)}<rect {...s} x={x(q[1])} y={y - 18} width={x(q[3]) - x(q[1])} height="36" fill="#DCD8F0" /><line {...s} strokeWidth="3" x1={x(q[2])} x2={x(q[2])} y1={y - 18} y2={y + 18} />{names[i] && <text x="13" y={y + 5} textAnchor="middle" fontSize="15" fontWeight="800">{names[i]}</text>}</g>; })}
      <text x={(L + W - 18) / 2} y={A + 39} textAnchor="middle" fontSize="13" fontWeight="700">{label}</text>
    </svg>
  );
}
function Trend({ title, labels, v, max, step }) {
  const W = 440, H = 262, L = 44, B = 216, T = 34, x = (i) => L + 24 + (i * (W - L - 60)) / (labels.length - 1), y = (n) => B - (n / max) * (B - T);
  return (
    <svg className="sm-fig" viewBox={`0 0 ${W} ${H}`} width={W} role="img" fontFamily="Nunito, sans-serif" fontSize="13" fill={INK} aria-label={`Line graph. ${title}. ${labels.map((l, i) => `${l}: ${v[i]}`).join(", ")}`}>
      <text x={W / 2} y="17" textAnchor="middle" fontSize="15" fontWeight="800">{title}</text>
      {Array.from({ length: max / step + 1 }, (_, i) => i * step).map((n) => <g key={n}><line x1={L} x2={W - 12} y1={y(n)} y2={y(n)} stroke={n ? "#DEDCE8" : INK} /><text x={L - 7} y={y(n) + 4} textAnchor="end">{n}</text></g>)}
      <path d={v.map((n, i) => `${i ? "L" : "M"}${x(i)} ${y(n)}`).join("")} fill="none" stroke={LINE} strokeWidth="2.6" />
      {v.map((n, i) => <g key={i}><circle cx={x(i)} cy={y(n)} r="4.5" fill={LINE} /><text x={x(i)} y={B + 19} textAnchor="middle">{labels[i]}</text></g>)}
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
