// Club 5 for AP courses whose skill list is built from the course itself (scripts/build-plans.mjs). To give a new AP course My Plan, belts and an Enroll button:
//   1. label its practice questions by section ("3.2 Friction") and list it in scripts/build-manifest.mjs, like every other hub
//   2. add its settings here (a color and a symbol for the crest). No dates: the student picks a length or a test date when enrolling
//   3. copy src/hubs/physics1/plan/ and the lines marked "My Plan" in Physics1Page.jsx, and add it to QUESTIONS_OF in src/lib/clubs.js
// Everything else follows: the calendar, reviews, belts, crest, Wall of Fame, home page and parent page. scripts/check-club5.mjs tests it.
// The saved key is always "<id>-plan-cards-v1". Never change an id.
import { makeCourse } from "./course.js";
import { makeSkill } from "./skill.js";
import made from "./skills.generated.json";
import manifest from "../../manifest.json";

// exams: ids of the hub's full practice exams, with five = the percent that estimates as a 5. A course without any gets the Black Belt Test (40 mixed questions, 80% to pass).
const SETTINGS = {
  physics1: {
    short: "Physics 1", subject: "physics", tint: [200, 1.15], motif: "arcs", exams: ["exam-1", "exam-2", "exam-3", "exam-4"], five: 70, examNote: "42 questions, 85 minutes. Misses come back as second chances.", minutes: [85, 95],
    lines: ["Draw the forces first. The equation will tell you what it wants after that.", "Phone in another room. It accelerates at zero without you.", "Check your units. They'll tell on you long before the answer key does."],
  },
  environmental: {
    short: "Environmental Science", subject: "environmental science", tint: [160, 1.1], motif: "leaf",
    lines: ["Cause, then effect, then what it does to something living. Say all three.", "Phone in another room. It's an invasive species.", "Doing math? Write the units on every line and let them cancel."],
  },
  ushistory: {
    short: "US History", subject: "US history", tint: [354, 1.25], motif: "star", noCalc: true,
    lines: ["Ask what changed, and who wanted it to. That's most of history right there.", "Phone in another room. They built a whole country without one.", "Know the decade before you know the date. Order beats trivia."],
  },
  government: {
    short: "Government", subject: "government", tint: [226, 1.2], motif: "columns", noCalc: true,
    lines: ["For every case, know who won and why it still matters.", "Phone in another room. Consider it a separation of powers.", "Say which branch does it, and which branch can stop it."],
  },
};
const COLORS = { physics1: ["#7BA3B8", "#4F7A8F", "#E5EFF3", "#CCE1EA"], environmental: ["#6B8F5E", "#4A6B3F", "#E7EFE4", "#D0E0C9"], ushistory: ["#A8434B", "#7A2E34", "#F5E6E7", "#EBC9CB"], government: ["#5B6FA8", "#44558A", "#E8ECF6", "#CFD7EC"] };
const build = ([id, s]) => {
  const g = made[id], [accent, accentDeep, pale, pill] = COLORS[id];
  return makeCourse({
    id, name: manifest.ap[id].name, key: `${id}-plan-cards-v1`, examKey: `${id}-exams-v1`, essayKey: `${id}-frq-exams-v1`, skills: g.skills.map(([sec, name, also]) => makeSkill(sec, name, [], [], also)), unitName: g.units, belts: g.belts,
    credit: true, week: { exam: 2, essays: g.essays >= 30 ? [1, 4] : [4], rest: 3 }, essayCount: g.essays, essays: [], essayNote: "", colors: { accent, accentDeep, pale, pill }, noVideos: true,
    ...(s.exams ? {} : { exams: ["belt-test"], five: 80, beltTest: true, examNote: "40 mixed questions from every unit. You need 80%.", minutes: [60, 0] }), ...s,
  });
};
export const AUTO = Object.fromEntries(Object.entries(SETTINGS).map((x) => [x[0], build(x)]));
