// Interactive labs for CHEM 116, one for each unit. Constants match the unit text.
import React, { useEffect, useRef } from "react";
import { Lab, Slider, Pick, Out, Plot, curve, useLab, sig, fix, sup } from "./kit";

const NAVY = "#002855", GOLD = "#EAAA00", RED = "#C0392B", GREEN = "#2C7A3F", BLUE = "#2F6FC4";
const say = (t) => <div className="clab-say" aria-live="polite">{t}</div>;

/* 1. Salt on the road */
const SOL = { sugar: ["sugar", 342.3, 1], salt: ["NaCl", 58.44, 2], cacl2: ["CaCl₂", 110.98, 3] };
function Colligative() {
  const [s, set] = useLab("colligative", { k: "sugar", g: 50 });
  const [n, M, i] = SOL[s.k], m = s.g / M, f = -1.86 * i * m, b = 100 + 0.512 * i * m;
  const Y = (t) => 246 - ((t + 30) / 140) * 226;
  return (
    <Lab id="colligative" title="Salt the road" intro="Stir a solute into 1.00 kg of water and watch both ends of the thermometer. Ideal van 't Hoff factors are used." missions={[
      ["Lower the freezing point to −10 °C or below using NaCl.", s.k === "salt" && f <= -10],
      ["Do the same with CaCl₂, using fewer than 210 g.", s.k === "cacl2" && f <= -10 && s.g < 210],
      ["Find an amount of sugar that lowers the freezing point by less than 1 °C, even though you added at least 150 g.", s.k === "sugar" && s.g >= 150 && f > -1],
    ]}>
      <Pick label="Solute" value={s.k} on={(k) => set({ k })} options={Object.entries(SOL).map(([k, v]) => [k, k === "sugar" ? "Sugar" : v[0]])} />
      <div className="clab-g">
        <div>
          <Slider label={`Mass of ${n}`} show={`${s.g} g`} value={s.g} min={0} max={350} step={5} on={(g) => set({ g })} />
          <Out items={[["Molality", `${fix(m)} m`], ["Particles, i", i], ["Freezes at", `${fix(f)} °C`], ["Boils at", `${fix(b)} °C`]]} />
          {say(s.g === 0 ? "Pure water: 0 °C and 100 °C." : `${fix(m)} mol of ${n} makes ${fix(i * m)} mol of particles. Freezing falls by 1.86 × ${fix(i * m)}. Boiling rises by only 0.512 × ${fix(i * m)}.`)}
        </div>
        <svg viewBox="0 0 360 266" role="img" aria-label={`Liquid from ${fix(f)} to ${fix(b)} degrees Celsius`}>
          <rect x="120" y="20" width="60" height="226" rx="12" fill="#F6E3D7" /><rect x="120" y={Y(f)} width="60" height={246 - Y(f)} fill="#DCE9F8" /><rect x="120" y={Y(b)} width="60" height={Y(f) - Y(b)} fill="#7DB3EE" />
          <text x="150" y={Y(50)} textAnchor="middle" fontSize="15" fontWeight="800" fill={NAVY}>liquid</text>
          {[0, 100].map((t) => <g key={t}><line x1="62" x2="120" y1={Y(t)} y2={Y(t)} stroke="#7a8797" strokeDasharray="4 3" /><text x="56" y={Y(t) + 5} textAnchor="end" fontSize="14" fill="#4d5b6c">{t} °C</text></g>)}
          <line x1="120" x2="196" y1={Y(f)} y2={Y(f)} stroke={RED} strokeWidth="3" /><text x="202" y={Y(f) + 5} fontSize="15" fontWeight="800" fill={RED}>freezes {fix(f, 1)}</text>
          <line x1="120" x2="196" y1={Y(b)} y2={Y(b)} stroke={RED} strokeWidth="3" /><text x="202" y={Y(b) + 5} fontSize="15" fontWeight="800" fill={RED}>boils {fix(b, 1)}</text>
        </svg>
      </div>
    </Lab>
  );
}

