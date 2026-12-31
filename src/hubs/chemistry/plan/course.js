// AP Chemistry's Club 5 plan. The saved key, the skill ids and the belt counts never change once a student has started.
import { makeCourse } from "../../shared/club5/course.js";
import { SKILLS, UNIT_NAME } from "./skills.js";
export default makeCourse({
  id: "chemistry", name: "AP Chemistry", short: "Chemistry", subject: "chemistry", key: "chemistry-plan-cards-v1", examKey: "chemistry-exams-v1", essayKey: "chemistry-frq-exams-v1",
  skills: SKILLS, unitName: UNIT_NAME, belts: [11, 26, 42], five: 70, test: "2027-05-06", first: "2026-12-29", credit: true, week: { exam: 4, essays: [1, 3, 5], rest: 2 }, essayCount: 62,
  exams: ["exam-1", "exam-2", "exam-3", "exam-4"], essays: ["exam1", "exam2", "exam3", "exam4"], examNote: "60 questions, 90 minutes. Misses come back as second chances.", essayNote: "7 questions, 105 minutes", minutes: [90, 105],
  check: { turn: 1, n: 16, minutes: 25 }, rehearse: { before: 14, half: "afternoon" },
  officialUrl: "https://apcentral.collegeboard.org/courses/ap-chemistry/exam/past-exam-questions",
  official: [{ id: "2026-1", name: "2026, Question 1", q: [[1, 10]] }, { id: "2026-2", name: "2026, Question 2", q: [[2, 10]] }, { id: "2026-3", name: "2026, Question 3", q: [[3, 10]] }, { id: "2026-45", name: "2026, Questions 4 and 5", q: [[4, 4], [5, 4]] }, { id: "2026-67", name: "2026, Questions 6 and 7", q: [[6, 4], [7, 4]] }, { id: "2025-1", name: "2025, Question 1", q: [[1, 10]] }, { id: "2025-2", name: "2025, Question 2", q: [[2, 10]] }, { id: "2025-3", name: "2025, Question 3", q: [[3, 10]] }, { id: "2025-45", name: "2025, Questions 4 and 5", q: [[4, 4], [5, 4]] }, { id: "2025-67", name: "2025, Questions 6 and 7", q: [[6, 4], [7, 4]] }, { id: "2024-1", name: "2024, Question 1", q: [[1, 10]] }, { id: "2024-2", name: "2024, Question 2", q: [[2, 10]] }, { id: "2024-3", name: "2024, Question 3", q: [[3, 10]] }, { id: "2024-45", name: "2024, Questions 4 and 5", q: [[4, 4], [5, 4]] }, { id: "2024-67", name: "2024, Questions 6 and 7", q: [[6, 4], [7, 4]] }],
  colors: { accent: "#D98B7B", accentDeep: "#A85F4F", pale: "#F7E9E5", pill: "#F0D5CC" }, motif: "ring", tint: [11, 2.1],
  lines: ["Write the balanced equation first. Half of chemistry goes wrong in the step people skip.", "Phone in another room. It isn't on the periodic table.", "Carry your units through every line. They'll tell on you long before the answer key does."],
});
