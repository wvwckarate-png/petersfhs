// Interactive labs for PSIO 241, one per unit. The models are simple on purpose: right in direction and close in size, not clinical tools.
import React from "react";
import { Lab, Slider, Pick, Out, Plot, curve, useLab, fix } from "./kit";
import { say, near, clamp, Go, useRun } from "./phys101";

const NAVY = "#002855", GOLD = "#EAAA00", RED = "#C0392B", GREEN = "#2C7A3F", BLUE = "#2F6FC4", INK = "#1d2733", GREY = "#7a8797";
const WIDE = { maxWidth: 560, margin: "0 auto 12px" };
const T = ({ x, y, c = INK, s = 14, a = "middle", children }) => <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight="800" fill={c}>{children}</text>;
const path = (pts, X, Y) => pts.map(([x, y], i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join("");
/** straight lines between points */
const lerp = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, p] = pts[i - 1], [b, q] = pts[i]; return p + ((q - p) * (x - a)) / (b - a); } return pts[pts.length - 1][1]; };

/* 1. Thermostat */
const PUSH = [[-3, "Ice water"], [-2, "Snowy walk"], [-1, "Chilly room"], [0, "Couch"], [1, "Brisk walk"], [2, "Hard run"], [3, "Hard run, hot day"]];
function heatTrace(push, set, mode) {
  let t = 37; const out = [[0, 37]], eff = [];
  for (let m = 0; m < 60; m += 0.5) { const gap = t - set, e = mode === "off" ? 0 : mode === "back" ? clamp(-gap * 5, -3, 3) : clamp(gap * 5, -3.4, 3.4); eff.push(e); t = clamp(t + 0.5 * 0.035 * (push - e), 33, 42); out.push([m + 0.5, t]); }
  return [out, eff];
}
function Thermostat() {
  const [s, set] = useLab("thermostat", { p: 0, set: 37, mode: "ok" });
  const [tr, eff] = heatTrace(s.p, s.set, s.mode), end = tr[tr.length - 1][1], e0 = eff[0] || eff[2], e1 = eff[eff.length - 1];
  const doing = (e) => (e > 0.3 ? "Sweating, skin flushed" : e < -0.3 ? "Shivering, skin pale" : "Nothing much");
  return (
    <Lab id="thermostat" title="Drive the thermostat" intro="Pick what the world is doing to you, then watch an hour of core temperature. You can also break the control center, which nature sometimes does." missions={[
      ["Go for a hard run with everything working. End within 1 °C of 37.", s.mode === "ok" && s.set === 37 && s.p >= 2 && near(end, 37, 1)],
      ["Same run, but switch the control off. Get above 40 °C.", s.mode === "off" && end > 40],
      ["Give yourself a fever on the couch: raise the set point, and make a body at 37 °C shiver.", s.mode === "ok" && s.set === 39 && s.p === 0],
      ["Wire it backward (positive feedback) and watch a small push run away.", s.mode === "back" && Math.abs(s.p) === 1 && Math.abs(end - 37) > 2.5],
    ]}>
      <div className="clab-g"><div>
        <Slider label="What you're doing" show={PUSH[s.p + 3][1]} value={s.p} min={-3} max={3} step={1} on={(p) => set({ p })} />
        <Pick label="Set point" value={s.set} on={(v) => set({ set: v })} options={[[37, "Set point 37 °C"], [39, "Fever: 39 °C"]]} />
        <Pick label="Control center" value={s.mode} on={(mode) => set({ mode })} options={[["ok", "Working"], ["off", "Switched off"], ["back", "Wired backward"]]} />
        <Out items={[["After an hour", `${fix(end, 1)} °C`], ["At first", doing(e0)], ["At the end", doing(e1)]]} />
      </div>
        <Plot x={[0, 60]} y={[33, 42]} xt={[0, 20, 40, 60]} yt={[34, 36, 38, 40, 42]} xl="Minutes" yl="Core temperature (°C)" label="Core temperature over an hour">{(X, Y) => <>
          <rect x={X(0)} width={X(60) - X(0)} y={Y(42)} height={Y(40) - Y(42)} fill="#F7D9D3" /><T x={X(59)} y={Y(41.3)} a="end" s={12.5} c={RED}>danger</T>
          <line x1={X(0)} x2={X(60)} y1={Y(s.set)} y2={Y(s.set)} stroke={GREEN} strokeWidth="2" strokeDasharray="6 5" /><T x={X(59)} y={Y(s.set) + 16} a="end" s={12.5} c={GREEN}>set point</T>
          <path d={path(tr, X, Y)} fill="none" stroke={RED} strokeWidth="3.5" /></>}</Plot>
      </div>
      {say(s.mode === "back" ? "Now every response pushes the wrong way. Hot makes hotter. That's positive feedback with no ending, and it's why your body uses it so rarely." : s.mode === "off" ? "Nobody's at the desk. The temperature just goes wherever the world pushes it." : s.set === 39 ? "The body is fine. It's obeying a new number. At 37 °C it thinks it's freezing." : s.p === 0 ? "Nothing is pushing, so there's nothing to fix. Try going for a run." : "It settles a little off the target. It has to: with no error at all, there'd be no reason to respond.")}
    </Lab>
  );
}

