// Interactive labs for PHYS 102, one per unit.
import React from "react";
import { Lab, Slider, Pick, Out, curve, useLab, fix, sig } from "./kit";
import { Arrow, useRun, Go, say, near, clamp } from "./phys101";

const NAVY = "#002855", GOLD = "#EAAA00", RED = "#C0392B", GREEN = "#2C7A3F", BLUE = "#2F6FC4", INK = "#1d2733", GREY = "#7a8797";
const D = Math.PI / 180, K9 = 9e9, E0 = 8.85e-12;
const WIDE = { maxWidth: 560, margin: "0 auto 12px" };
const T = ({ x, y, c = INK, s = 14, a = "middle", children }) => <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight="800" fill={c}>{children}</text>;

/* 1. Two charges push a third */
function Charges() {
  const [s, set] = useLab("charges", { a: 2, b: 4, x: 3.5 });
  const F = (q, at) => { const r = (s.x - at) / 100; return Math.abs(r) < 1e-6 ? NaN : (K9 * q * 1e-12 * Math.sign(r)) / (r * r); };
  const f1 = F(s.a, 0), f2 = F(s.b, 6), on = !isFinite(f1) || !isFinite(f2), net = on ? 0 : f1 + f2, zero = !on && (s.a || s.b) && Math.abs(net) < 0.05, between = s.x > 0 && s.x < 6;
  const X = (v) => 118 + v * 17.2, len = (f) => Math.sign(f) * clamp(Math.sqrt(Math.abs(f)) * 11, 4, 90);
  const Q = ({ x, q, n }) => <g><circle cx={X(x)} cy="110" r="17" fill={q > 0 ? "#F7D9D3" : q < 0 ? "#DCE7F7" : "#EEF1F5"} stroke={q > 0 ? RED : q < 0 ? BLUE : GREY} strokeWidth="2.5" /><T x={X(x)} y={117} s={20} c={q > 0 ? RED : BLUE}>{q > 0 ? "+" : q < 0 ? "−" : ""}</T><T x={X(x)} y={84} s={13.5}>{n}</T></g>;
  return (
    <Lab id="charges" title="Tug of war" intro="Two charges sit 6 cm apart. The small gold one is yours: a +1 μC test charge that you can slide along the line. Red and blue arrows show the force from each neighbor." missions={[
      ["Make q₁ and q₂ equal, and find the spot between them with no net force.", zero && between && s.a === s.b],
      ["Set q₁ = +4 and q₂ = +1. Find the zero spot. It isn't halfway.", zero && s.a === 4 && s.b === 1],
      ["Make both forces push the same way while you're between the charges.", !on && between && f1 * f2 > 0],
      ["Set q₁ = +4 and q₂ = −1. Find the zero spot. It isn't between them at all.", zero && s.a === 4 && s.b === -1],
    ]}>
      <div className="clab-g"><div>
        <Slider label="q₁ (on the left)" show={`${s.a > 0 ? "+" : ""}${fix(s.a, 0)} μC`} value={s.a} min={-5} max={5} step={1} on={(a) => set({ a })} />
        <Slider label="q₂ (6 cm to the right)" show={`${s.b > 0 ? "+" : ""}${fix(s.b, 0)} μC`} value={s.b} min={-5} max={5} step={1} on={(b) => set({ b })} />
        <Slider label="Where you put the test charge" show={`x = ${fix(s.x, 1)} cm`} value={s.x} min={-6} max={14} step={0.5} on={(x) => set({ x })} />
      </div><div>
        <Out items={[["Force from q₁", on ? "–" : `${fix(f1, 1)} N`], ["Force from q₂", on ? "–" : `${fix(f2, 1)} N`], ["Net force", on ? "–" : `${fix(net, 1)} N`]]} />
        {say(on ? "You're right on top of a charge. Coulomb's law says infinity, and so would your fingers. Slide away." : zero ? "Perfect balance. The larger charge is farther away, by the square root of the ratio." : f1 * f2 > 0 ? "Both forces point the same way, so they add." : `They disagree, and ${Math.abs(f1) > Math.abs(f2) ? "q₁" : "q₂"} is winning. Positive means to the right.`)}
      </div></div>
      <svg viewBox="0 0 370 190" role="img" style={WIDE} aria-label={`Test charge at ${fix(s.x, 1)} centimeters with a net force of ${fix(net, 1)} newtons`}>
        <line x1="8" x2="362" y1="110" y2="110" stroke="#C9D3E2" strokeWidth="2" />{[-6, -3, 0, 3, 6, 9, 12].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1="130" y2="136" stroke={GREY} /><T x={X(v)} y={150} s={12.5} c={GREY}>{fix(v, 0)}</T></g>)}
        <Q x={0} q={s.a} n="q₁" /><Q x={6} q={s.b} n="q₂" /><circle cx={X(s.x)} cy="110" r="9" fill={GOLD} stroke={INK} strokeWidth="2" />
        {!on && <>{f1 !== 0 && <Arrow x={X(s.x)} y={50} dx={len(f1)} dy={0} c={RED} />}{f2 !== 0 && <Arrow x={X(s.x)} y={64} dx={len(f2)} dy={0} c={BLUE} />}<line x1={X(s.x)} x2={X(s.x)} y1="44" y2="100" stroke={GREY} strokeDasharray="4 4" />{!zero && Math.abs(net) > 0.05 && <Arrow x={X(s.x)} y={172} dx={len(net)} dy={0} c={GREEN} w={6} />}</>}
        <T x={8} y={20} a="start" s={13.5} c={RED}>from q₁</T><T x={75} y={20} a="start" s={13.5} c={BLUE}>from q₂</T><T x={142} y={20} a="start" s={13.5} c={GREEN}>net force{zero ? ": zero" : ""}</T><T x={362} y={20} a="end" s={12.5} c={GREY}>cm</T>
      </svg>
    </Lab>
  );
}

