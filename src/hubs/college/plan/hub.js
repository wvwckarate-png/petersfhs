// My Plan (the 4.0 Club) for a College Companion course: its settings, saved progress and question sorter. map = the course's plan.generated.json. Null for a course without a plan.
import { COLLEGE } from "../../shared/club5/college";
import { makeStore } from "../../shared/club5/store";
import { makeSync } from "../../shared/club5/sync";
const made = {};
export function collegePlan(id, map) {
  const course = map && COLLEGE[id]; if (!course) return null;
  return (made[id] ||= (() => { const store = makeStore(course); return { course, store, sync: makeSync(course, store, []), skillOf: (q) => (q && map[q.id]) || null }; })());
}
