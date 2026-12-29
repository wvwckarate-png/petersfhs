// What a hub page needs for My Plan, for a course in auto.js: the course, its saved plan, the practice exam link and the question sorter.
import { AUTO } from "./auto";
import { bySection } from "./skill";
import { makeStore } from "./store";
import { makeSync } from "./sync";
export function hubPlan(id, EXAMS = []) { const course = AUTO[id], store = makeStore(course); return { course, store, sync: makeSync(course, store, EXAMS), skillOf: bySection(course.skills) }; }