/* 2. Red cell in a bath */
function CellBath() {
  const [s, set] = useLab("cellbath", { na: 100, ur: 100 });
  const osm = 2 * s.na + s.ur, ton = 2 * s.na, raw = ton ? 0.4 + 0.6 * (300 / ton) : 9, burst = raw > 1.45, v = clamp(raw, 0.5, 1.45), r = 52 * Math.cbrt(v), iso = near(ton, 300, 5);
  const word = burst ? "Burst" : iso ? "Normal" : v > 1 ? "Swollen" : "Shriveled", type = iso ? "Isotonic" : ton < 300 ? "Hypotonic" : "Hypertonic", n = 14;
  const blob = Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n, q = v < 0.93 && i % 2 ? r * (0.68 + 0.3 * v) : r; return `${i ? "L" : "M"}${(180 + q * Math.cos(a)).toFixed(1)} ${(100 + q * Math.sin(a)).toFixed(1)}`; }).join("") + "Z";
  const dots = (k, c, seed) => Array.from({ length: k }, (_, i) => { const x = 16 + ((i * 73 + seed) % 328), y = 14 + ((i * 47 + seed * 3) % 172); return Math.hypot(x - 180, y - 100) > r + 8 ? <circle key={`${seed}${i}`} cx={x} cy={y} r="3.6" fill={c} /> : null; });
  return (
    <Lab id="cellbath" title="One red cell, any bath you like" intro="The cell starts with 300 mOsm/L inside. Mix a bath. Salt can't get in. Urea can, and that changes everything." missions={[
      ["Find the salt level that leaves the cell alone, with no urea.", iso && s.ur === 0],
      ["Make a bath that matches the cell's 300 mOsm/L and still bursts it.", near(osm, 300, 5) && burst],
      ["Make a bath with more than 400 mOsm/L in which the cell stays normal.", osm > 400 && iso],
      ["Shrivel it.", v < 0.85],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Salt (NaCl)" show={`${s.na} mM`} value={s.na} min={0} max={400} step={10} on={(na) => set({ na })} />
        <Slider label="Urea" show={`${s.ur} mM`} value={s.ur} min={0} max={400} step={20} on={(ur) => set({ ur })} />
        <Out items={[["Osmolarity", `${osm} mOsm/L`], ["That stays outside", `${ton} mOsm/L`], ["Tonicity", type]]} />
      </div>
        <svg viewBox="0 0 360 200" role="img" aria-label={`Red blood cell in a bath: ${word}`}>
          <rect width="360" height="200" rx="12" fill="#E8F1FB" />{dots(Math.round(s.na / 8), BLUE, 11)}{dots(Math.round(s.ur / 10), GOLD, 29)}
          {burst ? <g stroke={RED} strokeWidth="5" strokeLinecap="round" fill="none">{[0, 1, 2, 3, 4].map((i) => { const a = (i * 72 * Math.PI) / 180, b = a + 0.75; return <path key={i} d={`M${180 + 66 * Math.cos(a)} ${100 + 66 * Math.sin(a)}A66 66 0 0 1 ${180 + 66 * Math.cos(b)} ${100 + 66 * Math.sin(b)}`} />; })}</g>
            : <path d={blob} fill="#E2857A" stroke={RED} strokeWidth="4" strokeLinejoin="round" />}
          <T x={180} y={105} s={16} c={burst ? RED : "#5B1A12"}>{word}</T>
          <circle cx="14" cy="190" r="4" fill={BLUE} /><T x={23} y={194} a="start" s={12.5}>salt</T><circle cx="62" cy="190" r="4" fill={GOLD} /><T x={71} y={194} a="start" s={12.5}>urea</T>
        </svg>
      </div>
      {say(s.ur && ton < 290 ? "Urea slips into the cell, and water follows it in. For the cell's size, it's as if the urea weren't there." : iso && s.ur ? "The urea raised the osmolarity and changed nothing about the cell. That's the difference between osmolarity and tonicity." : iso ? "150 mM NaCl, or 0.9%. That's what's in the IV bag." : ton < 300 ? "Fewer stuck particles outside than inside. Water goes in." : "More stuck particles outside. Water leaves the cell.")}
    </Lab>
  );
}

/* 3. Energy systems */
const PH = [[0, 100], [5, 86], [10, 55], [20, 25], [40, 8], [90, 4], [180, 2]], OX = [[0, 0], [5, 4], [10, 10], [30, 29], [60, 51], [100, 72], [180, 82]];
const EV = [[6, "60 m dash"], [22, "200 m"], [50, "400 m"], [110, "800 m"], [180, "a long, hard lap"]];
function Engines() {
  const [s, set] = useLab("engines", { t: 5 });
  const ph = lerp(PH, s.t), ox = lerp(OX, s.t), gl = 100 - ph - ox, top = Math.max(ph, ox, gl), B = [["Phosphagen", ph, RED], ["Glycolysis", gl, BLUE], ["Oxidative", ox, GREEN]];
  return (
    <Lab id="engines" title="Three engines, one pedal" intro="You're going all out. Slide through the first three minutes and see who's making your ATP at that moment." missions={[
      ["Find the moment when glycolysis takes the lead from phosphagen (within a second or so).", near(ph, gl, 4) && s.t > 5],
      ["Find the moment when oxygen takes the lead.", near(gl, ox, 2.5) && s.t > 20],
      ["Get oxygen to do more than 75% of the work.", ox > 75],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Time into an all-out effort" show={`${s.t} s`} value={s.t} min={0} max={180} step={1} on={(t) => set({ t })} />
        <div className="clab-r">{EV.map(([t, n]) => <button key={t} type="button" aria-pressed={s.t === t} onClick={() => set({ t })}>{n}</button>)}</div>
        <svg viewBox="0 0 360 130" role="img" aria-label="Share of ATP from each system">{B.map(([n, v, c], i) => <g key={n}><T x={2} y={i * 42 + 25} a="start" s={14}>{n}</T><rect x="92" y={i * 42 + 6} width="212" height="28" rx="6" fill="#EEF2F7" /><rect x="92" y={i * 42 + 6} width={Math.max(2, v * 2.12)} height="28" rx="6" fill={c} /><T x={358} y={i * 42 + 26} a="end" s={16} c={v === top ? c : GREY}>{fix(v, 0)}%</T></g>)}</svg>
      </div>
        <Plot x={[0, 180]} y={[0, 100]} xt={[0, 30, 60, 120, 180]} yt={[0, 50, 100]} fy={(v) => `${v}%`} xl="Seconds, all out" yl="Share of the ATP" label="Share of ATP over time">{(X, Y) => <>
          <path d={curve((t) => lerp(PH, t), 0, 180, X, Y)} fill="none" stroke={RED} strokeWidth="3" /><path d={curve((t) => 100 - lerp(PH, t) - lerp(OX, t), 0, 180, X, Y)} fill="none" stroke={BLUE} strokeWidth="3" /><path d={curve((t) => lerp(OX, t), 0, 180, X, Y)} fill="none" stroke={GREEN} strokeWidth="3" />
          <line x1={X(s.t)} x2={X(s.t)} y1={Y(0)} y2={Y(100)} stroke={INK} strokeWidth="2" strokeDasharray="5 4" /></>}</Plot>
      </div>
      {say(top === ph ? "Phosphocreatine is handing out ATP as fast as you can spend it. Enjoy it. It won't last." : top === gl ? "Glycolysis is carrying you now. It's fast, and it's making H⁺, so your legs are starting to complain." : "The mitochondria have caught up. They could do this for hours, but not at this speed. You're slowing down.")}
    </Lab>
  );
}

/* 4. Fire a neuron */
const AP = [[0, -70], [0.25, -60], [0.45, -40], [0.65, 10], [0.85, 32], [1.15, 10], [1.5, -50], [2, -79], [2.7, -77], [3.6, -72], [4.5, -70]];
function Nerve() {
  const [s, set] = useLab("nerve", { a: 20, gap: 7, b: 20, seen: {} });
  const fire1 = s.a >= 15, need = !fire1 ? 15 : s.gap < 1.8 ? Infinity : s.gap < 4.5 ? 15 + 14 * (1 - (s.gap - 1.8) / 2.7) : 15, fire2 = s.b >= need;
  const bump = (d, h) => (d < 0 ? 0 : h * Math.min(1, d / 0.3) * Math.exp(-Math.max(0, d - 0.3) / 0.8));
  const base = (t) => { const d = t - 1; return d < 0 ? 0 : fire1 ? lerp(AP, d) + 70 : bump(d, s.a); }, on2 = 1 + s.gap;
  const V = (t) => { const d = t - on2; if (d < 0) return -70 + base(t); if (fire2) return lerp(AP, d) + (base(on2) * Math.max(0, 1 - d / 0.4)); return clamp(-70 + base(t) + (need === Infinity ? 0 : bump(d, s.b)), -80, 40); };
  const put = (p) => set((o) => { const n = { ...o, ...p }, seen = { ...o.seen }; if (n.a >= 15 && n.a <= 18) seen.lo = 1; if (n.a >= 38) seen.hi = 1; return { ...p, seen }; });
  const zone = !fire1 ? "none" : s.gap < 1.8 ? "absolute" : s.gap < 4.5 ? "relative" : "recovered";
  return (
    <Lab id="nerve" title="Poke a neuron twice" intro="Two pokes, one after the other. You choose how hard each one is, and how long you wait in between. Rest is −70 mV and threshold is −55." missions={[
      ["Poke it and get nothing but a small bump.", s.a > 0 && !fire1],
      ["Fire it with a weak poke, then with a very strong one. Compare the heights.", !!(s.seen.lo && s.seen.hi)],
      ["Find a wait so short that even the strongest second poke does nothing.", fire1 && s.gap < 1.8 && s.b >= 40],
      ["Find a wait where a 20 mV second poke fails but a 40 mV one works.", fire1 && zone === "relative" && need > 20 && s.b >= 40 && fire2],
    ]}>
      <div className="clab-g"><div>
        <Slider label="First poke" show={`${s.a} mV`} value={s.a} min={0} max={40} step={1} on={(a) => put({ a })} />
        <Slider label="Wait" show={`${fix(s.gap, 1)} ms`} value={s.gap} min={1} max={9} step={0.2} on={(g) => put({ gap: +g.toFixed(1) })} />
        <Slider label="Second poke" show={`${s.b} mV`} value={s.b} min={0} max={40} step={1} on={(b) => put({ b })} />
        <Out items={[["First", fire1 ? "Fired" : "No spike"], ["Second", fire2 ? "Fired" : "No spike"], ["Second poke must be", need === Infinity ? "Impossible" : `${Math.ceil(need)} mV or more`]]} />
      </div>
        <Plot x={[0, 15]} y={[-90, 50]} xt={[0, 5, 10, 15]} yt={[-70, -55, 0, 30]} fy={(v) => (v > 0 ? `+${v}` : String(v).replace("-", "−"))} xl="Time (ms)" yl="Voltage (mV)" label="Membrane voltage over time">{(X, Y) => <>
          {fire1 && <><rect x={X(1)} width={X(2.8) - X(1)} y={Y(50)} height={Y(-90) - Y(50)} fill="#F7D9D3" opacity=".7" /><rect x={X(2.8)} width={X(5.5) - X(2.8)} y={Y(50)} height={Y(-90) - Y(50)} fill="#FFF1C9" opacity=".8" /></>}
          <line x1={X(0)} x2={X(15)} y1={Y(-55)} y2={Y(-55)} stroke={GREEN} strokeWidth="2" strokeDasharray="6 5" />
          <path d={curve(V, 0, 15, X, Y, 420)} fill="none" stroke={RED} strokeWidth="3" />
          {[[1, "1"], [on2, "2"]].map(([t, n]) => <g key={n}><path d={`M${X(t)} ${Y(-84)}l-6 11h12z`} fill={NAVY} /><T x={X(t) + 12} y={Y(-88)} s={13} c={NAVY}>{n}</T></g>)}</>}</Plot>
      </div>
      {say(!fire1 ? "Below threshold, so you only got a graded bump. It fades away and nobody hears about it." : zone === "absolute" ? "Red zone: the absolute refractory period. The sodium gates are locked. Push as hard as you like." : zone === "relative" ? "Yellow zone: the relative refractory period. It can fire, but it needs a bigger push than usual." : "It has had time to recover. The second spike is exactly as tall as the first.")}
    </Lab>
  );
}

/* 5. Autonomic control board */
function AnsBoard() {
  const [s, set] = useLab("ansboard", { sy: 10, pa: 50, d: "none" });
  const sy = s.sy / 100, pa = s.d === "atro" ? 0 : s.pa / 100, h = s.d === "beta" ? 0 : sy, hr = Math.round((100 + 95 * h) * (1 - 0.68 * pa * (1 - 0.35 * h))), pupil = clamp(4 + 4 * sy - 2.5 * pa + (s.d === "atro" ? 1 : 0), 2, 8), gut = clamp(50 + 50 * pa - 60 * sy - (s.d === "atro" ? 25 : 0), 0, 100), air = clamp(50 + 45 * (s.d === "beta" ? sy * 0.4 : sy) - 25 * pa, 10, 100);
  const bar = (x, v, c, t) => <g><rect x={x} y="30" width="34" height="110" rx="7" fill="#EEF2F7" /><rect x={x} y={140 - v * 1.1} width="34" height={v * 1.1} rx="7" fill={c} /><T x={x + 17} y={160} s={13}>{t}</T></g>;
  return (
    <Lab id="ansboard" title="Your body's two foot pedals" intro="One pedal says run. One says relax. Both are always pressed a little. Then try it with a drug in the way." missions={[
      ["Set a restful heart rate between 60 and 72 with no drug.", s.d === "none" && hr >= 60 && hr <= 72],
      ["Take both feet off. What does the heart do by itself?", s.d === "none" && s.sy === 0 && s.pa === 0],
      ["Give atropine (it blocks acetylcholine) to someone with a lot of vagus tone and get a rate of 100 or more.", s.d === "atro" && s.pa >= 50 && hr >= 100],
      ["Bring on the bear (sympathetic 90% or more) and keep the heart rate below 105.", s.sy >= 90 && hr < 105 && s.d === "beta"],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Sympathetic (run)" show={`${s.sy}%`} value={s.sy} min={0} max={100} step={5} on={(v) => set({ sy: v })} />
        <Slider label="Parasympathetic (relax)" show={`${s.pa}%`} value={s.pa} min={0} max={100} step={5} on={(v) => set({ pa: v })} />
        <Pick label="Drug" value={s.d} on={(d) => set({ d })} options={[["none", "No drug"], ["beta", "Beta blocker"], ["atro", "Atropine"]]} />
        <div className="clab-r"><button type="button" onClick={() => set({ sy: 95, pa: 5 })}>A bear walks in</button><button type="button" onClick={() => set({ sy: 5, pa: 80 })}>Nap after lunch</button></div>
      </div><div>
        <Out items={[["Heart rate", `${hr} /min`], ["Pupils", `${fix(pupil, 1)} mm`]]} />
        <svg viewBox="0 0 360 170" role="img" aria-label="An eye, and bars for the airways and the gut">
          <ellipse cx="95" cy="82" rx="82" ry="46" fill="#fff" stroke={INK} strokeWidth="3" /><circle cx="95" cy="82" r="40" fill="#7FA8D6" stroke={NAVY} strokeWidth="2" /><circle cx="95" cy="82" r={pupil * 4.4} fill="#111" /><circle cx="83" cy="70" r="5" fill="#fff" /><T x={95} y={160} s={13}>Pupil</T>
          {bar(215, air, BLUE, "Airways")}{bar(290, gut, GOLD, "Gut")}
        </svg>
      </div></div>
      {say(s.d === "beta" ? "The β₁ receptors on the heart are covered. The nerve is shouting and the heart can't hear it. The pupils still can." : s.d === "atro" ? "With acetylcholine blocked, the relax pedal isn't connected to anything. Pupils wide, gut quiet, heart quicker." : s.sy === 0 && s.pa === 0 ? "About 100. That's the pacemaker's own speed. At rest, the vagus is holding it back." : sy > 0.6 ? "Everything you need to run is on. Everything you don't need is off." : pa > 0.6 ? "Rest and digest. Somebody bring this person a blanket." : "Both pedals are down a little. That's normal life.")}
    </Lab>
  );
}

/* 6. Cochlea */
const place = (f) => clamp(Math.log10(f / 165.4 + 0.88) / 2.1, 0, 1); // 0 = far end (apex), 1 = oval window
function Cochlea() {
  const [s, set] = useLab("cochlea", { e: 3, l: 60, old: false });
  const f = Math.round(10 ** s.e / (s.e > 3 ? 50 : 5)) * (s.e > 3 ? 50 : 5), p = place(f), hurt = s.old ? Math.exp(-(((p - place(4000)) / 0.09) ** 2)) * 45 + (p > place(5000) ? 25 * (p - place(5000)) * 4 : 0) : 0, floor = 8 + hurt + (f < 200 ? 28 * Math.log10(200 / f) * 1.6 : 0), heard = s.l > floor, X = (q) => 30 + (1 - q) * 300, amp = s.l * 0.55;
  const wave = Array.from({ length: 181 }, (_, i) => { const q = 1 - i / 180, d = q - p, env = d > 0 ? Math.exp(-((d / 0.28) ** 2)) : Math.exp(-((d / 0.06) ** 2)); return [X(q), 100 + amp * env * Math.sin(d * 42)]; });
  return (
    <Lab id="cochlea" title="A cochlea, unrolled" intro="The oval window is on the left, where sound comes in. Change the pitch and see how far the ripple gets before it peaks." missions={[
      ["Send a ripple nearly to the far end.", f <= 120],
      ["Make it peak right by the oval window.", f >= 12000],
      ["Find the pitch that peaks halfway along.", near(p, 0.5, 0.02)],
      ["Add years of loud concerts. Find a 40 dB sound that can't be heard now.", s.old && s.l === 40 && !heard],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Pitch" show={`${f.toLocaleString("en-US")} Hz`} value={s.e} min={1.5} max={4.3} step={0.02} on={(e) => set({ e })} />
        <Slider label="Loudness" show={`${s.l} dB`} value={s.l} min={0} max={100} step={5} on={(l) => set({ l })} />
        <Pick label="Ear" value={s.old} on={(old) => set({ old })} options={[[false, "Young ear"], [true, "Years of loud concerts"]]} />
        <Out items={[["Heard?", heard ? "Yes" : "No"], ["Peak, from the window", `${fix((1 - p) * 35, 0)} mm of 35`]]} />
      </div>
        <svg viewBox="0 0 360 200" role="img" aria-label="Basilar membrane with a ripple on it">
          <path d="M30 92L330 78V122L30 108Z" fill="#F3E4D7" stroke="#C9A98B" strokeWidth="1.5" />
          {s.old && <rect x={X(place(4000) + 0.08)} y="74" width={X(place(4000) - 0.08) - X(place(4000) + 0.08)} height="52" fill="#9AA5B1" opacity=".55" />}
          <path d={`M${wave.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L")}`} fill="none" stroke={heard ? RED : GREY} strokeWidth="3.5" />
          <line x1={X(p)} x2={X(p)} y1="34" y2="166" stroke={NAVY} strokeWidth="2" strokeDasharray="5 4" />
          <T x={30} y={24} a="start" s={13}>Oval window: high</T><T x={330} y={24} a="end" s={13}>Far end: low</T>
          {[10000, 1000, 200].map((q) => <T key={q} x={X(place(q))} y={190} s={12.5} c={GREY}>{q >= 1000 ? `${q / 1000} kHz` : `${q} Hz`}</T>)}
          {s.old && <T x={X(place(4000)) + 12} y={150} a="start" s={12.5} c={INK}>dead hair cells</T>}
        </svg>
      </div>
      {say(s.old && !heard ? "The membrane still ripples. There's just nobody there to notice. Those hair cells aren't coming back." : p > 0.8 ? "The stiff end by the window handles the high notes. Every sound that comes in has to pass over it, which is part of why it wears out first." : p < 0.2 ? "Low notes travel all the way to the wide, floppy end." : "Place is pitch. Your brain reads which hair cells are bending, like looking to see which piano key is down.")}
    </Lab>
  );
}

/* 7. Blood sugar */
function sugarDay(who, walk, shot) { // the liver is set so that a fasting body holds steady
  const base = { ok: 10, t1: 0, t2: 28 }[who], hears = who === "t2" ? 0.3 : 1, start = { ok: 88, t1: 180, t2: 135 }[who], out = [], leak = (g) => 0.004 * (g - 80) + (g > 180 ? 0.008 * (g - 180) : 0);
  let g = start, ins = base; const liver0 = 0.0005 * base * hears * g + leak(g);
  for (let t = 0; t <= 300; t++) {
    out.push([t, g]);
    const meal = t > 5 ? 4 * ((t - 5) / 38) * Math.exp(1 - (t - 5) / 38) : 0, dose = shot && t > 5 ? 28 * ((t - 5) / 60) * Math.exp(1 - (t - 5) / 60) : 0;
    ins += ((who === "t1" ? 0 : clamp(base + (who === "t2" ? 0.72 : 1.6) * (g - start), 1, 120)) - ins) * 0.07;
    const I = ins + dose, use = 0.0005 * I * hears * g + leak(g) + (walk && t > 20 && t < 65 ? 0.009 * g : 0), liver = liver0 * (I > base + 3 ? (base + 3) / I : 1);
    g = clamp(g + meal + liver - use, 45, 420);
  }
  return out;
}
function Sugar() {
  const [s, set] = useLab("sugar", { who: "t2", walk: false, shot: false });
  const tr = sugarDay(s.who, s.walk, s.shot && s.who === "t1"), peak = Math.max(...tr.map((q) => q[1])), end = tr[300][1], spill = peak > 180, ref = sugarDay(s.who, false, false);
  return (
    <Lab id="sugar" title="Five hours after a plate of pasta" intro="Same dinner, three different bodies. Then add a walk, or an insulin shot, and see what changes. This is a simple model, not medical advice." missions={[
      ["Watch a healthy body bring it back near 90 within a few hours.", s.who === "ok"],
      ["Take away the insulin (type 1) and send sugar over 180, where it spills into the urine.", s.who === "t1" && !s.shot && spill],
      ["Now give that person a dose of insulin with dinner.", s.who === "t1" && s.shot],
      ["In type 2, lower the peak without any insulin at all.", s.who === "t2" && s.walk],
    ]}>
      <Pick label="Whose body" value={s.who} on={(who) => set({ who, shot: false })} options={[["ok", "Healthy"], ["t1", "Type 1"], ["t2", "Type 2"]]} />
      <div className="clab-r"><button type="button" aria-pressed={s.walk} onClick={() => set({ walk: !s.walk })}>45-minute walk after dinner</button><button type="button" aria-pressed={s.shot && s.who === "t1"} disabled={s.who !== "t1"} onClick={() => set({ shot: !s.shot })}>Insulin with dinner</button></div>
      <Out items={[["Peak", `${fix(peak, 0)} mg/dL`], ["After 5 hours", `${fix(end, 0)} mg/dL`], ["Sugar in the urine?", spill ? "Yes" : "No"]]} />
      <div style={WIDE}><Plot w={520} h={280} x={[0, 300]} y={[50, 400]} xt={[0, 60, 120, 180, 240, 300]} fx={(v) => v / 60} yt={[90, 180, 300, 400]} xl="Hours after dinner" yl="Blood sugar (mg/dL)" label="Blood sugar after a meal">{(X, Y) => <>
        <rect x={X(0)} width={X(300) - X(0)} y={Y(140)} height={Y(70) - Y(140)} fill="#E3F2E6" /><line x1={X(0)} x2={X(300)} y1={Y(180)} y2={Y(180)} stroke={GOLD} strokeWidth="2.5" strokeDasharray="6 5" /><T x={X(298)} y={Y(180) - 6} a="end" s={12.5} c="#8A6500">spills into urine</T>
        {(s.walk || s.shot) && <path d={path(ref, X, Y)} fill="none" stroke={GREY} strokeWidth="2.5" strokeDasharray="4 5" />}<path d={path(tr, X, Y)} fill="none" stroke={RED} strokeWidth="3.5" /></>}</Plot></div>
      {say(s.who === "t1" ? (s.shot ? "The missing message has been delivered by hand. Real dosing is a balancing act, because too much is dangerous, too." : "No insulin. Muscle and fat stay shut, and the liver thinks that you're starving, so it adds even more.") : s.walk ? "Working muscle opens its own glucose doors. It doesn't wait for insulin. The dashed line is the same dinner on the couch." : s.who === "t2" ? "There's insulin, but the cells don't listen well. It starts higher, peaks higher and takes its time coming down." : "Up, a burst of insulin, and back down. A textbook loop.")}
    </Lab>
  );
}

/* 8. Sarcomere */
const LT = [[1.2, 0], [1.65, 80], [2, 100], [2.25, 100], [3.65, 0], [4, 0]];
function Sarcomere() {
  const [s, set] = useLab("sarcomere", { L: 3, seen: {} });
  const F = lerp(LT, s.L), k = 84, half = (s.L * k) / 2, A = 0.8 * k, thin = 1.0 * k, x0 = 200 - half, x1 = 200 + half, over = Math.max(0, Math.min(1, (thin - (half - A)) / A)), I = Math.max(0, s.L - 1.6), H = Math.max(0, s.L - 2);
  const heads = Array.from({ length: 7 }, (_, i) => 14 + i * 8.4), rows = [70, 100, 130];
  const mv = (L) => set((o) => ({ L, seen: { ...o.seen, ...(L >= 3.4 ? { hi: 1 } : L <= 2.1 ? { lo: 1 } : {}) } }));
  return (
    <Lab id="sarcomere" title="Slide the filaments" intro="Thin filaments (blue) hang from the Z discs. The thick one (red) floats in the middle with its heads out. Change the length and see who can reach whom." missions={[
      ["Find a length with full force.", F > 99.5],
      ["Stretch it until no head can reach the actin.", F === 0 && s.L > 3],
      ["Scrunch it until the force falls below 40%.", F < 40 && s.L < 1.7],
      ["Go from a long sarcomere to a short one and watch the A band. It never changes.", !!(s.seen.hi && s.seen.lo)],
    ]}>
      <Slider label="Sarcomere length" show={`${fix(s.L, 2)} μm`} value={s.L} min={1.3} max={3.8} step={0.05} on={(L) => mv(+L.toFixed(2))} />
      <div style={WIDE}><svg viewBox="0 0 400 200" role="img" aria-label="A sarcomere with thick and thin filaments">
        {rows.map((y, i) => <g key={y}><line x1={200 - A} x2={200 + A} y1={y} y2={y} stroke={RED} strokeWidth="9" strokeLinecap="round" />
          {[-1, 1].map((d) => heads.map((h) => { const hx = 200 + d * h, on = Math.abs(hx - 200) > half - thin; return <line key={`${d}${h}`} x1={hx} y1={y} x2={hx + d * 3} y2={y - 11} stroke={on ? GOLD : "#D9B3AC"} strokeWidth="3.5" strokeLinecap="round" />; }))}</g>)}
        {rows.map((y) => <g key={`t${y}`} stroke={BLUE} strokeWidth="4" strokeLinecap="round" opacity=".85"><line x1={x0} x2={x0 + thin} y1={y - 14} y2={y - 14} /><line x1={x1} x2={x1 - thin} y1={y - 14} y2={y - 14} /></g>)}
        {[x0, x1].map((x, i) => <path key={i} d={`M${x} 40l5 12-10 14 10 14-10 14 10 14-10 14 5 12`} fill="none" stroke={INK} strokeWidth="4" />)}
        <T x={x0} y={30} s={13.5}>Z</T><T x={x1} y={30} s={13.5}>Z</T>
        <path d={`M${200 - A} 160v8h${2 * A}v-8`} fill="none" stroke={RED} strokeWidth="2.5" /><T x={200} y={187} s={14} c={RED}>A band: 1.60 μm</T>
      </svg></div>
      <div className="clab-g"><Out items={[["Force", `${fix(F, 0)}%`], ["A band", "1.60 μm"], ["I band", `${fix(I, 2)} μm`], ["H zone", `${fix(H, 2)} μm`]]} />
        <Plot h={220} x={[1.2, 4]} y={[0, 110]} xt={[1.5, 2, 2.5, 3, 3.5]} yt={[0, 50, 100]} xl="Sarcomere length (μm)" yl="Force (%)" label="Length-tension curve">{(X, Y) => <><path d={path(LT, X, Y)} fill="none" stroke={NAVY} strokeWidth="3" /><circle cx={X(s.L)} cy={Y(F)} r="7" fill={GOLD} stroke={INK} strokeWidth="2" /></>}</Plot></div>
      {say(F === 0 && s.L > 3 ? "No overlap, no grip, no force. Every head is pulling on nothing." : F > 99.5 ? "Every head has something to hold. This is the sweet spot, and your muscles are attached so that they usually work near it." : s.L < 2 ? "The thin filaments are running into each other in the middle. It's a crowded rowboat." : "Gold heads can reach. Pale ones can't. Force follows the gold ones. (These lengths are from frog muscle, where it was first measured.)")}
    </Lab>
  );
}

/* 9. Heart pump */
function HeartPump() {
  const [s, set] = useLab("heartpump", { hr: 80, edv: 125, c: 100, a: 90, seen: {} });
  const esv = clamp(10 + s.a / (2 * (s.c / 100)), 15, s.edv - 5), sv = s.edv - esv, ef = (sv / s.edv) * 100, co = (sv * s.hr) / 1000;
  const [t, go] = useRun(3, 1), ph = t == null || t >= 3 ? 0 : ((t * s.hr) / 60) % 1, vol = ph < 0.35 ? s.edv - sv * Math.sin((ph / 0.35) * (Math.PI / 2)) : esv + sv * Math.sin(((ph - 0.35) / 0.65) * (Math.PI / 2)), r = (v) => 14 * Math.cbrt(v);
  const put = (p) => set((o) => ({ ...p, seen: { ...o.seen, ...(p.a && p.a >= 140 ? { aft: 1 } : {}), ...(p.edv && p.edv >= 160 ? { fill: 1 } : {}) } }));
  return (
    <Lab id="heartpump" title="Run a left ventricle" intro="Four knobs. The dashed line is how full it gets, and the solid shape is what it squeezes down to. The space between is what you pumped." missions={[
      ["Get a normal resting output, between 4.8 and 5.2 L/min, at 70 beats.", s.hr === 70 && co >= 4.8 && co <= 5.2],
      ["Fill it more (160 mL or higher) and see the stroke volume rise. That's Frank-Starling.", !!s.seen.fill],
      ["Raise the pressure it pushes against to 140 or more. Watch the stroke volume drop.", !!s.seen.aft],
      ["Make a failing heart: ejection fraction below 40%.", ef < 40],
      ["Make an athlete: at least 20 L/min.", co >= 20],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Heart rate" show={`${s.hr} /min`} value={s.hr} min={40} max={190} step={5} on={(hr) => put({ hr })} />
        <Slider label="Preload: filled to" show={`${s.edv} mL`} value={s.edv} min={80} max={200} step={5} on={(edv) => put({ edv })} />
        <Slider label="Contractility" show={`${s.c}%`} value={s.c} min={30} max={250} step={10} on={(c) => put({ c })} />
        <Slider label="Afterload: pressure to beat" show={`${s.a} mmHg`} value={s.a} min={60} max={180} step={10} on={(a) => put({ a })} />
        <Go on={() => go()}>Beat for 3 seconds</Go>
      </div><div>
        <Out items={[["Stroke volume", `${fix(sv, 0)} mL`], ["Ejection fraction", `${fix(ef, 0)}%`], ["Left over (ESV)", `${fix(esv, 0)} mL`], ["Cardiac output", `${fix(co, 1)} L/min`]]} />
        <svg viewBox="0 0 360 210" role="img" aria-label="Ventricle full and after squeezing">
          {[[r(s.edv), "none", "6 5"], [r(t == null || t >= 3 ? esv : vol), "#E2857A", ""]].map(([q, f, d], i) => <path key={i} d={`M180 ${14 + (90 - q) * 0.5}C${180 + q * 1.15} ${14 + (90 - q) * 0.5} ${180 + q * 1.1} ${100 + q * 0.35} 180 ${100 + q}C${180 - q * 1.1} ${100 + q * 0.35} ${180 - q * 1.15} ${14 + (90 - q) * 0.5} 180 ${14 + (90 - q) * 0.5}Z`} fill={f} stroke={i ? RED : NAVY} strokeWidth="3.5" strokeDasharray={d} />)}
          <T x={180} y={95} s={15} c="#5B1A12">{fix(t == null || t >= 3 ? esv : vol, 0)} mL</T><T x={8} y={24} a="start" s={13} c={NAVY}>dashed: full</T><T x={8} y={44} a="start" s={13} c={RED}>solid: now</T>
        </svg>
      </div></div>
      {say(ef < 40 ? "Most of the blood is staying behind. Doctors would call this heart failure with a reduced ejection fraction." : co >= 20 ? "Fast, full and strong, all at once. That's what years of training buy you." : s.a >= 140 ? "High pressure is like pushing a heavy door. More blood gets left behind on every beat." : s.edv >= 160 ? "What comes in goes out. More stretch, harder squeeze." : "Rate times stroke volume. Everything in cardiology is trying to nudge one of those two.")}
    </Lab>
  );
}

/* 10. Arteriole faucets */
function Faucets() {
  const [s, set] = useLab("faucets", { m: 100, g: 100, seen: {} });
  const fm = (s.m / 100) ** 4, fg = 1.25 * (s.g / 100) ** 4, rest = 2.75, want = fm + fg + rest, co = Math.min(20, want), map = 93 * (co / want), k = co / want;
  const pipe = (y, r, f, name, c) => { const w = 5 + r * 0.17; return <g><rect x="110" y={y - w} width="150" height={2 * w} fill={c} opacity=".85" /><path d={`M110 ${y - 26}h150M110 ${y + 26}h150`} stroke="none" /><T x={98} y={y + 5} a="end">{name}</T><T x={352} y={y + 6} a="end" s={16} c={c}>{fix(f * k, f * k < 0.1 ? 2 : 1)} L/min</T></g>; };
  return (
    <Lab id="faucets" title="Two faucets and a fourth power" intro="You control the arterioles going to the muscles and to the gut. The heart tries to hold the pressure at 93 mmHg, but it can only pump 20 L/min." missions={[
      ["Cut the muscle arterioles to half their radius. Is the flow cut in half?", s.m === 50],
      ["Double the flow to muscle, starting from 100%. Use as little widening as you can.", near(fm, 2, 0.11)],
      ["Hard exercise: get at least 80% of the blood to muscle with the pressure still at 93.", (fm / want) >= 0.8 && want <= 20],
      ["Open everything until the heart can't keep up and pressure falls below 70.", map < 70],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Muscle arteriole radius" show={`${s.m}%`} value={s.m} min={40} max={240} step={1} on={(m) => set({ m })} />
        <Slider label="Gut arteriole radius" show={`${s.g}%`} value={s.g} min={40} max={200} step={5} on={(g) => set({ g })} />
        <Out items={[["Cardiac output", `${fix(co, 1)} L/min`], ["Pressure", `${fix(map, 0)} mmHg`], ["Muscle's share", `${fix((fm / want) * 100, 0)}%`]]} />
      </div>
        <svg viewBox="0 0 360 200" role="img" aria-label="Pipes to muscle and gut">
          {pipe(62, s.m, fm, "Muscle", RED)}{pipe(150, s.g, fg, "Gut", GOLD)}
          <path d="M106 8V192M264 8V192" stroke="#C9D3E2" strokeWidth="2" /><T x={185} y={195} s={12.5} c={GREY}>the arterioles</T>
        </svg>
      </div>
      {say(map < 92 ? "Too many open taps. The heart's at its limit, so the pressure drops for everybody, the brain included. That's one way people faint after a hot, hard race." : s.m === 50 ? "Not half. A sixteenth. That's the fourth power talking." : (fm / want) >= 0.8 ? "This is what your body does in a race: open the muscles, pinch the gut. You did it without ever touching the pressure." : "Small turns make big changes. Go slowly and watch the flow, not the width.")}
    </Lab>
  );
}

/* 11. Oxygen curve */
const sat = (p, p50) => (100 * p ** 2.7) / (p ** 2.7 + p50 ** 2.7);
function O2Curve() {
  const [s, set] = useLab("o2curve", { lung: 100, tis: 50, hot: 0 });
  const p50 = 26.8 + s.hot * 0.1, load = sat(s.lung, 26.8), left = sat(s.tis, p50), drop = Math.max(0, load - left);
  return (
    <Lab id="o2curve" title="Load up, drop off" intro="Hemoglobin fills up in the lungs and lets go in the tissue. The gold bar is what gets delivered. Make the tissue work harder and see what happens." missions={[
      ["At rest (tissue at 40, no heat or acid), see how little gets dropped off.", s.tis === 40 && s.hot === 0 && s.lung === 100],
      ["Go up a mountain: lungs at 65 or lower, and still more than 88% loaded.", s.lung <= 65 && load > 88],
      ["Deliver more than 70% to a working muscle.", drop > 70],
      ["Leave the tissue at 40 and raise the delivery above 38% with heat and acid alone.", s.tis === 40 && s.lung === 100 && drop > 38],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Oxygen in the lungs" show={`${s.lung} mmHg`} value={s.lung} min={40} max={100} step={5} on={(lung) => set({ lung })} />
        <Slider label="Oxygen in the tissue" show={`${s.tis} mmHg`} value={s.tis} min={10} max={60} step={5} on={(tis) => set({ tis })} />
        <Slider label="Heat, acid and carbon dioxide" show={s.hot === 0 ? "resting" : s.hot < 50 ? "warming up" : "hard work"} value={s.hot} min={0} max={100} step={5} on={(hot) => set({ hot })} />
        <Out items={[["Loaded", `${fix(load, 0)}%`], ["Still on board after", `${fix(left, 0)}%`], ["Delivered", `${fix(drop, 0)}%`]]} />
      </div>
        <Plot h={300} x={[0, 110]} y={[0, 104]} xt={[0, 20, 40, 60, 80, 100]} yt={[0, 25, 50, 75, 100]} xl="Oxygen pressure (mmHg)" yl="Hemoglobin full (%)" label="Oxygen-hemoglobin curves">{(X, Y) => <>
          <path d={curve((p) => sat(p, 26.8), 0, 110, X, Y)} fill="none" stroke={RED} strokeWidth="3" />{s.hot > 0 && <path d={curve((p) => sat(p, p50), 0, 110, X, Y)} fill="none" stroke="#E67E22" strokeWidth="3" strokeDasharray="7 5" />}
          <path d={`M${X(s.lung)} ${Y(load)}H${X(105)}M${X(s.tis)} ${Y(left)}H${X(105)}`} stroke={GREY} strokeWidth="1.5" strokeDasharray="3 4" /><rect x={X(105) - 6} width="12" y={Y(load)} height={Math.max(0, Y(left) - Y(load))} fill={GOLD} rx="3" />
          <circle cx={X(s.lung)} cy={Y(load)} r="7" fill={BLUE} stroke="#fff" strokeWidth="2" /><circle cx={X(s.tis)} cy={Y(left)} r="7" fill={RED} stroke="#fff" strokeWidth="2" /></>}</Plot>
      </div>
      {say(drop > 70 ? "Low oxygen, plus heat and acid. Now hemoglobin is handing over nearly everything, with no extra blood needed." : s.lung <= 65 ? "The flat top of the curve is your safety margin. The air got much thinner, and the blood hardly noticed." : s.hot > 0 ? "The curve moved right. At the same oxygen pressure, hemoglobin holds on to less. Right means release." : "At rest most of the oxygen rides right back to the lungs. That's not waste. It's a reserve.")}
    </Lab>
  );
}

/* 12. Make some urine */
function Urine() {
  const [s, set] = useLab("urine", { adh: 50, g: 90 });
  const osm = Math.round((50 * 24 ** (s.adh / 100)) / 5) * 5, spill = Math.max(0, ((s.g - 180) * 1.8) / 0.18), vol = (900 + spill) / osm, base = 900 / osm, grams = spill * 0.18, hue = clamp(1 - vol / 6, 0, 1), col = `rgb(${Math.round(250 - 22 * hue)},${Math.round(243 - 80 * hue)},${Math.round(200 - 165 * hue)})`, h = clamp(vol * 7.6, 4, 150);
  return (
    <Lab id="urine" title="Make a day's urine" intro="ADH decides how many water doors are open in the collecting duct. Blood sugar decides whether the glucose bus overflows. You decide both." missions={[
      ["Make an ordinary day: about 1.5 liters.", near(vol, 1.5, 0.12) && s.g < 180],
      ["Cross a desert: squeeze it down below 0.9 liters.", vol < 0.9],
      ["Lose your ADH altogether and see the volume.", s.adh === 0],
      ["With ADH above 50%, use blood sugar alone to more than double the urine.", s.adh > 50 && vol > 2 * base],
    ]}>
      <div className="clab-g"><div>
        <Slider label="ADH" show={`${s.adh}%`} value={s.adh} min={0} max={100} step={1} on={(adh) => set({ adh })} />
        <Slider label="Blood sugar" show={`${s.g} mg/dL`} value={s.g} min={70} max={400} step={10} on={(g) => set({ g })} />
        <Out items={[["Urine per day", `${fix(vol, 1)} L`], ["Concentration", `${osm} mOsm/L`], ["Sugar lost", `${fix(grams, 0)} g`]]} />
      </div>
        <svg viewBox="0 0 360 200" role="img" aria-label="A jar with a day's urine and a collecting duct with water channels">
          <path d="M50 20V172a10 10 0 0 0 10 10h90a10 10 0 0 0 10-10V20" fill="#fff" stroke={INK} strokeWidth="3.5" /><rect x="53" y={179 - h} width="104" height={h} fill={col} /><T x={105} y={198} s={12.5}>one day{vol > 19.7 ? " (and overflowing)" : ""}</T>
          <path d="M250 14V186M300 14V186" stroke="#C97B63" strokeWidth="9" /><T x={275} y={106} s={12.5} c={GREY}>duct</T>
          {[0, 1, 2, 3, 4, 5].map((i) => s.adh > i * 16 + 4 && <g key={i}><rect x="294" y={26 + i * 27} width="13" height="13" rx="3" fill={BLUE} /><path d={`M310 ${32.5 + i * 27}h22l-7-5m7 5l-7 5`} fill="none" stroke={BLUE} strokeWidth="3" /></g>)}<T x={345} y={12} a="end" s={12.5} c={BLUE}>water saved</T>
        </svg>
      </div>
      {say(s.adh === 0 ? "No ADH, no doors, and about 18 liters a day. That's diabetes insipidus. The word “diabetes” just means “passes through.”" : spill > 0 ? "The carriers are full, so sugar stays in the tube and holds water there. That's why high blood sugar makes you pee, and then makes you thirsty." : s.adh > 90 ? "Every door open, and the salty medulla is pulling water back. This is as concentrated as you can get." : s.adh < 30 ? "Few doors open, so the water stays in and leaves. You must've had a giant iced tea." : "Somewhere in the middle, as on most days.")}
    </Lab>
  );
}

/* 13. Heat balance */
const psat = (t) => 0.61078 * Math.exp((17.27 * t) / (t + 237.3));
function Heat() {
  const [s, set] = useLab("heat", { t: 28, h: 40, w: 600 });
  const made = s.w * 0.78, dry = 22 * (35 - s.t), vap = Math.max(0, 230 * (psat(35) - (s.h / 100) * psat(s.t))), need = Math.max(0, made - dry), evap = Math.min(need, vap, 1000), store = made - dry - evap, L = Math.max(0, evap / 675 + (store > 5 ? Math.min(0.6, store / 675) : 0)), rate = store > 5 ? (store * 3600) / (3490 * 70) : 0;
  const mins = rate > 0.05 ? (3 / rate) * 60 : null, bars = [["Made by muscle", made, RED], [dry >= 0 ? "Lost to the air" : "GAINED from the air", Math.abs(dry), dry >= 0 ? BLUE : RED], ["Lost by sweat", evap, GREEN]];
  return (
    <Lab id="heat" title="Can you keep cool?" intro="You're running outside. Set the weather and the effort. If the heat going out can't match the heat coming in, your core temperature climbs." missions={[
      ["Find a day cool enough that the air does most of the cooling.", dry > evap && store < 5],
      ["Make the air hotter than your skin, so it heats you up, and still stay safe.", dry < 0 && store < 5 && s.w >= 400],
      ["Keep that temperature and effort, and raise the humidity until you can't keep up.", dry < 0 && store > 5 && s.h > 40],
      ["Now slow down until you're safe, without touching the weather. (Some weather is too wet even for that. Then dry it out a little.)", dry < 0 && s.h > 40 && store < 5 && s.w < 400],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Air temperature" show={`${s.t} °C (${Math.round(s.t * 1.8 + 32)} °F)`} value={s.t} min={0} max={44} step={1} on={(t) => set({ t })} />
        <Slider label="Humidity" show={`${s.h}%`} value={s.h} min={5} max={100} step={5} on={(h) => set({ h })} />
        <Slider label="Effort" show={s.w < 250 ? "stroll" : s.w < 450 ? "brisk walk" : s.w < 750 ? "run" : "hard run"} value={s.w} min={150} max={1000} step={50} on={(w) => set({ w })} />
        <Out items={[["Sweat needed", `${fix(L, 1)} L/h`], ["Core temperature", rate ? `+${fix(rate, 1)} °C per hour` : "Steady"], ["Time to 40 °C", mins ? (mins > 300 ? "Hours" : `${fix(mins, 0)} min`) : "Not today"]]} />
      </div>
        <svg viewBox="0 0 360 190" role="img" aria-label="Heat made and lost">{bars.map(([n, v, c], i) => <g key={n}><T x={4} y={i * 60 + 20} a="start" s={14} c={c === RED && i ? RED : INK}>{n}</T><rect x="4" y={i * 60 + 27} width="270" height="24" rx="6" fill="#EEF2F7" /><rect x="4" y={i * 60 + 27} width={clamp(v * 0.27, 2, 270)} height="24" rx="6" fill={c} /><T x={356} y={i * 60 + 45} a="end" s={15}>{fix(v, 0)} W</T></g>)}</svg>
      </div>
      {say(store > 5 && vap < 100 - dry ? "This air is so hot and wet that even strolling would cook you. No amount of slowing down fixes that. Get inside." : store > 5 && vap < need ? "The air is too wet to take your sweat. It drips off, does nothing, and you get hotter. Humidity is the part that hurts people." : store > 5 ? "You're making more heat than anyone could get rid of. Slow down." : dry < 0 ? "The air is hotter than your skin, so three of your four exits run backward. Sweat is all you've got, and dry air lets it work." : dry > evap ? "Cool air's doing the job for free. You barely need to sweat." : "Balanced. The heat you make is leaving as fast as you make it.")}
    </Lab>
  );
}

/* 14. A month of hormones */
const MONTH = {
  LH: [[1, 8], [10, 10], [12, 20], [13.5, 95], [15, 20], [17, 10], [28, 7]], FSH: [[1, 18], [4, 22], [8, 15], [12, 12], [13.5, 38], [15, 14], [20, 7], [26, 8], [28, 16]],
  E: [[1, 8], [6, 15], [10, 45], [12.5, 88], [14.5, 40], [17, 35], [21, 55], [25, 35], [28, 8]], P: [[1, 3], [13, 4], [15, 15], [18, 60], [21, 88], [24, 70], [27, 15], [28, 5]], L: [[1, 9], [5, 2], [13, 9], [21, 12], [28, 11]],
};
const EXPECT = { LH: [[17, 10], [21, 5], [35, 4]], FSH: [[17, 9], [21, 6], [35, 4]], E: [[21, 55], [28, 62], [35, 72]], P: [[21, 88], [28, 90], [35, 94]], L: [[21, 12], [35, 15]], H: [[21, 0], [28, 25], [35, 80]] };
const PILL = { LH: 6, FSH: 7, E: 8, P: 4 }, PL = [[1, 4], [5, 2], [21, 4], [28, 4]];
const level = (who, k, d) => (k === "H" ? (who === "preg" ? lerp(EXPECT.H, d) : 0) : who === "preg" && d >= EXPECT[k][0][0] ? lerp(EXPECT[k], d) : who === "pill" ? (k === "L" ? lerp(PL, d > 28 ? d - 28 : d) : PILL[k]) : lerp(MONTH[k], d > 28 ? d - 28 : d));
function Cycle() {
  const [s, set] = useLab("cycle", { who: "month", d: 3 });
  const { who, d } = s, at = (k) => level(who, k, d), day = d > 28 && who !== "preg" ? d - 28 : d, lining = at("L"), bleed = day <= 5 && d !== 28, egg = who !== "pill" && (d === 14 || d === 15), luteal = who !== "pill" && day > 15, LINES = [["LH", RED], ["FSH", GOLD], ["E", BLUE], ["P", GREEN], ...(who === "preg" ? [["H", "#6B4FA0"]] : [])];
  const word = (v) => (v > 70 ? "High" : v > 30 ? "Medium" : "Low"), ov = who === "pill" ? "Resting" : egg ? "Egg released" : luteal ? "Corpus luteum" : day < 6 ? "Small follicles" : "One big follicle";
  return (
    <Lab id="cycle" title="Five weeks of hormones" intro="Slide through the days. Then change the story and slide through them again. The heights are relative, and real cycles vary a lot." missions={[
      ["In an ordinary month, stop on the LH surge.", who === "month" && (d === 13 || d === 14)],
      ["Find the days when progesterone runs the show.", who === "month" && d >= 19 && d <= 23],
      ["Go to day 14 on the pill, and look for the surge.", who === "pill" && (d === 13 || d === 14)],
      ["Start a pregnancy, and get past day 30 with the lining still in place.", who === "preg" && d > 30],
    ]}>
      <Pick label="Story" value={who} on={(w) => set({ who: w })} options={[["month", "Ordinary month"], ["pill", "On the pill"], ["preg", "Pregnancy"]]} />
      <Slider label="Day" show={d > 28 && who !== "preg" ? `Day ${d} (day ${day} of the next cycle)` : `Day ${d}`} value={d} min={1} max={35} step={1} on={(v) => set({ d: v })} />
      <Out items={[["LH", word(at("LH"))], ["Estrogen", word(at("E"))], ["Progesterone", word(at("P"))], ["Ovary", ov]]} />
      <div style={WIDE}><Plot w={520} h={260} x={[1, 35]} y={[0, 100]} xt={[1, 7, 14, 21, 28, 35]} yt={[]} xl="Day" yl="Hormone level" label="Hormone levels over 35 days">{(X, Y) => <>
        <line x1={X(d)} x2={X(d)} y1={Y(100)} y2={Y(0)} stroke={GREY} strokeWidth="2" strokeDasharray="4 4" />
        {LINES.map(([k, c]) => <g key={k}><path d={curve((v) => level(who, k, v), 1, 35, X, Y, 272)} fill="none" stroke={c} strokeWidth="3" /><circle cx={X(d)} cy={Y(at(k))} r="5" fill={c} /></g>)}</>}</Plot></div>
      <div style={WIDE}><svg viewBox="0 0 520 150" role="img" aria-label={`Ovary: ${ov}. Lining: ${fix(lining, 0)} millimeters${bleed ? ", being shed" : ""}.`}>
        {[["LH", RED], ["FSH", GOLD], ["estrogen", BLUE], ["progesterone", GREEN], ...(who === "preg" ? [["hCG", "#6B4FA0"]] : [])].map(([t, c], i) => <g key={t}><circle cx={[52, 100, 156, 240, 350][i]} cy="11" r="5" fill={c} /><T x={[62, 110, 166, 250, 360][i]} y={16} a="start" s={13.5}>{t}</T></g>)}
        <ellipse cx="120" cy="80" rx="84" ry="46" fill="#F7E3DD" stroke="#C98C7C" strokeWidth="2.5" />
        {[[72, 66], [84, 100], [160, 104], [172, 70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#fff" stroke={BLUE} strokeWidth="2" />)}
        {who !== "pill" && (luteal ? <circle cx="122" cy="80" r={who === "preg" ? 21 : clamp(21 - Math.max(0, day - 23) * 2.6, 7, 21)} fill={GOLD} stroke="#8A6500" strokeWidth="2.5" /> : egg ? <><path d="M104 92a22 22 0 1 0 6-32" fill="none" stroke={BLUE} strokeWidth="4" /><circle cx="98" cy="46" r="7" fill={RED} /></> : <><circle cx="122" cy="80" r={6 + day * 1.3} fill="#DCEAFB" stroke={BLUE} strokeWidth="2.5" /><circle cx="122" cy="80" r="4" fill={RED} /></>)}
        <T x={120} y={144} s={13.5}>{ov}</T>
        <rect x="270" y="106" width="220" height="18" rx="4" fill="#B5695B" />
        <rect x="270" y={106 - lining * 4.6} width="220" height={lining * 4.6} fill="#F0A79B" stroke={RED} strokeWidth="1.5" />
        {bleed && [300, 345, 390, 435, 470].map((x, i) => <circle key={x} cx={x} cy={94 - lining * 4.6 - (i % 2) * 8} r="4" fill={RED} />)}
        <T x={380} y={144} s={13.5}>{`Lining: about ${fix(lining, 0)} mm${bleed ? ", being shed" : ""}`}</T>
      </svg></div>
      {say(who === "pill" ? "Flat as a pancake. Steady hormones from a pill keep the brain quiet: no big follicle, no estrogen peak, no surge, no egg. Only the ovary's own hormones are drawn here." : who === "preg" && d > 21 ? "hCG just called the ovary: “Don't quit.” The corpus luteum keeps making progesterone, so the lining stays and there's no day 1." : egg || d === 13 ? "Estrogen stayed high long enough to flip the switch. LH shoots up, and the egg is out about a day and a half after the surge begins." : day <= 5 ? "Hormones are low, so the old lining goes. Notice that FSH is a little higher. It's already starting next month." : day < 13 ? "One follicle is winning, and it's pouring out estrogen. The lining is being rebuilt." : day < 24 ? "The empty follicle got a new job as the corpus luteum. Progesterone keeps the lining ready for company." : "No company came. The corpus luteum is fading, and progesterone goes with it. You can guess what happens next.")}
    </Lab>
  );
}

export const LABS = { thermostat: Thermostat, cellbath: CellBath, engines: Engines, nerve: Nerve, ansboard: AnsBoard, cochlea: Cochlea, sugar: Sugar, sarcomere: Sarcomere, heartpump: HeartPump, faucets: Faucets, o2curve: O2Curve, urine: Urine, heat: Heat, cycle: Cycle };
