// One skill in a Club 5 plan. id is saved with the student's progress: never change one. Its first number is the study-guide section it teaches.
// v: videos to watch; x: extra ones, if it still isn't clear; also: more sections taught by the same skill ("1.4"). sids: the sections' places in the study guide, when they aren't just the number ("s14").
const sid = (sec) => "s" + sec.replace(".", "");
export const makeSkill = (id, name, v = [], x = [], also = [], sids = []) => { const sec = id.replace(/[a-z]$/, ""), secs = [sec, ...also]; return { id, name, unit: +id.split(".")[0], sec, sid: sids[0] || sid(sec), v, x, secs: secs.map((s, i) => ({ sec: s, sid: sids[i] || sid(s) })) }; };
/** Sorts practice questions into skills by the section number each topic starts with. Works for questions added later, too. */
export const bySection = (skills) => { const of = Object.fromEntries(skills.flatMap((k) => k.secs.map((s) => [s.sec, k.id]))); return (q) => of[/^(\d+\.\d+)/.exec(q.topic)?.[1]] || null; };
