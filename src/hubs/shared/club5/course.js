// One subject's Club 5 plan: its settings, plus the engine and the report built from them. Used by the hub, the parent page and the check scripts.
// Each subject's settings live in src/hubs/<subject>/plan/course.js. Questions and exams are not loaded here, so the parent page stays light.
import { COUNT, makeEngine } from "./engine.js";
import { makeReport } from "./report.js";
/** What the club is called and what it is for. The college courses have their own (college.js). */
const WORDS = { club: "Club 5", the: "Club 5", goal: "a 5", built: "5", exam: "the AP exam", examShort: "AP exam", dateLabel: "I know the test date" };
export function makeCourse(cfg) { const engine = makeEngine(cfg), n = engine.UNIT_ORDER.length; return { words: WORDS, ...cfg, engine, units: n, word: COUNT[n], Word: COUNT[n][0].toUpperCase() + COUNT[n].slice(1), report: makeReport({ words: WORDS, ...cfg, engine }) }; }
