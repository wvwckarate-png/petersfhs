import { useEffect, useRef, useState } from "react";
import { image, objectFor, rays, num } from "./optics";

export const RAY = { 1: "#C9543B", 2: "#D08A12", 3: "#3E8E5A" };
export const OBJ = "#2F6E8C", IMG = "#7A55B0";
const SOFT = "#767F73", INK = "#2E332E";

export function usePhone() {
  const [phone, set] = useState(() => window.matchMedia("(max-width:640px)").matches);
  useEffect(() => { const m = window.matchMedia("(max-width:640px)"), f = () => set(m.matches); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  return phone;
}
const Arrow = ({ x1, y1, x2, y2, c }) => { // an arrowhead partway along a ray
  const a = Math.atan2(y2 - y1, x2 - x1), x = x1 + (x2 - x1) * 0.55, y = y1 + (y2 - y1) * 0.55, p = (d) => `${x - 10 * Math.cos(a - d)},${y - 10 * Math.sin(a - d)}`;
  return <polygon points={`${x},${y} ${p(0.42)} ${p(-0.42)}`} fill={c} />;
};
/** A candle whose flame tip is exactly at the end of the arrow, so a flip is easy to see. */
const Candle = ({ x, cy, px, color, ghost }) => {
  const s = Math.sign(px) || 1, H = Math.abs(px), w = Math.min(15, Math.max(4, H * 0.24)), fl = H * 0.34;
  return (
    <g transform={`translate(${x} ${cy}) scale(1 ${-s})`} opacity={ghost ? 0.62 : 1}>
      <rect x={-w / 2} y={0} width={w} height={H - fl} rx={2} fill={ghost ? "#fff" : "#fff"} stroke={color} strokeWidth={2.4} strokeDasharray={ghost ? "5 4" : undefined} />
      <path d={`M0 ${H}Q${w * 0.75} ${H - fl * 0.6} 0 ${H - fl}Q${-w * 0.75} ${H - fl * 0.6} 0 ${H}Z`} fill={ghost ? "#FBE6BE" : "#F2B632"} stroke={color} strokeWidth={1.8} />
    </g>
  );
};

/*
  A lens ray diagram, drawn from the numbers.
  so, f: whole cm (f < 0 is a diverging lens). show: which of the three rays. back: dashed lines back to a virtual image.
  img: draw the image. bundle: parallel rays from far away instead of an object. onObject(so): lets the student drag the object or the image.
*/
export default function RayFig({ so = 30, f = 10, show = [1, 2, 3], back = true, img = true, obj = true, bundle = false, screen = false, onObject, label, height }) {
  const phone = usePhone(), ref = useRef(null), drag = useRef(null);
  const W = phone ? 400 : 780, H = height || (phone ? 300 : 340), cx = W / 2, cy = H / 2, { si, M, none } = image(so, f), conv = f > 0, virtual = !none && si < 0, h = 4;
  // While dragging, the scale stays put. Other pictures zoom to fit what is in them.
  const far = Math.max(so, 2 * Math.abs(f), none || Math.abs(si) > 60 ? 0 : Math.abs(si)), range = onObject || bundle ? 64 : Math.min(64, Math.max(26, far * 1.18)), k = cx / range, reach = range + 2;
  const v0 = phone ? 10 : 11.5, v = onObject || bundle || none || !img ? v0 : Math.max(3.5, Math.min(v0, (H / 2 - 30) / (Math.max(1, Math.abs(M)) * h)));
  const X = (cm) => cx + cm * k, Y = (cm) => cy - cm * v;
  const off = !none && (Math.abs(si) > range - 1 || Math.abs(M) * h * v > H / 2 - 6);

  const at = (e) => { const r = ref.current.getBoundingClientRect(); return ((e.clientX - r.left) / r.width * W - cx) / k; };
  const put = (n) => onObject(Math.max(2, Math.min(60, Math.round(n))));
  const down = (e) => {
    if (!onObject) return;
    const x = at(e), dO = Math.abs(x + so), dI = none || !img ? 1e9 : Math.abs(x - si);
    drag.current = dI < dO && dI < 8 ? "img" : "obj";
    ref.current.setPointerCapture?.(e.pointerId); move(e);
  };
  const move = (e) => {
    if (!drag.current) return;
    const x = at(e);
    if (drag.current === "obj") put(-x);
    else { const o = objectFor(x, f); if (o && o < 90) put(o); }
  };
  const up = () => { drag.current = null; };
  const key = (e) => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d && onObject) { e.preventDefault(); put(so + d); } };

  const lines = [];
  if (bundle) [-6, -3, 0, 3, 6].forEach((y) => { const m = -y / f; lines.push(<g key={y}><line x1={0} y1={Y(y)} x2={cx} y2={Y(y)} stroke={RAY[1]} strokeWidth={2.2} /><Arrow x1={0} y1={Y(y)} x2={cx} y2={Y(y)} c={RAY[1]} /><line x1={cx} y1={Y(y)} x2={X(reach)} y2={Y(y + m * reach)} stroke={RAY[1]} strokeWidth={2.2} />{!conv && back && <line x1={cx} y1={Y(y)} x2={X(f)} y2={cy} stroke={RAY[1]} strokeWidth={1.6} strokeDasharray="6 5" opacity={0.7} />}</g>); });
  else rays(so, f, h).filter((r) => show.includes(r.id)).forEach((r) => {
    const c = RAY[r.id], end = { x: X(reach), y: Y(r.y0 + r.m2 * reach) }, tall = Math.abs(r.y0) * v > H / 2 + 200;
    if (tall) return;
    lines.push(
      <g key={r.id}>
        <line x1={X(-so)} y1={Y(h)} x2={cx} y2={Y(r.y0)} stroke={c} strokeWidth={2.4} /><Arrow x1={X(-so)} y1={Y(h)} x2={cx} y2={Y(r.y0)} c={c} />
        <line x1={cx} y1={Y(r.y0)} x2={end.x} y2={end.y} stroke={c} strokeWidth={2.4} />
        <Arrow x1={cx} y1={Y(r.y0)} x2={X(range / 3)} y2={Y(r.y0 + (r.m2 * range) / 3)} c={c} />
        {back && virtual && <line x1={cx} y1={Y(r.y0)} x2={X(si)} y2={Y(M * h)} stroke={c} strokeWidth={1.7} strokeDasharray="6 5" opacity={0.75} />}
        {r.id === 3 && conv && so < f && <line x1={X(-f)} y1={cy} x2={X(-so)} y2={Y(h)} stroke={c} strokeWidth={1.7} strokeDasharray="2 5" />}
        {r.id === 3 && !conv && <line x1={cx} y1={Y(r.y0)} x2={X(-f)} y2={cy} stroke={c} strokeWidth={1.7} strokeDasharray="2 5" />}
      </g>);
  });
  const A = Math.abs(f), marks = [[-2 * A, "2F"], [-A, "F"], [A, "F"], [2 * A, "2F"]].filter(([x]) => Math.abs(x) < range - 1), lh = Math.min(H / 2 - 24, 122);
  const txt = { fontFamily: "Nunito,sans-serif", fontWeight: 800, textAnchor: "middle" };
  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} role={onObject ? "slider" : "img"} tabIndex={onObject ? 0 : undefined} aria-valuemin={onObject ? 2 : undefined} aria-valuemax={onObject ? 60 : undefined} aria-valuenow={onObject ? so : undefined}
      aria-label={label || (onObject ? "Object distance in centimeters. Drag the candle, or use the arrow keys." : `Ray diagram: ${conv ? "converging" : "diverging"} lens`)}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key} className="ll-fig" style={{ touchAction: onObject ? "pan-y" : "auto", cursor: onObject ? "ew-resize" : "default" }}>
      <line x1={0} y1={cy} x2={W} y2={cy} stroke="#B9BEB4" strokeWidth={1.6} />
      <line x1={cx} y1={4} x2={cx} y2={H - 4} stroke="#C9D6DC" strokeWidth={1.4} strokeDasharray="3 5" />
      {conv ? <path d={`M${cx} ${cy - lh}Q${cx + 24} ${cy} ${cx} ${cy + lh}Q${cx - 24} ${cy} ${cx} ${cy - lh}Z`} fill="#D9ECF5" stroke="#5B93AE" strokeWidth={2} opacity={0.85} />
        : <path d={`M${cx - 13} ${cy - lh}H${cx + 13}Q${cx - 6} ${cy} ${cx + 13} ${cy + lh}H${cx - 13}Q${cx + 6} ${cy} ${cx - 13} ${cy - lh}Z`} fill="#D9ECF5" stroke="#5B93AE" strokeWidth={2} opacity={0.85} />}
      {marks.map(([x, l]) => <g key={x}><circle cx={X(x)} cy={cy} r={4.4} fill={INK} /><text x={X(x) + (x > 0 && conv && img && !none && si > 0 ? 9 : 0)} y={x > 0 && conv && img && !none && si > 0 && !bundle ? cy - 10 : cy + 22} fontSize={15} fill={INK} {...txt}>{l}</text></g>)}
      {screen && !none && si > 0 && <line x1={X(si) + 3} y1={cy - 70} x2={X(si) + 3} y2={cy + 70} stroke="#8C9296" strokeWidth={5} />}
      {lines}
      {obj && !bundle && <><Candle x={X(-so)} cy={cy} px={h * v} color={OBJ} /><text x={Math.max(28, X(-so))} y={img && virtual && conv ? cy + 42 : cy - h * v - 9} fontSize={13.5} fill={OBJ} {...txt}>object</text></>}
      {img && !bundle && !none && Math.abs(si) < range && <><Candle x={X(si)} cy={cy} px={M * h * v} color={IMG} ghost={virtual} />{!off && <text x={Math.max(28, Math.min(W - 28, X(si)))} y={!conv ? cy + 42 : M > 0 ? cy - M * h * v - 9 : cy - M * h * v + 18} fontSize={13.5} fill={IMG} {...txt}>image</text>}</>}
      {img && !bundle && none && <text x={W * 0.77} y={22} fontSize={14} fill={IMG} {...txt}>no image</text>}
      {img && !bundle && off && <text x={si > 0 ? W * 0.79 : W * 0.2} y={H - 10} fontSize={13} fill={IMG} {...txt}>{Math.abs(si) > range - 1 ? `image: ${num(Math.abs(si), 0)} cm away` : "too tall to fit"}</text>}
      {!phone && <text x={cx} y={H - 6} fontSize={12} fill={SOFT} fontFamily="Nunito,sans-serif" textAnchor="middle">{conv ? "converging lens" : "diverging lens"}</text>}
    </svg>
  );
}