/* 2. Which plot is straight? */
const concAt = (n, k, a, t) => (n === 0 ? Math.max(0, a - k * t) : n === 1 ? a * Math.exp(-k * t) : a / (1 + k * a * t));
const halfOf = (n, k, a) => (n === 0 ? a / (2 * k) : n === 1 ? Math.LN2 / k : 1 / (k * a));
function Order() {
  const [s, set] = useLab("order", { n: 1, k: 0.05, a: 1, seen: {} });
  const c = (t) => concAt(s.n, s.k, s.a, t), h = halfOf(s.n, s.k, s.a), tick = [0, 10, 20, 30, 40];
  const put = (p) => set((o) => { const seen = { ...o.seen }; [o, { ...o, ...p }].forEach((q) => { const key = `${q.n}|${q.k}`; seen[key] = { ...(seen[key] || {}), [q.a]: +halfOf(q.n, q.k, q.a).toFixed(4) }; }); return { ...p, seen }; });
  const pair = (n, test) => Object.entries(s.seen).some(([k, v]) => k[0] === String(n) && Object.entries(v).some(([a, r]) => v[2 * a] && test(v[2 * a] / r)));
  const P = ({ f, y, yt, title, n, yl }) => (
    <Plot w={300} h={225} x={[0, 40]} y={y} xt={tick} yt={yt} xl="time (s)" yl={yl} title={title}>{(X, Y) => <path d={curve((t) => { const v = f(c(t)); return v < y[0] || v > y[1] ? NaN : v; }, 0, 40, X, Y)} fill="none" stroke={s.n === n ? GREEN : BLUE} strokeWidth={s.n === n ? 4.5 : 3} />}</Plot>
  );
  return (
    <Lab id="order" title="Which plot is straight?" intro="The same reaction drawn three ways. Change its order and see which line straightens out. The straight one turns green." missions={[
      ["Make the 1/[A] plot the straight one.", s.n === 2],
      ["In a first-order reaction, set [A]₀ to 1.0 and then to 2.0 without touching k. The half-life doesn't move.", pair(1, (r) => Math.abs(r - 1) < 0.01)],
      ["Do the same in a zero-order reaction. This time the half-life doubles.", pair(0, (r) => Math.abs(r - 2) < 0.01)],
    ]}>
      <Pick label="Order" value={s.n} on={(n) => put({ n })} options={[[0, "Zero order"], [1, "First order"], [2, "Second order"]]} />
      <div className="clab-g">
        <Slider label="Rate constant, k" show={`${s.k.toFixed(2)} ${["M/s", "s⁻¹", "M⁻¹s⁻¹"][s.n]}`} value={s.k} min={0.02} max={0.15} step={0.01} on={(k) => put({ k })} />
        <Slider label="Starting [A]" show={`${s.a.toFixed(1)} M`} value={s.a} min={0.5} max={2} step={0.1} on={(a) => put({ a: +a.toFixed(1) })} />
      </div>
      <Out items={[["Half-life", `${fix(h, 1)} s`], ["Half-life formula", ["[A]₀ ÷ 2k", "0.693 ÷ k", "1 ÷ k[A]₀"][s.n]], ["Left at 20 s", `${fix(c(20))} M`]]} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(215px,1fr))", gap: 10, marginBottom: 12 }}>
        {P({ f: (v) => v, y: [0, 2], yt: [0, 1, 2], title: "[A]", n: 0, yl: "[A] (M)" })}
        {P({ f: (v) => (v > 0 ? Math.log(v) : NaN), y: [-6, 1], yt: [-6, -4, -2, 0], title: "ln [A]", n: 1, yl: "ln [A]" })}
        {P({ f: (v) => (v > 0 ? 1 / v : NaN), y: [0, 10], yt: [0, 5, 10], title: "1/[A]", n: 2, yl: "1/[A] (1/M)" })}
      </div>
    </Lab>
  );
}

/* 3. Over the hill */
function Arrhenius() {
  const [s, set] = useLab("arrhenius", { T: 300, E: 10, cat: false });
  const Ea = s.cat ? s.E - 4 : s.E, RT = (T) => (8.314 * T) / 1000;
  const f = (T) => (e) => (2 / Math.sqrt(Math.PI)) * Math.sqrt(e) * RT(T) ** -1.5 * Math.exp(-e / RT(T));
  const frac = (T, E) => Math.exp(-E / RT(T)), rel = frac(s.T, Ea) / frac(300, 10);
  return (
    <Lab id="arrhenius" title="Over the hill" intro="The curve shows how the molecules share out their energy. Only the shaded ones can get over the barrier. (Real barriers are often 50 kJ/mol or more, which would make the shaded slice too thin to see.)" missions={[
      ["Reach at least 4 times the starting rate by heating only (barrier 10, no catalyst).", s.E === 10 && !s.cat && rel >= 4],
      ["Beat that at 300 K with a catalyst.", s.T === 300 && s.cat && rel >= 4],
      ["Slow the reaction to less than a tenth of the starting rate.", rel < 0.1],
    ]}>
      <div className="clab-g">
        <div>
          <Slider label="Temperature" show={`${s.T} K`} value={s.T} min={250} max={600} step={10} on={(T) => set({ T })} />
          <Slider label="Activation energy" show={`${s.E} kJ/mol`} value={s.E} min={5} max={20} step={1} on={(E) => set({ E })} />
          <Pick label="Catalyst" value={s.cat} on={(cat) => set({ cat })} options={[[false, "No catalyst"], [true, "Add catalyst"]]} />
          <Out items={[["Barrier now", `${Ea} kJ/mol`], ["e^(−Ea/RT)", sig(frac(s.T, Ea), 2)], ["Rate vs. start", `${sig(rel, 2)}×`]]} />
          {say(s.cat ? "The catalyst doesn't change the curve at all. It moves the barrier, so more molecules already qualify." : s.T > 300 ? "Heating stretches the curve to the right. The average moves a little, and the shaded tail grows a lot." : "Try heating it, then cool it and add the catalyst. Two different ways to get more molecules past the line.")}
        </div>
        <Plot x={[0, 30]} y={[0, 0.25]} xt={[0, 10, 20, 30]} yt={[0, 0.1, 0.2]} fy={() => ""} xl="energy (kJ/mol)" yl="number of molecules">{(X, Y) => <>
          <path d={`M${X(Ea)} ${Y(0)}${curve(f(s.T), Ea, 30, X, Y).replace("M", "L")}L${X(30)} ${Y(0)}Z`} fill={GOLD} opacity=".75" />
          {s.T !== 300 && <path d={curve(f(300), 0, 30, X, Y)} fill="none" stroke="#9AA8BA" strokeWidth="2" strokeDasharray="5 4" />}
          <path d={curve(f(s.T), 0, 30, X, Y)} fill="none" stroke={BLUE} strokeWidth="3.5" />
          <line x1={X(Ea)} x2={X(Ea)} y1={Y(0)} y2={Y(0.2)} stroke={RED} strokeWidth="3" /><text x={X(Ea) + 5} y={Y(0.19)} fontSize="14" fontWeight="800" fill={RED}>barrier</text>
          {s.T !== 300 && <text x={X(8)} y={Y(0.225)} fontSize="13" fill="#6b7787" fontWeight="700">dashed: 300 K</text>}
        </>}</Plot>
      </div>
    </Lab>
  );
}

