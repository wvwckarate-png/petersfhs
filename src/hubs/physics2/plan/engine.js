// The AP Physics 2 plan: which skill to learn on which day, which reviews come back, and which questions each one uses.
// Pure functions only (nothing saved here), so scripts/check-physics-plan.mjs can test them. Everything is planned from today on,
// so a missed day, a day off or an extra skill reshuffles the rest by itself.
// s = { c: { [skill]: card (see sat/review/schedule.js) + won: day the Day 7 review was first passed }, seen: { [question]: last day }, owe: { [question]: { g: days right since, d: last day, f: 1 if flagged, k: its skill } },
//       log: { [day]: { n: skills learned, r: reviews, x: reviews missed, q, ok, m: misses rounds, e: essays } }, off: { [day]: 1 = nothing at all, 2 = reviews only }, frq: { [id]: day }, plan: { by: [new skills, Sunday to Saturday], start, test: "YYYY-MM-DD", made, goal } }
import { fresh, next, stage, today, weekday } from "../../sat/review/schedule.js";
import { ORDER, SKILL, UNIT_ORDER } from "./skills.js";

export { weekday };
export const MOST = 3; // new skills in one day, extras included
export const FEWEST = 5; // questions in a review
export const dayOf = (iso) => (iso ? today(new Date(iso + "T12:00")) : 0);
export const weekend = (d) => weekday(d) === 0 || weekday(d) === 6;
export const DEFAULT_BY = [0, 1, 1, 0, 1, 1, 1], WED = 3;
const cap = (d) => (weekend(d) ? 4 : 9); // most reviews in one day; the rest slide to the next one

/** Later reviews (Day 14 and up) that would land on a weekend wait for Wednesday, so weekends stay light. */
const settle = (c) => (c.step >= 3 && weekend(c.due) ? { ...c, due: c.due + ((WED - weekday(c.due) + 7) % 7) } : c);
export const start = (day) => fresh(day);
export const advance = (c, how, day) => { const o = settle(next(c, how, day)); if (how === "pass" && c.step === 2 && !o.won) o.won = day; return o; };
/** ok of n right the first time: pass (moves up), hold (repeat tomorrow), miss (back to Day 1). */
export const result = (ok, n) => (ok / n >= 0.7 ? "pass" : ok / n >= 0.5 ? "hold" : "miss");
const byNeed = (a, b) => a[1].step - b[1].step || a[1].due - b[1].due;

/** Lays out every day from `day` to the test. extra = how many Wednesdays may take a new skill to catch up. */
function lay(s, day, extra) {
  const p = s.plan, test = dayOf(p.test), cards = Object.fromEntries(Object.entries(s.c).filter(([id]) => SKILL[id])), left = ORDER.filter((id) => !cards[id]);
  const learn = {}, review = {}, L = s.log[day] || {}; let last = 0, sure = 0, spare = extra;
  for (let d = day; d < test; d++) {
    const due = Object.entries(cards).filter(([, c]) => c.due <= d).sort(byNeed).slice(0, s.off?.[d] === 1 ? 0 : Math.max(0, cap(d) - (d === day ? L.r || 0 : 0)));
    for (const [id, c] of due) { (review[d] ||= []).push({ id, stage: stage(c) }); cards[id] = advance(c, "pass", d); if (c.step === 2) sure = Math.max(sure, d); }
    let q = d < p.start || s.off?.[d] ? 0 : p.by[weekday(d)];
    if (!q && !weekend(d) && d >= p.start && !s.off?.[d] && spare > 0 && left.length) { q = 1; spare--; }
    if (d === day) q = Math.max(0, q - (L.n || 0));
    for (const id of left.splice(0, q)) { (learn[d] ||= []).push(id); cards[id] = start(d); last = d; }
  }
  return { learn, review, last, sure, rest: left.length, extra: extra - spare, test };
}
/** The plan from today on, or null without one (or once the test is over). */
export function build(s, day) {
  const p = s.plan; if (!p || dayOf(p.test) <= day) return null;
  let P = lay(s, day, 0);
  if (p.goal) for (let k = 1; (P.last > p.goal || P.rest) && k <= 12; k++) { const Q = lay(s, day, k); if (Q.extra < k) { P = Q; break; } P = Q; }
  const left = ORDER.filter((id) => !s.c[id]), end = P.last || Math.max(0, ...ORDER.map((id) => s.c[id]?.d0 || 0)); let ahead = 0;
  if (p.goal && end && !P.rest) for (let d = Math.min(p.goal, end) + 1; d <= Math.max(p.goal, end); d++) if (p.by[weekday(d)]) ahead += end < p.goal ? 1 : -1;
  return { ...P, left, end, ahead, total: ORDER.length, now: P.learn[day] || [], due: P.review[day] || [], did: ORDER.filter((id) => s.c[id]?.d0 === day), won: ORDER.filter((id) => s.c[id]?.won).length };
}
export function newPlan(s, { by = DEFAULT_BY, start: st, test }, day) { const plan = { by, start: st, test, made: day }; const P = build({ ...s, plan }, day); return { ...plan, goal: P?.last || 0 }; }
/** The next skill for someone working ahead, or null (today's cap reached, or nothing left). */
export const another = (P) => (P && P.left.length && !P.now.length && P.did.length < MOST ? P.left[0] : null);

/** After the last new skill: practice exams on Wednesdays, essay exams on Fridays, essay practice on Mondays. During the lessons, one essay question each Wednesday.
    todo = { exams: [ids not finished], essays: [ids not finished] } */
