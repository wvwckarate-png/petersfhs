// Practice questions with graphs, tables and models (AP Biology, AP Chemistry, and the second group for AP Physics 2).
// D() gives one figure to a group of questions; every question can also stand alone, because reviews mix them.
// w = choices the builder shuffles (the correct one first), n = choices in order, such as numbers (the correct one is the plain string).
const list = (x) => Object.fromEntries(x.filter(Array.isArray));
export const w = (sec, s, ok, wrong, e) => ({ sec, s, c: [ok, ...wrong.map((x) => x[0])], a: 0, wrong: list(wrong), e });
export const n = (sec, s, c, e) => ({ sec, s, c: c.map((x) => (Array.isArray(x) ? x[0] : x)), a: c.findIndex((x) => !Array.isArray(x)), wrong: list(c), e, fixed: true });
export const D = (intro, figures, qs) => qs.map((q) => ({ ...q, s: intro ? `${intro} ${q.s}` : q.s, figures: [figures].flat() }));
export * from "./figlib.mjs";
