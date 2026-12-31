// AP Physics 2's Club 5 plan. The saved key, the skill ids and the belt counts never change once a student has started.
import { makeCourse } from "../../shared/club5/course.js";
import { SKILLS, UNIT_NAME } from "./skills.js";
export default makeCourse({
  id: "physics2", name: "AP Physics 2", short: "Physics 2", subject: "physics", key: "physics2-plan-cards-v1", examKey: "physics2-exams-v1", essayKey: "physics2-frq-exams-v1",
  skills: SKILLS, unitName: UNIT_NAME, belts: [10, 24, 39], five: 72, test: "2027-05-06", first: "2026-12-28",
  exams: ["exam-1", "exam-2", "exam-3", "exam-4", "exam-5", "exam-6"], essays: ["exam1", "exam2", "exam3", "exam4"], examNote: "42 questions, 85 minutes. Misses come back as second chances.", essayNote: "4 questions, 95 minutes", minutes: [85, 95],
  check: { turn: 2, n: 12, minutes: 25 }, rehearse: { before: 14, half: "morning" },
  officialUrl: "https://apcentral.collegeboard.org/courses/ap-physics-2/exam/past-exam-questions",
  official: [{ id: "2026-1", name: "2026, Question 1", q: [[1, 10]] }, { id: "2026-2", name: "2026, Question 2", q: [[2, 12]] }, { id: "2026-3", name: "2026, Question 3", q: [[3, 10]] }, { id: "2026-4", name: "2026, Question 4", q: [[4, 8]] }, { id: "2025-1", name: "2025, Question 1", q: [[1, 10]] }, { id: "2025-2", name: "2025, Question 2", q: [[2, 12]] }, { id: "2025-3", name: "2025, Question 3", q: [[3, 10]] }, { id: "2025-4", name: "2025, Question 4", q: [[4, 8]] }],
  colors: { accent: "#7C9B72", accentDeep: "#5E7A55", pale: "#EAF1E6", pill: "#DCEAD5" }, motif: "orbits",
  lines: ["Draw the picture first. Half of physics is refusing to do it in your head.", "Phone in another room. It isn't on the equation sheet.", "Check your units. They'll tell on you long before the answer key does."],
});
