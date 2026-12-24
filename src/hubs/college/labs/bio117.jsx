// Interactive labs for BIOL 117: bending seedlings and immune memory. Simplified models, right in direction.
import React from "react";
import { Lab, Slider, Pick, Out, Plot, curve, useLab, fix } from "./kit";
import { say } from "./phys101";

const NAVY = "#002855", GOLD = "#EAAA00", RED = "#C0392B", GREEN = "#2C7A3F", INK = "#1d2733";

const SETUP = [["none", "Leave it alone"], ["cap", "Foil cap on the tip"], ["collar", "Foil collar on the base"], ["cut", "Cut the tip off"], ["jelly", "Tip on a jelly block"], ["mica", "Tip on a mica sheet"], ["blockL", "No tip, auxin block on the left half"]];
const LIGHT = [["left", "Light from the left"], ["right", "Light from the right"], ["dark", "Dark"]];
function Tropism() {
  const [s, set] = useLab("tropism", { m: "none", l: "right", seen: {} });
  const go = (p) => set((o) => { const n = { ...o, ...p }; return { ...p, seen: { ...o.seen, [n.m + n.l]: 1 } }; });
  const sees = s.l !== "dark" && ["none", "collar", "jelly"].includes(s.m), hormone = !["cut", "mica"].includes(s.m);
  const bend = s.m === "blockL" ? 1 : sees ? (s.l === "left" ? -1 : 1) : 0, top = 150 - (hormone ? 78 : 26), tx = 180 + bend * 46;
  const stem = `M180 172C180 ${(172 + top) / 2 + 14} ${180 + bend * 6} ${top + 26} ${tx} ${top}`, ang = bend * 48;
  const dots = !hormone ? [] : bend === 0 ? [[-9, 100], [9, 100], [-9, 122], [9, 122]] : [100, 111, 122, 133].map((y) => [-bend * 9, y]).concat([[bend * 9, 118]]);
  return (
    <Lab id="tropism" title="Bend a seedling" intro="Repeat the experiments of the Darwins, Boysen-Jensen and Went. Predict the result first. Gold dots are auxin." missions={[
      ["Find the part that senses light: stop the bending by covering just one part.", s.m === "cap" && s.l !== "dark"],
      ["Show that the signal can cross jelly but not mica, with light on.", !!((s.seen.jellyleft || s.seen.jellyright) && (s.seen.micaleft || s.seen.micaright))],
      ["Make a seedling bend in complete darkness.", s.l === "dark" && bend !== 0],
    ]}>
      <div className="clab-g"><div><Pick label="Light" options={LIGHT} value={s.l} on={(l) => go({ l })} /><Pick label="Treatment" options={SETUP} value={s.m} on={(m) => go({ m })} />
        <Out items={[["Growth", hormone ? "Normal" : "Very little"], ["Bends", bend === 0 ? "No" : bend < 0 ? "To the left" : "To the right"]]} /></div>
        <svg viewBox="0 0 360 210" role="img" aria-label={`A seedling that ${bend === 0 ? "is straight" : bend < 0 ? "bends left" : "bends right"}`}>
          <rect x="0" y="0" width="360" height="172" fill={s.l === "dark" ? "#CCD4E0" : "#F7FAFD"} />
          {s.l !== "dark" && [30, 62, 94].map((y) => <path key={y} d={s.l === "left" ? `M14 ${y}h52m-9 -6l9 6-9 6` : `M346 ${y}h-52m9 -6l-9 6 9 6`} stroke={GOLD} strokeWidth="4" fill="none" />)}
          <rect x="0" y="172" width="360" height="38" fill="#8A6A48" />
          <path d={stem} fill="none" stroke="#6FAE5C" strokeWidth="26" strokeLinecap="butt" />
          <g transform={`translate(${tx} ${top}) rotate(${ang})`}>
            {s.m === "jelly" && <rect x="-15" y="-9" width="30" height="9" fill="#F0C9D8" stroke={INK} />}{s.m === "mica" && <rect x="-19" y="-5" width="38" height="5" fill={INK} />}
            {!["cut", "blockL"].includes(s.m) && <path d={`M-13 ${s.m === "jelly" ? -9 : s.m === "mica" ? -5 : 1}q0 -30 13 -32q13 2 13 32z`} fill={s.m === "cap" ? "#8E99A8" : "#4F8F40"} stroke={INK} />}
            {s.m === "blockL" && <rect x="-14" y="-13" width="14" height="13" fill={GOLD} stroke={INK} />}
          </g>
          {s.m === "collar" && <rect x="164" y="138" width="32" height="34" fill="#8E99A8" stroke={INK} />}
          {dots.map(([dx, y], i) => <circle key={i} cx={180 + dx + (y < 112 ? bend * 5 : 0)} cy={y + 8} r="4" fill={GOLD} stroke={INK} />)}
        </svg></div>
      {say(s.m === "blockL" ? "All the auxin went down the left half, so the left side grew longer and pushed the stem to the right. Light had nothing to do with it." : s.m === "cut" ? "No tip, no auxin, hardly any growth. Whatever the light is doing, nobody's reporting it." : s.m === "mica" ? "The tip can see, but its message can't get through a solid sheet. The base hears nothing." : s.l === "dark" ? "No light to steer by. Auxin comes down evenly and it grows straight." : s.m === "cap" ? "Blindfolded. Auxin still comes down, evenly, so it grows straight up." : s.m === "collar" ? "The base is covered and it bends anyway. So the base isn't the part that sees." : s.m === "jelly" ? "The message went right through the jelly. It has to be a chemical." : "Auxin moved to the shady side. That side grows longer, and the seedling leans toward the light.")}
    </Lab>
  );
}

