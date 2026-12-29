// Builds the skill lists behind My Plan (the 4.0 Club) for the College Companion courses:
//   src/hubs/shared/club5/college.generated.json    units and skills of every course (small: the home page and parent page read it)
//   src/hubs/college/<dir>/plan.generated.json      which skill each question belongs to
// College questions aren't labeled with a section number, so each one is matched to the study-guide section that teaches it (shared/studyMatch.js, the same
// matching as the "Review this in the study guide" buttons). Called by build-manifest.mjs before each build.
// What is already in the files never changes, because students' progress points at it: new questions and sections are added, nothing is moved, renamed or removed.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseSections } from "../src/hubs/shared/useSectionProgress.js";
import { SUMMARY_RE, studySectionsFor } from "../src/hubs/shared/studyMatch.js";
// dir = folder under src/hubs/college, few = a section with fewer questions than this is taught together with its neighbor (more in the biggest courses, so a semester is long enough)
export const COLLEGE = [["principles-of-biology", "bio115", 8], ["fundamentals-of-chemistry-1", "chem115", 8], ["fundamentals-of-chemistry-2", "chem116", 5], ["introductory-physiology", "bio117", 5], ["introductory-physics-1", "phys101", 5], ["introductory-physics-2", "phys102", 5], ["elementary-physiology", "physiology", 5], ["kinesiology", "kinesiology", 5], ["anatomy", "anatomy", 5], ["medical-terminology", "medterm", 5], ["exercise-nutrition", "nutrition", 5], ["organic-chemistry-1", "orgchem1", 8], ["organic-chemistry-2", "orgchem2", 8], ["cell-molecular-biology", "bio219", 5]];
const MOST = 3; // sections in one skill
const read = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : null);
const short = (t) => { const a = t.split(/: /)[0]; return (a.length >= 9 ? a : t).replace(/\.$/, ""); };
const named = (a) => { let t = a[0], i = 1; while (i < a.length && t.length + a[i].length < 78) t += `; ${a[i++]}`; return i < a.length ? `${t}; and more` : t; };
export async function buildCollegePlans(root) {
  const file = path.join(root, "src/hubs/shared/club5/college.generated.json"), old = read(file) || {}, out = {};
  for (const [id, dir, few] of COLLEGE) {
    const C = Object.values(await import(pathToFileURL(path.join(root, "src/hubs/college", dir, "content.js")).href))[0], mapFile = path.join(root, "src/hubs/college", dir, "plan.generated.json"), map = read(mapFile) || {}, skills = structuredClone(old[id]?.skills || []);
    for (const u of C.UNITS) {
      const html = C.STUDY_CONTENT[u.id], all = parseSections(html), num = {}; for (const m of html.matchAll(/<h2[^>]*\sid="([\w-]+)"[^>]*>\s*<span class="num">([\d.]+)<\/span>/g)) num[m[1]] = m[2];
      const secs = all.filter((s) => num[s.id] && !SUMMARY_RE.test(s.title)), at = Object.fromEntries(secs.map((s, i) => [s.id, i])), qs = (C.QUESTIONS[u.id] || []).filter(Boolean), fresh = qs.filter((q) => !map[q.id]), home = {};
      if (!fresh.length) continue;
      for (const q of fresh) { const s = studySectionsFor(C.STUDY_CONTENT, C.QUESTIONS, q, u.id).find((x) => at[x.id] !== undefined); home[q.id] = s ? at[s.id] : 0; }
      const taken = (sec) => skills.find((k) => k[0] === sec || k[2]?.includes(sec));
      // groups of neighboring sections, each with enough questions
      let groups = secs.map((s, i) => ({ ix: [i], n: fresh.filter((q) => home[q.id] === i).length })).filter((g) => !taken(num[secs[g.ix[0]].id]));
      if (!skills.some((k) => +k[0].split(".")[0] === u.id)) for (;;) {
        const k = groups.reduce((b, g, i) => (g.n < few && (b < 0 || g.n < groups[b].n) ? i : b), -1); if (k < 0 || groups.length < 2) break;
        const near = [k - 1, k + 1].filter((j) => groups[j]).sort((a, b) => (groups[a].ix.length >= MOST) - (groups[b].ix.length >= MOST) || groups[a].n - groups[b].n)[0], [a, b] = [Math.min(k, near), Math.max(k, near)];
        groups.splice(a, 2, { ix: [...groups[a].ix, ...groups[b].ix], n: groups[a].n + groups[b].n });
      }
      else groups = groups.filter((g) => g.n >= few); // a new section in a unit that already has skills: its own skill if it has enough questions, otherwise its questions join the closest one
      for (const g of groups) { const l = g.ix.map((i) => secs[i]); skills.push([num[l[0].id], named(l.map((s) => short(s.title.replace(/^[\d.]+\s+/, "")))), l.slice(1).map((s) => num[s.id]), l.map((s) => s.id)]); }
      const inUnit = skills.filter((k) => +k[0].split(".")[0] === u.id), first = (k) => at[k[3][0]] ?? 0;
      for (const q of fresh) map[q.id] = (taken(num[secs[home[q.id]].id]) || inUnit.reduce((b, k) => (Math.abs(first(k) - home[q.id]) < Math.abs(first(b) - home[q.id]) ? k : b)))[0];
    }
    // the order they are learned in: the course's own, or the class order (content.PATH) where there is one
    const pos = {}; (C.PATH?.steps || []).flatMap((s) => s.s).forEach(([, sid], i) => { pos[sid] ??= i; }); const n2 = (k) => k[0].split(".").map(Number), where = (k) => Math.min(...k[3].map((x) => pos[x] ?? 1e6));
    skills.sort((a, b) => (C.PATH ? where(a) - where(b) : 0) || n2(a)[0] - n2(b)[0] || n2(a)[1] - n2(b)[1]);
    out[id] = { units: Object.fromEntries(C.UNITS.map((u) => [u.id, u.name])), belts: old[id]?.belts || [0.21, 0.5, 0.79].map((x) => Math.round(skills.length * x)), questions: Object.values(C.QUESTIONS).flat().filter(Boolean).length, skills };
    writeFileSync(mapFile, JSON.stringify(map).replace(/,/g, ",\n").replace("{", "{\n").replace(/}$/, "\n}\n"));
  }
  for (const id of Object.keys(old)) if (!out[id]) out[id] = old[id];
  writeFileSync(file, `{\n${Object.entries(out).map(([id, c]) => ` "${id}": { "units": ${JSON.stringify(c.units)}, "belts": ${JSON.stringify(c.belts)}, "questions": ${c.questions}, "skills": [\n${c.skills.map((s) => "  " + JSON.stringify(s)).join(",\n")}\n ] }`).join(",\n")}\n}\n`);
  return out;
}
