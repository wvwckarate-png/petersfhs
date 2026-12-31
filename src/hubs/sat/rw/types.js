// The Reading and Writing skills, in about the order the real test asks them. Type ids and question ids are saved with progress: never rename them.
// There were 11 until December 30, 2026, when "bound" and "form" were split so that each grammar rule has its own lesson.
import one from "./types1.js";
import two from "./types2.js";
import three from "./types3.js";
import CORE from "./core1.js";
import { rw } from "./q.js";

export const AREAS = [
  { id: "craft", name: "Craft and Structure", about: "Words, purpose, and comparing two texts" },
  { id: "info", name: "Information and Ideas", about: "Main ideas, evidence, graphs and reasoning" },
  { id: "grammar", name: "Standard English Conventions", about: "Punctuation and grammar" },
  { id: "expression", name: "Expression of Ideas", about: "Transitions and student notes" },
];
/** Questions that moved to a new skill. They keep the ids they were saved under. */
const SPLIT = { commas: "bound-2 bound-4 bound-6 bound-7 bound-8 bound-14 bound-15 bound-18", colons: "bound-3 bound-9 bound-12 bound-17 bound-19", apos: "form-4 form-6 form-17", tense: "form-5 form-9 form-10 form-14 form-19", modifiers: "form-3 form-11 form-15", pronouns: "form-21", verbform: "form-12 form-18" };
const MOVED = Object.fromEntries(Object.entries(SPLIT).flatMap(([t, l]) => l.split(" ").map((id) => [id, t])));
const old = [...one, ...two].flatMap((t) => t.T).filter(Boolean).map((q) => (MOVED[q.id] ? { ...q, type: MOVED[q.id] } : q));
const pool = (id) => [...old.filter((q) => q.type === id), ...(CORE[id] || []).map((a, i) => a && rw(`${id}-x${i + 1}`, id, ...a)).filter(Boolean)]; // new questions: x1, x2 ...
const ORDER = "words purpose cross ideas evidence data infer bound commas colons form tense verbform pronouns apos modifiers trans synth".split(" "), all = Object.fromEntries([...one, ...two, ...three].map((t) => [t.id, t]));
export const TYPES = ORDER.map((id) => ({ ...all[id], T: pool(id) }));
export const TYPE = Object.fromEntries(TYPES.map((t) => [t.id, t]));
export const Q = Object.fromEntries(TYPES.flatMap((t) => t.T).map((q) => [q.id, q]));
/** The skills that raise a score fastest: rules you can learn once, about half the section. In the order to learn them. */
export const FAST = "bound commas trans form colons synth apos tense verbform pronouns modifiers words".split(" ");
