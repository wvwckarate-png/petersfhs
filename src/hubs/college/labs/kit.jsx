// Shared pieces for the interactive labs that sit inside study guides.
import React, { useState, useEffect, useRef } from "react";

export const CSS = `
.clab{font-family:'Nunito',sans-serif;border:2px solid #002855;border-radius:18px;background:#fff;margin:22px 0;overflow:hidden;color:#1d2733}
.clab *{box-sizing:border-box}
.clab-h{background:#002855;color:#fff;padding:11px 16px;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
.clab-h b{font-family:'Manrope',sans-serif;font-size:17px}.clab-h span{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#EAAA00}
.clab-b{padding:14px 16px 16px}.clab-b>p{margin:0 0 12px;font-size:15.5px;line-height:1.5}
.clab-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.clab-s{display:block;margin:0 0 12px;font-size:14.5px;font-weight:700}
.clab-s span{display:flex;justify-content:space-between;gap:8px}.clab-s em{font-style:normal;color:#002855;font-weight:800;white-space:nowrap}
.clab input[type=range]{width:100%;height:30px;margin:0;accent-color:#002855;cursor:pointer;touch-action:pan-y}
.clab-r{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.clab button{font:800 14px 'Nunito',sans-serif;border:2px solid #C9D3E2;background:#fff;color:#002855;border-radius:10px;padding:8px 12px;min-height:40px;cursor:pointer}
.clab button[aria-pressed=true]{background:#002855;border-color:#002855;color:#fff}.clab button.go{background:#EAAA00;border-color:#EAAA00;color:#1d2733}
.clab button:disabled{opacity:.45;cursor:default}.clab button:focus-visible,.clab input:focus-visible{outline:3px solid #EAAA00;outline-offset:2px}
.clab-o{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px;margin:0 0 12px}
.clab-o div{background:#F3F6FB;border-radius:10px;padding:7px 10px;font-size:12.5px;color:#4d5b6c;font-weight:700}
.clab-o b{display:block;font-size:18px;color:#002855;line-height:1.25}
.clab-say{background:#FFF6D9;border-left:4px solid #EAAA00;border-radius:0 10px 10px 0;padding:9px 12px;font-size:14.5px;line-height:1.45;margin:0 0 12px}
.clab-m{border-top:1px dashed #C9D3E2;padding-top:11px}.clab-m h4{margin:0 0 6px;font:800 13px 'Manrope',sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#8A6500}
.clab-m ul{list-style:none;margin:0;padding:0}.clab-m li{display:flex;gap:9px;font-size:14.5px;line-height:1.42;padding:4px 0;margin:0}
.clab-m li i{flex:none;width:21px;height:21px;border-radius:6px;border:2px solid #B7C3D4;margin-top:0;font-style:normal;font-weight:800;font-size:14px;line-height:17px;text-align:center;color:#fff}
.clab-m li.ok i{background:#2C7A3F;border-color:#2C7A3F}.clab-m li.ok{color:#2C7A3F;font-weight:700}
.clab svg{display:block;width:100%;height:auto}.clab svg text{font-family:'Nunito',sans-serif}
@media(max-width:680px){.clab-g{grid-template-columns:1fr}.clab-b{padding:12px}}
`;

// A lab's settings survive if the page around it redraws.
const saved = new Map();
export function useLab(id, init) {
  const [s, set] = useState(() => saved.get(id) || init);
  const ref = useRef(s); ref.current = s;
  const put = (patch) => set((o) => { const n = { ...o, ...(typeof patch === "function" ? patch(o) : patch) }; saved.set(id, n); return n; });
  return [s, put];
}