/* 2. Capacitor */
const STUFF = { air: ["Air", 1, "#fff"], paper: ["Paper", 3.7, "#F6EBCB"], glass: ["Glass", 5.6, "#D7EBEF"] };
function Capacitor() {
  const [s, set] = useLab("capacitor", { A: 200, d: 2, m: "air", V: 6, off: null, seen: 0 });
  const C = (STUFF[s.m][1] * E0 * s.A * 1e-4) / (s.d * 1e-3), Q = s.off ?? C * s.V, V = Q / C, U = 0.5 * Q * V, n = clamp(Math.round(Math.sqrt(Q * 1e12) / 3.2), 1, 14), w = 60 + s.A * 0.42, g = 16 + s.d * 17;
  return (
    <Lab id="capacitor" title="Charge parking garage" intro="Change the plates, the gap and the filling. Then unplug the battery and see which things are stuck." missions={[
      ["Change the voltage and check that the capacitance doesn't care.", s.seen === 1],
      ["With air between the plates, get a capacitance of 177 pF.", s.m === "air" && near(C * 1e12, 177, 1)],
      ["Unplug the battery, then pull the plates apart until the voltage passes 20 V.", s.off != null && V > 20],
      ["Plug it back in and store more than 100 nJ.", s.off == null && U > 1e-7],
    ]}>
      <div className="clab-r"><button type="button" aria-pressed={s.off == null} onClick={() => set({ off: null })}>Battery connected</button><button type="button" aria-pressed={s.off != null} onClick={() => s.off == null && set({ off: Q })}>Unplugged</button></div>
      <div className="clab-g"><div>
        <Slider label="Plate area" show={`${s.A} cm²`} value={s.A} min={50} max={400} step={10} on={(A) => set({ A })} />
        <Slider label="Gap" show={`${fix(s.d, 1)} mm`} value={s.d} min={0.5} max={5} step={0.1} on={(d) => set({ d: +d.toFixed(1) })} />
        {s.off == null && <Slider label="Battery" show={`${s.V} V`} value={s.V} min={1} max={12} step={1} on={(v) => set({ V: v, seen: 1 })} />}
        <Pick label="Between the plates" value={s.m} on={(m) => set({ m })} options={Object.entries(STUFF).map(([k, v]) => [k, v[0]])} />
      </div><div>
        <Out items={[["Capacitance", `${fix(C * 1e12, 0)} pF`], ["Charge", `${sig(Q * 1e9)} nC`], ["Voltage", `${fix(V, 1)} V`], ["Energy", `${sig(U * 1e9)} nJ`]]} />
        <svg viewBox="0 0 360 200" role="img" aria-label="Side view of two charged plates with field lines between them">
          <rect x={180 - w / 2} y={100 - g / 2} width={w} height={g} fill={STUFF[s.m][2]} />
          {Array.from({ length: n }, (_, i) => { const x = 180 - w / 2 + ((i + 0.5) * w) / n; return <g key={i}><line x1={x} x2={x} y1={100 - g / 2 + 3} y2={100 + g / 2 - 3} stroke={GREEN} strokeWidth="2" /><T x={x} y={100 - g / 2 - 13} c={RED} s={17}>+</T><T x={x} y={100 + g / 2 + 25} c={BLUE} s={17}>−</T></g>; })}
          <rect x={180 - w / 2} y={100 - g / 2 - 9} width={w} height="9" rx="2" fill={RED} /><rect x={180 - w / 2} y={100 + g / 2} width={w} height="9" rx="2" fill={BLUE} />
        </svg>
      </div></div>
      {say(s.off == null ? "Plugged in, the battery holds the voltage steady. Charge flows in or out to match: Q = CV." : "Unplugged, the charge is trapped. Now a smaller C means a larger voltage. The extra energy came from your muscles.")}
    </Lab>
  );
}

/* 3. Wire */
const METAL = { cu: ["Copper", 1.7e-8, "#C9773B"], al: ["Aluminum", 2.82e-8, "#B9C1CB"], w: ["Tungsten", 5.6e-8, "#6B7280"], ni: ["Nichrome", 1.5e-6, "#8C7B6B"] };
function Wire() {
  const [s, set] = useLab("wire", { m: "cu", L: 20, d: 1, hist: {}, dbl: 0 });
  const [, rho, col] = METAL[s.m], A = Math.PI * (s.d / 2000) ** 2, R = (rho * s.L) / A, I = 12 / R, P = 12 * I;
  const put = (p) => set((o) => { const n = { ...o, ...p }, k = `${n.m}|${n.L}`, h = { ...o.hist, [`${o.m}|${o.L}`]: [...(o.hist[`${o.m}|${o.L}`] || []), o.d] }; return { ...p, hist: h, dbl: o.dbl || ((h[k] || []).some((v) => near(v * 2, n.d, 0.01)) ? 1 : 0) }; });
  return (
    <Lab id="wire" title="Build a wire" intro="Your wire is connected to a 12 V supply that never complains. Change its length, thickness and metal." missions={[
      ["Double the diameter without changing the length or the metal. Watch the resistance.", !!s.dbl],
      ["Make a 10 m copper wire with less than 0.05 Ω.", s.m === "cu" && s.L === 10 && R < 0.05],
      ["Make a nichrome wire with a resistance between 9.5 and 10.5 Ω.", s.m === "ni" && R >= 9.5 && R <= 10.5],
      ["Build a heater that gives off between 90 and 110 W.", P >= 90 && P <= 110],
    ]}>
      <Pick label="Metal" value={s.m} on={(m) => put({ m })} options={Object.entries(METAL).map(([k, v]) => [k, v[0]])} />
      <div className="clab-g"><div>
        <Slider label="Length" show={`${fix(s.L, 1)} m`} value={s.L} min={0.5} max={50} step={0.5} on={(L) => put({ L })} />
        <Slider label="Diameter" show={`${fix(s.d, 1)} mm`} value={s.d} min={0.2} max={3} step={0.1} on={(d) => put({ d: +d.toFixed(1) })} />
        <Out items={[["Cross-section", `${fix(A * 1e6, 2)} mm²`], ["Resistance", `${sig(R)} Ω`], ["Current at 12 V", `${sig(I)} A`], ["Power", `${sig(P)} W`]]} />
      </div><div>
        <svg viewBox="0 0 360 150" role="img" aria-label={`Wire ${fix(s.L, 1)} meters long and ${fix(s.d, 1)} millimeters thick`}>
          <rect x="24" y={75 - s.d * 13} width={40 + s.L * 5} height={s.d * 26} fill={col} stroke={INK} strokeWidth="1.6" /><ellipse cx={64 + s.L * 5} cy="75" rx={2 + s.d * 5} ry={s.d * 13} fill="#fff" stroke={INK} strokeWidth="2" /><ellipse cx="24" cy="75" rx={2 + s.d * 5} ry={s.d * 13} fill={col} stroke={INK} strokeWidth="1.6" />
          <T x={180} y={142} s={13.5} c={GREY}>thickness and length not drawn to scale</T>
        </svg>
      </div></div>
      {say(P > 3000 ? "That's a short circuit. A real supply would trip, and a real wire would glow. This one is imaginary, so carry on." : `R = ρL/A. Longer is more, thicker is less, and thickness counts twice, since the area goes as the diameter squared.${s.m === "ni" ? " Nichrome resists about 90 times as much as copper. That's why toasters use it." : ""}`)}
    </Lab>
  );
}

