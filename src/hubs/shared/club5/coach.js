// What the coach says on My Plan. Honest first, funny second. Every line has to be true for the day it shows up on.
import { COUNT } from "./engine.js";
const Cap = (n) => COUNT[n][0].toUpperCase() + COUNT[n].slice(1);
// lines = the subject's own three (plan/course.js); offset keeps two subjects from saying the same thing on the same day
const every = ([a, b, c], goal) => [
  "Show up, do the list, go live your life. That's the whole secret.",
  "You don't need to be in the mood. You need the first question. Start there.",
  a,
  "A miss here is free. The same miss on exam day costs points. Get them out now.",
  b,
  "Read the question twice. The first time, you read what you hoped it said.",
  "One skill done properly beats three you skimmed.",
  c,
  "Explain one of today's ideas out loud at dinner. If you can teach it, you own it. They'll survive.",
  "Hard is supposed to feel hard. That's the feeling of getting better, not a sign to stop.",
  "Guessing right isn't knowing. If you weren't sure, flag it. Nobody's grading your honesty but the exam.",
  `Nobody drifts into ${goal}. You're building one, and today is a brick.`,
];
/** One line for the top of the page. x = { days: to the exam, ahead, started: any skill learned, learning: skills left, weekend, off, soon, inClub, back: started today from earlier work, practice: exams run all year, test: the Black Belt Test stands in for exams, weeks: the plan runs for a set number of weeks, not to a test date } */
export function coachLine(x, day, { lines, id, noCalc, words: { goal } }) {
  const EVERY = every(lines, goal), at = day + ({ biology: 4, chemistry: 8, physics1: 2, environmental: 6, ushistory: 10, government: 5 }[id] ?? [...id].reduce((n, ch) => n + ch.charCodeAt(0), 0));
  const d = (n) => `${n} ${n === 1 ? "day" : "days"}`;
  if (x.weeks && x.days <= 7) return x.days <= 1 ? "Last day of the plan. Clear what's left, then take a bow. You finished something hard." : "Final week. Keep the reviews going and hunt down the last few misses. Strong finish.";
  if (x.days <= 1) return `Tomorrow's the day. Nothing new tonight. ${noCalc ? "Pack your pens" : "Pack your calculator"}, go to bed, and trust the work.`;
  if (x.days <= 7) return "Exam week. Short sessions, real sleep, no cramming. You've already done the hard part.";
  if (x.off) return "Day off. Resting is part of training. Be back tomorrow.";
  if (x.soon) return "The plan is loaded. All that's missing is you.";
  if (x.inClub) return "You're in. Now stay sharp, because members do their reviews too.";
  if (x.back) return "You're not starting over. You're starting from everything you've already done. Now we make it stick.";
  if (!x.started) return `Day one. Plenty of people want ${goal}. You're about to start working for one.`;
  if (!x.learning && (!x.practice || day % 5 === 0)) return x.test ? "Every skill is in. Now it's reviews, the Black Belt Test, and hunting down every last miss." : "Every skill is in. Now we play full games: real exams, real clock, and we hunt down every miss.";
  if (x.ahead <= -2) return `You're ${d(-x.ahead)} behind. No speech. Do today's list, add one extra skill on a good day, and we're back on it.`;
  if (x.weekend) return "Weekend session. Keep it short, keep it sharp, then go be a person.";
  if (x.ahead >= 3 && day % 3 === 0) return `You're ${d(x.ahead)} ahead. That's not luck, that's you showing up. Hold the pace.`;
  return EVERY[at % EVERY.length];
}
const RIGHT = ["Right.", "That's it.", "Yes. Clean work.", "Correct.", "Nailed it."];
/** After a right answer. run = how many right in a row in this round. */
export const praise = (at, run) => (run === 5 ? "Five in a row. Stay in it." : run === 10 ? "Ten straight. That's what ready looks like." : RIGHT[at % RIGHT.length]);
/** After a round of questions on a new skill: ok of n right. */
export const firstTry = (ok, n) => (ok === n ? "A clean sweep on the first day. Enjoy it, then prove it again tomorrow." : ok / n >= 0.7 ? "Strong first day." : ok / n >= 0.4 ? "Solid first rep. Nobody owns it on day one." : "Rough first round, and that's fine. This is where it's supposed to be rough. Read the explanations before you move on.");
/** For each new belt. */
export const beltLine = (name, subject) => ({ Blue: "The first belt is the hardest one, because you had to start. You started, and then you kept showing up.", Purple: `This isn't a phase anymore. You know real ${subject} now, and it shows. Keep going.`, Brown: "One belt left, and it's the one you came for. Don't you dare coast." })[name] || "You earned this one.";
/** For each unit won: units = how many are won now. */
export const unitLine = (units, n) => (units >= n ? `All ${COUNT[n]} are lit. Look at that. Now finish the job: clear your misses and post the score.` : units === n - 1 ? `${Cap(units)} lit, one to go. Finish it.` : units === 1 ? "A whole unit, start to finish, and the first gold mark on your crest." : units === Math.ceil(n / 2) ? `${Cap(units)} of ${COUNT[n]} are lit. This is where most people get comfortable. Don't.` : `${units} of ${n} gold marks are lit. That's real progress, and it's all yours.`);
