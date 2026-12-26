// Authoring helpers for pools whose explanations give a reason for every wrong choice.
// The builder places the choices, then compose() writes "Correct: (X) …" and "(Y) is wrong because …" for the final letters.
// Each wrong choice is [text, reason]; the reason completes "is wrong because …".
// o.topic ("10.3 Electric Fields") names the study-guide section when word matching would link the wrong one.
// sk = the AP Physics 2 skill the question exercises (2.A derive, 2.B calculate, 2.C compare, 2.D scaling, 3.B claim, 3.C justify).
const map = (list) => Object.fromEntries(list.filter((x) => Array.isArray(x)).map(([t, r]) => [t, r]));
const txt = (x) => (Array.isArray(x) ? x[0] : x);
/** Ordered choices (numbers, expressions); the correct one is a plain string. */
export const N = (u, sk, s, c, why, o = {}) => ({ kind: "q", u, sk, s, c: c.map(txt), a: c.findIndex((x) => !Array.isArray(x)), e: why, wrong: map(c), fixed: true, keep: o.keep, figures: o.figures, topic: o.topic });
/** Choices the builder may shuffle; the correct one is a plain string. */
export const W = (u, sk, s, c, why, o = {}) => { const ok = c.find((x) => !Array.isArray(x)); return { kind: "q", u, sk, s, c: [ok, ...c.filter((x) => Array.isArray(x)).map(txt)], a: 0, e: why, wrong: map(c), fixed: false, figures: o.figures, topic: o.topic }; };
export const G = (u, stim, qs) => ({ kind: "set", u, stim, qs });
export function compose(choices, a, why, wrong) {
  const L = "ABCD", dot = (t) => (/[.!?]$/.test(t) ? t : t + ".");
  return `Correct: (${L[a]}) ${dot(choices[a])} ${why}\n\n` + choices.map((c, i) => { if (i === a) return null; if (!wrong[c]) throw new Error(`no reason for "${c}"`); return `(${L[i]}) is wrong because ${dot(wrong[c])}`; }).filter(Boolean).join("\n");
}
export { fig, table } from "./figlib.mjs";
