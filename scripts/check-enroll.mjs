// Plays the enrollable AP courses (shared/club5/auto.js) and college courses (college.js) forward day by day at several lengths: node --import ./scripts/ext-hook.mjs scripts/check-enroll.mjs [ap | college | a course id]
import * as Base from "../src/hubs/shared/club5/engine.js";
import { AUTO } from "../src/hubs/shared/club5/auto.js";
import { COLLEGE } from "../src/hubs/shared/club5/college.js";
import { COLLEGE as DIRS } from "./build-college-plans.mjs";
import { readFileSync } from "node:fs";
import { bySection } from "../src/hubs/shared/club5/skill.js";
import { CLUBS, QUESTIONS_OF } from "../src/lib/clubs.js";
const DIR = { environmental: "apes", ushistory: "apush" }; let bad = 0; const no = (...m) => { bad++; console.log("BAD", ...m); };
const only = process.argv[2], dirOf = Object.fromEntries(DIRS.map((x) => [x[0], x[1]])); if (DIRS.length !== Object.keys(COLLEGE).length) no("college lists differ");
if (CLUBS.length !== 3 + Object.keys(AUTO).length + DIRS.length) no("a course is missing from CLUBS"); if (new Set(CLUBS.map((c) => c.key)).size !== CLUBS.length) no("saved keys");
for (const c of CLUBS) if (c.credit && !QUESTIONS_OF[c.id]) no("not in QUESTIONS_OF", c.id);
for (const [id, c] of [...Object.entries(AUTO), ...Object.entries(COLLEGE)]) {
  if (only && only !== id && only !== (c.college ? "college" : "ap")) continue;
  const m = c.college ? Object.values(await import(`../src/hubs/college/${dirOf[id]}/content.js`))[0] : await import(`../src/hubs/${DIR[id] || id}/content.js`), map = c.college && JSON.parse(readFileSync(new URL(`../src/hubs/college/${dirOf[id]}/plan.generated.json`, import.meta.url))), E = { ...Base, ...c.engine }, { ORDER, SKILL, UNIT_ORDER } = E, skillOf = map ? (q) => (SKILL[map[q.id]] ? map[q.id] : null) : bySection(c.skills), all = Object.values(m.QUESTIONS).flat().filter(Boolean), bank = {}, of = {};
  for (const q of all) { const k = skillOf(q); if (!k) no(id, "no skill", q.id, q.topic); else { (bank[k] ||= []).push(q.id); of[q.id] = k; if (SKILL[k].unit !== +q.id.split("-")[0]) no(id, "unit", q.id); } }
  for (const k of ORDER) { if ((bank[k]?.length || 0) < 5) no(id, "too few questions", k); for (const x of SKILL[k].secs) if (!m.STUDY_CONTENT[SKILL[k].unit].includes(`id="${x.sid}"`)) no(id, "no study section", x.sid); if (/undefined/.test(SKILL[k].name)) no("name", k); }
  for (const u of UNIT_ORDER) if (!c.unitName[u]) no("unit name", u); if (c.belts.some((b, i) => b <= (c.belts[i - 1] || 0)) || c.belts[2] >= ORDER.length) no("belts", c.belts);
  if (c.beltTest) { const t = E.testSet({ seen: {} }, bank); if (t.length !== 40 || new Set(t).size !== 40 || new Set(t.map((q) => SKILL[of[q]].unit)).size !== UNIT_ORDER.length || new Set(t.map((q) => of[q])).size < Math.min(36, ORDER.length * 0.85)) no(id, "test set", t.length); }
  const day0 = E.dayOf("2026-12-30"), iso = (d) => new Date(d * 864e5).toISOString().slice(0, 10), blank = () => ({ c: {}, seen: {}, owe: {}, log: {}, off: {}, frq: {}, k: {}, exams: {}, essays: {} });
  const least = E.fewest(blank(), day0, day0); console.log(`\n${c.name}: ${ORDER.length} skills, ${all.length} questions, belts ${c.belts.join(", ")}, fits in ${least} weeks or more`);
  const run = (name, o, { right = 0.9, share = 0 } = {}) => {
    let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, s = blank(); if (share) { const got = {}; all.slice(0, all.length * share).forEach((q) => { got[q.id] = { correct: rnd() < 0.85, ts: (day0 - 40) * 864e5 }; }); E.place(s, got, bank, {}, day0); }
    const o2 = { ...o, start: day0 }, p = E.pace(s, o2, day0); s.plan = p.f.plan; const promised = p.f, first = c.report(s, day0); if (!!first.plan.tight !== !!promised.tight) no(id, name, "setup and plan page disagree about tight"); const test = E.dayOf(o.test), learned0 = Object.keys(s.c).length; let club = 0, tests = [], exams = 0, big = 0, days = 0, mins = 0;
    const ask = (ids, d) => { if (new Set(ids).size !== ids.length) no("repeat", name); let ok = 0; for (const q of ids) { const g = rnd() < right; ok += g; E.note(s, q, g, d, of[q]); s.seen[q] = d; } return ok; };
    for (let d = day0; d < test; d++) {
      const P = E.build(s, d), L = (s.log[d] = { n: 0, r: 0 }), x = E.extras(s, P, d, {})[d]; let q = 0, t = 0; const sc = E.chances(s, (i) => of[i], P, d); q += sc.length; ask(sc, d);
      for (const { id: k } of P.due) { const set = E.reviewSet(s, bank[k], s.c[k].step, d); q += set.length; s.c[k] = E.advance(s.c[k], E.result(ask(set, d), set.length), d); L.r++; }
      for (const k of P.now) { const set = E.lessonSet(s, bank[k], d); if (set.length < 4) no("short lesson", k); q += set.length; ask(set, d); s.c[k] = E.start(d); L.n++; t += 10; }
      if (x?.k === "essay") { s.frq[d] = d; t += 20; L.e = 1; } else if (x) { L.t = 1; exams++; if (c.beltTest) { const set = E.testSet(s, bank), pct = Math.round((ask(set, d) / set.length) * 100); s.exams["belt-test"] = { pct: Math.max(pct, s.exams["belt-test"]?.pct || 0) }; tests.push(`${iso(d).slice(5)}:${pct}`); } else { s.exams[x.id] = { pct: 75 }; tests.push(iso(d).slice(5)); } t += 60; }
      if (P.now.length) { days++; mins += t + E.minutes(q); } big = Math.max(big, t + E.minutes(q)); if (!club && E.clubList(s, Math.max(0, ...Object.values(s.exams).map((e) => e.pct)), c.five).every((y) => y[1])) club = d;
    }
    const got = Object.keys(s.c).length; console.log(" ", name.padEnd(22), JSON.stringify({ days: p.days.length, per: p.per, promised: promised.rest ? `${promised.rest} left over` : promised.last ? iso(promised.last).slice(5) : "all known", said: promised.mins, real: days ? Math.round(mins / days) : 0, longest: big, learned: `${got}/${ORDER.length}`, start: learned0, exams: tests.join(" "), rank: E.rank(s).label, club: club ? iso(club).slice(5) : "-" }));
    if (!promised.rest && got !== ORDER.length) no(id, name, "said it fits, but learned", got); if (promised.rest && o.weeks >= least) no("says it won't fit", name); if (!promised.rest && !promised.tight && !tests.length) no(id, name, "no exam or test in the plan");
  };
  const end = (w) => iso(day0 + w * 7); for (const w of c.lengths || [6, 8, 12, 16, 20]) run(`${w} weeks`, { weeks: w, test: end(w) }); run("test May 4", { weeks: 0, test: "2027-05-04" }); run("12 weeks, 60% done", { weeks: 12, test: end(12) }, { share: 0.6 }); run("16 weeks, 75% right", { weeks: 16, test: end(16) }, { right: 0.75 });
}
console.log("\nbad", bad); process.exit(bad ? 1 : 0);
