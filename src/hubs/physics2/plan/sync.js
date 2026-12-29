// Finished practice exams feed this subject's plan. See shared/club5/sync.js.
import { makeSync } from "../../shared/club5/sync";
import { EXAMS } from "../exams";
import course from "./course";
import store from "./store";
export default makeSync(course, store, EXAMS);
