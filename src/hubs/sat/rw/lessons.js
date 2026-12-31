// The full lesson for each Reading and Writing skill: basics, a worked example, warm-ups. MORE = other ways the same skill is asked, shown below the main lesson.
import grammar from "./lessons1.js";
import reading from "./lessons2.js";
export const LESSON = { ...grammar, ...reading };
export const MORE = { words: [["meaning", "The other kind: what does this word mean here?"]], purpose: [["func", "The other kind: what is this one sentence doing?"]], ideas: [["detail", "The other kind: find the detail"], ["story", "The other kind: stories and poems"]], evidence: [["quote", "The other kind: pick the best quotation"]] };