/* 4. Predict the shift: N2O4 <-> 2 NO2 */
const KN = (T) => 4.6e-3 * Math.exp((-57200 / 8.314) * (1 / T - 1 / 298));
const settle = ([a, b], V, T) => { // moles of N2O4 and NO2 at equilibrium
  const K = KN(T); let lo = -b / 2, hi = a;
  for (let i = 0; i < 80; i++) { const x = (lo + hi) / 2, q = ((b + 2 * x) / V) ** 2 / ((a - x) / V); if (q < K) lo = x; else hi = x; }
  const x = (lo + hi) / 2; return [a - x, b + 2 * x];
};
const EQ0 = (() => ({ n: settle([0.1, 0], 1, 298), V: 1, T: 298, wait: false, msg: "", streak: 0, best: 0, pick: null }))();
function Equilibrium() {
  const [s, set] = useLab("equilibrium", EQ0);
  const raf = useRef(0); useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const [a, b] = s.n, Q = (b / s.V) ** 2 / (a / s.V), K = KN(s.T);
  const act = (label, p) => set({ ...p, wait: true, msg: label, pick: null });
  const guess = (g) => {
    const from = s.n, to = settle(from, s.V, s.T), truth = to[1] > from[1] ? "right" : "left", ok = g === truth, t0 = performance.now(), streak = ok ? s.streak + 1 : 0;
    const why = truth === "right" ? "Q was below K, so it had to make more NO₂." : "Q was above K, so it had to go back to N₂O₄.";
    set({ wait: false, pick: "run", streak, best: Math.max(s.best, streak), msg: `${ok ? "Right." : "Not this time."} ${why}` });
    const step = (t) => { const u = Math.min(1, (t - t0) / 1400), e = 1 - (1 - u) ** 3; set({ n: [0, 1].map((i) => from[i] + (to[i] - from[i]) * e), pick: u < 1 ? "run" : null }); if (u < 1) raf.current = requestAnimationFrame(step); };
    raf.current = requestAnimationFrame(step);
  };
  const busy = s.wait || s.pick === "run", tint = Math.min(0.9, (b / s.V) * 11), hgt = 60 + 100 * Math.min(1, s.V / 2);
  const pos = (v) => Math.max(8, Math.min(352, 180 + 80 * Math.log10(v / K)));
  return (
    <Lab id="equilibrium" title="Bully an equilibrium" intro="N₂O₄(g) ⇌ 2 NO₂(g). The left side is colorless, the right side is brown, and going right absorbs heat. Disturb it, predict which way it will shift, and see." missions={[
      ["Predict three shifts in a row.", s.best >= 3],
      ["Change something that changes K itself.", Math.abs(s.T - 298) > 1],
      ["Make the gas darker by changing nothing but the temperature. Hotter or cooler?", s.T > 298 && !s.wait && s.pick !== "run"],
    ]}>
      <div className="clab-g">
        <div>
          <div className="clab-r">
            <button type="button" disabled={busy} onClick={() => act("You added NO₂. Which way now?", { n: [a, b + 0.03] })}>Add NO₂</button>
            <button type="button" disabled={busy} onClick={() => act("You added N₂O₄. Which way now?", { n: [a + 0.05, b] })}>Add N₂O₄</button>
            <button type="button" disabled={busy || b < 0.004} onClick={() => act("You removed half of the NO₂. Which way now?", { n: [a, b / 2] })}>Remove NO₂</button>
            <button type="button" disabled={busy || s.V <= 0.25} onClick={() => act("You halved the volume. Every concentration doubled. Which way now?", { V: s.V / 2 })}>Halve volume</button>
            <button type="button" disabled={busy || s.V >= 2} onClick={() => act("You doubled the volume. Every concentration was halved. Which way now?", { V: s.V * 2 })}>Double volume</button>
            <button type="button" disabled={busy || s.T >= 358} onClick={() => act("You heated it. K changed, and Q hasn't yet. Which way now?", { T: s.T + 20 })}>Heat 20 K</button>
            <button type="button" disabled={busy || s.T <= 278} onClick={() => act("You cooled it. K changed, and Q hasn't yet. Which way now?", { T: s.T - 20 })}>Cool 20 K</button>
            <button type="button" disabled={s.pick === "run"} onClick={() => set({ ...EQ0, best: s.best, streak: s.streak })}>Start over</button>
          </div>
          {say(s.msg || "It's at equilibrium. Pick a way to upset it.")}
          {s.wait && <div className="clab-r"><button type="button" className="go" onClick={() => guess("left")}>← toward N₂O₄</button><button type="button" className="go" onClick={() => guess("right")}>toward NO₂ →</button></div>}
          <Out items={[["[N₂O₄]", `${sig(a / s.V)} M`], ["[NO₂]", `${sig(b / s.V)} M`], ["Q", sig(Q, 2)], ["K", `${sig(K, 2)}`], ["Temperature", `${s.T} K`], ["In a row", s.streak]]} />
        </div>
        <svg viewBox="0 0 360 290" role="img" aria-label={`Q is ${sig(Q, 2)} and K is ${sig(K, 2)}`}>
          <rect x="100" y={190 - hgt} width="160" height={hgt} fill="#F1F4F8" /><rect x="100" y={190 - hgt} width="160" height={hgt} fill="#9A4A14" opacity={tint} />
          <path d="M100 22V190H260V22" fill="none" stroke="#1d2733" strokeWidth="4" /><rect x="100" y={180 - hgt} width="160" height="10" fill="#7a8797" /><rect x="172" y="8" width="16" height={Math.max(2, 172 - hgt)} fill="#A9B4C2" />
          <line x1="8" x2="352" y1="240" y2="240" stroke="#C9D3E2" strokeWidth="10" strokeLinecap="round" />
          <line x1="180" x2="180" y1="226" y2="254" stroke={GREEN} strokeWidth="4" /><text x="180" y="274" textAnchor="middle" fontSize="15" fontWeight="800" fill={GREEN}>K</text>
          <circle cx={pos(Q)} cy="240" r="10" fill={GOLD} stroke="#1d2733" strokeWidth="2" /><text x={pos(Q)} y="222" textAnchor="middle" fontSize="15" fontWeight="800">Q</text>
          <text x="8" y="274" fontSize="13" fill="#4d5b6c">Q small: go right</text><text x="352" y="274" textAnchor="end" fontSize="13" fill="#4d5b6c">Q big: go left</text>
        </svg>
      </div>
    </Lab>
  );
}

