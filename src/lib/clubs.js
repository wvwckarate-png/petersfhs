// Every AP course with a Club 5 plan, in the order the AP Hub shows them, then every college course with a 4.0 Club plan. The Enroll buttons, the home page, the Wall of Fame and the parent page all read this list.
import physics2 from "../hubs/physics2/plan/course";
import biology from "../hubs/biology/plan/course";
import chemistry from "../hubs/chemistry/plan/course";
import { AUTO } from "../hubs/shared/club5/auto";
import { COLLEGE } from "../hubs/shared/club5/college";
import { COLLEGE_QUESTIONS } from "./collegeParts";
import manifest from "../hubs/manifest.json";
const all = { physics2, biology, chemistry, ...AUTO };
export const CLUBS = [...Object.keys(manifest.ap).map((id) => all[id]).filter(Boolean), ...Object.values(COLLEGE)];
/** Where a course's page is, how its saved keys start, and how many practice questions it has. */
export const placeOf = (c) => (c.college ? { route: c.route, hubKey: c.hubKey, total: c.questions } : { route: manifest.ap[c.id].route, hubKey: manifest.ap[c.id].hubKey, total: manifest.ap[c.id].mcqTotal });

/** A course's questions, its question sorter and its practice exam scores. Big downloads, so only the Wall of Fame asks, and only when there is earlier work to count. */
const parts = (content, plan) => Promise.all([content, plan]).then(([{ QUESTIONS }, { skillOf, sync }]) => ({ QUESTIONS, skillOf, sync }));
const parts3 = (content, skills, sync) => Promise.all([content, skills, sync]).then(([{ QUESTIONS }, { skillOf }, s]) => ({ QUESTIONS, skillOf, sync: s.default }));
export const QUESTIONS_OF = {
  ...COLLEGE_QUESTIONS,
  biology: () => parts3(import("../hubs/biology/content.js"), import("../hubs/biology/plan/skills.js"), import("../hubs/biology/plan/sync")),
  chemistry: () => parts3(import("../hubs/chemistry/content.js"), import("../hubs/chemistry/plan/skills.js"), import("../hubs/chemistry/plan/sync")),
  physics1: () => parts(import("../hubs/physics1/content.js"), import("../hubs/physics1/plan/hub.js")),
  environmental: () => parts(import("../hubs/apes/content.js"), import("../hubs/apes/plan/hub.js")),
  ushistory: () => parts(import("../hubs/apush/content.js"), import("../hubs/apush/plan/hub.js")),
  government: () => parts(import("../hubs/government/content.js"), import("../hubs/government/plan/hub.js")),
};