export function extras(s, P, day, todo) {
  const out = {}, ex = [...todo.exams], fr = [...todo.essays]; let u = Object.keys(s.frq || {}).length; // each essay question moves on to the next unit
  for (let d = day; d < P.test - 1; d++) {
    if (s.off?.[d] || d < s.plan.start || (d === day && s.log[d]?.t)) continue; const w = weekday(d), after = !P.rest && d > P.end + 7;
    if (!after) { if (w === WED && (Object.keys(s.c).length || d > day) && !(d === day && s.log[day]?.e)) out[d] = { k: "essay" }; continue; }
    if (w === WED && ex.length) out[d] = { k: "exam", id: ex.shift() };
    else if (w === 5 && fr.length) out[d] = { k: "frqexam", id: fr.shift() };
    else if ((w === 1 || w === WED || w === 5) && !(d === day && s.log[d]?.e)) out[d] = { k: "essay", unit: UNIT_ORDER[u++ % UNIT_ORDER.length] };
  }
  return out;
}

/* ---- questions ---- */
const old = (s) => (a, b) => (s.seen[a] || 0) - (s.seen[b] || 0);
/** Questions owed for one skill: missed or flagged, and not looked at yet today. */
export const owed = (s, ids, day) => ids.filter((id) => s.owe[id] && s.owe[id].d < day).sort((a, b) => s.owe[a].d - s.owe[b].d);
/** Day 0: the first new questions on a skill. ids = every question it has. */
export function lessonSet(s, ids, day) {
  const unseen = ids.filter((id) => !s.seen[id]), n = Math.max(4, Math.min(weekend(day) ? 5 : 8, Math.ceil(ids.length * 0.4)));
  const set = unseen.slice(0, n); return set.length >= 4 ? set : [...set, ...ids.filter((id) => !set.includes(id)).sort(old(s)).slice(0, 4 - set.length)];
}
/** A review: what's owed, then a share of the new questions so all of them are used by Day 7, then the ones not seen for longest. */
export function reviewSet(s, ids, step, day) {
  const back = owed(s, ids, day).slice(0, 4), unseen = ids.filter((id) => !s.seen[id] && !back.includes(id)), share = step >= 2 ? unseen.length : Math.ceil(unseen.length / (3 - step));
  const set = [...back, ...unseen.slice(0, Math.min(share, 10))];
  return [...set, ...ids.filter((id) => !set.includes(id)).sort(old(s)).slice(0, Math.max(0, FEWEST - set.length))];
}
/** The "second chances" round: everything owed that today's reviews and lesson won't cover, oldest first. skillFor(id) gives a question's skill. */
export function chances(s, skillFor, P, day) {
  if (s.off?.[day] === 1) return [];
  const busy = new Set(P.due.map((r) => r.id)), n = [8, 8, 8, 15, 8, 8, 0][weekday(day)]; // none on Saturdays, more on Wednesdays
  return owed(s, Object.keys(s.owe), day).filter((id) => !busy.has(skillFor(id))).slice(0, s.log[day]?.m ? 0 : n);
}
/** What one answer does to the owed list: a miss (or a flag) goes on it, and it comes off after being right on two later days. */
export function note(s, id, ok, day, skill) {
  const o = s.owe[id];
  if (!ok) s.owe[id] = { g: 0, d: day, ...(skill ? { k: skill } : {}) };
  else if (o && o.d < day) { if (o.g + 1 >= 2) delete s.owe[id]; else s.owe[id] = { ...o, g: o.g + 1, d: day }; }
}
export const minutes = (n) => Math.round(n * 1.5);

/* ---- belts ----
   The adult belts, earned with skills won (Day 7 passed), in any order. Each has four stripes on the way to the next one. The fourth stripe on
   brown takes every skill there is, and black is Club 5 itself. Nothing earned is ever taken back. */
export const BELTS = [["White", 0], ["Blue", 10], ["Purple", 24], ["Brown", 39], ["Black", ORDER.length]];
const STEPS = BELTS.slice(0, -1).flatMap(([name, from], i) => { const to = BELTS[i + 1][1], last = i === BELTS.length - 2; return [0, 1, 2, 3, 4].map((k) => ({ at: from + Math[last ? "ceil" : "floor"](((to - from) * k) / (last ? 4 : 5)), i, name, stripes: k })); });
export function rank(s) {
  const per = UNIT_ORDER.map((u) => { const l = ORDER.filter((id) => SKILL[id].unit === u); return { u, n: l.length, won: l.filter((id) => s.c[id]?.won).length }; }), units = per.filter((x) => x.won === x.n).length, won = per.reduce((n, x) => n + x.won, 0);
  const k = STEPS.findLastIndex((x) => won >= x.at), { i, name, stripes } = s.club ? { i: 4, name: "Black", stripes: 0 } : STEPS[k], up = s.club ? null : STEPS[k + 1];
  return { per, units, marks: per.map((x) => x.won === x.n), won, i, name, stripes, label: `${name} belt${stripes ? `, ${stripes} ${stripes === 1 ? "stripe" : "stripes"}` : ""}`, next: up ? { need: up.at - won, what: up.stripes ? "your next stripe" : `your ${up.name.toLowerCase()} belt` } : null };
}
export const FIVE = 72; // the percent that estimates as a 5 (exams.js)
/** Club 5: every unit won, nothing owed, and a full practice exam in the 5 range. best = best exam percent, five = the cutoff. */
export const clubList = (s, best, five) => { const owing = Object.keys(s.owe).length, r = rank(s); return [["All seven units won", r.units === UNIT_ORDER.length, `${r.units} of ${UNIT_ORDER.length}`], ["No missed or flagged questions left", r.units === UNIT_ORDER.length && !owing, `${owing} to clear`], [`${five}% or better on a full practice exam`, best >= five, best ? `Best so far: ${best}%` : "None taken yet"]]; };
