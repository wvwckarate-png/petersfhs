// Interactive labs for BIOL 219 (cell and molecular biology). The models are simplified: right in direction and close in size.
import React from "react";
import { Lab, Slider, Pick, Out, Plot, curve, useLab, fix } from "./kit";
import { say, near, clamp } from "./phys101";

const NAVY = "#002855", GOLD = "#EAAA00", RED = "#C0392B", GREEN = "#2C7A3F", BLUE = "#2F6FC4", INK = "#1d2733", GREY = "#7a8797";
const T = ({ x, y, c = INK, s = 14, a = "middle", children }) => <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight="800" fill={c}>{children}</text>;
const YN = [[false, "No"], [true, "Yes"]];
const Row = ({ label, children }) => <div><div style={{ fontWeight: 700, fontSize: 14.5, margin: "0 0 6px" }}>{label}</div>{children}</div>;

/* Surface and volume */
function CellSize() {
  const [s, set] = useLab("cellsize", { w: 10, n: 1 });
  const area = 6 * s.w * s.w * s.n, vol = s.w ** 3, len = s.w / s.n;
  const small = 6 * vol / len, ratio = small / vol, k = 170 / 40, px = s.w * k, x0 = 180 - px / 2, y0 = 186 - px;
  const cuts = Array.from({ length: s.n - 1 }, (_, i) => ((i + 1) * px) / s.n);
  return (
    <Lab id="cellsize" title="How big can a cell get?" intro="A cube-shaped cell feeds itself through its surface. Grow it, then cut the same cube into smaller cells and see what happens to the supply." missions={[
      ["Leave it as one cell and grow it until the ratio falls below 0.2.", s.n === 1 && ratio < 0.2],
      ["Now rescue that cell: cut it up until the ratio is above 0.6.", s.w > 30 && ratio > 0.6],
      ["Find a single, uncut cell with a ratio of exactly 1.", s.n === 1 && near(ratio, 1, 0.001)],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Width of the block" show={`${s.w} µm`} value={s.w} min={2} max={40} step={1} on={(w) => set({ w })} />
        <Slider label="Cut it into" show={s.n === 1 ? "1 cell" : `${s.n ** 3} cells`} value={s.n} min={1} max={8} step={1} on={(n) => set({ n })} />
        <Out items={[["Total surface", `${Math.round(small).toLocaleString()} µm²`], ["Total volume", `${vol.toLocaleString()} µm³`], ["Surface ÷ volume", fix(ratio, 2)]]} />
      </div>
        <svg viewBox="0 0 360 200" role="img" aria-label="The block of cells, drawn to scale">
          <rect x={x0} y={y0} width={px} height={px} fill={ratio > 0.5 ? "#CDE8D3" : ratio > 0.25 ? "#FFE9A8" : "#F6C6BF"} stroke={INK} strokeWidth="2" />
          {cuts.map((c) => <g key={c} stroke={INK} strokeWidth="1"><line x1={x0 + c} x2={x0 + c} y1={y0} y2={186} /><line x1={x0} x2={x0 + px} y1={y0 + c} y2={y0 + c} /></g>)}
        </svg></div>
      {say(ratio < 0.25 ? "Hungry. The middle of this cell is a long way from any food, and there isn't enough border to supply it." : s.n > 1 ? "Same total volume, far more surface. This is why you're made of trillions of small cells and not one big one." : "Plenty of surface for what's inside. Real cells of this size do fine.")}
    </Lab>
  );
}

const num = (n) => (n < 10 ? fix(n, 1) : Number(n.toPrecision(2)).toLocaleString());

/* Free energy and concentration */
function FreeEnergy() {
  const [s, set] = useLab("freeenergy", { g0: 1.5, q: 0, atp: false });
  const RT = 0.592, g = s.g0 + RT * Math.LN10 * s.q + (s.atp ? -7.3 : 0), eq = -(s.g0 + (s.atp ? -7.3 : 0)) / (RT * Math.LN10);
  const rat = s.q === 0 ? "equal" : s.q > 0 ? `${Math.round(10 ** s.q).toLocaleString()} : 1` : `1 : ${Math.round(10 ** -s.q).toLocaleString()}`;
  const dir = Math.abs(g) < 0.06 ? "Balanced" : g < 0 ? "Forward" : "Backward";
  return (
    <Lab id="freeenergy" title="Make a reaction change its mind" intro="The reaction is A → B. ΔG°′ is its fixed personality. You control the crowd: how much B there is for each A." missions={[
      ["With ΔG°′ positive (1 or more) and no ATP, get the reaction to go forward.", s.g0 >= 1 && !s.atp && g < -0.06],
      ["With ΔG°′ negative (−1 or less), make it run backward.", s.g0 <= -1 && !s.atp && g > 0.06],
      ["Set ΔG°′ to +4 or more with equal amounts of A and B. Couple it to ATP and go forward.", s.g0 >= 4 && s.q === 0 && s.atp && g < 0],
      ["Find equilibrium: ΔG′ within 0.05 of zero.", Math.abs(g) <= 0.05],
    ]}>
      <div className="clab-g"><div>
        <Slider label="ΔG°′ (personality)" show={`${fix(s.g0, 1)} kcal/mol`} value={s.g0} min={-5} max={5} step={0.1} on={(g0) => set({ g0 })} />
        <Slider label="B compared with A" show={rat} value={s.q} min={-4} max={4} step={0.1} on={(q) => set({ q: Math.round(q * 10) / 10 })} />
        <Pick label="ATP" options={[[false, "No ATP"], [true, "Coupled to ATP"]]} value={s.atp} on={(atp) => set({ atp })} />
        <Out items={[["ΔG′ right now", `${fix(g, 2)}`], ["Direction", dir]]} />
      </div>
        <Plot x={[-4, 4]} y={[-14, 12]} xt={[-4, -2, 0, 2, 4]} yt={[-10, -5, 0, 5, 10]} fx={(v) => (v === 0 ? "1:1" : v < 0 ? "more A" : "more B").replace(/more (.)/, (m, c) => (Math.abs(v) === 4 ? m : ""))} fy={(v) => fix(v, 0)} xl="Ratio of B to A" yl="ΔG′ (kcal/mol)" label="Actual free energy change against the ratio of B to A">{(X, Y) => <>
          <rect x={X(-4)} y={Y(0)} width={X(4) - X(-4)} height={Y(-14) - Y(0)} fill="#E6F4E9" /><line x1={X(-4)} x2={X(4)} y1={Y(0)} y2={Y(0)} stroke={INK} strokeWidth="1.5" />
          <path d={curve((q) => s.g0 + RT * Math.LN10 * q + (s.atp ? -7.3 : 0), -4, 4, X, Y)} fill="none" stroke={NAVY} strokeWidth="3" />
          <circle cx={X(s.q)} cy={Y(g)} r="8" fill={g < 0 ? GREEN : RED} stroke="#fff" strokeWidth="2" /><T x={X(-3.9)} y={Y(-12.8)} a="start" c={GREEN}>goes forward</T></>}</Plot></div>
      {say(dir === "Balanced" ? "Equilibrium. No push either way, and no work can be done. For a living cell, this is a bad day." : g < 0 && s.g0 > 0 ? (s.atp ? "ATP paid the bill. The two reactions together run downhill." : "Look at that: an unfavorable reaction going forward, just because B is scarce.") : g > 0 && s.g0 < 0 ? "Too much B in the room. A favorable reaction, running in reverse." : `This setup would balance at about ${num(10 ** Math.abs(eq))} ${eq > 0 ? "B for each A" : "A for each B"}.`)}
    </Lab>
  );
}

/* Michaelis-Menten with inhibitors */
const INH = [["none", "No drug"], ["comp", "Drug C"], ["non", "Drug N"]];
function Enzyme() {
  const [s, set] = useLab("enzyme", { s: 10, e: 1, i: "none", v: "curve", seen: {} });
  const V0 = 100 * s.e, K0 = 2, V = s.i === "non" ? V0 / 2 : V0, K = s.i === "comp" ? 6 : K0, rate = (V * s.s) / (K + s.s);
  const go = (p) => set((o) => { const n = { ...o, ...p }; return { ...p, seen: { ...n.seen, ...(n.s === 40 ? { ["hi" + n.i]: 1 } : {}), ...(n.v === "line" ? { ["ln" + n.i]: 1 } : {}) } }; });
  return (
    <Lab id="enzyme" title="Run an enzyme" intro="Two mystery drugs slow this enzyme. One competes for the active site and one doesn't. Work out which is which." missions={[
      ["No drug, 1× enzyme: find the substrate level that gives half of V max. You've found K m.", s.i === "none" && s.e === 1 && near(rate, 50, 0.5)],
      ["Push substrate to 40 mM with Drug C and then with Drug N. Which one can be beaten?", !!(s.seen.hicomp && s.seen.hinon)],
      ["Double the enzyme with no drug and reach a rate above 180.", s.e === 2 && s.i === "none" && rate > 180],
      ["Switch to the straight-line plot and look at both drugs. See where each line crosses the no-drug line.", !!(s.seen.lncomp && s.seen.lnnon)],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Substrate" show={`${fix(s.s, 1)} mM`} value={s.s} min={0.2} max={40} step={0.2} on={(x) => go({ s: Math.round(x * 10) / 10 })} />
        <Pick label="Amount of enzyme" options={[[1, "1× enzyme"], [2, "2× enzyme"]]} value={s.e} on={(e) => go({ e })} />
        <Pick label="Drug" options={INH} value={s.i} on={(i) => go({ i })} />
        <Pick label="Plot" options={[["curve", "Curve"], ["line", "Straight-line plot"]]} value={s.v} on={(v) => go({ v })} />
        <Out items={[["Rate", `${fix(rate, 0)} µmol/min`], ["Share of V max", `${fix((100 * rate) / V, 0)}%`]]} />
      </div>
        {s.v === "curve" ? <Plot x={[0, 40]} y={[0, 210]} xt={[0, 10, 20, 30, 40]} yt={[0, 50, 100, 150, 200]} xl="Substrate (mM)" yl="Rate" label="Rate against substrate">{(X, Y) => <>
          <path d={curve((x) => (V0 * x) / (K0 + x), 0, 40, X, Y)} fill="none" stroke="#B7C3D4" strokeWidth="3" strokeDasharray="6 5" /><path d={curve((x) => (V * x) / (K + x), 0, 40, X, Y)} fill="none" stroke={NAVY} strokeWidth="3" />
          <line x1={X(0)} x2={X(40)} y1={Y(V)} y2={Y(V)} stroke={GOLD} strokeWidth="2" strokeDasharray="3 4" /><T x={X(39)} y={Y(V) - 6} a="end" c="#8A6500">V max</T><circle cx={X(s.s)} cy={Y(rate)} r="7" fill={RED} /></>}</Plot>
          : <Plot x={[-0.6, 1]} y={[0, 0.08]} xt={[-0.5, 0, 0.5, 1]} yt={[0, 0.02, 0.04, 0.06]} fx={(v) => fix(v, 1)} xl="1 ÷ substrate" yl="1 ÷ rate" label="Double reciprocal plot">{(X, Y) => <>
            <line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(0.08)} stroke={INK} /><path d={curve((x) => Math.max(0, (1 + K0 * x) / V0), -1 / K0, 1, X, Y)} fill="none" stroke="#B7C3D4" strokeWidth="3" strokeDasharray="6 5" /><path d={curve((x) => (1 + K * x) / V, -1 / K, 1, X, Y)} fill="none" stroke={NAVY} strokeWidth="3" /></>}</Plot>}
      </div>
      {say(s.v === "line" ? (s.i === "comp" ? "The lines meet on the vertical axis: same V max. That's a competitor." : s.i === "non" ? "The lines meet on the horizontal axis: same K m, lower V max. Not a competitor." : "Dashed is the no-drug line. Add a drug and see where they cross.") : s.i === "comp" ? "Drug C sits in the active site. A big enough crowd of substrate pushes it out." : s.i === "non" ? "Drug N binds somewhere else. Pile on all the substrate you like. Half of the capacity is gone." : s.s > 20 ? "Nearly every enzyme is busy. More substrate just makes the line longer." : "Plenty of enzymes are waiting for work. More substrate means more speed.")}
    </Lab>
  );
}

/* Membrane fluidity */
function Fluidity() {
  const [s, set] = useLab("fluidity", { t: 37, u: 40, c: 0, seen: {} });
  const mid = 40 - 0.55 * s.u, w = 4 + s.c * 0.45, f = 100 / (1 + Math.exp(-(s.t - mid) / w)), F = clamp(f, 0, 100);
  const go = (p) => set((o) => ({ ...p, seen: o.seen }));
  const st = F < 30 ? "Gel: too stiff" : F > 80 ? "Runny: leaks" : "Just right";
  const pts = Array.from({ length: 13 }, (_, i) => i);
  return (
    <Lab id="fluidity" title="Tune a membrane" intro="Your membrane has to stay in the comfortable zone, between 30 and 80. Too stiff and nothing moves. Too runny and it leaks." missions={[
      ["Be a fish: with no cholesterol, make a membrane that's just right at 5 °C.", s.t <= 5 && s.c === 0 && F >= 30 && F <= 80],
      ["Now warm that fish membrane to 37 °C and see what goes wrong.", s.t >= 37 && s.u >= 50 && s.c === 0 && F > 80],
      ["Build one membrane that's just right at 37 °C, using cholesterol.", s.t === 37 && s.c >= 20 && F >= 30 && F <= 80],
    ]}>
      <div className="clab-g"><div>
        <Slider label="Temperature" show={`${s.t} °C`} value={s.t} min={0} max={45} step={1} on={(t) => go({ t })} />
        <Slider label="Tails with a kink (unsaturated)" show={`${s.u}%`} value={s.u} min={0} max={80} step={5} on={(u) => go({ u })} />
        <Slider label="Cholesterol" show={`${s.c}%`} value={s.c} min={0} max={40} step={5} on={(c) => go({ c })} />
        <Out items={[["Fluidity", fix(F, 0)], ["Condition", st]]} />
      </div>
        <div><Plot x={[0, 45]} y={[0, 100]} xt={[0, 10, 20, 30, 40]} yt={[0, 30, 80, 100]} xl="Temperature (°C)" yl="Fluidity" label="Fluidity against temperature">{(X, Y) => <>
          <rect x={X(0)} y={Y(80)} width={X(45) - X(0)} height={Y(30) - Y(80)} fill="#E6F4E9" /><path d={curve((t) => 100 / (1 + Math.exp(-(t - mid) / w)), 0, 45, X, Y)} fill="none" stroke={NAVY} strokeWidth="3" /><circle cx={X(s.t)} cy={Y(F)} r="7" fill={RED} /></>}</Plot>
          <svg viewBox="0 0 360 70" role="img" aria-label="One layer of lipids">{pts.map((i) => { const x = 16 + i * 27, kink = (i * 37) % 80 < s.u, ch = s.c > 0 && i % Math.max(2, Math.round(60 / s.c)) === 1; return <g key={i}><circle cx={x} cy="11" r="8" fill={BLUE} /><path d={`M${x - 3} 19V62M${x + 4} 19V38${kink ? "l10 22" : "V62"}`} stroke={GREY} strokeWidth="3" fill="none" />{ch && <rect x={x + 11} y="20" width="6" height="26" rx="3" fill={GOLD} />}</g>; })}</svg></div></div>
      {say(F < 30 ? "The tails have packed together like uncooked spaghetti. Add kinks." : F > 80 ? "The tails are thrashing around and small molecules slip through. Fewer kinks, or some cholesterol." : s.c >= 20 ? "See how the curve got flatter? With cholesterol, the same change in temperature does much less. That's a buffer." : "Comfortable. Proteins can drift, and the seal holds.")}
    </Lab>
  );
}

/* Transport energetics */
const SOL = { glu: ["Glucose", 0], na: ["Na⁺", 1], k: ["K⁺", 1], cl: ["Cl⁻", -1] };
function Transport() {
  const [s, set] = useLab("transport", { who: "glu", r: 0, v: -70 });
  const z = SOL[s.who][1], c = 0.616 * Math.LN10 * s.r, e = (z * 23.06 * s.v) / 1000, g = c + e, bal = Math.abs(g) < 0.08;
  const rat = s.r === 0 ? "equal" : s.r > 0 ? `${fix(10 ** s.r, 10 ** s.r < 10 ? 1 : 0)}× more inside` : `${fix(10 ** -s.r, 10 ** -s.r < 10 ? 1 : 0)}× more outside`;
  const bar = (v, y, col, n) => { const w = clamp(Math.abs(v) * 26, 2, 120); return <g><T x={4} y={y + 17} a="start" s={13}>{n}</T><rect x={v < 0 ? 235 - w : 235} y={y} width={w} height="24" rx="4" fill={col} /></g>; };
  return (
    <Lab id="transport" title="Will it come in by itself?" intro="Two forces act on anything crossing a membrane: crowding and, if it has a charge, voltage. Bars to the left push it in. Bars to the right push it out." missions={[
      ["Set Na⁺ about 12× more outside at −70 mV. Both forces should pull it in.", s.who === "na" && s.r <= -1 && s.r >= -1.2 && s.v === -70],
      ["Find the K⁺ level, at −70 mV, where the two forces cancel.", s.who === "k" && s.v === -70 && bal],
      ["Change the voltage and show that glucose doesn't care.", s.who === "glu" && s.v !== -70 && s.r !== 0],
      ["At −70 mV the voltage pushes Cl⁻ out. Get it to come in by itself anyway.", s.who === "cl" && s.v === -70 && g < -0.08],
    ]}>
      <div className="clab-g"><div>
        <Pick label="What's crossing" options={Object.entries(SOL).map(([k, v]) => [k, v[0]])} value={s.who} on={(who) => set({ who })} />
        <Slider label="Where it's crowded" show={rat} value={s.r} min={-2} max={2} step={0.02} on={(r) => set({ r: Math.round(r * 100) / 100 })} />
        <Slider label="Voltage inside" show={`${fix(s.v, 0)} mV`} value={s.v} min={-100} max={40} step={5} on={(v) => set({ v })} />
        <Out items={[["ΔG to come in", `${fix(g, 1)} kcal/mol`], ["By itself, it", bal ? "stays balanced" : g < 0 ? "comes in" : "goes out"]]} />
      </div>
        <svg viewBox="0 0 360 170" role="img" aria-label="Bars showing the push from crowding, voltage and both">
          <T x={175} y={16} c={GREEN}>← in</T><T x={295} y={16} c={RED}>out →</T><line x1="235" x2="235" y1="24" y2="164" stroke={INK} strokeWidth="2" />
          {bar(c, 32, "#8FB4E6", "Crowding")}{bar(e, 76, "#E8C25A", "Voltage")}{bar(g, 124, g < 0 ? GREEN : RED, "Total")}</svg></div>
      {say(!z && s.r === 0 ? "Equal on both sides and no charge. Nothing is pushing, so there's no net movement." : bal ? "Balanced. The voltage pulling one way exactly matches the crowding pushing the other. No net movement." : !z ? "No charge, so voltage has nothing to grab. Only crowding matters." : c * e < 0 ? "A tug of war: crowding and voltage disagree. The longer bar wins." : g < 0 ? "Both forces push it in. Open a channel and stand back." : "Both forces push it out. Bringing it in would take a pump.")}
    </Lab>
  );
}

/* PFK-1 */
function Pfk() {
  const [s, set] = useLab("pfk", { atp: 1, amp: false, cit: false, f26: false });
  const f = (a, o = s) => { const act = a / (0.2 + a), ki = 1.4 * (o.amp ? 4 : 1) * (o.f26 ? 8 : 1) * (o.cit ? 0.4 : 1); return (100 * act) / (1 + (a / ki) ** 2.5); };
  const r = f(s.atp);
  return (
    <Lab id="pfk" title="Be the throttle" intro="You're PFK-1, the control valve of glycolysis. ATP is your fuel and also your off signal. Other molecules adjust how you hear it." missions={[
      ["With nothing else added, find the ATP level that gives the highest speed.", !s.amp && !s.cit && !s.f26 && r > 66.4],
      ["Rested muscle: raise ATP until you're below 10%.", !s.amp && !s.cit && !s.f26 && s.atp > 1 && r < 10],
      ["Keep ATP at 4 mM or more and get back above 70%, using a signal.", s.atp >= 4 && r > 70],
      ["With 1 mM ATP, add citrate alone and see the drop.", s.atp === 1 && s.cit && !s.amp && !s.f26],
    ]}>
      <div className="clab-g"><div>
        <Slider label="ATP" show={`${fix(s.atp, 1)} mM`} value={s.atp} min={0} max={6} step={0.1} on={(a) => set({ atp: Math.round(a * 10) / 10 })} />
        <div className="clab-r">{[["amp", "AMP (battery low)"], ["f26", "F2,6BP (insulin says go)"], ["cit", "Citrate (backed up)"]].map(([k, n]) => <button key={k} type="button" aria-pressed={s[k]} onClick={() => set({ [k]: !s[k] })}>{n}</button>)}</div>
        <Out items={[["Speed of PFK-1", `${fix(r, 0)}%`]]} />
      </div>
        <Plot x={[0, 6]} y={[0, 100]} xt={[0, 1, 2, 3, 4, 5, 6]} yt={[0, 50, 100]} fy={(v) => `${v}%`} xl="ATP (mM)" yl="Speed" label="PFK-1 speed against ATP">{(X, Y) => <>
          <path d={curve((a) => f(a, {}), 0, 6, X, Y)} fill="none" stroke="#B7C3D4" strokeWidth="3" strokeDasharray="6 5" /><path d={curve((a) => f(a), 0, 6, X, Y)} fill="none" stroke={NAVY} strokeWidth="3" /><circle cx={X(s.atp)} cy={Y(r)} r="7" fill={RED} /></>}</Plot></div>
      {say(s.atp === 0 ? "No ATP, no reaction. You need one ATP for every sugar." : r > 70 ? "Wide open. Glucose is pouring through." : r < 10 ? "Shut. ATP has filled your second site, and it's telling you that nobody needs more." : s.cit ? "Citrate says that the next stage is full. You ease off." : "Somewhere in the middle. Watch the rise and then the fall as ATP climbs: active site first, off switch second.")}
    </Lab>
  );
}

/* Mitochondrion */
const DR = [["none", "No drug"], ["cyan", "Cyanide"], ["oligo", "Oligomycin"], ["dnp", "DNP"], ["both", "Oligomycin + DNP"]];
function Chemiosmosis() {
  const [s, set] = useLab("chemi", { fuel: true, o2: true, adp: true, d: "none", seen: {} });
  const calc = (o) => { const e = o.fuel && o.o2 && o.d !== "cyan", leak = o.d === "dnp" || o.d === "both", syn = o.adp && o.d !== "oligo" && o.d !== "both";
    const ox = !e ? 0 : leak ? 100 : syn ? 60 : 8, grad = !e ? 0 : leak ? 10 : syn ? 75 : 100; return { ox, grad, atp: e && syn ? (leak ? 5 : 90) : 0, heat: !e ? 0 : leak ? 100 : syn ? 40 : 5 }; };
  const r = calc(s), go = (p) => set((o) => { const n = { ...o, ...p }; return { ...p, seen: { ...o.seen, [n.d + (n.adp ? 1 : 0)]: n.fuel && n.o2 ? 1 : 0 } }; });
  const on = (k, a, b) => <button key={k} type="button" aria-pressed={s[k]} onClick={() => go({ [k]: !s[k] })}>{s[k] ? a : b}</button>;
  const B = [["Oxygen use", r.ox, BLUE], ["H⁺ gradient", r.grad, GOLD], ["ATP made", r.atp, GREEN], ["Heat", r.heat, RED]];
  return (
    <Lab id="chemi" title="Poison a mitochondrion (safely)" intro="Before you press a drug button, predict all four bars. That's the whole exam question." missions={[
      ["Take away ADP with no drug. Oxygen use drops, though nothing is broken.", s.d === "none" && !s.adp && s.fuel && s.o2],
      ["Find a drug that uses more oxygen and makes almost no ATP.", s.d === "dnp" && r.ox === 100],
      ["Find a state with a full gradient and no ATP.", r.grad === 100 && r.atp === 0],
      ["Block the synthase, then add DNP to it. Oxygen use comes back and ATP doesn't.", !!s.seen.oligo1 && s.d === "both" && r.ox === 100],
    ]}>
      <div className="clab-g"><div>
        <div className="clab-r">{on("fuel", "Fuel: yes", "Fuel: none")}{on("o2", "Oxygen: yes", "Oxygen: none")}{on("adp", "ADP: yes", "ADP: none")}</div>
        <Pick label="Drug" options={DR} value={s.d} on={(d) => go({ d })} />
      </div>
        <svg viewBox="0 0 360 170" role="img" aria-label="Bars for oxygen use, gradient, ATP and heat">{B.map(([n, v, c], i) => <g key={n}><T x={2} y={i * 42 + 27} a="start" s={14}>{n}</T><rect x="102" y={i * 42 + 8} width="200" height="28" rx="6" fill="#EEF2F7" /><rect x="102" y={i * 42 + 8} width={Math.max(2, v * 2)} height="28" rx="6" fill={c} /><T x={358} y={i * 42 + 28} a="end" s={14}>{v === 0 ? "none" : v < 20 ? "low" : v < 70 ? "medium" : "high"}</T></g>)}</svg></div>
      {say(!s.fuel || !s.o2 || s.d === "cyan" ? "The electrons have stopped. No pumping, no gradient, no ATP. It doesn't matter whether the start, the end or complex IV is the problem." : s.d === "both" ? "The turbine is still plugged, but the dam has a hole in it. The chain runs flat out and makes only heat." : s.d === "oligo" ? "The turbine is plugged. The lake fills to the top, and then the pumps can't push any harder." : s.d === "dnp" ? "A hole in the dam. Protons pour back without turning the turbine. The chain races, burning fuel for heat." : !s.adp ? "Nothing wrong here. There's just no ADP to work on, so the mitochondrion idles." : "Running normally. Electrons fall, protons pile up, the turbine spins.")}
    </Lab>
  );
}

/* Mutate a gene */
const CODE = (() => { const b = "UCAG", a = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", o = {}; let i = 0; for (const x of b) for (const y of b) for (const z of b) o[x + y + z] = a[i++]; return o; })();
const AA = { F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly", "*": "Stop" };
const DNA0 = "ATGGAGTGTTACAAACTGTGGTAA";
const read = (d) => { const r = d.replace(/T/g, "U"), i = r.indexOf("AUG"), out = []; if (i < 0) return out; for (let j = i; j + 3 <= r.length; j += 3) { const a = CODE[r.slice(j, j + 3)]; out.push(a); if (a === "*") break; } return out; };
function GeneFlow() {
  const [s, set] = useLab("geneflow", { d: DNA0, p: 4, seen: {} });
  const base = read(DNA0).join(""), prot = read(s.d), pj = prot.join(""), diff = s.d.length - DNA0.length;
  const kind = s.d === DNA0 ? "Normal gene" : !prot.length ? "No start codon" : diff % 3 !== 0 ? "Frameshift" : pj === base ? "Silent" : diff ? "Bases added or lost, frame kept" : prot.length < base.length && prot[prot.length - 1] === "*" ? "Nonsense" : prot[prot.length - 1] !== "*" ? "Stop codon lost" : "Missense";
  const edit = (d) => set((o) => ({ d, p: Math.min(o.p, d.length - 1) })), cur = s.d[s.p], tpl = { A: "T", T: "A", G: "C", C: "G" };
  return (
    <Lab id="geneflow" title="Break a gene, one letter at a time" intro="This is the coding strand of a tiny gene. Tap a base, then change, delete or insert. The RNA and the protein update as you go." missions={[
      ["Make a silent mutation: change a base and leave the protein alone.", kind === "Silent"],
      ["Make the sickle cell change: turn Glu into Val.", kind === "Missense" && prot[1] === "V" && diff === 0],
      ["Make a nonsense mutation.", kind === "Nonsense"],
      ["Delete one base to shift the frame.", kind === "Frameshift" && diff === -1],
    ]}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>{[...s.d].map((b, i) => <button key={i} type="button" aria-label={`Base ${i + 1}: ${b}`} aria-pressed={i === s.p} onClick={() => set({ p: i })} style={{ padding: "4px 0", width: 32, marginRight: i % 3 === 2 ? 7 : 0 }}>{b}</button>)}</div>
      <div className="clab-r">{["A", "C", "G", "T"].map((b) => <button key={b} type="button" disabled={b === cur} onClick={() => edit(s.d.slice(0, s.p) + b + s.d.slice(s.p + 1))}>Change to {b}</button>)}
        <button type="button" disabled={s.d.length < 12} onClick={() => edit(s.d.slice(0, s.p) + s.d.slice(s.p + 1))}>Delete</button><button type="button" disabled={s.d.length > 32} onClick={() => edit(s.d.slice(0, s.p) + "A" + s.d.slice(s.p))}>Insert A before it</button><button type="button" className="go" onClick={() => set({ d: DNA0, p: 4 })}>Start over</button></div>
      <div style={{ fontFamily: "ui-monospace,Menlo,monospace", fontSize: 14, lineHeight: 1.7, overflowWrap: "anywhere", marginBottom: 12 }}>
        <div><b>Template</b> 3′-{[...s.d].map((b) => tpl[b]).join("").replace(/(...)/g, "$1 ").trim()}-5′</div>
        <div><b>mRNA</b> 5′-{s.d.replace(/T/g, "U").replace(/(...)/g, "$1 ").trim()}-3′</div>
        <div><b>Protein</b> {prot.length ? prot.map((a) => AA[a]).join("–") : "none"}</div></div>
      <Out items={[["What you made", kind]]} />
      {say({ "Normal gene": "Met–Glu–Cys–Tyr–Lys–Leu–Trp, then stop. Now go and ruin it.", Silent: "The DNA changed and the protein didn't. Thank the redundant code.", Missense: "One amino acid swapped. Harmless or disastrous? It depends on which one and where.", Nonsense: "A stop sign in the middle of the road. The rest of the protein never gets made.", Frameshift: "Every codon after the change is read in the wrong groups of three. Chaos from there on.", "No start codon": "Without AUG, the ribosome doesn't know where to begin.", "Stop codon lost": "Nothing says stop, so the ribosome runs on past the end." }[kind] || "Three at a time keeps the frame. Only the local part changed.")}
    </Lab>
  );
}

/* lac operon */
function LacOp() {
  const [s, set] = useLab("lacop", { lac: false, glu: true, m: "wt" });
  const M = [["wt", "Normal"], ["i", "Broken repressor (I⁻)"], ["oc", <>Broken operator (O<sup>c</sup>)</>], ["cap", "No CAP"], ["is", "Super-repressor (Iˢ)"], ["fix", "I⁻ plus a plasmid with I⁺"], ["fixo", <>O<sup>c</sup> plus a plasmid with O⁺</>]];
  const bound = s.m === "oc" || s.m === "fixo" || s.m === "i" ? false : s.m === "is" ? true : !s.lac, cap = !s.glu && s.m !== "cap", out = bound ? 0 : cap ? 100 : 8;
  return (
    <Lab id="lacop" title="Hack the lac operon" intro="You choose the menu and the mutation. Predict the output before you look at the meter." missions={[
      ["Normal cell: get full-speed transcription.", s.m === "wt" && out === 100],
      ["Normal cell: get a small trickle, with both sugars.", s.m === "wt" && out === 8],
      ["Find a mutant that runs at full speed with no lactose at all.", !s.lac && out === 100],
      ["Repair a broken repressor with a plasmid, and show it's off again without lactose.", s.m === "fix" && !s.lac],
      ["Try the same repair on a broken operator, without lactose. It stays on.", s.m === "fixo" && !s.lac],
    ]}>
      <div className="clab-g"><div>
        <Row label="Lactose?"><Pick label="Lactose" options={YN} value={s.lac} on={(lac) => set({ lac })} /></Row><Row label="Glucose?"><Pick label="Glucose" options={YN} value={s.glu} on={(glu) => set({ glu })} /></Row>
        <Row label="Which cell?"><Pick label="Cell" options={M} value={s.m} on={(m) => set({ m })} /></Row>
      </div><div>
        <svg viewBox="0 0 360 190" role="img" aria-label={`The lac operon. Repressor ${bound ? "on" : "off"} the operator, CAP ${cap ? "on" : "off"}`}>
          <rect x="6" y="112" width="348" height="16" fill="#D8DFE9" />{[[6, 52, "CAP site", "#F4DFA0"], [60, 76, "Promoter", "#BFD6F2"], [138, 62, "Operator", s.m === "oc" || s.m === "fixo" ? "#F6C6BF" : "#CDE8D3"], [202, 50, "lacZ", "#fff"], [254, 48, "lacY", "#fff"], [304, 50, "lacA", "#fff"]].map(([x, w, n, c]) => <g key={n}><rect x={x} y="108" width={w} height="24" rx="4" fill={c} stroke={INK} /><T x={x + w / 2} y={150} s={12.5}>{n}</T></g>)}
          {cap && <g><circle cx="32" cy="92" r="17" fill={GOLD} /><T x={32} y={97} s={12}>CAP</T></g>}
          {out > 0 ? <g><ellipse cx="150" cy="82" rx="34" ry="21" fill={BLUE} /><T x={150} y={87} s={12} c="#fff">Polymerase</T><path d="M196 82H330" stroke={GREEN} strokeWidth={out === 100 ? 7 : 2.5} strokeDasharray={out === 100 ? "" : "5 6"} /><path d="M328 72l16 10-16 10z" fill={GREEN} /></g> : null}
          {bound ? <g><rect x="141" y="76" width="58" height="30" rx="8" fill={RED} /><T x={170} y={96} s={11.5} c="#fff">Repressor</T></g> : s.m !== "i" && <g opacity="0.6"><rect x="258" y="14" width="66" height="28" rx="8" fill={RED} /><T x={291} y={33} s={11.5} c="#fff">Repressor</T></g>}
          <T x={180} y={182} c={out === 100 ? GREEN : out ? "#8A6500" : RED} s={16}>{out === 100 ? "Full speed" : out ? "A trickle" : "Off"}</T></svg></div></div>
      {say(s.m === "is" ? "This repressor can't feel lactose. It's stuck on the DNA, whatever you feed the cell." : s.m === "fix" && bound ? "The plasmid's repressor is a protein. It floated over and did the job. That's acting in trans." : s.m === "fixo" ? "A good operator on another piece of DNA can't help this one. An operator controls only its own strand: cis." : bound ? "The repressor is parked on the operator. Polymerase can't get past." : !cap && s.m !== "cap" ? "The road is open, but there's glucose around, so cAMP is low and nobody's calling the polymerase in." : s.m === "cap" ? "The repressor is out of the way at best, but with no CAP you'll never get past a trickle." : s.lac ? "Lactose is here and glucose is gone. Time to eat." : "Full speed with nothing to digest. A wasteful mutant.")}
    </Lab>
  );
}

/* RTK - Ras - MAPK */
const CH = ["Growth factor", "Receptor", "Ras", "Raf", "MEK", "ERK", "Cell divides"];
function Cascade() {
  const [s, set] = useLab("cascade", { gf: true, stuck: -1, drug: -1, seen: {} });
  const on = []; CH.forEach((_, i) => { let v = i === 0 ? s.gf : on[i - 1]; if (s.stuck === i) v = true; if (s.drug === i) v = false; on.push(v); });
  const end = on[6];
  return (
    <Lab id="cascade" title="Find the break" intro="Green means on. Lock one part on, as a mutation would, and block one part with a drug. A signal passes only from one part to the next." missions={[
      ["Normal cell: turn division off just by removing the growth factor.", !s.gf && s.stuck < 0 && s.drug < 0],
      ["Lock Ras on. The cell divides with no growth factor.", !s.gf && s.stuck === 2 && s.drug < 0 && end],
      ["Lock Ras on, and pick a drug target that fails to stop it.", s.stuck === 2 && s.drug === 1 && end],
      ["Lock Ras on, and pick a drug target that works.", s.stuck === 2 && s.drug > 2 && !end],
    ]}>
      <div className="clab-g"><div>
        <Row label="Growth factor?"><Pick label="Growth factor" options={YN} value={s.gf} on={(gf) => set({ gf })} /></Row>
        <Row label="Mutation: stuck on"><Pick label="Stuck on" options={[[-1, "None"], ...[1, 2, 3, 4].map((i) => [i, CH[i]])]} value={s.stuck} on={(stuck) => set({ stuck })} /></Row>
        <Row label="Drug: blocks"><Pick label="Drug" options={[[-1, "None"], ...[1, 2, 3, 4, 5].map((i) => [i, CH[i]])]} value={s.drug} on={(drug) => set({ drug })} /></Row>
      </div>
        <svg viewBox="0 0 300 330" role="img" aria-label="The pathway, with each part on or off" style={{ maxWidth: 330, margin: "0 auto" }}>{CH.map((n, i) => <g key={n}>{i > 0 && <path d={`M150 ${i * 46 - 6}v10`} stroke={on[i - 1] ? GREEN : "#B7C3D4"} strokeWidth="4" />}<rect x="70" y={i * 46 + 5} width="160" height="34" rx="9" fill={on[i] ? GREEN : "#E4EAF2"} /><T x={150} y={i * 46 + 27} c={on[i] ? "#fff" : GREY}>{n}</T>{s.stuck === i && <T x={62} y={i * 46 + 27} a="end" c={RED} s={13}>stuck on</T>}{s.drug === i && <T x={238} y={i * 46 + 27} a="start" c={BLUE} s={13}>drug</T>}</g>)}</svg></div>
      {say(s.stuck < 0 && s.drug < 0 ? (s.gf ? "A normal cell with a normal signal. It divides because it was asked to." : "No signal, no division. This is what healthy looks like.") : end && s.stuck >= 0 && s.drug >= 0 ? "The drug hit something upstream of the fault. The signal starts below it, so nothing changes." : !end && s.stuck >= 0 ? "The drug is at the fault or below it, so the message never arrives." : end ? "Nobody asked it to divide. It's dividing anyway." : "Blocked. The message stops at the drug.")}
    </Lab>
  );
}

/* Cancer genes */
function CancerGenes() {
  const [s, set] = useLab("cancergenes", { ras: 0, rb: 0, p53: 0, br: 0, tel: false });
  const push = 1 + (s.ras > 0 ? 2 : 0) + (s.rb === 2 ? 2 : 0), die = 1 - (s.p53 === 2 ? 0.7 : 0), mut = s.br === 2 ? 20 : 1, grow = push * (1 + (1 - die)) > 3.5;
  const st = grow && s.tel && s.p53 === 2 ? "Tumor that won't stop" : grow && s.p53 === 2 ? "Grows, then runs out of telomere" : grow ? "Extra division, but p53 kills it" : push > 1 ? "Divides a bit too much" : "Behaves normally";
  const G = [["ras", "RAS", "gas pedal", ["0 mutant copies", "1 stuck on"]], ["rb", "RB", "brake", ["2 good copies", "1 good copy", "0 good copies"]], ["p53", "TP53", "guardian", ["2 good copies", "1 good copy", "0 good copies"]], ["br", "BRCA", "repair crew", ["2 good copies", "1 good copy", "0 good copies"]]];
  return (
    <Lab id="cancergenes" title="How many things have to go wrong?" intro="Tap a gene to break one copy at a time. This is a simple model, but the rules are the real ones." missions={[
      ["Break one copy of RB. Notice that nothing happens.", s.rb === 1 && s.ras === 0 && s.p53 === 0 && s.br === 0],
      ["Get extra division from a single hit.", s.ras === 1 && s.rb === 0 && s.p53 === 0 && s.br === 0],
      ["Raise the mutation rate without making the cell divide any more.", mut > 1 && push === 1],
      ["Build a tumor that won't stop. Count your hits.", st === "Tumor that won't stop"],
    ]}>
      <div className="clab-g"><div>
        <div className="clab-r" style={{ flexDirection: "column" }}>{G.map(([k, n, j, L]) => <button key={k} type="button" onClick={() => set({ [k]: (s[k] + 1) % L.length })} style={{ textAlign: "left", borderColor: s[k] === L.length - 1 ? RED : s[k] ? GOLD : "#C9D3E2" }}>{n} ({j}): {L[s[k]]}</button>)}
          <button type="button" aria-pressed={s.tel} onClick={() => set({ tel: !s.tel })} style={{ textAlign: "left" }}>Telomerase: {s.tel ? "on" : "off"}</button></div>
      </div><div>
        <Out items={[["Push to divide", `${push}×`], ["New mutations", `${mut}× normal`], ["Damaged cells that die", s.p53 === 2 ? "Few" : "Most"], ["Hits so far", s.ras + s.rb + s.p53 + s.br + (s.tel ? 1 : 0)]]} />
        <div style={{ textAlign: "center", fontWeight: 800, fontSize: 18, padding: 12, borderRadius: 12, background: st.startsWith("Tumor") ? "#F6C6BF" : push > 1 ? "#FFF0C2" : "#E6F4E9" }}>{st}</div>
      </div></div>
      {say(st.startsWith("Tumor") ? "There it is, and it took several separate accidents in one line of cells. That's why cancer is mostly a disease of age." : (s.rb === 1 || s.p53 === 1) && push === 1 ? "One copy down, one still working. For a brake, one is enough. But the cell is now a single hit from trouble." : s.br === 2 && push === 1 ? "It isn't dividing any faster. It's just twenty times worse at fixing mistakes, so every other hit will come sooner."   : grow ? "It's dividing far too much, but something still stops it. Look for what's left: a guardian that kills damaged cells, or chromosome ends that run out." : s.rb === 2 ? "Both brakes gone. The cell enters S phase with nobody asking it to." : s.ras ? "One stuck copy is enough for a gas pedal, whatever the other copy says." : s.p53 === 2 ? "No guardian. The cell looks normal today, but the next damaged one won't be told to die." : s.br === 1 ? "One good repair copy is still enough. This is where people who inherit a faulty BRCA gene begin." : s.tel ? "Telomerase alone doesn't make a tumor. Your stem cells use it all the time." : "Two good copies of everything. Go ahead and break something.")}
    </Lab>
  );
}

export const LABS = { cellsize: CellSize, freeenergy: FreeEnergy, enzyme: Enzyme, fluidity: Fluidity, transport: Transport, pfk: Pfk, chemiosmosis: Chemiosmosis, geneflow: GeneFlow, lacop: LacOp, signalcascade: Cascade, cancergenes: CancerGenes };
