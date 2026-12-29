// The 4.0 Club: the same plan as Club 5, for the College Companion courses. Skills come from college.generated.json (scripts/build-college-plans.mjs, which has the list of courses).
// To add a course: give it 150 or more questions, list it there, add its settings here, and pass its plan.generated.json to CourseHubTemplate the way the others do.
// The saved key is always "college-<id>-plan-cards-v1". Never change an id.
import { makeCourse } from "./course.js";
import { makeSkill } from "./skill.js";
import made from "./college.generated.json";
import { COURSES } from "../../college/courses.js";

const WORDS = { club: "4.0 Club", the: "the 4.0 Club", goal: "an A", built: "A", exam: "the final exam", examShort: "Final exam", dateLabel: "I know my final exam date" };
// short: for tight spots (calendar squares); motif: the drawing behind the crest; color: on the master calendar
const SETTINGS = {
  "principles-of-biology": { short: "Biology 115", subject: "biology", motif: "helix", color: "#6A3D9A",
    lines: ["Draw the pathway from memory. Then check it. Then draw it again.", "Phone in another room. Natural selection is not on its side.", "Ask what the structure is for. In biology, shape is the answer to half the questions."] },
  "fundamentals-of-chemistry-1": { short: "Chemistry 115", subject: "chemistry", motif: "ring", color: "#C0562A",
    lines: ["Units first, numbers second. If the units come out right, you're most of the way there.", "Phone in another room. It's a catalyst for getting nothing done.", "Everything goes through moles. When you're stuck, get to moles."] },
  "fundamentals-of-chemistry-2": { short: "Chemistry 116", subject: "chemistry", motif: "ring", color: "#8E3B1F",
    lines: ["Write the equilibrium expression before you touch the calculator.", "Phone in another room. Remove the stress and the system shifts toward studying.", "Is it an acid, a base or a buffer? Decide that first, and the math picks itself."] },
  "introductory-physiology": { short: "Biology 117", subject: "biology", motif: "leaf", color: "#2F7D4F",
    lines: ["Every organism here is solving the same few problems. Ask which one.", "Phone in another room. Plants do fine without one.", "Compare two groups out loud. If you can say how they differ, you know them both."] },
  "introductory-physics-1": { short: "Physics 101", subject: "physics", motif: "arcs", color: "#1C6E9E",
    lines: ["Draw the picture before you write the equation. Every time.", "Phone in another room. An object at rest stays at rest, and so will your grade.", "Check the size of your answer. A car doesn't weigh four grams."] },
  "introductory-physics-2": { short: "Physics 102", subject: "physics", motif: "orbits", color: "#3B4BA3",
    lines: ["Trace the circuit with your finger. Current has to come back home.", "Phone in another room. It's got enough electric fields of its own.", "Directions matter. Get your right hand out, and don't mind who's looking."] },
  "elementary-physiology": { short: "Physiology 241", subject: "physiology", motif: "pulse", color: "#A8324E",
    lines: ["Tell it as a story: what changes, what senses it, and what fixes it.", "Phone in another room. Your heart rate will thank you.", "Follow one drop of blood all the way around. Name every stop."] },
  kinesiology: { short: "Kinesiology 364", subject: "kinesiology", motif: "arcs", color: "#A06A12",
    lines: ["Stand up and do the movement. Now name the joint, the plane and the muscle.", "Phone in another room. Thumb flexion is not today's exercise.", "Ask which muscle is working while it gets longer. That's the one they test."] },
  anatomy: { short: "Anatomy 440", subject: "anatomy", motif: "pulse", color: "#8A2F6B",
    lines: ["Point to it on yourself and say it out loud. You brought the model with you.", "Phone in another room. It has no origin, no insertion and no business here.", "Learn it from two directions: the name to the spot, and the spot to the name."] },
  "medical-terminology": { short: "Med Terms 240", subject: "medical terminology", motif: "pulse", color: "#1D7C86",
    lines: ["Take the long word apart: ending first, then the front, then the middle.", "Phone in another room. Call it a screenectomy.", "One root unlocks ten words. Learn the roots and the big words come free."] },
  "exercise-nutrition": { short: "Nutrition 367", subject: "nutrition", motif: "leaf", color: "#5C7A1E",
    lines: ["Ask which fuel, how much and when. That covers most of this course.", "Phone in another room. Zero grams of protein in it.", "Know the numbers per kilogram. They show up again and again."] },
  "organic-chemistry-1": { short: "Orgo 233", subject: "organic chemistry", motif: "ring", color: "#54479E",
    lines: ["Follow the electrons. Arrows start where the electrons are, not where you wish they were.", "Phone in another room. It's a terrible leaving group.", "Draw it. Reading organic chemistry without a pencil is just looking at hexagons."] },
  "organic-chemistry-2": { short: "Orgo 234", subject: "organic chemistry", motif: "ring", color: "#7A3FA0",
    lines: ["Find the electrophile, find the nucleophile, and introduce them.", "Phone in another room. Protect your time like you'd protect a carbonyl.", "Work backward from the product. What did it look like one step ago?"] },
  "cell-molecular-biology": { short: "Biology 219", subject: "cell biology", motif: "helix", color: "#0E6B5C",
    lines: ["Ask what breaks if this protein goes missing. That's how the exam asks it.", "Phone in another room. Cells ignore signals all the time, and so can you.", "Trace the signal from outside the cell to the gene. Don't skip a step."] },
};
const build = ([id, s]) => {
  const g = made[id], { name, code } = COURSES.find((c) => c.id === id);
  return makeCourse({
    id, name, code, key: `college-${id}-plan-cards-v1`, hubKey: `college-${id}`, route: `/college/${id}`, college: true, words: WORDS, questions: g.questions, skills: g.skills.map(([sec, n, also, sids]) => makeSkill(sec, n, [], [], also, sids)), unitName: g.units, belts: g.belts,
    credit: true, gentle: true, week: { exam: 2, essays: [], rest: 3 }, essayCount: 0, essays: [], essayNote: "", colors: { accent: "#8A6500", accentDeep: "#002855", pale: "#E6EBF3", pill: "#D5DEEC" }, noVideos: true, tint: [213, 2, 0.92], lengths: [8, 12, 15, 20],
    exams: ["belt-test"], five: 90, beltTest: true, examNote: "40 mixed questions from every unit. You need 90%.", minutes: [60, 0], examKey: `college-${id}-exams-v1`, essayKey: `college-${id}-frq-exams-v1`, ...s,
  });
};
export const COLLEGE = Object.fromEntries(Object.entries(SETTINGS).map((x) => [x[0], build(x)]));