/* 5. Strong or concentrated? */
const ACID = [["hcl", "HCl (strong)", Infinity], ["hf", "HF", 6.4e-4], ["ac", "Acetic acid", 1.8e-5], ["hclo", "HClO", 2.9e-8]];
const hOf = (Ka, c) => (Ka === Infinity ? c : (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * c)) / 2);
function Acid() {
  const [s, set] = useLab("acid", { k: "ac", l: -1 });
  const [, name, Ka] = ACID.find((a) => a[0] === s.k), c = 10 ** s.l, h = hOf(Ka, c), pH = -Math.log10(h), pc = (100 * h) / c, on = Math.round(pc);
  return (
    <Lab id="acid" title="Strong or just concentrated?" intro="Each square is one acid molecule out of a hundred. Red ones have let go of their H⁺. Strength is how red it gets. Concentration is how many molecules you poured in." missions={[
      ["Make a solution of a weak acid that has a lower pH than 0.0010 M HCl.", Ka !== Infinity && pH < 3],
      ["Get acetic acid to ionize more than 10%. (Which way do you go, more or less concentrated?)", s.k === "ac" && pc > 10],
      ["Give HF and HCl the same concentration of 1.0 M and compare. Finish on HF.", s.k === "hf" && s.l === 0],
    ]}>
      <Pick label="Acid" value={s.k} on={(k) => set({ k })} options={ACID.map((a) => [a[0], a[1]])} />
      <div className="clab-g">
        <div>
          <Slider label="Concentration" show={`${sig(c, 2)} M`} value={s.l} min={-4} max={0} step={0.1} on={(l) => set({ l: +l.toFixed(1) })} />
          <Out items={[["pH", fix(pH)], ["[H₃O⁺]", `${sig(h, 2)} M`], ["Percent ionized", `${pc >= 99.95 ? "100" : sig(pc, 2)}%`]]} />
          {say(Ka === Infinity ? "A strong acid is completely ionized at any concentration. Dilute it tenfold and the pH goes up by exactly 1." : `Dilute ${name.replace("Acetic", "acetic")} and the pH rises, but the percentage ionized rises too. The equilibrium has more particles on the right, and dilution favors that side.`)}
        </div>
        <svg viewBox="0 0 360 262" role="img" aria-label={`${on} of 100 molecules ionized, pH ${fix(pH)}`}>
          {Array.from({ length: 100 }, (_, i) => <rect key={i} x={10 + (i % 20) * 17} y={8 + Math.floor(i / 20) * 24} width="13" height="19" rx="3" fill={(i * 37) % 100 < on ? RED : "#C7D6EA"} />)}
          <text x="10" y="150" fontSize="14.5" fontWeight="700" fill="#4d5b6c">{on === 0 ? "Fewer than 1 in 100 ionized" : `About ${on} in 100 ionized`}</text>
          <defs><linearGradient id="clab-ph"><stop offset="0" stopColor="#C0392B" /><stop offset=".5" stopColor="#E8B23A" /><stop offset="1" stopColor="#5BA66B" /></linearGradient></defs>
          <rect x="10" y="194" width="340" height="16" rx="8" fill="url(#clab-ph)" />{[0, 1, 2, 3, 4, 5, 6, 7].map((p) => <text key={p} x={16 + p * 46.8} y="232" textAnchor="middle" fontSize="14" fill="#4d5b6c">{p}</text>)}
          <path d={`M${16 + Math.min(7, Math.max(0, pH)) * 46.8} 194l-9 -15h18z`} fill="#1d2733" /><text x="180" y="255" textAnchor="middle" fontSize="14" fontWeight="800">pH</text>
        </svg>
      </div>
    </Lab>
  );
}