/* 4. Bulbs */
const RZ = ({ x, y, v }) => { const p = "l4 -8 l8 16 l8 -16 l8 16 l8 -16 l8 16 l4 -8"; return <g transform={`translate(${x} ${y})${v ? " rotate(90)" : ""}`}><rect x="-24" y="-9" width="48" height="18" fill="#fff" /><path d={`M-24 0 ${p}`} fill="none" stroke={INK} strokeWidth="2.4" /></g>; };
const WIRES = { series: "M40 60H320V200H40Z", parallel: "M40 60H320V200H40Z M140 60V200 M230 60V200", combo: "M40 60H320V200H40Z M210 60V200" };
function Circuit() {
  const [s, set] = useLab("circuit", { k: "combo", V: 9, a: 3, b: 5, c: 10, on: false, closed: 0 });
  const par = (x, y) => (x * y) / (x + y), open = s.k === "combo" && !s.on, Rt = s.k === "series" ? s.a + s.b + s.c : s.k === "parallel" ? 1 / (1 / s.a + 1 / s.b + 1 / s.c) : s.a + (open ? s.b : par(s.b, s.c)), I = s.V / Rt;
  const vb = s.k === "combo" ? s.V - I * s.a : 0, cur = s.k === "series" ? [I, I, I] : s.k === "parallel" ? [s.V / s.a, s.V / s.b, s.V / s.c] : [I, vb / s.b, open ? 0 : vb / s.c], R = [s.a, s.b, s.c], P = cur.map((i, j) => i * i * R[j]), top = P.indexOf(Math.max(...P));
  const at = s.k === "series" ? [[95, 60], [180, 60], [265, 60]] : s.k === "parallel" ? [[140, 130, 1], [230, 130, 1], [320, 130, 1]] : [[125, 60], [210, 130, 1], [320, 130, 1]];
  return (
    <Lab id="circuit" title="Three bulbs" intro="Three bulbs, three ways to connect them. The glow shows each bulb's power. Before you touch anything, guess what will happen." missions={[
      ["In the combination, close the switch. The total resistance goes down and the battery's current goes up.", !!s.closed],
      ["In series, make bulb 1 the brightest.", s.k === "series" && s.a > s.b && s.a > s.c],
      ["In parallel, make bulb 1 the brightest. (It takes the opposite trick.)", s.k === "parallel" && s.a < s.b && s.a < s.c],
      ["In the combination, with the switch closed and a 12 V battery, get exactly 2.00 A.", s.k === "combo" && s.on && s.V === 12 && near(I, 2, 0.001)],
    ]}>
      <Pick label="Connection" value={s.k} on={(k) => set({ k })} options={[["series", "Series"], ["parallel", "Parallel"], ["combo", "Combination"]]} />
      <div className="clab-g"><div>
        <Slider label="Battery" show={`${s.V} V`} value={s.V} min={3} max={24} step={1} on={(V) => set({ V })} />
        {["a", "b", "c"].map((k, i) => <Slider key={k} label={`Bulb ${i + 1}`} show={`${s[k]} Ω`} value={s[k]} min={1} max={20} step={1} on={(v) => set({ [k]: v })} />)}
        {s.k === "combo" && <Go on={() => set((o) => ({ on: !o.on, closed: o.closed || (o.on ? 0 : 1) }))}>{s.on ? "Open the switch" : "Close the switch"}</Go>}
      </div><div>
        <svg viewBox="0 0 360 250" role="img" aria-label={`Circuit with a total resistance of ${fix(Rt)} ohms and ${fix(I)} amps`}>
          <path d={WIRES[s.k]} fill="none" stroke={INK} strokeWidth="2.6" />
          <rect x="24" y="122" width="32" height="16" fill="#fff" /><line x1="20" x2="60" y1="122" y2="122" stroke={INK} strokeWidth="3" /><line x1="30" x2="50" y1="138" y2="138" stroke={INK} strokeWidth="5" />
          {at.map(([x, y, v], i) => <g key={i}><circle cx={x} cy={y} r={27} fill={GOLD} opacity={clamp(P[i] / 14, 0, 0.95)} /><circle cx={x} cy={y} r="27" fill="none" stroke={P[i] > 0.05 ? "#C98F00" : "#C9D3E2"} strokeWidth="1.8" /><g><RZ x={x} y={y} v={v} /></g><T x={v ? x - 32 : x} y={v ? y - 26 : y - 33} s={14} a={v ? "end" : "middle"}>{i + 1}</T></g>)}
          {s.k === "combo" && <g><rect x="256" y="52" width="38" height="16" fill="#fff" /><circle cx="256" cy="60" r="3.5" fill={INK} /><circle cx="294" cy="60" r="3.5" fill={INK} /><line x1="256" y1="60" x2={s.on ? 294 : 288} y2={s.on ? 60 : 38} stroke={RED} strokeWidth="3.4" /></g>}
          <T x={180} y={232} s={14} c={NAVY}>{`total ${fix(Rt)} Ω, battery current ${fix(I)} A`}</T>
        </svg>
      </div></div>
      <Out items={cur.map((i, j) => [`Bulb ${j + 1}`, `${fix(i)} A, ${fix(P[j], 1)} W`])} />
      {say(s.k === "series" ? "One path, so one current. P = I²R favors the larger resistance." : s.k === "parallel" ? "Each bulb has the full battery voltage. P = V²/R favors the smaller resistance." : open ? "Bulb 3 is cut off, so it's just 1 and 2 in series." : `Bulb 1 carries everything. Bulbs 2 and 3 share it. Brightest right now: bulb ${top + 1}.`)}
    </Lab>
  );
}

