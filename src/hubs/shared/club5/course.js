// One subject's Club 5 plan: its settings, plus the engine and the report built from them. Used by the hub, the parent page and the check scripts.
// Each subject's settings live in src/hubs/<subject>/plan/course.js. Questions and exams are not loaded here, so the parent page stays light.
import { COUNT, makeEngine } from "./engine.js";
import { makeReport } from "./report.js";
export function makeCourse(cfg) { const engine = makeEngine(cfg), n = engine.UNIT_ORDER.length; return { ...cfg, engine, units: n, word: COUNT[n], Word: COUNT[n][0].toUpperCase() + COUNT[n].slice(1), report: makeReport({ ...cfg, engine }) }; }
