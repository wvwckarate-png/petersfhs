// The My Plan page of a College Companion course. The page itself is shared with the AP hubs: shared/club5/Plan.jsx.
import { makePlan } from "../../shared/club5/Plan";
import StructText from "../StructText";
const made = {};
export default function CollegePlan({ plan, content: { QUESTIONS, STUDY_CONTENT, STRUCTS }, ...props }) {
  const id = plan.course.id, Page = (made[id] ||= makePlan({ c: plan.course, store: plan.store, sync: plan.sync, skillOf: plan.skillOf, QUESTIONS, STUDY_CONTENT, FRQ_CONTENT: {}, EXAMS: [], progressKey: `${plan.course.hubKey}-mcq-progress-v1`, Text: ({ text }) => <StructText text={text} structs={STRUCTS} /> }));
  return <Page {...props} />;
}