/* 5. Charged particle in a field */
const PART = { p: ["Proton", 1.67e-27, 1], d: ["Deuteron", 3.34e-27, 1], a: ["Helium nucleus", 6.64e-27, 2], n: ["Antiproton", 1.67e-27, -1] };
function MagField() {
  const [s, set] = useLab("magfield", { k: "p", v: 5, B: 0.3, out: false, shot: null, hist: [], heavy: 0, flip: 0 }), [t, go] = useRun(1, 0.7);
  const [, m, q] = PART[s.k], r = s.B ? (m * s.v * 1e6) / (Math.abs(q) * 1.6e-19 * s.B) : Infinity, up = q > 0 !== s.out, F = Math.abs(q) * 1.6e-19 * s.v * 1e6 * s.B, sh = s.shot, k = 250;
  const fire = () => { const cur = { k: s.k, v: s.v, B: s.B, r, up, out: s.out }; set((o) => ({ shot: cur, hist: [...o.hist, cur].slice(-20), heavy: o.heavy || (o.hist.some((h) => h.v === cur.v && h.B === cur.B && cur.B && ((h.k === "p" && cur.k === "d") || (h.k === "d" && cur.k === "p"))) ? 1 : 0), flip: o.flip || (o.hist.some((h) => h.out === cur.out && h.B && cur.B && h.up !== cur.up) ? 1 : 0) })); go(); };
  let path = "", pos = null; if (sh) { const f = t ?? 1; if (!isFinite(sh.r)) { pos = [40 + 310 * f, 150]; path = `M40 150H${pos[0]}`; } else { const R = sh.r * k, th = Math.PI * f, g = sh.up ? -1 : 1, pts = []; for (let i = 0; i <= 60; i++) { const a = (th * i) / 60; pts.push([40 + R * Math.sin(a), 150 + g * R * (1 - Math.cos(a))]); } path = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(""); pos = pts[60]; } }
  const hit = sh && t === 1 && sh.r * 2 >= 0.38 && sh.r * 2 <= 0.42 && sh.up;
  return (
    <Lab id="magfield" title="Steer a particle" intro="Particles shoot in from the left through a slot. The field bends them into a half circle, and they land on the wall. The gold target is 40 cm above the slot." missions={[
      ["Turn the field off and fire. No field, no turning.", !!sh && !isFinite(sh.r)],
      ["Hit the target.", !!hit || (!!sh && sh.up && sh.r * 2 >= 0.38 && sh.r * 2 <= 0.42)],
      ["Fire a proton and a deuteron (twice as heavy) with the same speed and field, and compare where they land.", !!s.heavy],
      ["Make a particle curve the other way without touching the field.", !!s.flip],
    ]}>
      <Pick label="Particle" value={s.k} on={(p) => set({ k: p })} options={Object.entries(PART).map(([p, v]) => [p, v[0]])} />
      <div className="clab-g"><div>
        <Slider label="Speed" show={`${fix(s.v, 1)} × 10⁶ m/s`} value={s.v} min={1} max={10} step={0.5} on={(v) => set({ v })} />
        <Slider label="Field strength" show={`${fix(s.B)} T`} value={s.B} min={0} max={1} step={0.01} on={(B) => set({ B: +B.toFixed(2) })} />
        <div className="clab-r"><button type="button" aria-pressed={!s.out} onClick={() => set({ out: false })}>Field into the page</button><button type="button" aria-pressed={s.out} onClick={() => set({ out: true })}>Out of the page</button></div>
        <Go on={fire}>Fire</Go>
        <Out items={[["Radius, mv/qB", isFinite(r) ? `${fix(r * 100, 1)} cm` : "straight line"], ["Force", `${sig(F, 2)} N`]]} />
      </div><svg viewBox="0 0 360 300" role="img" aria-label="Path of a charged particle in a magnetic field">
        <rect x="40" y="8" width="312" height="284" fill="#F3F8F4" />{[0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2, 3, 4].map((j) => { const x = 74 + i * 50, y = 36 + j * 57, o = clamp(s.B * 1.2 + (s.B ? 0.15 : 0), 0, 0.85); return <g key={`${i}${j}`} opacity={o} stroke={GREEN} strokeWidth="2" fill="none"><circle cx={x} cy={y} r="7" />{s.out ? <circle cx={x} cy={y} r="1.6" fill={GREEN} /> : <path d={`M${x - 4.5} ${y - 4.5}l9 9M${x - 4.5} ${y + 4.5}l9 -9`} />}</g>; }))}
        <path d="M40 8V140M40 160V292" stroke={INK} strokeWidth="6" /><rect x="35" y="40" width="10" height="20" fill={GOLD} stroke={INK} /><T x={30} y={55} a="end" s={12.5}>40</T><T x={18} y={155} s={12.5}>in</T>
        {path && <path d={path} fill="none" stroke={RED} strokeWidth="3.4" />}{pos && <circle cx={pos[0]} cy={pos[1]} r="7" fill={RED} stroke={INK} strokeWidth="1.6" />}
      </svg></div>
      {say(!sh ? "Set the speed and the field, then fire." : !isFinite(sh.r) ? "Straight as an arrow. A magnetic force needs a field." : hit ? "Bull's-eye. Diameter 40 cm, so the radius had to be 20." : `It landed ${fix(sh.r * 200, 0)} cm ${sh.up ? "above" : "below"} the slot: the diameter, 2r. Its speed never changed.`)}
    </Lab>
  );
}

