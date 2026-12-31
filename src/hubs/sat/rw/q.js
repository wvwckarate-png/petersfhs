// Helpers for Reading and Writing questions (used by the practice tests and the course).
// Passage format: a line break starts a paragraph, "- " starts a bullet, <<...>> is underlined, *...* is italic,
// **...** is bold and ______ is the blank. The right answer is always written FIRST; seat() puts it in its place.
const ASK = {
  words: "Which choice completes the text with the most logical and precise word or phrase?",
  infer: "Which choice most logically completes the text?",
  bound: "Which choice completes the text so that it conforms to the conventions of Standard English?",
  form: "Which choice completes the text so that it conforms to the conventions of Standard English?",
  trans: "Which choice completes the text with the most logical transition?",
};
for (const k of ["commas", "colons", "apos", "tense", "verbform", "pronouns", "modifiers"]) ASK[k] = ASK.bound;
/** id, type, passage, question (null = the usual one), [right, wrong, wrong, wrong], why */
export const rw = (id, type, p, q, ch, ex, more = {}) => ({ id, type, p, q: q || ASK[type], ch, ans: 0, ex: [].concat(ex), ...more });
/** Notes question: notes, goal, choices, why */
export const notes = (id, list, goal, ch, ex) => rw(id, "synth", "While researching a topic, a student has taken the following notes:\n" + list.map((x) => "- " + x).join("\n"),
  `The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, ch, ex);

function random(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const mix = (a, r) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
/** Spread the right answers evenly over A to D. The same seed always gives the same order, so saved answers keep their meaning. */
export function seat(list, seed) {
  const r = random(seed), spots = mix(list.map((_, i) => i % 4), r);
  return list.map((q, i) => { const wrong = mix(q.ch.slice(1), r), ch = [...wrong]; ch.splice(spots[i], 0, q.ch[0]); return { ...q, ch, ans: spots[i] }; });
}
