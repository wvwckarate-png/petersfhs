// Which courses can be enrolled in, and which ones this student is in. Enrolled = the course has a plan, so anyone who started one before there was an Enroll button already counts.
// Reads the plans the courses save; the only thing written is a course's "last page", so the hub opens on My Plan.
import { useEffect, useState } from "react";
import { storage } from "./storage";
import { onSession } from "./cloud";
import { CLUBS, placeOf } from "./clubs";
import { AP, SAT_TOTALS } from "./progress";
import { build } from "../hubs/sat/review/plan";
import { testDays } from "../hubs/sat/review/testDays";
import { today } from "../hubs/sat/review/schedule";
import { rank as satRank } from "../hubs/sat/math/club";
import { rank as wvRank, wvReport } from "../hubs/highschool/wvhistory/engine";

const get = (k, or = {}) => { try { return JSON.parse(storage.getSync(k)) || or; } catch { return or; } };
const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`, cap = (t) => t[0].toUpperCase() + t.slice(1);
const todayLine = (r) => (!r ? "" : r.state === "done" ? "Done for today" : r.todo ? `Today: ${r.todo}` : r.state === "soon" ? "Starts soon" : r.P || r.plan ? "Nothing due today" : "The plan is finished");
const ap = (c) => ({ id: c.id, key: c.id, name: c.name, to: placeOf(c).route, c, look: () => { const s = get(c.key); return { on: !!s.plan, rank: c.engine.rank({ c: {}, ...s }), busy: () => c.report(s, today()) }; } });
const COURSES = [...CLUBS.map(ap),
  { id: "sat", key: "sat", name: "SAT", to: "/sat", look: () => { const s = { c: {}, log: {}, ...get("sat-review-v1") }, t = Object.values(get("sat-math-v1").t || {}); return { on: !!s.plan, rank: satRank(t.filter((x) => x.p).length, SAT_TOTALS.mathTypes), sat: s }; } },
  { id: "wv-history", key: "hs-wv-history", name: "West Virginia History", to: "/high-school/wv-history", look: () => { const s = get("highschool-wv-history-plan-cards-v1"); return { on: !!s.plan, rank: wvRank({ c: {}, ...s }), busy: () => wvReport(s, today()) }; } }];

/** Every course that has a plan: { id, key, name, to, c (Club 5 courses), on, rank, say (today's work, when enrolled) } */
export function courses() {
  return COURSES.map(({ look, ...x }) => {
    const l = look(); let say = ""; if (l.on) try { if (l.sat) { const P = build(l.sat, today()), n = P?.learn[today()]?.length || 0, d = P?.review[today()]?.length || 0, g = testDays(l.sat, get("sat-tests-v1"), today(), get("sat-math-v1"))?.on[today()]; say = !P ? "The plan is finished" : n || d || g ? `Today: ${[d && some(d, "review"), n && some(n, "new skill"), g && (g === "cp" ? "a checkpoint" : "a practice test")].filter(Boolean).join(", ").replace(/, ([^,]*)$/, " and $1")}` : P.did.length ? "Done for today" : "Nothing due today"; } else say = todayLine(l.busy()); } catch { say = ""; }
    return { ...x, on: l.on, rank: l.rank, say: say && cap(say) };
  });
}
/** Makes an AP or college course open on My Plan. The other courses already open on theirs. */
export function aim(id) { const c = CLUBS.find((x) => x.id === id), a = AP[id]; if (c?.college) { const k = `${c.hubKey}-last-nav-v1`; storage.setSync(k, JSON.stringify({ ...get(k), mode: "plan" })); } else if (a) { const k = `${a.hubKey}-last-nav-v1`; storage.setSync(k, JSON.stringify({ unitId: a.units[0].id, ...get(k), mode: "plan" })); } }
export function useCourses() {
  const [list, set] = useState(courses);
  useEffect(() => { const load = () => set(courses()); window.addEventListener("focus", load); const off = onSession(load); return () => { window.removeEventListener("focus", load); off(); }; }, []);
  return list;
}
