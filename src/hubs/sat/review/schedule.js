// The spaced repetition schedule: learn on Day 0, then review 1, 3 and 7 days later, and less and less often after that.
// Pure functions only (no saving), so scripts/check-sat-review.mjs can test them.
export const STAGES = ["Day 1", "Day 3", "Day 7", "Day 14", "Day 30", "Day 60"]; // the review a card at step 0, 1, 2... is waiting for
const GAP = [1, 2, 4, 7, 16, 30]; // days to wait before that review, counted from the last one (1, then 2 more = day 3, then 4 more = day 7...)
export const LAST = STAGES.length; // step LAST = every review passed; it still comes back once a month
/** Today as a whole number of days, by the clock on this device. */
export const today = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5);
export const dayDate = (n) => new Date(n * 864e5 + new Date(n * 864e5).getTimezoneOffset() * 60000);
export const gap = (step) => GAP[Math.min(step, GAP.length - 1)];
export const stage = (c) => STAGES[c.step] || "Monthly";
export const fresh = (day) => ({ d0: day, step: 0, due: day + gap(0), n: 0, miss: 0 });
/** how: "pass" moves up a step, "hold" (right, but had to peek) and "top" (only the 800-level question was missed) repeat the step tomorrow, "miss" goes back to Day 1. */
export function next(c, how, day) {
  const o = { ...c, n: c.n + 1, last: day }; delete o.top;
  if (how === "pass") { o.step = Math.min(c.step + 1, LAST); o.due = day + gap(o.step); }
  else if (how === "hold" || how === "top") { o.due = day + 1; if (how === "top") o.top = 1; }
  else { o.step = 0; o.due = day + 1; o.miss = c.miss + 1; }
  return o;
}
/** One review's result from its questions, each { ok, top } (top = an 800-level question). Missing only the 800-level one is not a real miss:
    the review repeats once, tomorrow ("top"), and if it gets away again the skill moves up anyway, so nobody gets stuck. */
export function result(answers, blank, c) {
  if (answers.some((x) => !x.ok && !x.top)) return "miss";
  if (blank) return "hold";
  return answers.some((x) => !x.ok) && !c.top ? "top" : "pass";
}
/** How many reviews land on each of the next n days if every one is passed. Overdue ones count for today. */
export function forecast(cards, day, n) {
  const out = Array(n).fill(0);
  for (let c of cards) for (let guard = 0; guard < 40; guard++) { const at = Math.max(c.due, day); if (at >= day + n) break; out[at - day]++; c = next({ ...c }, "pass", at); }
  return out;
}
/** Days in a row with some work done. Today doesn't break the run until it is over. */
export function streak(log, day) { let d = log[day] ? day : day - 1, n = 0; while (log[d]) { n++; d--; } return n; }
/* How strong a skill is, 0 to 5. */
export const LEVELS = ["Not started", "Needs work", "Just learned", "Getting there", "Strong", "Locked in"];
export function level(c) {
  if (!c) return 0;
  if (c.step >= 3) return c.step > 3 ? 5 : 4;
  if (c.miss && (c.step === 0 || c.miss > 1)) return 1; // just missed, or missed more than once and not through Day 7 yet
  return c.step ? 3 : 2;
}
export const weekday = (d) => (d + 4) % 7; // day 0 was a Thursday