/* 6. Titration */
const TIT = {
  strong: { n: "HCl with NaOH", pKa: null, t: "NaOH" }, acetic: { n: "Acetic acid with NaOH", pKa: 4.745, t: "NaOH" }, nh3: { n: "NH₃ with HCl", pKa: 9.255, t: "HCl", base: true },
};
const IND = { meo: ["Methyl orange", 3.1, 4.4, "#E5533D", "#F2C230"], btb: ["Bromothymol blue", 6.0, 7.6, "#F2D230", "#2F6FC4"], phph: ["Phenolphthalein", 8.3, 10.0, "#F7F9FC", "#E0439A"] };
function pHat(k, c, v, Va = 25, Ct = 0.1) {
  const { pKa, base } = TIT[k], tot = (c * Va) / (Va + v), x = (Ct * v) / (Va + v), Ka = pKa == null ? null : 10 ** -pKa;
  let lo = 0, hi = 14; // charge balance, solved by halving
  for (let i = 0; i < 60; i++) {
    const p = (lo + hi) / 2, h = 10 ** -p, oh = 1e-14 / h;
    const bal = pKa == null ? h + x - oh - tot : base ? h + (tot * h) / (h + Ka) - oh - x : h + x - oh - (tot * Ka) / (h + Ka);
    if (bal > 0) lo = p; else hi = p;
  }
  return (lo + hi) / 2;
}
const mix = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
function Titration() {
  const [s, set] = useLab("titration", { k: "acetic", c: 0.1, v: 0, i: "phph" });
  const T = TIT[s.k], veq = (s.c * 25) / 0.1, pH = pHat(s.k, s.c, s.v), I = IND[s.i], u = Math.max(0, Math.min(1, (pH - I[1]) / (I[2] - I[1])));
  const at = Math.abs(s.v - veq) < 0.05, half = T.pKa != null && Math.abs(s.v - veq / 2) < 0.05, pEq = pHat(s.k, s.c, veq);
  const good = Math.abs(pHat(s.k, s.c, veq - 0.2) - pEq) > 0 && [I[1], I[2]].some((p) => { const a = pHat(s.k, s.c, veq - 0.3), b = pHat(s.k, s.c, veq + 0.3); return p > Math.min(a, b) && p < Math.max(a, b); });
  const words = at ? `Equivalence. The moles match exactly, and the pH is ${fix(pEq)}. ${s.k === "strong" ? "Only water and a neutral salt are left." : T.base ? "What's left is NH₄⁺, a weak acid, so it's below 7." : "What's left is acetate, a weak base, so it's above 7."}`
    : half ? `Halfway. Weak acid and conjugate base are equal, so pH = pKa = ${fix(T.pKa)}. You can read Ka off a graph.`
    : s.v < 0.05 ? `Just the ${T.base ? "base" : "acid"}. Start adding ${T.t}.` : s.v > veq ? `Past equivalence. Extra ${T.t} is in charge of the pH now.`
    : T.pKa != null && s.v > veq * 0.1 && s.v < veq * 0.9 ? "Buffer region. You keep adding, and the pH hardly moves. The weak pair is soaking it up." : T.pKa == null ? "Strong acid is still in excess, and the curve stays flat. Watch what happens near equivalence." : "Outside the buffer region, the pH changes quickly.";
  return (
    <Lab id="titration" title="Run a titration" intro="25.0 mL in the flask, and a 0.100 M titrant in the buret. Drag the volume and watch the curve, the flask and the story." missions={[
      ["With acetic acid, stop exactly at the point where pH = pKa.", s.k === "acetic" && half],
      ["Land exactly on an equivalence point.", at],
      ["Titrate NH₃ and choose an indicator that changes at its equivalence point.", s.k === "nh3" && good && at],
    ]}>
      <Pick label="Titration" value={s.k} on={(k) => set({ k })} options={Object.entries(TIT).map(([k, v]) => [k, v.n])} />
      <div className="clab-g">
        <div>
          <Slider label={`${T.t} added`} show={`${fix(s.v, 1)} mL`} value={s.v} min={0} max={50} step={0.1} on={(v) => set({ v: +v.toFixed(1) })} />
          <div className="clab-r"><button type="button" onClick={() => set({ v: Math.max(0, +(s.v - 0.1).toFixed(1)) })}>− 0.1 mL</button><button type="button" onClick={() => set({ v: Math.min(50, +(s.v + 0.1).toFixed(1)) })}>+ 0.1 mL</button></div>
          <Slider label="Concentration in the flask" show={`${s.c.toFixed(3)} M`} value={s.c} min={0.04} max={0.16} step={0.01} on={(c) => set({ c: +c.toFixed(2) })} />
          <Pick label="Indicator" value={s.i} on={(i) => set({ i })} options={Object.entries(IND).map(([k, v]) => [k, v[0]])} />
          <Out items={[["pH", fix(pH)], ["Equivalence at", `${fix(veq, 1)} mL`]]} />
          {say(words)}
        </div>
        <div>
          <Plot x={[0, 50]} y={[0, 14]} xt={[0, 10, 20, 30, 40, 50]} yt={[0, 2, 4, 6, 8, 10, 12, 14]} xl={`mL of ${T.t} added`} yl="pH" h={320}>{(X, Y) => <>
            <rect x={X(0)} width={X(50) - X(0)} y={Y(I[2])} height={Y(I[1]) - Y(I[2])} fill={s.i === "phph" ? I[4] : I[3]} opacity=".2" /><text x={T.base ? X(49) : X(1)} textAnchor={T.base ? "end" : "start"} y={Y(I[2]) + 15} fontSize="12.5" fontWeight="700">{I[0]}</text>
            <path d={curve((v) => pHat(s.k, s.c, v), 0, 50, X, Y, 500)} fill="none" stroke={NAVY} strokeWidth="3.5" />
            <line x1={X(s.v)} x2={X(s.v)} y1={Y(0)} y2={Y(pH)} stroke={RED} strokeDasharray="4 3" /><circle cx={X(s.v)} cy={Y(pH)} r="7.5" fill={GOLD} stroke="#1d2733" strokeWidth="2" />
          </>}</Plot>
          <svg viewBox="0 0 420 110" role="img" aria-label="Color of the flask"><path d="M185 8V38L140 96Q136 104 146 104H274Q284 104 280 96L235 38V8" fill="#fff" stroke="#1d2733" strokeWidth="3" /><path d="M168 60L142 96Q139 102 147 102H273Q281 102 278 96L252 60Z" fill={mix(I[3], I[4], u)} /><path d="M168 60L142 96Q139 102 147 102H273Q281 102 278 96L252 60Z" fill="none" stroke="#1d2733" strokeWidth="1" /></svg>
        </div>
      </div>
    </Lab>
  );
}

