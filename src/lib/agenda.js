// Every course the student is enrolled in, day by day, for the calendar that opens from any page (components/MasterCalendar.jsx).
// Reads the same reports as each course's own calendar and the parent page, so they always agree. Reads only, never saves.
// A new course shows up here by itself once it is in lib/clubs.js. Anything else needs a line in REPORTS.
import { storage } from "./storage";
import { CLUBS } from "./clubs";
import { courses } from "./enroll";
import { satReport } from "./parent";
import { wvReport } from "../hubs/highschool/wvhistory/engine";
import { SUBJECT_DEEP } from "../components/SubjectIcon";

const get = (k) => { try { return JSON.parse(storage.getSync(k)); } catch { return null; } };
const some = (n, one) => `${n} ${n === 1 ? one : `${one}s`}`;
const SAT_KEYS = ["sat-review-v1", "sat-math-v1", "sat-tests-v1", "sat-start-v1"];
const REPORTS = {
  sat: (day) => satReport(Object.fromEntries(SAT_KEYS.map((k) => [k, { v: storage.getSync(k), t: 0 }])), day),
  "wv-history": (day) => wvReport(get("highschool-wv-history-plan-cards-v1"), day),
  ...Object.fromEntries(CLUBS.map((c) => [c.id, (day) => c.report(get(c.key), day)])),
};
const LOOK = { sat: { short: "SAT", color: "#5B45B8" }, "wv-history": { short: "WV History", color: "#0F6A78" }, biology: { color: "#8A4FB0" }, chemistry: { color: "#B8502F" }, physics2: { color: "#3F7A3A" }, physics1: { color: "#1F6FA8" }, environmental: { short: "Env Science", color: "#1E7F5C" }, ushistory: { color: "#A62F45" }, government: { color: "#34509E" } };

/** [{ id, name, short, color, to, r: its report, on(d): that day, or null outside the plan }], enrolled courses only. */
export function agenda(day) {
  return courses().filter((x) => x.on).flatMap((x) => {
    let r = null; try { r = REPORTS[x.id]?.(day); } catch { /* one course that can't be read never hides the others */ } if (!r?.hasPlan) return [];
    const to = Math.max(r.cal.to, r.test || 0);
    return [{ id: x.id, name: x.name, to: x.to, short: x.c?.short || x.name, color: x.c?.color || SUBJECT_DEEP[x.id] || "#3D3470", ...LOOK[x.id], r, from: r.cal.from, until: to, on: (d) => (d < r.cal.from || d > to ? null : r.cal.on(d)) }];
  });
}
/** One course on one day, in a few words for a calendar square: { say, mark: the same in a character or two, kind: "did" | "missed" | "test" | "todo" } or null if there is nothing to show. */
export function brief(c, d, day) {
  const o = c.on(d); if (!o) return null;
  if (o.test) return { kind: "test", say: o.frame ? "finish line" : c.id === "sat" ? "SAT day" : "test day" };
  if (o.state === "missed") return { kind: "missed", say: "missed", mark: "✗" };
  const left = d === day ? c.r.todo : "";
  if (d < day || (d === day && !left)) return o.state === "did" ? { kind: "did", say: "done" } : null;
  const extra = (o.more || []).filter((x) => !/^✓|^Day off$|^Reviews only$/.test(x));
  const parts = [o.fresh.length && `${o.fresh.length} new`, extra[0] && /exam|test/i.test(extra[0]) && (/exam/i.test(extra[0]) ? "exam" : "practice test"), extra[0] && /rehearsal/i.test(extra[0]) && "rehearsal", extra[0] && /checkpoint/i.test(extra[0]) && "checkpoint", o.reviews.length && some(o.reviews.length, "review"), extra[0] && !/exam|test|checkpoint|rehearsal/i.test(extra[0]) && (c.id === "sat" ? "timed set" : "extra")].filter(Boolean);
  return parts.length ? { kind: "todo", say: parts.slice(0, 2).join(", "), mark: extra[0] && /exam|test|rehearsal/i.test(extra[0]) ? "test" : o.fresh.length + o.reviews.length + extra.length } : left ? { kind: "todo", say: "to do", mark: "•" } : null;
}
