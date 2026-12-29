// This course's plan for the hub page: settings, saved progress, practice exam link and question sorter. See shared/club5/auto.js.
import { hubPlan } from "../../shared/club5/hub";
import { EXAMS } from "../exams";
const plan = hubPlan("physics1", EXAMS);
export const { course, store, sync, skillOf } = plan;
export default plan;