const SHOT = [["same", "The same germ"], ["other", "A different germ"]];
function Vaccine() {
  const [s, set] = useLab("vaccine", { d2: 60, who: "same", vax: false, help: true });
  const cap = s.help ? 1 : 0.04, second = s.vax && s.who === "same" && s.help && s.d2 >= 14;
  const rise = (t, lag, peak, tau) => (t <= lag ? 0 : peak * ((t - lag) / tau) ** 2 * Math.exp(2 - (2 * (t - lag)) / tau));
  const A = (t) => 1 + (s.vax ? rise(t, 5, 100, 9) * cap : 0), B = (t) => 1 + (t > s.d2 ? (second ? rise(t - s.d2, 1.5, 5000, 7) : rise(t - s.d2, 5, 100, 9)) * cap : 0);
  const lg = (v) => Math.log10(Math.max(1, v)), day7 = s.vax && s.who === "same" ? A(s.d2 + 7) + B(s.d2 + 7) - 1 : B(s.d2 + 7), sick = day7 < 300;
  const pw = Math.round(day7);
  return (
    <Lab id="vaccine" title="Train an immune system" intro="On day 0 you may give a vaccine. Later, a real germ arrives. How many antibodies are ready a week after that? (Notice the scale: each line is ten times the one below.)" missions={[
      ["No vaccine: move the germ to day 40 and see how few antibodies are ready after a week.", !s.vax && s.help && s.d2 === 40],
      ["Give the vaccine and get more than 1,000 antibodies by day 7 of the infection.", s.vax && day7 > 1000],
      ["Show that memory is specific.", s.vax && s.who === "other" && s.help],
      ["Take away helper T cells and watch the vaccine fail.", s.vax && !s.help && s.who === "same"],
    ]}>
      <div className="clab-g"><div>
        <Pick label="Vaccine" options={[[false, "No vaccine"], [true, "Vaccine on day 0"]]} value={s.vax} on={(vax) => set({ vax })} />
        <Slider label="Germ arrives" show={`day ${s.d2}`} value={s.d2} min={20} max={90} step={5} on={(d2) => set({ d2 })} />
        <Pick label="Which germ" options={SHOT} value={s.who} on={(who) => set({ who })} />
        <Pick label="Helper T cells" options={[[true, "Helper T cells work"], [false, "Helper T cells gone"]]} value={s.help} on={(help) => set({ help })} />
        <Out items={[["Ready after a week", pw.toLocaleString()], ["How you feel", sick ? "Sick in bed" : "Barely notice"]]} /></div>
        <Plot x={[0, 120]} y={[0, 4]} xt={[0, 30, 60, 90, 120]} yt={[0, 1, 2, 3, 4]} fy={(v) => (10 ** v).toLocaleString()} xl="Day" yl="Antibodies" label="Antibody level over time on a scale of powers of ten">{(X, Y) => <>
          <line x1={X(s.d2)} x2={X(s.d2)} y1={Y(0)} y2={Y(4)} stroke={RED} strokeWidth="2" strokeDasharray="5 5" /><text x={X(s.d2) - 5} y={Y(3.8)} textAnchor="end" fontSize="13" fontWeight="800" fill={RED}>germ</text>
          <path d={curve((t) => lg(A(t)), 0, 120, X, Y, 240)} fill="none" stroke={GREEN} strokeWidth="3" /><path d={curve((t) => lg(B(t)), 0, 120, X, Y, 240)} fill="none" stroke={NAVY} strokeWidth="3" /></>}</Plot></div>
      <p style={{ margin: "0 0 10px", fontSize: 14 }}><b style={{ color: GREEN }}>Green</b>: antibodies from the vaccine. <b style={{ color: NAVY }}>Blue</b>: antibodies made against the germ.</p>
      {say(!s.help ? "No helper T cells, so nobody gives the order. The B cells are there and hardly respond. This is what untreated HIV does." : !s.vax ? "Day one of the investigation. The few matching cells need a week or more to multiply, and meanwhile you're sick." : s.who === "other" ? "A wonderful set of memory cells, all holding a photo of the wrong suspect. You start from scratch." : `Memory cells were waiting. The response starts within a couple of days and peaks far higher than the first one did.${s.d2 < 30 ? " You'd still have plenty of antibodies left from the vaccine, too." : ""}`)}
    </Lab>
  );
}

export const LABS = { tropism: Tropism, vaccine: Vaccine };