/* 6. Magnet and coil */
function Induction() {
  const [s, set] = useLab("induction", { N: 100, v: 0.5, n: true, last: null, hist: [], dbl: 0, flip: 0 }), [t, go] = useRun(1, 0.5);
  const a = 0.02, P0 = 2e-4, sg = s.n ? 1 : -1, L = s.last, phi = (x) => P0 / (1 + (x / a) ** 2) ** 1.5, emf = (x, N, v, g) => (g * N * v * P0 * 3 * x) / (a * a) / (1 + (x / a) ** 2) ** 2.5, peak = (N, v) => (N * v * P0 * 0.858) / a;
  const run = (still) => { const c = { N: s.N, v: still ? 0 : s.v, g: sg }; set((o) => ({ last: c, hist: [...o.hist, c].slice(-20), dbl: o.dbl || (o.hist.some((h) => h.N === c.N && c.v && (near(h.v * 2, c.v, 0.01) || near(c.v * 2, h.v, 0.01))) ? 1 : 0), flip: o.flip || (o.hist.some((h) => h.v && c.v && h.g !== c.g) ? 1 : 0) })); go(); };
  const f = L ? t ?? 1 : 0, x = L && !L.v ? 0 : -0.1 + 0.2 * f, mx = 180 + x * 1300, M = L ? Math.max(peak(L.N, L.v), 0.05) : 1, now = L && L.v ? emf(x, L.N, L.v, L.g) : 0;
  return (
    <Lab id="induction" title="Wake up the coil" intro="Push a magnet through a coil and read the voltage. The only thing the coil notices is change." missions={[
      ["Leave the magnet sitting inside the coil. Read the voltage.", !!L && L.v === 0],
      ["Push it through at one speed, then at twice that speed. Compare the peaks.", !!s.dbl],
      ["Turn the magnet around and push it through. Watch the graph flip over.", !!s.flip],
      ["Get a peak of more than 5 V.", !!L && L.v > 0 && peak(L.N, L.v) > 5],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Turns in the coil" show={`${s.N}`} value={s.N} min={50} max={500} step={50} on={(N) => set({ N })} />
        <Slider label="Speed of the magnet" show={`${fix(s.v)} m/s`} value={s.v} min={0.25} max={2} step={0.25} on={(v) => set({ v })} />
        <div className="clab-r"><button type="button" aria-pressed={s.n} onClick={() => set({ n: true })}>North pole first</button><button type="button" aria-pressed={!s.n} onClick={() => set({ n: false })}>South pole first</button></div>
        <div className="clab-r"><button type="button" className="go" onClick={() => run(false)}>Push it through</button><button type="button" onClick={() => run(true)}>Leave it inside</button></div>
        <Out items={[["Voltage now", `${fix(now)} V`], ["Peak", L ? `${fix(L.v ? peak(L.N, L.v) : 0)} V` : "–"]]} />
      </div><div>
        <svg viewBox="0 0 360 120" role="img" aria-label="Bar magnet passing through a coil">
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${160 + i * 10} 18A10 42 0 0 0 ${160 + i * 10} 102`} fill="none" stroke="#C9773B" strokeWidth="4" />)}
          <g transform={`translate(${mx - 37} 46)`}><rect width="37" height="28" fill={s.n ? "#BBD2F0" : "#F2B8AC"} stroke={INK} strokeWidth="1.8" /><rect x="37" width="37" height="28" fill={s.n ? "#F2B8AC" : "#BBD2F0"} stroke={INK} strokeWidth="1.8" /><T x={18} y={20} s={16}>{s.n ? "S" : "N"}</T><T x={56} y={20} s={16}>{s.n ? "N" : "S"}</T></g>
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${160 + i * 10} 18A10 42 0 0 1 ${160 + i * 10} 102`} fill="none" stroke="#E39A5B" strokeWidth="4" />)}
        </svg>
        <svg viewBox="0 0 360 170" role="img" aria-label="Flux and voltage while the magnet passes">
          <line x1="20" x2="345" y1="95" y2="95" stroke={GREY} /><T x={24} y={16} a="start" s={13.5} c={GREEN}>flux through one turn</T><T x={342} y={16} a="end" s={13.5} c={RED}>voltage</T>
          {L && L.v > 0 && f > 0.005 && <><path d={curve((u) => 95 - 53 * L.g * (phi(-0.1 + 0.2 * u) / P0), 0, f, (u) => 24 + 318 * u, (v) => v)} fill="none" stroke={GREEN} strokeWidth="2.6" strokeDasharray="6 4" /><path d={curve((u) => 95 - 53 * (emf(-0.1 + 0.2 * u, L.N, L.v, L.g) / M), 0, f, (u) => 24 + 318 * u, (v) => v)} fill="none" stroke={RED} strokeWidth="3.4" /></>}
          {L && L.v === 0 && <><path d={`M24 42H${24 + 318 * f}`} stroke={GREEN} strokeWidth="2.6" strokeDasharray="6 4" /><path d={`M24 95H${24 + 318 * f}`} stroke={RED} strokeWidth="3.4" /></>}
          <T x={183} y={166} s={13} c={GREY}>time</T>
        </svg>
      </div></div>
      {say(!L ? "Push the magnet through and watch both lines." : !L.v ? "Lots of flux and no voltage at all. Nothing is changing." : "At the center, the flux is greatest and the voltage is zero, because for an instant the flux isn't changing. Going in and coming out have opposite signs: that's Lenz.")}
    </Lab>
  );
}

