// AP Biology's Club 5 plan. The saved key, the skill ids and the belt counts never change once a student has started.
import { makeCourse } from "../../shared/club5/course.js";
import { SKILLS, UNIT_NAME } from "./skills.js";
export default makeCourse({
  id: "biology", name: "AP Biology", short: "Biology", subject: "biology", key: "biology-plan-cards-v1", examKey: "biology-exams-v1", essayKey: "biology-frq-exams-v1",
  skills: SKILLS, unitName: UNIT_NAME, belts: [8, 19, 30], five: 70, test: "2027-05-03", first: "2026-12-29", credit: true, week: { exam: 2, essays: [1, 3, 4], rest: 3 }, essayCount: 53,
  exams: ["exam-1", "exam-2", "exam-3", "exam-4"], essays: ["exam1", "exam2", "exam3", "exam4"], examNote: "60 questions, 90 minutes. Misses come back as second chances.", essayNote: "6 questions, 90 minutes", minutes: [90, 90],
  check: { turn: 0, n: 16, minutes: 25 }, quiet: ["2027-04-22"],
  officialUrl: "https://apcentral.collegeboard.org/courses/ap-biology/exam/past-exam-questions",
  official: [{ id: "2026-1", name: "2026, Question 1", q: [[1, 9]] }, { id: "2026-2", name: "2026, Question 2", q: [[2, 9]] }, { id: "2026-34", name: "2026, Questions 3 and 4", q: [[3, 4], [4, 4]] }, { id: "2026-56", name: "2026, Questions 5 and 6", q: [[5, 4], [6, 4]] }, { id: "2025-1", name: "2025, Question 1", q: [[1, 9]] }, { id: "2025-2", name: "2025, Question 2", q: [[2, 9]] }, { id: "2025-34", name: "2025, Questions 3 and 4", q: [[3, 4], [4, 4]] }, { id: "2025-56", name: "2025, Questions 5 and 6", q: [[5, 4], [6, 4]] }, { id: "2024-1", name: "2024, Question 1", q: [[1, 9]] }, { id: "2024-2", name: "2024, Question 2", q: [[2, 9]] }, { id: "2024-34", name: "2024, Questions 3 and 4", q: [[3, 4], [4, 4]] }, { id: "2024-56", name: "2024, Questions 5 and 6", q: [[5, 4], [6, 4]] }],
  colors: { accent: "#9887B0", accentDeep: "#6B5A80", pale: "#EDE8F2", pill: "#DDD3EA" }, motif: "helix", tint: [267, 1.15],
  lines: ["Say the steps out loud, in order. Biology is cause and effect wearing fancy names.", "Phone in another room. Your mitochondria will manage.", "Graph question? Read the axes before you read the question. Every time."],
});
