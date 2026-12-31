// Puts the West Virginia course together: units, lessons, flashcards and questions with their choices shuffled the same way every time.
// Question ids ("3-14" = unit 3, question 14; "t1-7" = Practice Test 1, question 7) are saved with each student's answers, so the lists are append only.
import u01 from "./units/u01.js"; import u02 from "./units/u02.js"; import u03 from "./units/u03.js"; import u04 from "./units/u04.js"; import u05 from "./units/u05.js"; import u06 from "./units/u06.js"; import u07 from "./units/u07.js";
import u08 from "./units/u08.js"; import u09 from "./units/u09.js"; import u10 from "./units/u10.js"; import u11 from "./units/u11.js"; import u12 from "./units/u12.js"; import u13 from "./units/u13.js";
import t1 from "./tests/t1.js"; import t2 from "./tests/t2.js"; import t3 from "./tests/t3.js"; import t4 from "./tests/t4.js"; import t5 from "./tests/t5.js";
import { TESTED } from "./tested.js";

export const UNITS = [u01, u02, u03, u04, u05, u06, u07, u08, u09, u10, u11, u12, u13];
const seed = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const rng = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const shuffle = (list, key) => { const r = rng(seed(key)), a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Where the right answer goes for question n of a list: every block of five questions uses A, B, C, D and E once. */
const spot = (key, n) => shuffle([0, 1, 2, 3, 4], `${key}:${Math.floor(n / 5)}`)[n % 5];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
function question(id, key, n, [stem, right, why, wrong, extra]) {
  const correct = spot(key, n), rest = shuffle(wrong, id), items = [...rest.slice(0, correct), [right], ...rest.slice(correct)], L = "ABCDE";
  return { id, stem, extra, correct, choices: items.map((x) => x[0]), explanation: [`Correct: (${L[correct]}) ${cap(why)}`, ...items.map(([, r], i) => (i === correct ? "" : `(${L[i]}) is wrong because ${r}${r.endsWith(".") ? "" : "."}`))].filter(Boolean).join("\n") };
}
export const FIND = {}, LESSON = {}, BANK = {}, ORDER = [];
for (const u of UNITS) for (const l of u.lessons) { LESSON[l.id] = { ...l, unit: u.id }; ORDER.push(l.id); BANK[l.id] = []; }
for (const u of UNITS) u.questions.forEach((q, i) => { if (!q) return; const id = `${u.id}-${i + 1}`; FIND[id] = { ...question(id, `u${u.id}`, i, q.slice(1)), lesson: q[0], unit: u.id, bank: true }; BANK[q[0]].push(id); });
export const TESTS = [t1, t2, t3, t4, t5].map((list, k) => { const t = `t${k + 1}`; return { id: t, name: `Practice Test ${k + 1}`, ids: list.map((q, i) => { const id = `${t}-${i + 1}`, lesson = q[0].replace(/[a-z]$/, ""); FIND[id] = { ...question(id, t, i, q.slice(1)), box: q[0], lesson, unit: lesson.split(".")[0] }; return id; }) }; });
export const BOX = Object.fromEntries(TESTED.map((t) => [t[0], t]));
/** How many questions each unit gets on a 50-question test. */
export const SPREAD = [5, 3, 4, 3, 4, 5, 4, 4, 3, 4, 5, 3, 3];
