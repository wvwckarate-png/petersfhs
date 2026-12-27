// Thin-lens math for the Lens Lab. Distances in cm. The object is `so` to the left of the lens.
// f > 0: converging, f < 0: diverging. si > 0: real image, on the right. si < 0: virtual image, on the left.
const near = (a, b, e = 1e-6) => Math.abs(a - b) < e;

export function image(so, f) {
  if (near(so, f)) return { si: Infinity, M: Infinity, none: true };
  const si = (so * f) / (so - f);
  return { si, M: -si / so, none: false };
}
/** The object distance that puts the image at si (null when no real object can do it). */
export function objectFor(si, f) {
  if (near(si, f)) return null;
  const so = (si * f) / (si - f);
  return so > 0 && Number.isFinite(so) ? so : null;
}

/** The three principal rays from the tip of an object of height h. y0 = height at the lens; slopes before and after it. */
export function rays(so, f, h) {
  const bend = (y, m) => m - y / f; // how a thin lens changes a ray's slope
  const make = (id, y0, m) => ({ id, y0, m1: m, m2: bend(y0, m) });
  const out = [make(1, h, 0), make(2, 0, -h / so)];
  if (!near(so, f)) { const m = -h / (so - f); out.push(make(3, h + m * so, m)); }
  return out;
}

/** What the image is like, in the words the AP exam uses. */
export function describe(so, f) {
  const { si, M, none } = image(so, f);
  if (none) return { none: true };
  const a = Math.abs(M);
  return { real: si > 0, upright: M > 0, size: near(a, 1, 0.005) ? "same" : a > 1 ? "larger" : "smaller" };
}
export const zone = (so, f) => (f < 0 ? "div" : near(so, 2 * f, 0.02 * f) ? "at2f" : near(so, f) ? "atf" : so > 2 * f ? "far" : so > f ? "mid" : "in");

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
export const num = (v, d = 1) => {
  if (!Number.isFinite(v)) return "∞";
  const r = Math.round(v * 10 ** d) / 10 ** d;
  return String(Object.is(r, -0) ? 0 : r).replace("-", "−");
};
/** The thin-lens equation worked with a common denominator. so and f must be whole numbers. */
export function work(so, f) {
  const L = lcm(so, f), a = L / f, b = L / so, top = a - b; // 1/f - 1/so = a/L - b/L (a carries the sign of f)
  const { si, M, none } = image(so, f);
  return { L, a, b, top, si, M, none };
}

// ---------- the endless practice ----------
const SETUPS = [];
for (let f = -30; f <= 30; f++) if (Math.abs(f) >= 5) for (let so = 4; so <= 60; so += 1) {
  if (so === f || so === -f) continue;
  const { si } = image(so, f);
  if (Number.isInteger(Math.round(si * 1e9) / 1e9) && Math.abs(si) <= 60 && Math.abs(si) >= 3) SETUPS.push({ so, f, si: Math.round(si) });
}
export { SETUPS };
const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
const shuffle = (a, rnd) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const words = (d) => (d.none ? "No image forms" : `${d.real ? "Real" : "Virtual"}, ${d.upright ? "upright" : "inverted"}, ${d.size === "same" ? "same size" : d.size}`);
const frac = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
const signed = (x) => String(x).replace("-", "−");
const lensName = (f) => (f > 0 ? "converging" : "diverging");

