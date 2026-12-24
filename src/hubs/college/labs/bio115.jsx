// Interactive labs for BIOL 115.
import React from "react";
import { useLab, Lab, Slider, Out, Plot, fix } from "./kit";

const BLUE = "#002855", COL = ["#2E6BC6", "#D2451E", "#2C7A3F", "#7A3FB8", "#E8734A", "#B08400"];
const G = 60, START = 0.2;

/* Six populations, same rules, different luck. */
function run(N, adv) { // adv: extra offspring (percent) for each copy of the allele
  return Array.from({ length: 6 }, () => {
    let p = START; const out = [p];
    for (let g = 0; g < G; g++) {
      const w = 1 + adv / 100, q = 1 - p, avg = p * w + q; let pick = (p * w) / avg, c = 0;
      for (let k = 0; k < 2 * N; k++) if (Math.random() < pick) c++;
      p = c / (2 * N); out.push(p);
    }
    return out;
  });
}
const SIZES = [5, 10, 25, 50, 100, 250, 500, 1000];
function Evolve() {
  const [s, set] = useLab("evolve", { n: 1, adv: 0, lines: null, seen: {} });
  const N = SIZES[s.n];
  const go = () => set((o) => {
    const lines = run(SIZES[o.n], o.adv), end = lines.map((l) => l[G]), lost = end.filter((v) => v === 0).length, fixed = end.filter((v) => v === 1).length, seen = { ...o.seen }, big = SIZES[o.n] >= 250;
    if (o.adv === 0 && lost + fixed >= 3) seen.drift = 1;
    if (o.adv === 0 && big && end.every((v) => v > 0 && v < 1)) seen.calm = 1;
    if (o.adv >= 5 && big && end.every((v) => v > 0.6)) seen.select = 1;
    if (o.adv > 0 && lost >= 1) seen.unlucky = 1;
    return { lines, seen };
  });
  const end = s.lines ? s.lines.map((l) => l[G]) : [], lost = end.filter((v) => v === 0).length, fixed = end.filter((v) => v === 1).length;
  const say = !s.lines ? "Each line will be one island. All six start with the allele at 20%. Press the button."
    : s.adv === 0 ? (lost + fixed >= 3 ? "Nobody's allele was better. In a crowd this small, luck picked the winners." : N >= 250 ? "Same luck, but averaged over a big crowd. The lines only wobble." : "Pure chance. Run it again and you'll get a completely different picture.")
      : s.adv > 0 ? (lost ? `A helpful allele, and it still disappeared on ${lost} of 6 islands. Better isn't the same as lucky.` : N >= 250 ? "All six islands agree. That's what selection looks like: same direction every time." : "It mostly climbs, with some stumbling. Selection is steering, and drift is bumping the wheel.")
        : lost === 6 ? "A harmful allele, gone from every island." : fixed ? "A harmful allele took over somewhere. In a tiny population, luck can beat selection." : "It's harmful, so it falls. The smaller the island, the bumpier the ride.";
  return (
    <Lab id="evolve" title="Six islands" intro="Six islands each get the same starting population. One allele begins at 20%. You decide how many animals live on each island and whether the allele helps." missions={[
      ["With no advantage, make at least three islands lose the allele or end up with nothing else.", !!s.seen.drift],
      ["Still with no advantage, keep both alleles alive on all six islands.", !!s.seen.calm],
      ["Give the allele an advantage and get all six islands above 60%.", !!s.seen.select],
      ["Make a helpful allele go extinct on at least one island.", !!s.seen.unlucky],
    ]}>
      <div className="clab-g">
        <div>
          <Slider label="Animals on each island" show={`${N}`} value={s.n} min={0} max={SIZES.length - 1} step={1} on={(n) => set({ n, lines: null })} />
          <Slider label="Effect of the allele on offspring" show={s.adv === 0 ? "none" : `${s.adv > 0 ? "+" : "−"}${Math.abs(s.adv)}% per copy`} value={s.adv} min={-20} max={20} step={5} on={(adv) => set({ adv, lines: null })} />
          <div className="clab-r"><button type="button" className="go" onClick={go}>{s.lines ? `Run another ${G} generations from the start` : `Run ${G} generations`}</button></div>
          <Out items={[["Lost it", s.lines ? `${lost} of 6` : "–"], ["Only this allele left", s.lines ? `${fixed} of 6` : "–"], ["Average now", s.lines ? `${fix((100 * end.reduce((a, b) => a + b, 0)) / 6, 0)}%` : "20%"]]} />
          <div className="clab-say" aria-live="polite">{say}</div>
        </div>
        <Plot x={[0, G]} y={[0, 100]} xt={[0, 20, 40, 60]} yt={[0, 25, 50, 75, 100]} xl="generations" yl="allele frequency (%)" h={310} label={s.lines ? `Allele frequency on six islands over ${G} generations: lost on ${lost}, the only allele on ${fixed}` : "Empty graph, ready to run"}>{(X, Y) => s.lines
          ? s.lines.map((l, i) => <path key={i} d={l.map((v, g) => `${g ? "L" : "M"}${X(g).toFixed(1)} ${Y(v * 100).toFixed(1)}`).join("")} fill="none" stroke={COL[i]} strokeWidth="2.6" strokeLinejoin="round" />)
          : <circle cx={X(0)} cy={Y(20)} r="7" fill={BLUE} />}</Plot>
      </div>
    </Lab>
  );
}

export const LABS = { evolve: Evolve };
