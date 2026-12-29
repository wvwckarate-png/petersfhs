// The Horseshoe Club plan: which lesson comes on which day, which reviews come back, and the test-prep stretch at the end. Pure functions only.
// Everything is planned from today on, so a missed day, a day off or an extra lesson moves the rest by itself.
// s = { c: { [lesson]: card (sat/review/schedule.js) + won: day the Day 7 review was first passed }, seen: { [question]: last day }, owe: { [question]: { g: later days right, d: last day } },
//       log: { [day]: { n lessons, r reviews, x reviews not passed, q questions, ok right, t tests, w weak-spot rounds } }, off: { [day]: 1 = day off, 2 = reviews only }, tests: [{ id, at, ok, n, u: { [unit]: [right, asked] } }],
//       plan: { by: [lessons, Sunday to Saturday], start, test: "YYYY-MM-DD", made, goal } }
import { fresh, next, stage, streak, today, weekday, level } from "../../sat/review/schedule.js";
import { NAMES, ORDER, UNIT_NAMES, unitOf } from "./lessons.js";

export const dayOf = (iso) => (iso ? today(new Date(iso + "T12:00")) : 0);
export const isoOf = (d) => new Date(d * 864e5).toISOString().slice(0, 10);
export const TEST = "2029-03-01", BY = [0, 1, 0, 1, 0, 1, 0], PREP = 56, MOST = 3, CAP = 5; // PREP = the last eight weeks; MOST = lessons in one day; CAP = reviews in one day
export const PASS = 0.8, BEST = 45; // BEST = right answers out of 50 for the black belt
export const start = (day) => fresh(day);
export const advance = (c, how, day) => { const o = next(c, how, day); if (how === "pass" && c.step === 2 && !o.won) o.won = day; return o; };
export const result = (ok, n) => (ok / n >= 0.75 ? "pass" : ok / n >= 0.5 ? "hold" : "miss");
const byNeed = (a, b) => a[1].step - b[1].step || a[1].due - b[1].due;

export function build(s, day) {
  const p = s.plan, test = dayOf(p?.test); if (!p || test <= day) return null;
  const cards = { ...s.c }, left = ORDER.filter((id) => !cards[id]), learn = {}, review = {}, L = s.log[day] || {}; let last = 0, sure = 0;
  for (let d = day; d < test; d++) {
    const due = Object.entries(cards).filter(([, c]) => c.due <= d).sort(byNeed).slice(0, s.off[d] === 1 ? 0 : Math.max(0, CAP - (d === day ? L.r || 0 : 0)));
    for (const [id, c] of due) { (review[d] ||= []).push({ id, stage: stage(c) }); cards[id] = advance(c, "pass", d); if (c.step === 2) sure = Math.max(sure, d); }
    let q = d < p.start || s.off[d] ? 0 : p.by[weekday(d)]; if (d === day) q = Math.max(0, q - (L.n || 0));
    for (const id of left.splice(0, q)) { (learn[d] ||= []).push(id); cards[id] = start(d); last = d; }
  }
  const end = last || Math.max(0, ...ORDER.map((id) => s.c[id]?.d0 || 0)), rest = left.length; let ahead = 0;
  if (p.goal && end && !rest) for (let d = Math.min(p.goal, end) + 1; d <= Math.max(p.goal, end); d++) if (p.by[weekday(d)]) ahead += end < p.goal ? 1 : -1;
  return { learn, review, last, end, sure, rest, test, ahead, prep: Math.max(test - PREP, p.start), left: ORDER.filter((id) => !s.c[id]), now: learn[day] || [], due: review[day] || [] };
}
export const newPlan = (s, plan, day) => { const p = { ...plan, made: plan.made || day, goal: 0 }, P = build({ ...s, plan: p }, day); return { ...p, goal: P?.last || 0 }; };
/** The last eight weeks: a practice test every Saturday, and two rounds on weak spots in the week between. */
export function extra(s, P, d, day) {
  if (!P || d < P.prep || d < s.plan.start || d >= P.test - 1 || s.off[d] || P.rest) return null; const w = weekday(d), L = d === day ? s.log[d] || {} : {};
  return w === 6 ? (L.t ? null : "test") : w === 2 || w === 4 ? (L.w ? null : "weak") : null;
}
export const another = (s, P, day) => { const n = s.log[day]?.n || 0; return P && P.left.length && !P.now.length && n < MOST ? P.left[0] : null; };