/* 7. Spectrum */
const BAND = [[3e9, "Radio", "a radio, or an MRI scanner"], [3e11, "Microwave", "a microwave oven or Wi-Fi"], [4.28e14, "Infrared", "a warm stove, or you"], [7.5e14, "Visible light", "your own eyes"], [3e16, "Ultraviolet", "a sunburn"], [3e19, "X-ray", "a dentist's office"], [1e99, "Gamma ray", "a radioactive nucleus"]];
const SIZE = [[1e3, "a small town"], [30, "a building"], [0.8, "a person"], [0.05, "a hand"], [5e-3, "a pea"], [2e-4, "a grain of sand"], [5e-6, "a cell"], [1e-7, "a virus"], [2e-9, "a DNA molecule"], [4e-11, "an atom"], [0, "smaller than an atom"]];
export const hue = (nm) => (nm < 440 ? "#6A3FA8" : nm < 490 ? "#3B6FD1" : nm < 505 ? "#2FA0A8" : nm < 565 ? "#3E9E45" : nm < 590 ? "#D8B400" : nm < 625 ? "#E5822B" : "#CF3E30");
function Spectrum() {
  const [s, set] = useLab("spectrum", { e: 9 });
  const f = 10 ** s.e, lam = 3e8 / f, E = 6.63e-34 * f, eV = E / 1.6e-19, [, name, where] = BAND.find((b) => f < b[0]), size = SIZE.find((z) => lam >= z[0])[1], nm = lam * 1e9, vis = name === "Visible light", per = 330 / (2.2 * 1.22 ** ((s.e - 5) * 1.25)), X = (e) => 15 + ((e - 5) / 16) * 330;
  return (
    <Lab id="spectrum" title="Tune the universe" intro="One dial, from radio to gamma rays. Everything on it is the same thing, at the same speed." missions={[
      ["Find an FM radio station (88 to 108 MHz).", f >= 8.8e7 && f <= 1.08e8],
      ["Find green light (about 520 to 560 nm). It's a very thin slice.", nm >= 518 && nm <= 562],
      ["Find a wave about as long as an atom is wide (0.8 to 1.2 × 10⁻¹⁰ m).", lam >= 0.8e-10 && lam <= 1.2e-10],
      ["Find where one photon first has 10 eV, enough to knock electrons off atoms.", eV >= 9.5 && eV <= 11],
    ]}>
      <Slider label="Frequency" show={`${sig(f)} Hz`} value={s.e} min={5} max={21} step={0.01} on={(e) => set({ e: +e.toFixed(2) })} />
      <svg viewBox="0 0 360 130" role="img" style={WIDE} aria-label={`${name}, wavelength ${sig(lam)} meters`}>
        {[[5, 9.48, "#E3E8EF"], [9.48, 11.48, "#D2DCEA"], [11.48, 14.63, "#F1CDBD"], [14.63, 14.875, GOLD], [14.875, 16.48, "#D9CCF0"], [16.48, 19.48, "#C3D0E4"], [19.48, 21, "#AEBDD4"]].map(([a, b, c]) => <rect key={a} x={X(a)} y="6" width={X(b) - X(a)} height="22" fill={c} />)}
        <path d={`M${X(s.e)} 32l-7 11h14Z`} fill={RED} /><line x1={X(s.e)} x2={X(s.e)} y1="4" y2="32" stroke={RED} strokeWidth="2.6" />
        <path d={Array.from({ length: 661 }, (_, i) => `${i ? "L" : "M"}${15 + i / 2} ${(88 - 26 * Math.sin((2 * Math.PI * (i / 2)) / per)).toFixed(1)}`).join("")} fill="none" stroke={vis ? hue(nm) : NAVY} strokeWidth="2.6" />
      </svg>
      <Out items={[["This is", name], ["Wavelength", nm >= 100 && nm < 2000 ? `${fix(nm, 0)} nm` : `${sig(lam)} m`], ["One photon", `${sig(eV)} eV`], ["Speed", "3 × 10⁸ m/s"]]} />
      {say(`Each wave is about as long as ${size}. You'd meet it from ${where}. ${eV >= 10 ? "One photon can knock an electron off an atom, so keep your distance." : "One photon is too weak to knock electrons off atoms, no matter how many there are."}`)}
    </Lab>
  );
}