/* 7. Will it precipitate? */
const KS = { agcl: ["AgCl", 1.6e-10, "Ag⁺", "Cl⁻"], baso4: ["BaSO₄", 2.3e-8, "Ba²⁺", "SO₄²⁻"], agi: ["AgI", 1.5e-16, "Ag⁺", "I⁻"] };
function Precip() {
  const [s, set] = useLab("precip", { k: "agcl", a: -7, b: -5 });
  const [n, K, A, B] = KS[s.k], a = 10 ** s.a, b = 10 ** s.b, Q = a * b, lg = Math.log10(K), over = Q > K * 1.0001, near = Math.abs(s.a + s.b - lg) < 0.1;
  const down = over ? (() => { const d = a - b; return (a + b - Math.sqrt(d * d + 4 * K)) / 2; })() : 0;
  return (
    <Lab id="precip" title="Cloudy or clear?" intro="Set how much of each ion is in the beaker after mixing. Above the line a solid falls out, and below it everything stays dissolved." missions={[
      ["Make a precipitate of AgCl.", s.k === "agcl" && over],
      ["Choose AgI and find a mixture that stays clear.", s.k === "agi" && !over],
      ["Common ion: set [Cl⁻] to 0.10 M, then find how little Ag⁺ can still stay dissolved. Get within a hair of the line.", s.k === "agcl" && Math.abs(s.b + 1) < 0.05 && near],
    ]}>
      <Pick label="Salt" value={s.k} on={(k) => set({ k })} options={Object.entries(KS).map(([k, v]) => [k, v[0]])} />
      <div className="clab-g">
        <div>
          <Slider label={`[${A}]`} show={`${sig(a, 2)} M`} value={s.a} min={-16} max={0} step={0.1} on={(v) => set({ a: +v.toFixed(1) })} />
          <Slider label={`[${B}]`} show={`${sig(b, 2)} M`} value={s.b} min={-16} max={0} step={0.1} on={(v) => set({ b: +v.toFixed(1) })} />
          <Out items={[["Q", sig(Q, 2)], ["Ksp", sig(K, 2)], ["Verdict", over ? "Cloudy" : "Clear"]]} />
          {say(over ? `Q > Ksp, so ${n} forms until Q falls to Ksp. About ${sig(down, 2)} mol per liter comes out as solid.` : near ? "Right at the line: a saturated solution. Any more and it clouds." : `Q < Ksp, so there's room for more. With [${B}] at ${sig(b, 2)} M, up to ${sig(K / b, 2)} M ${A} can stay dissolved.`)}
        </div>
        <Plot x={[-16, 0]} y={[-16, 0]} xt={[-16, -12, -8, -4, 0]} yt={[-16, -12, -8, -4, 0]} fx={(v) => `10${sup(v)}`} fy={(v) => `10${sup(v)}`} xl={`[${A}] (M)`} yl={`[${B}] (M)`} h={320}>{(X, Y) => <>
          <path d={`M${X(lg)} ${Y(0)}L${X(0)} ${Y(lg)}L${X(0)} ${Y(0)}Z`} fill="#CBD3DE" /><line x1={X(lg)} y1={Y(0)} x2={X(0)} y2={Y(lg)} stroke={RED} strokeWidth="3" />
          <text x={X(-0.5)} y={Y(-1.6)} textAnchor="end" fontSize="14.5" fontWeight="800" fill={NAVY}>solid forms</text><text x={X(-15)} y={Y(-14.6)} fontSize="14.5" fontWeight="800" fill={BLUE}>all dissolved</text>
          <circle cx={X(s.a)} cy={Y(s.b)} r="8" fill={over ? RED : GOLD} stroke="#1d2733" strokeWidth="2" />
        </>}</Plot>
      </div>
    </Lab>
  );
}

