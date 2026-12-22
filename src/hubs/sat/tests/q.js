// Helpers for writing practice test questions. Text format is the same as the math course (~math~, **bold**), and a
// line break in the question starts a new line; a line that is only ~math~ is centered, like on the real test.
export const R = String.raw;
/** Multiple choice: id, math course type it belongs to, question, four choices, letter of the answer, steps, extras */
export const mc = (id, type, q, ch, letter, ex, more = {}) => ({ id, type, q, ch, ans: "ABCD".indexOf(letter), ex, ...more });
/** Typed answer: a number, or [top, bottom] for a fraction */
export const spr = (id, type, q, a, ex, more = {}) => ({ id, type, q, grid: Array.isArray(a) ? a[0] / a[1] : a, show: Array.isArray(a) ? `~\\frac{${a[0]}}{${a[1]}}~` : `~${a}~`, ex, ...more });