/* 8. Refraction */
const MED = { air: ["Air", 1, "#FFFFFF"], water: ["Water", 1.33, "#D7E7F6"], glass: ["Glass", 1.52, "#CFE3E6"], dia: ["Diamond", 2.42, "#E2DCF3"] };
function BendLight() {
  const [s, set] = useLab("bendlight", { a: "air", b: "air", th: 40 });
  const n1 = MED[s.a][1], n2 = MED[s.b][1], q = (n1 / n2) * Math.sin(s.th * D), tir = q > 1, r = tir ? null : Math.asin(q) / D, crit = n1 > n2 ? Math.asin(n2 / n1) / D : null, x = 180, y = 145, P = (a, L) => [x + L * Math.sin(a * D), y - L * Math.cos(a * D)], i = P(-s.th, 128), o = P(s.th, 128), g = tir ? null : P(180 - r, 128);
  return (
    <Lab id="bendlight" title="Bend it" intro="Aim a laser at the surface between two materials. All angles are measured from the dashed line." missions={[
      ["Make light bend toward the normal.", !tir && s.th > 0 && n2 > n1],
      ["Send light from air into water at 60° and read the angle in the water.", s.a === "air" && s.b === "water" && s.th === 60],
      ["Trap light in water. (Air is above it: total internal reflection.)", s.a === "water" && s.b === "air" && tir],
      ["Trap light in glass with *water* on the other side. It's harder.".replaceAll("*", ""), s.a === "glass" && s.b === "water" && tir],
    ]}>
      <div className="clab-g"><div>
        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 6 }}>Light starts in</div><Pick label="Light starts in" value={s.a} on={(a) => set({ a })} options={Object.entries(MED).map(([k, v]) => [k, v[0]])} />
        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 6 }}>and heads into</div><Pick label="Light heads into" value={s.b} on={(b) => set({ b })} options={Object.entries(MED).map(([k, v]) => [k, v[0]])} />
        <Slider label="Angle of incidence" show={`${s.th}°`} value={s.th} min={0} max={85} step={1} on={(th) => set({ th })} />
        <Out items={[["n₁ → n₂", `${fix(n1)} → ${fix(n2)}`], ["Angle after", tir ? "none" : `${fix(r, 1)}°`], ["Critical angle", crit ? `${fix(crit, 1)}°` : "none"]]} />
      </div><svg viewBox="0 0 360 290" role="img" aria-label={tir ? "All of the light reflects" : `Light refracts to ${fix(r, 1)} degrees`}>
        <rect x="6" y="6" width="348" height="139" fill={MED[s.a][2]} /><rect x="6" y="145" width="348" height="139" fill={MED[s.b][2]} /><line x1="6" x2="354" y1="145" y2="145" stroke={INK} strokeWidth="2" /><line x1="180" x2="180" y1="12" y2="278" stroke={GREY} strokeDasharray="6 5" strokeWidth="1.8" />
        {(tir || n1 !== n2) && <Arrow x={x} y={y} dx={o[0] - x} dy={o[1] - y} c={tir ? RED : "#E2A59C"} w={tir ? 5 : 2.6} />}
        <Arrow x={i[0]} y={i[1]} dx={x - i[0]} dy={y - i[1]} c={RED} w={5} />{g && <Arrow x={x} y={y} dx={g[0] - x} dy={g[1] - y} c={RED} w={5} />}
        <T x={14} y={26} a="start">{MED[s.a][0]}</T><T x={14} y={276} a="start">{MED[s.b][0]}</T>
      </svg></div>
      {say(n1 === n2 ? "Same index on both sides, so the light doesn't notice any surface." : tir ? `Past the critical angle of ${fix(crit, 1)}°. No light gets out at all.` : s.th === 0 ? "Straight along the normal: it changes speed, but not direction." : n2 > n1 ? "Into a slower material: it bends toward the normal." : `Into a faster material: it bends away from the normal. Beyond ${fix(crit, 1)}°, it can't get out.`)}
    </Lab>
  );
}

/* 9. Thin lens */
function LensLab() {
  const [s, set] = useLab("lens", { conv: true, F: 10, p: 30 });
  const f = s.conv ? s.F : -s.F, inf = s.p === f, q = inf ? Infinity : 1 / (1 / f - 1 / s.p), M = -q / s.p, k = 2.75, x = 185, y = 125, h = 34, X = (v) => x + v * k, ox = X(-s.p), hi = M * h, ix = X(q), real = q > 0, vis = !inf && Math.abs(ix) < 5000;
  const far = (x1, y1, x2, y2) => { const m = (y2 - y1) / (x2 - x1); return [365, y1 + m * (365 - x1)]; }, a = far(x, y - h, X(f), y), b = far(ox, y - h, x, y);
  const A = s.conv ? a : [365, y - h - (h / (s.F * k)) * (365 - x)];
  return (
    <Lab id="lens" title="Move the candle" intro="Slide the object toward the lens and watch the image. Red goes in parallel, and orange goes straight through the center." missions={[
      ["Make a real image exactly the same size as the object.", !inf && near(M, -1, 0.005)],
      ["Make a magnifying glass: upright, and at least twice as large.", !inf && s.conv && M >= 2],
      ["Find the spot where there's no image at all.", inf],
      ["With the diverging lens, make an image exactly one-fourth as tall.", !s.conv && near(M, 0.25, 0.002)],
    ]}>
      <div className="clab-r"><button type="button" aria-pressed={s.conv} onClick={() => set({ conv: true })}>Converging</button><button type="button" aria-pressed={!s.conv} onClick={() => set({ conv: false })}>Diverging</button></div>
      <div className="clab-g"><div>
        <Slider label="Object's distance, p" show={`${s.p} cm`} value={s.p} min={2} max={60} step={1} on={(p) => set({ p })} />
        <Slider label="Focal length, f" show={`${s.conv ? "+" : "−"}${s.F} cm`} value={s.F} min={5} max={20} step={1} on={(F) => set({ F })} />
      </div><Out items={[["Image at q", inf ? "nowhere" : `${fix(q, 1)} cm`], ["Magnification", inf ? "–" : fix(M)], ["The image is", inf ? "–" : real ? "real, inverted" : "virtual, upright"]]} /></div>
      <svg viewBox="0 0 370 250" role="img" aria-label="Ray diagram for a thin lens" style={{ ...WIDE, overflow: "hidden" }}>
        <line x1="5" x2="365" y1={y} y2={y} stroke={GREY} strokeWidth="1.6" />
        {s.conv ? <path d={`M${x} 28Q${x + 20} ${y} ${x} 222Q${x - 20} ${y} ${x} 28Z`} fill="#D7E7F6" stroke={BLUE} strokeWidth="2" /> : <path d={`M${x - 11} 28H${x + 11}Q${x - 3} ${y} ${x + 11} 222H${x - 11}Q${x + 3} ${y} ${x - 11} 28Z`} fill="#D7E7F6" stroke={BLUE} strokeWidth="2" />}
        {[-1, 1].map((g) => <g key={g}><circle cx={X(g * s.F)} cy={y} r="4" fill={INK} /><T x={X(g * s.F)} y={y + 20} s={13}>f</T></g>)}
        <path d={`M${ox} ${y - h}H${x}L${A[0]} ${A[1]}`} fill="none" stroke={RED} strokeWidth="2.6" /><path d={`M${ox} ${y - h}L${b[0]} ${b[1]}`} fill="none" stroke="#D98324" strokeWidth="2.6" />
        {vis && !real && <><path d={`M${x} ${y - h}L${ix} ${y - hi}`} stroke={RED} strokeWidth="1.6" strokeDasharray="5 5" /><path d={`M${ox} ${y - h}L${ix} ${y - hi}`} stroke="#D98324" strokeWidth="1.6" strokeDasharray="5 5" /></>}
        <Arrow x={ox} y={y} dx={0} dy={-h} c={INK} w={5} />{vis && <Arrow x={ix} y={y} dx={0} dy={-hi} c={GREEN} w={5} />}
        <T x={8} y={18} a="start" s={13.5}>object</T><T x={362} y={18} a="end" s={13.5} c={GREEN}>image{vis && (ix > 360 || ix < 5) ? " (off the page)" : ""}</T>
      </svg>
      {say(inf ? "The rays leave parallel and never meet. That's how a searchlight works." : !s.conv ? "A diverging lens always gives a virtual, upright, smaller image. Slide it all you like." : real ? (Math.abs(M) > 1.005 ? "Between f and 2f: real, inverted, enlarged. A projector." : Math.abs(M) < 0.995 ? "Beyond 2f: real, inverted, reduced. A camera, or your eye." : "Exactly 2f: same size, on the other side, upside down.") : "Closer than f: virtual, upright, enlarged. A magnifying glass.")}
    </Lab>
  );
}

