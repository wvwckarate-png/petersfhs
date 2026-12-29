// AP Biology's Club 5 plan. The saved key, the skill ids and the belt counts never change once a student has started.
import { makeCourse } from "../../shared/club5/course.js";
import { SKILLS, UNIT_NAME } from "./skills.js";
export default makeCourse({
  id: "biology", name: "AP Biology", short: "Biology", subject: "biology", key: "biology-plan-cards-v1", examKey: "biology-exams-v1", essayKey: "biology-frq-exams-v1",
  skills: SKILLS, unitName: UNIT_NAME, belts: [8, 19, 30], five: 70, test: "2027-05-03", first: "2026-12-29", credit: true, week: { exam: 2, essays: [1, 3, 4], rest: 3 }, essayCount: 45,
  exams: ["exam-1", "exam-2", "exam-3", "exam-4"], essays: ["exam1", "exam2", "exam3", "exam4"], examNote: "60 questions, 90 minutes. Misses come back as second chances.", essayNote: "6 questions, 90 minutes", minutes: [90, 90],
  colors: { accent: "#9887B0", accentDeep: "#6B5A80", pale: "#EDE8F2", pill: "#DDD3EA" }, motif: "helix", tint: [267, 1.15],
  lines: ["Say the steps out loud, in order. Biology is cause and effect wearing fancy names.", "Phone in another room. Your mitochondria will manage.", "Graph question? Read the axes before you read the question. Every time."],
});
