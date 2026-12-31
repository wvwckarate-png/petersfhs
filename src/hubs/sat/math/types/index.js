// Every SAT math question type, in teaching order. Type ids and the order of the patterns inside a type are saved with
// each student's progress and missed questions: never rename an id, and only add new patterns at the end of a type.
import algebra from "./algebra";
import advanced from "./advanced";
import data from "./data";
import geometry from "./geometry";
import { EIGHT } from "./eight";
import { MORE, NEW_GEOMETRY } from "./more";
import { TOP } from "./top";
import { rng } from "../lib.js";

export const AREAS = [
  { id: "algebra", name: "Algebra", about: "13 to 15 of the 44 math questions", types: algebra },
  { id: "advanced", name: "Advanced Math", about: "13 to 15 of the 44 math questions", types: advanced },
  { id: "data", name: "Problem-Solving and Data Analysis", about: "5 to 7 of the 44 math questions", types: data },
  { id: "geometry", name: "Geometry and Trigonometry", about: "5 to 7 of the 44 math questions", types: [...geometry, ...NEW_GEOMETRY] },
];
export const TYPES = AREAS.flatMap((a) => a.types.map((t) => ({ ...t, T: [...t.T, ...(EIGHT[t.id] || []), ...(MORE[t.id] || []), ...(TOP[t.id] || [])], area: a.id })));
/** Pattern numbers of a type at the given levels: 1 to 3 are the course, 4 is the 800 level. */
export const at = (t, ...lv) => t.T.map((x, k) => [x[0], k]).filter(([l]) => lv.includes(l)).map(([, k]) => k);
export const TYPE = Object.fromEntries(TYPES.map((t) => [t.id, t]));

/** One question: { q, fig, ch, ans | grid, ex, level, type, k, seed }. The same (type, k, seed) always gives the same question. */
export function make(type, k, seed) {
  const [level, fn] = TYPE[type].T[k];
  for (let i = 0; i < 4000; i++) { // some number choices don't work out nicely; those patterns return null and we draw again
    const q = fn(rng(seed + i * 7919));
    if (q) return { ...q, level, type, k, seed };
  }
  throw new Error(`No question from ${type}.${k}`);
}
export const newSeed = () => Math.floor(Math.random() * 1e9);
