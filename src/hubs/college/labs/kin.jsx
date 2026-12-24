// Interactive lab for EXPH 364. Loads are percentages of what breaks a healthy bone in one try. The shapes are right; the numbers are for learning.
import React from "react";
import { Lab, Slider, Pick, Out, Plot, curve, useLab } from "./kit";
const NAVY = "#002855", GOLD = "#EAAA00", RED = "#C0392B", GREEN = "#2C7A3F", INK = "#1d2733";
const BONES = { ok: { yield: 80, fail: 100, k: 80 }, weak: { yield: 48, fail: 60, k: 62 } };
const REPS = ["1", "10", "100", "1,000", "10,000"];
/** load carried at a deformation (1 = the yield point of healthy bone), and the reverse */
const carry = (b, x) => { const y = b.yield / b.k, e = y + (b === BONES.ok ? 0.9 : 0.35); return x <= y ? b.k * x : b.yield + (b.fail - b.yield) * (1 - (1 - (x - y) / (e - y)) ** 2); };
const give = (b, load) => { const y = b.yield / b.k, w = b === BONES.ok ? 0.9 : 0.35; return load <= b.yield ? load / b.k : y + w * (1 - Math.sqrt(1 - Math.min(1, (load - b.yield) / (b.fail - b.yield)))); };
const limit = (b, n) => b.fail * 10 ** (-0.11 * n); // n = power of ten of the repetitions
const Txt = ({ x, y, c = INK, a = "middle", children }) => <text x={x} y={y} textAnchor={a} fontSize="14" fontWeight="800" fill={c}>{children}</text>;

function LoadTest() {
  const [s, set] = useLab("loadtest", { load: 30, n: 0, who: "ok" });
  const b = BONES[s.who], broke = s.load >= b.fail, bent = !broke && s.load > b.yield, hurt = s.load >= limit(b, s.n), x = give(b, s.load), end = give(b, b.fail);
  return (
    <Lab id="loadtest" title="The load lab" intro="100% is the load that breaks a healthy bone in one try. Walking is far below that. Set the load, the repetitions and the bone." missions={[
      ["Break a healthy bone with a single load.", s.who === "ok" && s.n === 0 && broke],
      ["Take a healthy bone past its yield point once, without breaking it.", s.who === "ok" && s.n === 0 && bent],
      ["Injure a healthy bone with a load under 50%.", s.who === "ok" && s.load < 50 && hurt],
      ["Find a single load that a healthy bone springs back from, but that breaks the weak one.", s.who === "weak" && s.n === 0 && broke && s.load <= 80],
    ]}>
      <Pick label="Which bone" value={s.who} on={(who) => set({ who })} options={[["ok", "Healthy bone"], ["weak", "Bone with osteoporosis"]]} />
      <div className="clab-g">
        <Slider label="Size of each load" show={`${s.load}%`} value={s.load} min={5} max={110} step={5} on={(load) => set({ load })} />
        <Slider label="Repetitions, with no rest" show={REPS[s.n]} value={s.n} min={0} max={4} step={1} on={(n) => set({ n })} />
      </div>
      <Out items={[["One load", broke ? "It breaks" : bent ? "Permanent damage" : "It springs back"], [`After ${REPS[s.n]}`, hurt ? "Injury likely" : "Probably fine"]]} />
      <div className="clab-g">
        <Plot h={300} x={[0, 2]} y={[0, 115]} xt={[]} yt={[0, 50, 100]} fy={(v) => `${v}%`} xl="Deformation" yl="Load" title="One load" label={`Load-deformation curve. ${broke ? "The bone breaks" : bent ? "Past the yield point" : "In the elastic region"}.`}>{(X, Y) => <>
          <path d={curve((v) => carry(b, v), 0, end, X, Y)} fill="none" stroke={NAVY} strokeWidth="4" />
          <circle cx={X(b.yield / b.k)} cy={Y(b.yield)} r="5" fill={GOLD} stroke={NAVY} strokeWidth="2" /><Txt x={X(b.yield / b.k) + 9} y={Y(b.yield) + 18} a="start">yield</Txt>
          <path d={`M${X(end) - 7} ${Y(b.fail) - 7}l14 14m0 -14l-14 14`} stroke={RED} strokeWidth="4" /><Txt x={X(end)} y={Y(b.fail) - 13} c={RED}>breaks</Txt>
          <circle cx={X(Math.min(x, end))} cy={Y(Math.min(s.load, b.fail))} r="8" fill={broke ? RED : bent ? "#D9822B" : GREEN} stroke="#fff" strokeWidth="2" /></>}</Plot>
        <Plot h={300} x={[0, 4]} y={[0, 115]} xt={[0, 1, 2, 3, 4]} fx={(v) => REPS[v]} yt={[0, 50, 100]} fy={(v) => `${v}%`} xl="Repetitions" yl="Load" title="Many loads" label={`Likelihood of injury curve. ${hurt ? "Injury likely" : "Injury unlikely"}.`}>{(X, Y) => <>
          <path d={`${curve((v) => limit(b, v), 0, 4, X, Y)}L${X(4)} ${Y(115)}L${X(0)} ${Y(115)}Z`} fill="#F9DEDA" /><path d={`${curve((v) => limit(b, v), 0, 4, X, Y)}L${X(4)} ${Y(0)}L${X(0)} ${Y(0)}Z`} fill="#E3F2E6" />
          <path d={curve((v) => limit(b, v), 0, 4, X, Y)} fill="none" stroke={RED} strokeWidth="3.5" /><Txt x={X(2.7)} y={Y(92)} c={RED}>injury likely</Txt><Txt x={X(1.3)} y={Y(12)} c={GREEN}>injury unlikely</Txt>
          <circle cx={X(s.n)} cy={Y(s.load)} r="8" fill={hurt ? RED : GREEN} stroke="#fff" strokeWidth="2" /></>}</Plot>
      </div>
      <div className="clab-say" aria-live="polite">{broke ? (s.who === "weak" && s.load <= 80 ? "A healthy bone would have sprung back from that. This is how a small stumble turns into a broken hip." : "That's an acute fracture: one load, one break. No repetitions needed.") : bent ? "It didn't break, but it won't go back to its old shape. Tiny damage has been done, and it needs time to heal." : hurt ? "Every single load was harmless by itself. Together, with no rest, they won. That's how a stress fracture happens." : s.n > 2 ? "Thousands of loads, and still fine, because each one is small. That's called walking around." : "Loaded, unloaded, good as new. Most of your day is spent here."}</div>
    </Lab>
  );
}
export const LABS = { loadtest: LoadTest };
