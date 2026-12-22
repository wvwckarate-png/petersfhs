// The 11 Reading and Writing question types, in the order the real test asks them. Type ids are saved with progress.
import one from "./types1.js";
import two from "./types2.js";

export const AREAS = [
  { id: "craft", name: "Craft and Structure", about: "Words, purpose, and comparing two texts" },
  { id: "info", name: "Information and Ideas", about: "Main ideas, evidence, graphs and reasoning" },
  { id: "grammar", name: "Standard English Conventions", about: "Punctuation and grammar" },
  { id: "expression", name: "Expression of Ideas", about: "Transitions and student notes" },
];
export const TYPES = [...one, ...two];
export const TYPE = Object.fromEntries(TYPES.map((t) => [t.id, t]));
export const Q = Object.fromEntries(TYPES.flatMap((t) => t.T).filter(Boolean).map((q) => [q.id, q]));
