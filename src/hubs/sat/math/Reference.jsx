// The formulas printed on the real test's reference sheet.
import Rich from "./Rich";

const REF = [["Circle", R2`A = \pi r^2,\ \ C = 2\pi r`], ["Rectangle", "A = lw"], ["Triangle", R2`A = \frac{1}{2}bh`], ["Right triangle", "a^2 + b^2 = c^2"], ["30-60-90", R2`x,\ x\sqrt{3},\ 2x`], ["45-45-90", R2`s,\ s,\ s\sqrt{2}`], ["Box", "V = lwh"], ["Cylinder", R2`V = \pi r^2 h`], ["Sphere", R2`V = \frac{4}{3}\pi r^3`], ["Cone", R2`V = \frac{1}{3}\pi r^2 h`], ["Pyramid", R2`V = \frac{1}{3}lwh`], ["Circle in degrees", R2`360^\circ`], ["Circle in radians", R2`2\pi`], ["Triangle angles", R2`180^\circ`]];
function R2(s) { return String.raw(s); }

export default function Reference() {
  return <><style>{`.qz-ref{display:grid; grid-template-columns:repeat(auto-fit,minmax(215px,1fr)); gap:6px 24px; margin:0 0 16px; padding:16px 20px;} .qz-ref p{margin:0; font-size:16px;}`}</style><div className="qz-ref">{REF.map(([n, f]) => <p key={n}><b>{n}:</b> <Rich>{`~${f}~`}</Rich></p>)}</div></>;
}