export function Lab({ id, title, intro, children, missions }) {
  const [done, setDone] = useState(() => saved.get(`${id}:done`) || {});
  const now = missions.map((m) => !!m[1]).join();
  useEffect(() => {
    setDone((d) => { const n = { ...d }; missions.forEach((m, i) => { if (m[1]) n[i] = true; }); saved.set(`${id}:done`, n); return n; });
  }, [now]); // eslint-disable-line react-hooks/exhaustive-deps
  const all = missions.every((_, i) => done[i]);
  return (
    <section className="clab" aria-label={`Interactive lab: ${title}`}>
      <div className="clab-h"><span>Try it</span><b>{title}</b></div>
      <div className="clab-b">
        <p>{intro}</p>
        {children}
        <div className="clab-m">
          <h4>{all ? "Missions complete. Nicely done." : "Missions (they check themselves)"}</h4>
          <ul>{missions.map(([t], i) => <li key={i} className={done[i] ? "ok" : ""}><i aria-hidden="true">{done[i] ? "✓" : ""}</i><span>{t}{done[i] ? <span className="sr-only" style={{ position: "absolute", left: -9999 }}> (done)</span> : null}</span></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export const Slider = ({ label, show, value, min, max, step, on }) => (
  <label className="clab-s"><span>{label}<em>{show}</em></span>
    <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={typeof show === "string" ? show : undefined} onChange={(e) => on(+e.target.value)} />
  </label>
);
export const Pick = ({ options, value, on, label }) => (
  <div className="clab-r" role="group" aria-label={label}>{options.map(([v, t]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => on(v)}>{t}</button>)}</div>
);
export const Out = ({ items }) => <div className="clab-o" aria-live="polite">{items.map(([k, v]) => <div key={k}>{k}<b>{v}</b></div>)}</div>;

const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
export const sup = (n) => String(n).split("").map((c) => SUP[c] ?? c).join("");
/** Number to n significant figures, in scientific notation when very large or small. */
export function sig(x, n = 3) {
  if (!isFinite(x)) return "–"; if (x === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9);
  if (e < -3 || e > 4) { let m = (x / 10 ** e).toFixed(n - 1), k = e; if (Math.abs(+m) >= 10) { m = (+m / 10).toFixed(n - 1); k++; } return `${m} × 10${sup(k)}`.replace("-", "−"); }
  return x.toFixed(Math.max(0, n - 1 - e)).replace("-", "−");
}
export const fix = (x, d = 2) => { const s = x.toFixed(d); return (+s === 0 ? s.replace("-", "") : s).replace("-", "−"); };

/** Axes with ticks; children gets the scale functions. */
export function Plot({ w = 420, h = 280, x, y, xl, yl, xt, yt, fx = (v) => v, fy = (v) => v, title, children, label }) {
  const L = 48, B = 42, T = title ? 26 : 12, R = 20;
  const X = (v) => L + ((v - x[0]) / (x[1] - x[0])) * (w - L - R), Y = (v) => h - B - ((v - y[0]) / (y[1] - y[0])) * (h - B - T);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label || `${yl} against ${xl}`}>
      {title && <text x={(w + L) / 2} y={17} textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#002855">{title}</text>}
      {yt.map((v) => <g key={`y${v}`}><line x1={L} x2={w - R} y1={Y(v)} y2={Y(v)} stroke="#E4EAF2" /><text x={L - 6} y={Y(v) + 4.5} textAnchor="end" fontSize="13" fill="#4d5b6c">{fy(v)}</text></g>)}
      {xt.map((v) => <text key={`x${v}`} x={X(v)} y={h - B + 17} textAnchor="middle" fontSize="13" fill="#4d5b6c">{fx(v)}</text>)}
      <path d={`M${L} ${T}V${h - B}H${w - R}`} fill="none" stroke="#1d2733" strokeWidth="1.8" />
      <text x={(w + L) / 2} y={h - 6} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1d2733">{xl}</text>
      <text transform={`translate(13 ${(h - B + T) / 2}) rotate(-90)`} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1d2733">{yl}</text>
      {children(X, Y)}
    </svg>
  );
}
export const curve = (f, a, b, X, Y, n = 160) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n).map((v) => [v, f(v)]).filter(([, q]) => isFinite(q)).map(([v, q], i) => `${i ? "L" : "M"}${X(v).toFixed(1)} ${Y(q).toFixed(1)}`).join("");