/** One made-up question: { kind, level, so, f, stem, choices: [{ t, why? }], correct, steps, picture } */
export function makeQuestion(kind, rnd = Math.random) {
  const finish = (q, right, wrong) => {
    const seen = new Set([right]), list = [];
    for (const [t, why] of wrong) if (!seen.has(t) && list.length < 3) { seen.add(t); list.push({ t, why }); }
    if (list.length < 3) return makeQuestion(kind, rnd); // two mistakes gave the same answer: use other numbers
    const choices = shuffle([{ t: right }, ...list], rnd);
    return { kind, ...q, choices, correct: choices.findIndex((c) => !c.why) };
  };
  if (kind === "type") {
    const s = pick(SETUPS, rnd), d = describe(s.so, s.f), z = zone(s.so, s.f);
    const why = (o) => (o.real !== d.real ? (d.real ? "the light really does meet on the far side here, because the object is outside F" : s.f < 0 ? "a diverging lens spreads the light, so it never meets on the far side" : "with the object inside F, the light leaves the lens still spreading, so it never meets")
      : `the image is ${d.size === "same" ? "the same size as" : d.size + " than"} the object: ${{ far: "the object is beyond 2F", mid: "the object is between F and 2F", at2f: "the object is at 2F", in: "the object is inside F", div: "a diverging lens always shrinks things" }[z]}`);
    const all = [[true, false, "smaller"], [true, false, "larger"], [true, false, "same"], [false, true, "larger"], [false, true, "smaller"]].map(([real, upright, size]) => ({ real, upright, size }));
    return finish({ so: s.so, f: s.f, picture: "setup", stem: `The object is ${{ far: "beyond 2F", mid: "between F and 2F", at2f: "exactly at 2F", in: "inside F", div: "in front of a diverging lens" }[z]}. What is the image like?`,
      steps: [s.f < 0 ? "Diverging lens: one answer, every time. Virtual, upright, smaller." : { far: "Beyond 2F: real, inverted, smaller. Think of a camera.", mid: "Between F and 2F: real, inverted, larger. Think of a projector.", at2f: "At 2F: real, inverted, same size, and the image is at 2F on the other side.", in: "Inside F: virtual, upright, larger. Think of a magnifying glass." }[z]] },
    words(d), shuffle(all.filter((o) => words(o) !== words(d)), rnd).map((o) => [words(o), why(o)]));
  }
  if (kind === "dist") {
    const { so, f, si } = pick(SETUPS, rnd), w = work(so, f), sum = (so * Math.abs(f)) / (so + Math.abs(f));
    const wrong = [[-si, si > 0 ? "the sign is flipped: a positive result means a real image on the far side" : "the minus sign was dropped, and it is what tells you the image is virtual"],
      f < 0 ? [image(so, -f).si, "it uses a positive f, but a diverging lens has a negative f"] : [sum, "it adds 1/f and 1/sₒ; the 1/sₒ has to be subtracted"],
      [f - so, "it subtracts the distances themselves; the equation works with 1 over each distance"], [so + f, "it adds the distances themselves; the equation works with 1 over each distance"], [f, "that is the focal length; the image is there only when the object is very far away"]]
      .filter(([v]) => Number.isFinite(v) && Math.abs(v) > 0.05).map(([v, y]) => [`${num(v)} cm`, y]);
    return finish({ so, f, picture: "setup", stem: `An object is ${so} cm from a ${lensName(f)} lens with a focal length of ${signed(f)} cm. What is the image distance, sᵢ?`, steps: null, w }, `${num(si)} cm`, [wrong[0], ...shuffle(wrong.slice(1), rnd)]);
  }
  if (kind === "mag") {
    const { so, f, si } = pick(SETUPS, rnd), g = gcd(si, so), sg = si > 0 ? "−" : "+", A = Math.abs(si), t = (n, d, s) => `${s}${frac(n, d)}`;
    return finish({ so, f, si, picture: "both", stem: `A ${lensName(f)} lens forms an image of an object. The object distance is ${so} cm and the image distance is ${signed(si)} cm. What is the magnification?`,
      steps: [`M = −sᵢ/sₒ = −(${signed(si)})/${so}${g > 1 || si < 0 ? ` = ${t(A, so, sg)}` : ""}.`, si > 0 ? "It is negative, so the image is inverted." : "It is positive, so the image is upright.", A === so ? "Its size is 1: same height as the object." : A > so ? "Its size is more than 1: larger than the object." : "Its size is less than 1: smaller than the object."] },
    t(A, so, sg), [[t(A, so, sg === "+" ? "−" : "+"), si > 0 ? "a real image from one lens is always inverted, so M is negative" : "a virtual image from one lens is always upright, so M is positive"], [t(so, A, sg), "the fraction is upside down: the image distance goes on top"], [t(so, A, sg === "+" ? "−" : "+"), "the fraction is upside down, and the sign is wrong as well"], [t(A + so, so, sg), "it adds the two distances before dividing"]]);
  }
  if (kind === "symbol") {
    const [n, d] = pick([[3, 1], [4, 1], [3, 2], [5, 2], [1, 2], [2, 3], [2, 1], [5, 1], [1, 3], [3, 4]], rnd), x = n / d; // so = (n/d) f
    const top = n, bot = n - d, sg = bot > 0 ? "" : "−", F = (a, b) => (a === b ? "f" : b === 1 ? `${a}f` : a === 1 ? `f/${b}` : `${a}f/${b}`), r = (a, b) => { const k = gcd(a, b); return F(Math.abs(a / k), Math.abs(b / k)); };
    return finish({ so: 12 * x, f: 12, picture: "setup", stem: `An object is a distance ${r(n, d)} from a converging lens of focal length f. In terms of f, where is the image?`,
      steps: [`1/sᵢ = 1/f − 1/sₒ, and 1/sₒ = 1/(${r(n, d)}) = ${frac(d, n)} of 1/f.`, `So 1/sᵢ = (1 − ${frac(d, n)})(1/f) = ${signed(frac(bot, n))} of 1/f.`, `Flip it: sᵢ = ${sg}${r(top, bot)}. ${bot > 0 ? "Positive: real, on the far side." : "Negative: virtual, on the object's side."}`] },
    `sᵢ = ${sg}${r(top, bot)}`, [[`sᵢ = ${sg ? "" : "−"}${r(top, bot)}`, bot > 0 ? "the object is outside F, so the image is real and sᵢ is positive" : "the object is inside F, so the image is virtual and sᵢ is negative"], [`sᵢ = ${r(n, n + d)}`, "it adds 1/f and 1/sₒ instead of subtracting"], [`sᵢ = ${sg}${r(bot, n)}`, "it forgets the last step: that is 1/sᵢ still waiting to be flipped"], [`sᵢ = ${r(n, d)}`, "the image distance matches the object distance only when the object is at 2f"], ["sᵢ = f", "the image is at f only when the object is very far away"], ["sᵢ = 2f", "the image is at 2f only when the object is at 2f too"]]);
  }
  // back: find f from the object distance and the magnification
  const s = pick(SETUPS.filter((q) => q.f > 0 && (Number.isInteger(Math.abs(q.si / q.so)) || Number.isInteger(Math.abs(q.so / q.si)))), rnd), { so, f, si } = s, real = si > 0, big = Math.abs(si) >= so, k = big ? Math.abs(si) / so : so / Math.abs(si);
  const size = k === 1 ? "the same height as the object" : big ? `${k} times as tall as the object` : `1/${k} as tall as the object`;
  return finish({ so, f, si, picture: "none", stem: `A converging lens forms ${real ? "a real" : "a virtual"} image that is ${size}. The object is ${so} cm from the lens. What is the focal length?`,
    steps: [`${real ? "Real means inverted, so M is negative" : "Virtual means upright, so M is positive"}: M = ${real ? "−" : "+"}${big ? k : "1/" + k}.`, `sᵢ = −M·sₒ = ${signed(si)} cm.`, `1/f = 1/${so} + 1/(${signed(si)}), so f = ${f} cm.`] },
  `${f} cm`, [[k === 1 ? null : image(so, 1).si && `${num((so * -si) / (so - si))} cm`, "it uses the wrong sign for the image distance: " + (real ? "real means positive" : "virtual means negative")], [`${num(Math.abs(si))} cm`, "that is the size of the image distance, not the focal length"], [`${num(so / 2)} cm`, "that would be right only if the image were real and the same size as the object"], [`${num(so + Math.abs(si))} cm`, "it adds the distances themselves instead of 1 over each distance"], [`${so} cm`, "an object at the focal point forms no image at all"]].filter(([t]) => t && !/^−/.test(t) && !/∞/.test(t)));
}
export const KINDS = [["type", "Picture it"], ["dist", "Find the image"], ["mag", "Magnification"], ["symbol", "No numbers"], ["back", "Work backward"]];