/* ---- questions ---- */
const old = (s) => (a, b) => (s.seen[a] || 0) - (s.seen[b] || 0);
export const owed = (s, ids, day) => ids.filter((id) => s.owe[id] && s.owe[id].d < day).sort((a, b) => s.owe[a].d - s.owe[b].d);
/** Up to n questions: what was missed first, then new ones, then the ones not seen for longest. */
export const pick = (s, ids, n, day) => { const back = owed(s, ids, day), unseen = ids.filter((id) => !s.seen[id] && !back.includes(id)); return [...back, ...unseen, ...ids.filter((id) => !back.includes(id) && !unseen.includes(id)).sort(old(s))].slice(0, n); };
/** A miss goes on the list and comes off after being right on two later days. */
export function note(s, id, ok, day) { const o = s.owe[id]; if (!ok) s.owe[id] = { g: 0, d: day }; else if (o && o.d < day) { if (o.g + 1 >= 2) delete s.owe[id]; else s.owe[id] = { g: o.g + 1, d: day }; } }

/* ---- belts and stars ----
   A lesson is won when its Day 7 review is passed, and it stays won. Lessons won earn stripes and belts; a whole unit won lights one of the 13 stars. */
export const BELTS = [["White", 0], ["Blue", 10], ["Purple", 24], ["Brown", 42], ["Black", ORDER.length]];
const STEPS = BELTS.slice(0, -1).flatMap(([name, from], i) => { const to = BELTS[i + 1][1], end = i === BELTS.length - 2; return [0, 1, 2, 3, 4].map((k) => ({ at: from + Math[end ? "ceil" : "floor"](((to - from) * k) / (end ? 4 : 5)), i, name, stripes: k })); });
export function rank(s) {
  const per = Object.keys(UNIT_NAMES).map((u) => { const l = ORDER.filter((id) => unitOf(id) === u); return { u, name: UNIT_NAMES[u], n: l.length, won: l.filter((id) => s.c[id]?.won).length }; }).sort((a, b) => a.u - b.u), won = per.reduce((n, x) => n + x.won, 0);
  const k = STEPS.findLastIndex((x) => won >= x.at), { i, name, stripes } = s.club ? { i: 4, name: "Black", stripes: 0 } : STEPS[k], up = s.club ? null : STEPS[k + 1];
  return { per, stars: per.map((x) => x.won === x.n), lit: per.filter((x) => x.won === x.n).length, won, i, name, stripes, label: `${name} belt${stripes ? `, ${stripes} ${stripes === 1 ? "stripe" : "stripes"}` : ""}`, next: up ? { need: up.at - won, what: up.stripes ? "your next stripe" : `your ${up.name.toLowerCase()} belt` } : null };
}
export const best = (s) => Math.max(0, ...s.tests.map((t) => t.ok));
export const clubList = (s) => { const r = rank(s), o = Object.keys(s.owe).length, b = best(s); return [["All 13 stars lit", r.lit === 13, `${r.lit} of 13`], ["No missed questions left to clear", r.lit === 13 && !o, `${o} to clear`], [`${BEST} of 50 or better on a practice test`, b >= BEST, b ? `Best so far: ${b} of 50` : "None taken yet"]]; };