/* 8. Two forces, one winner */
function Gibbs() {
  const [s, set] = useLab("gibbs", { H: 40, S: 60, T: 298 });
  const G = (T) => s.H - (T * s.S) / 1000, g = G(s.T), Tx = s.S === 0 ? NaN : (1000 * s.H) / s.S, cross = isFinite(Tx) && Tx > 0;
  const kind = s.H < 0 && s.S >= 0 || s.H <= 0 && s.S > 0 ? "Spontaneous at every temperature." : s.H > 0 && s.S <= 0 || s.H >= 0 && s.S < 0 ? "Never spontaneous. Both terms are against it." : s.H > 0 ? `Entropy has to win, so it works only when it's hot: above ${fix(Tx, 0)} K.` : s.H < 0 ? `Heat has to win, so it works only when it's cool: below ${fix(Tx, 0)} K.` : "Nothing is pushing either way.";
  return (
    <Lab id="gibbs" title="Tilt the line" intro="ΔG = ΔH − TΔS is a straight line. ΔH sets where it starts, and ΔS tilts it. Green is spontaneous." missions={[
      ["Make a reaction that's spontaneous at every temperature.", s.H < 0 && s.S > 0],
      ["Melt some ice: use ΔH = +6 and find a ΔS that puts the crossover between 263 and 283 K.", s.H === 6 && Tx >= 263 && Tx <= 283],
      ["Make a reaction that works at 298 K and stops working when it's heated to 600 K.", G(298) < 0 && G(600) > 0],
    ]}>
      <div className="clab-g">
        <div>
          <Slider label="ΔH" show={`${s.H > 0 ? "+" : ""}${fix(s.H, 0)} kJ`} value={s.H} min={-100} max={100} step={1} on={(H) => set({ H })} />
          <Slider label="ΔS" show={`${s.S > 0 ? "+" : ""}${fix(s.S, 0)} J/K`} value={s.S} min={-200} max={200} step={1} on={(S) => set({ S })} />
          <Slider label="Temperature" show={`${s.T} K`} value={s.T} min={0} max={1000} step={1} on={(T) => set({ T })} />
          <Out items={[["ΔG", `${g > 0 ? "+" : ""}${fix(g, 1)} kJ`], ["Crossover", cross ? `${fix(Tx, 0)} K` : "none"], ["Right now", g < 0 ? "Spontaneous" : g > 0 ? "Not" : "Equilibrium"]]} />
          {say(kind)}
        </div>
        <Plot x={[0, 1000]} y={[-150, 150]} xt={[0, 250, 500, 750, 1000]} yt={[-150, -100, -50, 0, 50, 100, 150]} fy={(v) => String(v).replace("-", "−")} xl="temperature (K)" yl="ΔG (kJ)" h={320}>{(X, Y) => <>
          <rect x={X(0)} y={Y(0)} width={X(1000) - X(0)} height={Y(-150) - Y(0)} fill={GREEN} opacity=".13" /><line x1={X(0)} x2={X(1000)} y1={Y(0)} y2={Y(0)} stroke="#1d2733" strokeWidth="1.5" />
          <text x={X(980)} y={Y(-140)} textAnchor="end" fontSize="14" fontWeight="800" fill={GREEN}>spontaneous</text>
          <path d={curve((t) => (Math.abs(G(t)) > 150 ? NaN : G(t)), 0, 1000, X, Y, 400)} fill="none" stroke={NAVY} strokeWidth="4" />
          {cross && Tx < 1000 && <circle cx={X(Tx)} cy={Y(0)} r="6" fill="#fff" stroke={RED} strokeWidth="3" />}
          <circle cx={X(s.T)} cy={Y(Math.max(-150, Math.min(150, g)))} r="7.5" fill={GOLD} stroke="#1d2733" strokeWidth="2" />
        </>}</Plot>
      </div>
    </Lab>
  );
}

/* 9. Build a battery */
const MET = { mg: ["Mg", -2.37, 2, "²⁺", "#C9CED6"], zn: ["Zn", -0.76, 2, "²⁺", "#8C98A5"], fe: ["Fe", -0.45, 2, "²⁺", "#6F6A66"], cu: ["Cu", 0.34, 2, "²⁺", "#C9793F"], ag: ["Ag", 0.8, 1, "⁺", "#D9DEE5"] };
function Battery() {
  const [s, set] = useLab("battery", { a: "zn", b: "cu", ca: 0, cb: 0 });
  const half = (m, c) => m[1] + (0.0592 / m[2]) * c, A = MET[s.a], B = MET[s.b], ea = half(A, s.ca), eb = half(B, s.cb), E = Math.abs(eb - ea), dead = E < 5e-4, right = eb > ea;
  const std = Math.abs(B[1] - A[1]), side = (l) => (dead ? "" : l === right ? "anode (−)" : "cathode (+)");
  const cell = (x, m, c, l) => <g><rect x={x + 3} y="130" width="114" height="78" fill={`rgba(47,111,196,${0.1 + 0.13 * (c + 3)})`} /><path d={`M${x} 100V204Q${x} 212 ${x + 8} 212H${x + 112}Q${x + 120} 212 ${x + 120} 204V100`} fill="none" stroke="#1d2733" strokeWidth="3" /><rect x={l ? x + 24 : x + 78} y="72" width="18" height="118" rx="2" fill={m[4]} stroke="#1d2733" /><text x={x + 60} y="205" textAnchor="middle" fontSize="15" fontWeight="800">{m[0]}{m[3]}</text><text x={x + 60} y="234" textAnchor="middle" fontSize="15" fontWeight="800" fill={side(l)[0] === "a" ? RED : BLUE}>{side(l)}</text></g>;
  return (
    <Lab id="battery" title="Build a battery" intro="Pick two metals and set how concentrated each solution is. The bulb shows the voltage, and the arrow shows the electrons. This uses the Nernst equation at 25 °C." missions={[
      ["Build the cell with the highest standard voltage on this bench.", (s.a + s.b === "mgag" || s.a + s.b === "agmg") && s.ca === 0 && s.cb === 0],
      ["Make a completely dead battery.", dead],
      ["Get at least 0.05 V using the same metal on both sides.", s.a === s.b && E >= 0.05],
    ]}>
      <div className="clab-g">
        <div>
          <Pick label="Left metal" value={s.a} on={(a) => set({ a })} options={Object.entries(MET).map(([k, v]) => [k, v[0]])} />
          <Slider label={`Left: [${A[0]}${A[3]}]`} show={`${sig(10 ** s.ca, 2)} M`} value={s.ca} min={-3} max={0} step={0.1} on={(v) => set({ ca: +v.toFixed(1) })} />
          <Pick label="Right metal" value={s.b} on={(b) => set({ b })} options={Object.entries(MET).map(([k, v]) => [k, v[0]])} />
          <Slider label={`Right: [${B[0]}${B[3]}]`} show={`${sig(10 ** s.cb, 2)} M`} value={s.cb} min={-3} max={0} step={0.1} on={(v) => set({ cb: +v.toFixed(1) })} />
          <Out items={[["Voltage now", `${fix(E, 3)} V`], ["Standard, E°", `${fix(std)} V`]]} />
          {say(dead ? "Nothing to trade. Both sides pull on electrons equally, so E = 0." : s.a === s.b ? `A concentration cell. The dilute side (${right ? "left" : "right"}) dissolves its metal to catch up.` : `${(right ? A : B)[0]} gives up electrons, and ${(right ? B : A)[0]}${(right ? B : A)[3]} takes them.`)}
        </div>
        <svg viewBox="0 0 360 246" role="img" aria-label={`${fix(E, 3)} volts`}>
          <path d="M53 72V34H150M210 34H307V72" fill="none" stroke="#1d2733" strokeWidth="3.5" />
          <circle cx="180" cy="34" r={22 + 14 * Math.min(1, E / 3)} fill="#FFD84D" opacity={Math.min(0.75, E / 2)} /><circle cx="180" cy="34" r="20" fill={dead ? "#E4EAF2" : "#FFF3C4"} stroke="#1d2733" strokeWidth="2.5" /><path d="M172 40l5 -12 6 12 5 -12" fill="none" stroke="#8A6500" strokeWidth="2" />
          {!dead && <g fill={BLUE} fontSize="15" fontWeight="800"><path d={right ? "M84 22h34l-8 -6v12l8 -6" : "M118 22h-34l8 -6v12l-8 -6"} stroke={BLUE} strokeWidth="3" /><text x="72" y="20" textAnchor="end">e⁻</text></g>}
          {cell(20, A, s.ca, true)}{cell(220, B, s.cb, false)}
          <path d="M116 176V96Q116 88 124 88H236Q244 88 244 96V176" fill="none" stroke="#F2DDA4" strokeWidth="15" /><text x="180" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="#4d5b6c">salt bridge</text>
        </svg>
      </div>
    </Lab>
  );
}

