// A Club 5 plan (AP Physics 2, Biology and Chemistry): which skill to learn on which day, which reviews come back, and which questions each one uses.
// Pure functions only (nothing saved here), so scripts/check-physics-plan.mjs and check-club5.mjs can test them. Everything is planned from today on,
// so a missed day, a day off or an extra skill reshuffles the rest by itself.
// s = { c: { [skill]: card (see sat/review/schedule.js) + won: day the Day 7 review was first passed }, seen: { [question]: last day }, owe: { [question]: { g: days right since, d: last day, f: 1 if flagged, k: its skill } },
//       log: { [day]: { n: skills learned, r: reviews, x: reviews missed, q, ok, m: misses rounds, e: essays } }, off: { [day]: 1 = nothing at all, 2 = reviews only }, frq: { [id]: day }, plan: { by: [new skills, Sunday to Saturday], start, test: "YYYY-MM-DD", made, goal },
//       base: { [skill]: [right, asked] } earlier work counted when the plan started; a card with cr: 1 came from it and is waiting for its check-up }
import { fresh, next, stage, today, weekday } from "../../sat/review/schedule.js";

export { weekday };
export const MOST = 3; // new skills in one day, extras included
export const FEWEST = 5; // questions in a review
export const dayOf = (iso) => (iso ? today(new Date(iso + "T12:00")) : 0);
export const weekend = (d) => weekday(d) === 0 || weekday(d) === 6;
export const DEFAULT_BY = [0, 1, 1, 0, 1, 1, 1];
export const COUNT = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const WED = 3;
/** What a waiting review is called. A check-up is the first look at a skill that came in from earlier work. */
export const stageOf = (c) => (c.cr ? "Check-up" : stage(c));
export const start = (day) => fresh(day);
/** ok of n right the first time: pass (moves up), hold (repeat tomorrow), miss (back to Day 1). */
export const result = (ok, n) => (ok / n >= 0.7 ? "pass" : ok / n >= 0.5 ? "hold" : "miss");
export const minutes = (n) => Math.round(n * 1.5);

/** course: skills (in learning order), belts (skills won for blue, purple and brown), five (the exam percent that estimates as a 5),
    exams and essays (ids of the full practice exams), week { exam, essays, rest } (which weekdays they fall on; rest = the day later reviews move to), essayCount (single essay questions in the hub).
    beltTest: the course has no full practice exams, so a mixed round of 40 questions stands in for them (its one exam id is "belt-test", passed at `five` percent).
    gentle: offer lighter paces than usual, so the plan lasts about as long as the class.
    check { turn, n, minutes }: a timed mixed checkpoint every third Wednesday, instead of that day's essay, until the full exams start (turn 0, 1 or 2 keeps three subjects on different weeks).
    official: real past exam questions to open on the College Board site, newest first: [{ id, name, q: [[question, points]] }], mixed in with the essays once every skill is learned.
    rehearse { before, half }: both halves of the exam on one day, that many days before the test. half ("morning") and quiet (dates with no essay) only count when the plan ends on the course's own test date.
    credit: earlier work in the hub counts when the plan starts (place, below), and full exams are spread out all the way to the test. */