/* ---- report: her own page and the parent page both use this ---- */
const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`, monday = (d) => d - ((weekday(d) + 6) % 7);
const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`);
export const EMPTY = { c: {}, seen: {}, owe: {}, log: {}, off: {}, open: {}, tests: [], ask: {}, lab: {}, ts: 0 };
export function wvReport(raw, day) {
  if (!raw || (!raw.plan && !Object.keys(raw.c || {}).length && !Object.keys(raw.seen || {}).length)) return null;
  const s = { ...EMPTY, ...raw }, { plan } = s, P = build(s, day), skill = (id) => ({ id, name: NAMES[id], unit: unitOf(id) });
  const learned = {}; for (const [id, c] of Object.entries(s.c)) (learned[c.d0] ||= []).push(id);
  const test = P?.test || 0, days = Object.keys(s.log).map(Number), from = Math.min(day, ...days, ...(plan ? [plan.made] : [])), to = Math.max(day + 13, !P ? 0 : test - day <= 240 ? test : P.end + 14), lastDay = P?.left.length ? day : Math.max(0, ...Object.keys(learned).map(Number));
  const on = (d) => {
    const l = { n: 0, r: 0, x: 0, q: 0, ok: 0, t: 0, w: 0, ...s.log[d] }, work = d <= day && l.q + l.n + l.r + l.t > 0, fresh = P?.learn[d] || [], reviews = d >= day ? P?.review[d] || [] : [], ex = d >= day ? extra(s, P, d, day) : null, off = s.off[d], more = [];
    if (d <= day) { if (l.q) more.push(`✓ ${some(l.q, "question")}, ${Math.round((l.ok / l.q) * 100)}% right`); if (l.t) more.push("✓ Practice test finished"); if (l.w) more.push("✓ Weak spots round"); }
    if (ex) more.push(ex === "test" ? "Practice test" : "Weak spots round"); if (off && d >= day) more.push(off === 1 ? "Day off" : "Reviews only");
    const lesson = plan && !off && d >= plan.start && d <= lastDay && plan.by[weekday(d)] > 0;
    return { d, ...l, w: 0, learned: d <= day ? learned[d] || [] : [], fresh, reviews, more, off, mark: ex === "test" ? "exam" : ex ? "review" : off === 1 ? "off" : "", test: test === d, frame: s.plan?.weeks || 0, state: test === d ? "test" : work ? "did" : d === day ? "today" : d < day ? (lesson ? "missed" : "off") : fresh.length || reviews.length || ex ? "ahead" : off ? "off" : "rest" };
  };
  const none = { days: 0, n: 0, r: 0, x: 0, w: 0, missed: 0 }, span = (a, b) => { let o = none; for (let d = Math.max(a, from); d <= Math.min(b, day); d++) { const e = on(d); o = { days: o.days + (e.state === "did" ? 1 : 0), n: o.n + e.n, r: o.r + e.r, x: o.x + e.x, w: 0, missed: o.missed + (e.state === "missed" ? 1 : 0) }; } return o; }, weeks = []; for (let m = monday(day); m + 6 >= from; m -= 7) weeks.push({ m, ...span(m, m + 6) });
  const when = {}; for (const [d, l] of Object.entries(P?.learn || {})) for (const id of l) when[id] = +d;
  const every = ORDER.map((id) => { const c = s.c[id]; return { ...skill(id), level: level(c), learned: c?.d0 || 0, plan: when[id] || 0, due: c?.due || 0, won: !!c?.won, miss: c?.miss || 0 }; });
  const L = on(day), ex = P && extra(s, P, day, day), did = [L.n && some(L.n, "new lesson"), L.r && some(L.r, "review"), L.t && "a practice test"].filter(Boolean), todo = [P?.due.length && some(P.due.length, "review"), P?.now.length && some(P.now.length, "new lesson"), ex && (ex === "test" ? "a practice test" : "a weak spots round")].filter(Boolean);
  if (!did.length && L.q) did.push(some(L.q, "question"));
  return {
    s, P, skill, exam: "Test", word: "lesson", missWord: "not passed yet", extra: ex, hasPlan: !!plan, state: !plan ? "none" : !P ? "over" : day < plan.start && !did.length ? "soon" : !todo.length ? (did.length ? "done" : "off") : did.length ? "part" : "waiting", did: list(did), todo: list(todo), begins: plan?.start || 0, off: s.off[day] || 0,
    names: { due: (P?.due || []).map((x) => NAMES[x.id]), fresh: (P?.now || []).map((id) => NAMES[id]) }, next: P ? Math.min(...Object.keys(P.learn).map(Number)) : 0, another: another(s, P, day),
    plan: P && { frame: s.plan.weeks || 0, days: P.test - day, learned: Object.keys(s.c).length, total: ORDER.length, ahead: P.ahead, last: P.last, late: P.rest, prep: P.prep }, cal: { from, to, on, total: span(from, day), weeks }, sure: P?.sure || 0, test, run: streak(s.log, day), week: span(day - 6, day),
    every, weak: every.filter((x) => x.level === 1).sort((a, b) => b.miss - a.miss), rank: rank(s), owing: Object.keys(s.owe).length, seen: Object.keys(s.seen).filter((id) => /^\d/.test(id)).length, best: best(s), club: clubList(s), inClub: s.club || 0,
  };
}
