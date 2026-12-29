// The questions and question sorter of each college course with a plan. Big downloads, so only the Wall of Fame asks, and only when there is earlier work to count.
const part = (content, map) => () => Promise.all([content(), map()]).then(([m, { default: of }]) => ({ QUESTIONS: Object.values(m)[0].QUESTIONS, skillOf: (q) => of[q.id] || null, sync: { unitScores: () => ({}) } }));
export const COLLEGE_QUESTIONS = {
  "principles-of-biology": part(() => import("../hubs/college/bio115/content.js"), () => import("../hubs/college/bio115/plan.generated.json")),
  "fundamentals-of-chemistry-1": part(() => import("../hubs/college/chem115/content.js"), () => import("../hubs/college/chem115/plan.generated.json")),
  "fundamentals-of-chemistry-2": part(() => import("../hubs/college/chem116/content.js"), () => import("../hubs/college/chem116/plan.generated.json")),
  "introductory-physiology": part(() => import("../hubs/college/bio117/content.js"), () => import("../hubs/college/bio117/plan.generated.json")),
  "introductory-physics-1": part(() => import("../hubs/college/phys101/content.js"), () => import("../hubs/college/phys101/plan.generated.json")),
  "introductory-physics-2": part(() => import("../hubs/college/phys102/content.js"), () => import("../hubs/college/phys102/plan.generated.json")),
  "elementary-physiology": part(() => import("../hubs/college/physiology/content.js"), () => import("../hubs/college/physiology/plan.generated.json")),
  "kinesiology": part(() => import("../hubs/college/kinesiology/content.js"), () => import("../hubs/college/kinesiology/plan.generated.json")),
  "anatomy": part(() => import("../hubs/college/anatomy/content.js"), () => import("../hubs/college/anatomy/plan.generated.json")),
  "medical-terminology": part(() => import("../hubs/college/medterm/content.js"), () => import("../hubs/college/medterm/plan.generated.json")),
  "exercise-nutrition": part(() => import("../hubs/college/nutrition/content.js"), () => import("../hubs/college/nutrition/plan.generated.json")),
  "organic-chemistry-1": part(() => import("../hubs/college/orgchem1/content.js"), () => import("../hubs/college/orgchem1/plan.generated.json")),
  "organic-chemistry-2": part(() => import("../hubs/college/orgchem2/content.js"), () => import("../hubs/college/orgchem2/plan.generated.json")),
  "cell-molecular-biology": part(() => import("../hubs/college/bio219/content.js"), () => import("../hubs/college/bio219/plan.generated.json")),
};
