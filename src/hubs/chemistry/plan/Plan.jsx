// My Plan (Club 5) for this hub. The page itself is shared: shared/club5/Plan.jsx.
import { makePlan } from "../../shared/club5/Plan";
import { FRQ_CONTENT, QUESTIONS, STUDY_CONTENT } from "../content";
import { EXAMS } from "../exams";
import DRILLS from "../pointDrills";
import course from "./course";
import { skillOf } from "./skills";
import store from "./store";
import sync from "./sync";
import { VIDEOS } from "./videos";
const Plan = makePlan({ c: course, store, sync, videos: VIDEOS, QUESTIONS, STUDY_CONTENT, FRQ_CONTENT, EXAMS, DRILLS, skillOf, progressKey: "chemistry-hub-mcq-progress-v1" });
export default Plan;