/* 10. Four hundred atoms */
const ISO = { tc: ["Tc-99m", 6.0, "h"], i: ["I-131", 8.02, "days"], c: ["C-14", 5730, "years"] };
const FRESH = { left: Array(400).fill(1), hist: [400] };
function Decay() {
  const [s, set] = useLab("decay", { k: "tc", ...FRESH, tries: 0 });
  const [n, th, u] = ISO[s.k], N = s.hist[s.hist.length - 1], t = s.hist.length - 1;
  const wait = () => set((o) => { const left = o.left.map((x) => (x && Math.random() < 0.5 ? 0 : x)); return { left, hist: [...o.hist, left.reduce((a, b) => a + b, 0)] }; });
  return (
    <Lab id="decay" title="Four hundred atoms" intro="Nobody can say which atom goes next. Each one flips a coin every half-life. Watch how chaos for one atom turns into a smooth curve for many." missions={[
      ["Wait three half-lives. How close are you to 50 atoms?", t >= 3],
      ["Start over and run it again to at least three. Different atoms, and nearly the same curve.", s.tries >= 1 && t >= 3],
      ["Keep going until every single atom has decayed.", N === 0],
    ]}>
      <Pick label="Isotope" value={s.k} on={(k) => set({ k })} options={Object.entries(ISO).map(([k, v]) => [k, `${v[0]} (${v[1]} ${v[2]})`])} />
      <div className="clab-r"><button type="button" className="go" disabled={N === 0} onClick={wait}>Wait one half-life</button><button type="button" onClick={() => set((o) => ({ ...FRESH, tries: o.hist.length > 3 ? o.tries + 1 : o.tries }))}>Start over</button></div>
      <Out items={[["Time passed", `${(t * th).toLocaleString("en-US", { maximumFractionDigits: 1 })} ${u}`], ["Half-lives", t], ["Atoms left", N], ["Predicted", fix(400 / 2 ** t, t < 4 ? 0 : 1)]]} />
      <div className="clab-g">
        <svg viewBox="0 0 320 320" role="img" aria-label={`${N} of 400 ${n} atoms left`}>{s.left.map((x, i) => <circle key={i} cx={8 + (i % 20) * 16} cy={8 + Math.floor(i / 20) * 16} r="6.3" fill={x ? GOLD : "#DCE3EC"} stroke={x ? "#8A6500" : "none"} />)}</svg>
        <Plot x={[0, 10]} y={[0, 400]} xt={[0, 2, 4, 6, 8, 10]} yt={[0, 100, 200, 300, 400]} xl="half-lives" yl="atoms left" h={320}>{(X, Y) => <>
          <path d={curve((v) => 400 / 2 ** v, 0, 10, X, Y)} fill="none" stroke={BLUE} strokeWidth="2.5" strokeDasharray="6 4" />
          {s.hist.map((v, i) => i <= 10 && <circle key={i} cx={X(i)} cy={Y(v)} r="6" fill={RED} />)}
          <text x={X(4.2)} y={Y(330)} fontSize="13.5" fontWeight="700" fill={BLUE}>dashed: prediction</text><text x={X(4.2)} y={Y(295)} fontSize="13.5" fontWeight="700" fill={RED}>dots: your atoms</text>
        </>}</Plot>
      </div>
      <p style={{ margin: "10px 0 12px" }}>When only a few atoms are left, luck shows. That's normal. Real samples hold so many atoms that the curve looks perfect.</p>
    </Lab>
  );
}

export const LABS = { colligative: Colligative, order: Order, arrhenius: Arrhenius, equilibrium: Equilibrium, acid: Acid, titration: Titration, precip: Precip, gibbs: Gibbs, battery: Battery, decay: Decay };