export function makeEngine({ skills: SKILLS, belts, five: FIVE, exams: EXAM_IDS, essays: ESSAY_IDS, essayCount, week, credit, beltTest, gentle, check, official = [], rehearse, quiet = [], test: TEST }) {
const ORDER = SKILLS.map((s) => s.id), SKILL = Object.fromEntries(SKILLS.map((s) => [s.id, s])), UNIT_ORDER = [...new Set(SKILLS.map((s) => s.unit))], REST = week?.rest ?? WED;
const cap = (d, busy) => (busy?.has(d) ? 1 : credit ? (weekend(d) ? 3 : 7) : weekend(d) ? 4 : 9); // most reviews in one day; the rest slide to the next one

/** Later reviews (Day 14 and up) that would land on a weekend wait for one weekday (Wednesday in Physics), so weekends stay light. */
const settle = (c) => (c.step >= 3 && weekend(c.due) ? { ...c, due: c.due + ((REST - weekday(c.due) + 7) % 7) } : c);
const advance = (c, how, day) => { const o = settle(next(c, how, day)); if (how === "pass" && c.step === 2 && !o.won) o.won = day; if (how === "pass") delete o.cr; return o; };
const byNeed = (a, b) => a[1].step - b[1].step || a[1].due - b[1].due;

/** Lays out every day from `day` to the test. extra = how many Wednesdays may take a new skill to catch up. */
function lay(s, day, extra, busy) {
  const p = s.plan, test = dayOf(p.test), cards = Object.fromEntries(Object.entries(s.c).filter(([id]) => SKILL[id])), left = ORDER.filter((id) => !cards[id]);
  const learn = {}, review = {}, L = s.log[day] || {}; let last = 0, sure = 0, spare = extra;
  for (let d = day; d < test; d++) {
    const due = Object.entries(cards).filter(([, c]) => c.due <= d).sort(byNeed).slice(0, s.off?.[d] === 1 ? 0 : Math.max(0, cap(d, busy) - (d === day ? L.r || 0 : 0)));
    for (const [id, c] of due) { (review[d] ||= []).push({ id, stage: stageOf(c) }); cards[id] = advance(c, "pass", d); if (c.step === 2) sure = Math.max(sure, d); }
    let q = d < p.start || s.off?.[d] ? 0 : p.by[weekday(d)];
    if (!q && !weekend(d) && d >= p.start && !s.off?.[d] && spare > 0 && left.length) { q = 1; spare--; }
    if (d === day) q = Math.max(0, q - (L.n || 0));
    for (const id of left.splice(0, q)) { (learn[d] ||= []).push(id); cards[id] = start(d); last = d; }
  }
  return { learn, review, last, sure, rest: left.length, extra: extra - spare, test };
}
/** The plan from today on, or null without one (or once the test is over). */
function build(s, day) {
  const p = s.plan; if (!p || dayOf(p.test) <= day) return null;
  let P = lay(s, day, 0);
  if (p.goal) for (let k = 1; (P.last > p.goal || P.rest) && k <= 12; k++) { const Q = lay(s, day, k); if (Q.extra < k) { P = Q; break; } P = Q; }
  const R = dressDay(s, P); let exams = null, busy = null; if (R >= day) { busy = new Set([R]); if (!credit) P = lay(s, day, P.extra, busy); } if (credit) { exams = slots(s, P, day); busy = new Set([...(busy || []), ...Object.keys(exams).map(Number)]); if (busy.size) P = lay(s, day, P.extra, busy); }
  const left = ORDER.filter((id) => !s.c[id]), end = P.last || Math.max(0, ...ORDER.map((id) => s.c[id]?.d0 || 0)); let ahead = 0;
  if (p.goal && end && !P.rest) for (let d = Math.min(p.goal, end) + 1; d <= Math.max(p.goal, end); d++) if (p.by[weekday(d)]) ahead += end < p.goal ? 1 : -1;
  return { ...P, exams, busy, left, end, ahead, total: ORDER.length, now: P.learn[day] || [], due: P.review[day] || [], did: ORDER.filter((id) => s.c[id]?.d0 === day), won: ORDER.filter((id) => s.c[id]?.won).length };
}
function newPlan(s, { by = DEFAULT_BY, start: st, test, weeks = 0 }, day) { const plan = { by, start: st, test, made: day, ...(weeks ? { weeks } : {}) }; const P = build({ ...s, plan }, day); return { ...plan, goal: P?.last || 0 }; }
/** The lightest pace that finishes in time, with room for the last reviews. Each try = [study days, new skills a day]; 1.5 is one skill on one study day and two on the next. */
const PACES = [[[1, 2, 4, 5, 6], 1], [[1, 2, 3, 4, 5, 6], 1], [[1, 2, 4, 5, 6], 1.5], [[1, 2, 3, 4, 5, 6], 1.5], [[1, 2, 4, 5, 6], 2], [[1, 2, 3, 4, 5, 6], 2], [[0, 1, 2, 3, 4, 5, 6], 2]];
/** Lighter still, for courses taken alongside a class (gentle): used when the last new skill still lands three weeks before the end. */
const GENTLE = [[[1, 3], 1], [[1, 3, 5], 1], [[1, 2, 4, 5], 1]];
const byOf = (days, per) => { let i = 0; return [0, 1, 2, 3, 4, 5, 6].map((d) => (!days.includes(d) ? 0 : per === 1.5 ? 1 + (i++ % 2) : per)); };
function forecast(s, { by, start: st, test, weeks }, day) {
  const plan = newPlan(s, { by, start: st, test, weeks }, day), P = build({ ...s, plan }, day); if (!P) return null;
  const days = Object.keys(P.learn).map(Number).slice(0, 25), mins = days.length ? days.reduce((n, d) => n + P.learn[d].length * 22 + (P.review[d]?.length || 0) * minutes(FEWEST), 0) / days.length : 30; // 9 more below: second chances and essays, averaged out
  return { plan, last: P.last, rest: P.rest, left: P.left.length, tight: P.rest > 0 || P.sure > P.test - 7, /* the same line report.js draws, so a plan never warns on day one about the pace it picked itself */ mins: Math.max(10, Math.round((mins + 9) / 5) * 5) };
}
function pace(s, o, day) { let f = null, x; if (gentle) for (x of GENTLE) { f = forecast(s, { ...o, by: byOf(...x) }, day); if (f && !f.tight && f.last <= dayOf(o.test) - 21) return { days: x[0], per: x[1], f }; } for (x of PACES) { f = forecast(s, { ...o, by: byOf(...x) }, day); if (!f || !f.tight) break; } return { days: x[0], per: x[1], f }; }
/** The fewest weeks that fit everything, at the fastest pace. */
function fewest(s, st, day) { for (let w = 2; w < 60; w++) { const f = forecast(s, { by: byOf(...PACES.at(-1)), start: st, test: new Date((st + w * 7) * 864e5).toISOString().slice(0, 10), weeks: w }, day); if (f && !f.rest) return w; } return 60; }
/** The next skill for someone working ahead, or null (today's cap reached, or nothing left). */
const another = (P) => (P && P.left.length && !P.now.length && P.did.length < MOST ? P.left[0] : null);

/** The day both halves of the exam are taken back to back, or 0. It needs every skill learned first. */
function dressDay(s, P) { if (!rehearse || P.rest) return 0; const d = P.test - rehearse.before; return d > (P.last || 0) + 7 && d >= s.plan.made && !s.off?.[d] ? d : 0; }
/** The exam and essay exam saved for that day. One finished on the day itself still counts as that day's. */
const saved = (ids, rec, R) => [...ids].reverse().find((id) => !rec?.[id] || today(new Date(rec[id].at)) === R);
const saving = (s, P, day) => { const R = dressDay(s, P); return R >= day ? { R, exam: saved(EXAM_IDS, s.exams, R), frqexam: saved(ESSAY_IDS, s.essays, R) } : { R: 0 }; };
/** Days with something other than the usual essay: checkpoints and the rehearsal. null = already done, or nothing on purpose. until = the first day of full exams. */
function special(s, P, day, until) {
  const out = {}, V = saving(s, P, day); if (V.R) out[V.R] = [["exam", s.exams], ["frqexam", s.essays]].flatMap(([k, rec]) => (V[k] && !rec?.[V[k]] ? [{ k, id: V[k] }] : [])); if (V.R) { out[V.R] = out[V.R].length ? { k: "rehearse", parts: out[V.R], half: s.plan.test === TEST ? rehearse.half : "" } : null; } const R = dressDay(s, P); if (R) out[R + 1] = null; // rest after the big day
 
  if (s.plan.test === TEST) for (const q of quiet) out[dayOf(q)] = null;
  if (check) { let known = Object.keys(s.c).filter((id) => SKILL[id]).length; for (let d = day; d < Math.min(until, P.test - 7); d++) { if (isCheck(d) && d >= s.plan.start && !s.off?.[d] && !(d in out) && known >= 4) out[d] = s.checks?.[d] ? null : { k: "check", n: check.n }; known += P.learn[d]?.length || 0; } }
  return out;
}
const isCheck = (d) => weekday(d) === WED && Math.floor((d + 4) / 7) % 3 === check.turn;
/** After the last skill, essay days other than Wednesday take the real past questions, newest first, until they run out. */
const real = (s) => { const left = official.filter((o) => !s.cb?.[o.id]); return (d) => (weekday(d) === WED || !left.length ? null : { k: "official", id: left.shift().id }); };
/** After the last new skill: practice exams on Wednesdays, essay exams on Fridays, essay practice on Mondays. During the lessons, one essay question each Wednesday.
    todo = { exams: [ids not finished], essays: [ids not finished] } */
function extras(s, P, day, todo) {
  if (credit) return spread(s, P, day);
  const V = saving(s, P, day), sp = special(s, P, day, P.rest ? P.test : P.end + 8), next = real(s), near = (d) => V.R && Math.abs(d - V.R) === 1;
  const out = {}, ex = todo.exams.filter((id) => id !== V.exam), fr = todo.essays.filter((id) => id !== V.frqexam); let u = Object.keys(s.frq || {}).length; // each essay question moves on to the next unit
  for (let d = day; d < P.test - 1; d++) {
    if (s.off?.[d] || d < s.plan.start || (d === day && s.log[d]?.t)) continue; const w = weekday(d), after = !P.rest && d > P.end + 7;
    if (d in sp) { if (sp[d]) out[d] = sp[d]; continue; }
    if (!after) { if (w === WED && (Object.keys(s.c).length || d > day) && !(d === day && s.log[day]?.e)) out[d] = { k: "essay" }; continue; }
    if (near(d)) continue;
    if (w === WED && ex.length) out[d] = { k: "exam", id: ex.shift() };
    else if (w === 5 && fr.length) out[d] = { k: "frqexam", id: fr.shift() };
    else if ((w === 1 || w === WED || w === 5) && !(d === day && s.log[d]?.e)) out[d] = next(d) || { k: "essay", unit: UNIT_ORDER[u++ % UNIT_ORDER.length] };
  }
  return out;
}

/* ---- questions ---- */
const old = (s) => (a, b) => (s.seen[a] || 0) - (s.seen[b] || 0);
/** Questions owed for one skill: missed or flagged, and not looked at yet today. */
const owed = (s, ids, day) => ids.filter((id) => s.owe[id] && s.owe[id].d < day).sort((a, b) => s.owe[a].d - s.owe[b].d);
/** Day 0: the first new questions on a skill. ids = every question it has. */
function lessonSet(s, ids, day) {
  const unseen = ids.filter((id) => !s.seen[id]), n = Math.max(4, Math.min(weekend(day) ? 5 : 8, Math.ceil(ids.length * 0.4)));
  if (credit) return [...new Set([...unseen, ...owed(s, ids, day), ...[...ids].sort(old(s))])].slice(0, n);
  const set = unseen.slice(0, n); return set.length >= 4 ? set : [...set, ...ids.filter((id) => !set.includes(id)).sort(old(s)).slice(0, 4 - set.length)];
}
/** A review: what's owed, then a share of the new questions so all of them are used by Day 7, then the ones not seen for longest. */
function reviewSet(s, ids, step, day, fewest = FEWEST) {
  const back = owed(s, ids, day).slice(0, 4), unseen = ids.filter((id) => !s.seen[id] && !back.includes(id)), share = step >= 2 ? unseen.length : Math.ceil(unseen.length / (3 - step));
  const set = [...back, ...unseen.slice(0, Math.min(share, 10))];
  return [...set, ...ids.filter((id) => !set.includes(id)).sort(old(s)).slice(0, Math.max(0, fewest - set.length))];
}
/** The "second chances" round: everything owed that today's reviews and lesson won't cover, oldest first. skillFor(id) gives a question's skill. */
function chances(s, skillFor, P, day) {
  if (s.off?.[day] === 1 || P.busy?.has(day)) return [];
  const busy = new Set(P.due.map((r) => r.id)), n = weekday(day) === 6 ? 0 : weekday(day) === REST ? 15 : 8; // none on Saturdays, more on the day without a new skill
  return owed(s, Object.keys(s.owe), day).filter((id) => !busy.has(skillFor(id))).slice(0, s.log[day]?.m ? 0 : n);
}
/** What one answer does to the owed list: a miss (or a flag) goes on it, and it comes off after being right on two later days. */
function note(s, id, ok, day, skill) {
  const o = s.owe[id];
  if (!ok) s.owe[id] = { g: 0, d: day, ...(skill ? { k: skill } : {}) };
  else if (o && o.d < day) { if (o.g + 1 >= 2) delete s.owe[id]; else s.owe[id] = { ...o, g: o.g + 1, d: day }; }
}

/* ---- belts ----
   The adult belts, earned with skills won (Day 7 passed), in any order. Each has four stripes on the way to the next one. The fourth stripe on
   brown takes every skill there is, and black is Club 5 itself. Nothing earned is ever taken back. */
const BELTS = [["White", 0], ["Blue", belts[0]], ["Purple", belts[1]], ["Brown", belts[2]], ["Black", ORDER.length]];
const STEPS = BELTS.slice(0, -1).flatMap(([name, from], i) => { const to = BELTS[i + 1][1], last = i === BELTS.length - 2; return [0, 1, 2, 3, 4].map((k) => ({ at: from + Math[last ? "ceil" : "floor"](((to - from) * k) / (last ? 4 : 5)), i, name, stripes: k })); });
function rank(s) {
  const per = UNIT_ORDER.map((u) => { const l = ORDER.filter((id) => SKILL[id].unit === u); return { u, n: l.length, won: l.filter((id) => s.c[id]?.won).length }; }), units = per.filter((x) => x.won === x.n).length, won = per.reduce((n, x) => n + x.won, 0);
  const k = STEPS.findLastIndex((x) => won >= x.at), { i, name, stripes } = s.club ? { i: 4, name: "Black", stripes: 0 } : STEPS[k], up = s.club ? null : STEPS[k + 1];
  return { per, units, marks: per.map((x) => x.won === x.n), won, i, name, stripes, label: `${name} belt${stripes ? `, ${stripes} ${stripes === 1 ? "stripe" : "stripes"}` : ""}`, next: up ? { need: up.at - won, what: up.stripes ? "your next stripe" : `your ${up.name.toLowerCase()} belt` } : null };
}
const unproven = (s) => ORDER.filter((id) => !s.c[id] || s.c[id].cr); // not passed yet inside this plan
const good = (s) => EXAM_IDS.filter((id) => s.exams?.[id]?.pct >= FIVE).length;
/** Club 5: every unit won, nothing owed, and a full practice exam in the 5 range (two of them, for a plan that started with credit). best = best exam percent, five = the cutoff. */
const clubList = (s, best, five) => { const owing = Object.keys(s.owe).length, r = rank(s); return [[`All ${COUNT[UNIT_ORDER.length]} units won`, r.units === UNIT_ORDER.length, `${r.units} of ${UNIT_ORDER.length}`], ...(s.base ? [["Every skill proven again in this plan", !unproven(s).length, `${ORDER.length - unproven(s).length} of ${ORDER.length}`]] : []), ["No missed or flagged questions left", r.units === UNIT_ORDER.length && !owing, `${owing} to clear`], beltTest ? ["The Black Belt Test", best >= five, best ? `Best so far: ${best}%. You need ${five}%.` : `40 mixed questions, ${five}% to pass`] : s.base || (s.again && credit) ? [`${five}% or better on two full practice exams`, good(s) >= 2, `${Math.min(2, good(s))} of 2${best ? `, best so far ${best}%` : ""}`] : [`${five}% or better on a full practice exam`, best >= five, best ? `Best so far: ${best}%` : "None taken yet"]]; };

/* ---- plans that start with credit ----
   A student who has already worked through the hub starts from what that work shows. For each skill with most of its questions answered:
   85% right or better is won (it still comes back for a check-up), 70% or better is one check-up away from being won, and anything lower goes back
   through its lesson. In a unit that went badly on a practice exam (under 60%), won takes 90%. Every question missed goes on the owed list.
   got = { [question]: { correct, ts } }, bank = { [skill]: [questions] }, units = { [unit]: [right, asked] } from finished practice exams. */
function place(s, got, bank, units, day) {
  const mid = [], won = []; s.base = {};
  for (const id of ORDER) {
    const ids = bank[id] || [], a = ids.filter((q) => got[q]); if (!a.length || s.c[id]) continue;
    const ok = a.filter((q) => got[q].correct).length, u = units[SKILL[id].unit], when = a.map((q) => (got[q].ts ? today(new Date(got[q].ts)) : day - 8)), pct = ok / a.length, last = Math.max(...when);
    a.forEach((q, i) => { s.seen[q] = Math.max(s.seen[q] || 0, when[i]); if (!got[q].correct) s.owe[q] ||= { g: 0, d: when[i], k: id }; }); s.k[id] = { n: a.length, ok }; s.base[id] = [ok, a.length];
    if (a.length / ids.length < 0.6 || pct < 0.7) continue;
    const good = pct >= (u && u[0] / u[1] < 0.6 ? 0.9 : 0.85) && last <= day - 7;
    s.c[id] = { ...fresh(Math.min(last, day - 1)), step: good ? 3 : 2, cr: 1, ...(good ? { won: day } : {}) }; (good ? won : mid).push({ id, pct, last });
  }
  // check-ups come two a weekday and one a weekend day, the shaky ones mixed with the oldest ones
  mid.sort((a, b) => a.pct - b.pct); won.sort((a, b) => a.last - b.last); const each = (d) => (weekend(d) ? 1 : 2); let d = day, room = each(d), turn = 0;
  while (mid.length || won.length) { if (!room) room = each(++d); const x = ((turn++ % 2 && won.length) || !mid.length ? won : mid).shift(); s.c[x.id].due = d; room--; }
  if (!Object.keys(s.base).length) delete s.base;
  return s;
}
/** The full exams still to take, counted back from the test: one every other week, multiple choice and essays in turn. A missed one moves to the next free week. */
function slots(s, P, day) {
  const V = saving(s, P, day), open = (d) => !V.R || Math.abs(d - V.R) > 1, mc = EXAM_IDS.filter((id) => id !== V.exam && !(beltTest ? s.exams?.[id]?.pct >= FIVE : s.exams?.[id])).map((id) => ({ k: "exam", id })), fr = ESSAY_IDS.filter((id) => id !== V.frqexam && !s.essays?.[id]).map((id) => ({ k: "frqexam", id })), list = []; while (mc.length || fr.length) list.push((fr.length > mc.length ? fr : mc).shift());
  const free = [], from = Math.max(day, s.plan.start, P.last ? P.last + 3 : 0); if (P.rest) return {}; for (let d = from; d < P.test - 3; d++) if (weekday(d) === week.exam && open(d) && !s.off?.[d] && !(d === day && s.log[d]?.t)) free.push(d);
  if (free.length < list.length) { for (let d = from; d < P.test - 3; d++) if (weekday(d) === REST && open(d) && !s.off?.[d] && !(d === day && s.log[d]?.t)) free.push(d); free.sort((a, b) => a - b); } // short on time: two a week
  if (beltTest && list.length) return free.length ? { [free[Math.max(0, free.length - 3)]]: list[0] } : {}; // three weeks before the exam, and every week after that until it's passed
  const pick = new Set(); for (let j = 0; j < list.length; j++) { const i = free.length - 1 - 2 * j; if (i >= 0) pick.add(free[i]); } for (const d of free) if (pick.size < list.length) pick.add(d);
  return Object.fromEntries([...pick].sort((a, b) => a - b).map((d, i) => [d, list[i]]));
}
/** The Black Belt Test: questions from every unit in turn, a different skill each time, the ones not seen for longest first. bank = { [skill]: [questions] } */
function testSet(s, bank, n = 40) {
  const units = UNIT_ORDER.map((u) => { const l = ORDER.filter((id) => SKILL[id].unit === u).map((id) => [...(bank[id] || [])].sort(old(s))), out = []; for (let i = 0; l.some((x) => x[i]); i++) out.push(...l.map((x) => x[i]).filter(Boolean).sort(old(s))); return out; }), set = [];
  for (let i = 0; set.length < n && units.some((u) => u[i]); i++) for (const u of units) if (u[i] && set.length < n) set.push(u[i]);
  return set;
}
/** A checkpoint: only skills learned so far, the ones not practiced for longest first, and about every second question has a graph, table or model. pics = the questions that do. */
function checkSet(s, bank, pics, n = check?.n || 16) {
  const seen = (id) => s.seen[id] || 0, L = ORDER.filter((id) => s.c[id] && bank[id]?.length).map((id) => ({ last: Math.max(...bank[id].map(seen)), q: [...bank[id]].sort(old(s)) })).sort((a, b) => a.last - b.last), set = [];
  for (let i = 0; set.length < n && L.some((x) => x.q.length); i++) { const x = L[i % L.length], want = set.filter((id) => pics.has(id)).length * 2 <= set.length, j = Math.max(0, x.q.findIndex((id) => pics.has(id) === want)); if (x.q.length) set.push(...x.q.splice(j, 1)); }
  return set;
}
/** Those exams, plus one essay question on each essay day, the weakest unit first. */
function spread(s, P, day) {
  const out = { ...P.exams }, share = (u) => { const l = ORDER.filter((id) => SKILL[id].unit === u && s.k?.[id]).map((id) => s.k[id]); return l.length ? l.reduce((a, x) => a + x.ok, 0) / l.reduce((a, x) => a + x.n, 0) : 1; };
  const known = UNIT_ORDER.filter((u) => ORDER.some((id) => SKILL[id].unit === u && s.c[id])).sort((a, b) => share(a) - share(b)); let u = Object.keys(s.frq || {}).length;
  const sp = special(s, P, day, Math.min(P.rest ? P.test : P.end + 8, ...Object.keys(P.exams || {}).map(Number))), next = real(s); for (const [d, x] of Object.entries(sp)) if (x) out[d] = x;
  if (known.length) for (let d = day; d < P.test - 1; d++) if (!out[d] && !(d in sp) && !s.off?.[d] && d >= s.plan.start && week.essays.includes(weekday(d)) && !(d === day && (s.log[d]?.e || s.log[d]?.t))) { const o = !P.rest && d > P.end && next(d); if (o) out[d] = o; else if (u < essayCount) out[d] = { k: "essay", unit: known[u++ % known.length] }; }
  return out;
}
/** The same course again from white belt: no skills, belts or owed questions, and nothing from earlier work counts. Same days and same test date as before (a plan measured in weeks
    starts its weeks over). Practice exams already taken stay on the record, but not the Black Belt Test. The old progress is kept in `before`, so it can be put back. */
function again(s, day) {
  const { before: _, ...old } = s, p = s.plan, test = p.weeks ? new Date((day + p.weeks * 7) * 864e5).toISOString().slice(0, 10) : p.test, x = { c: {}, seen: {}, owe: {}, log: {}, off: Object.fromEntries(Object.entries(s.off || {}).filter(([d]) => +d >= day)), frq: {}, k: {}, open: {}, exams: beltTest ? {} : { ...s.exams }, essays: { ...s.essays }, again: day, hello: 1 };
  const o = { start: Math.max(day, p.start), test, weeks: p.weeks || 0 }, f = forecast(x, { ...o, by: p.by }, day), g = !f || f.tight ? pace(x, o, day).f : f; if (!g) return null;
  return { ...x, plan: g.plan, before: old };
}
return { again, SKILLS, ORDER, SKILL, UNIT_ORDER, FIVE, BELTS, advance, build, newPlan, byOf, forecast, pace, fewest, another, extras, owed, lessonSet, reviewSet, chances, note, rank, clubList, place, testSet, checkSet };
}
