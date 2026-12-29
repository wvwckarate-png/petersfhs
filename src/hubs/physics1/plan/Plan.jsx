// My Plan (Club 5) for this hub. The page itself is shared: shared/club5/Plan.jsx.
import { makePlan } from "../../shared/club5/Plan";
import { FRQ_CONTENT, QUESTIONS, STUDY_CONTENT } from "../content";
import { EXAMS } from "../exams";
import { course, skillOf, store, sync } from "./hub";
const Plan = makePlan({ c: course, store, sync, QUESTIONS, STUDY_CONTENT, FRQ_CONTENT, EXAMS, skillOf, progressKey: "physics1-hub-mcq-progress-v1" });
export default Plan;