/* 10. Slits */
function Slits() {
  const [s, set] = useLab("slits", { two: true, nm: 650, d: 0.25, L: 2 });
  const sp = (s.nm * 1e-9 * s.L) / (s.d * 1e-3) * 1000, c = hue(s.nm), I = (mm) => { const u = (Math.PI * mm) / sp; if (s.two) return Math.cos(u) ** 2 * Math.exp(-((mm / 55) ** 2)); return Math.abs(u) < 1e-6 ? 1 : (Math.sin(u) / u) ** 2; }, X = (v) => 15 + ((v + 40) / 80) * 330;
  return (
    <Lab id="slits" title="Light plus light makes dark" intro="Shine a laser through two slits, or one, and look at a screen 8 cm wide." missions={[
      ["With two slits, get the bright fringes 10 mm apart.", s.two && near(sp, 10, 0.12)],
      ["Pack two-slit fringes less than 2 mm apart.", s.two && sp < 2],
      ["With one slit, make the central band more than 40 mm wide. (Should the slit be wide or narrow?)", !s.two && 2 * sp > 40],
      ["Use violet light (under 440 nm), and still get two-slit fringes more than 15 mm apart.", s.two && s.nm < 440 && sp > 15],
    ]}>
      <div className="clab-r"><button type="button" aria-pressed={s.two} onClick={() => set({ two: true })}>Two slits</button><button type="button" aria-pressed={!s.two} onClick={() => set({ two: false })}>One slit</button></div>
      <svg viewBox="0 0 360 180" role="img" style={WIDE} aria-label="Pattern on the screen and its brightness graph">
        <rect x="15" y="8" width="330" height="52" fill="#0B0F16" />{Array.from({ length: 330 }, (_, i) => { const v = I(-40 + ((i + 0.5) * 80) / 330); return v > 0.012 ? <rect key={i} x={15 + i} y="8" width="1.4" height="52" fill={c} opacity={Math.min(1, s.two ? v : v ** 0.6)} /> : null; })}
        <path d={curve(I, -40, 40, X, (v) => 150 - 78 * v, 660)} fill="none" stroke={c} strokeWidth="2.4" /><line x1="15" x2="345" y1="150" y2="150" stroke={INK} />
        {[-40, -20, 0, 20, 40].map((v) => <T key={v} x={clamp(X(v), 26, 336)} y={168} s={12.5} c={GREY}>{fix(v, 0)}</T>)}
      </svg>
      <div className="clab-g"><div>
        <Slider label="Wavelength" show={`${s.nm} nm`} value={s.nm} min={400} max={700} step={5} on={(nm) => set({ nm })} />
        <Slider label={s.two ? "Distance between the slits" : "Width of the slit"} show={`${fix(s.d)} mm`} value={s.d} min={0.05} max={0.5} step={0.01} on={(d) => set({ d: +d.toFixed(2) })} />
        <Slider label="Distance to the screen" show={`${fix(s.L, 1)} m`} value={s.L} min={1} max={3} step={0.1} on={(L) => set({ L: +L.toFixed(1) })} />
      </div><div>
        <Out items={[[s.two ? "Fringe spacing" : "Central band", `${fix(s.two ? sp : 2 * sp, 1)} mm`]]} />
        {say(s.two ? "Bright fringes are λL/d apart. Longer waves spread more. Slits farther apart spread less." : "The dark spots are at λL/a on each side, so a narrower slit makes a wider band. Squeeze a wave and it spreads.")}
      </div></div>
    </Lab>
  );
}

export const LABS = { charges: Charges, capacitor: Capacitor, wire: Wire, circuit: Circuit, magfield: MagField, induction: Induction, spectrum: Spectrum, bendlight: BendLight, lens: LensLab, slits: Slits };
