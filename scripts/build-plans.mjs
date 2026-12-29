// Builds src/hubs/shared/club5/skills.generated.json: the skill list behind My Plan for every AP course that has no hand-written one.
// A course is ready by itself when its practice questions are labeled with their section ("3.2 Friction"), the way every hub's are.
// Called by build-manifest.mjs before each build. What is already in the file never changes (students' progress points at it): new sections are added, nothing is renamed or removed.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const FEW = 5; // a section with fewer questions than this is taught together with a neighbor
const num = (id) => id.split(".").map((x) => parseInt(x, 10)), order = (a, b) => num(a[0])[0] - num(b[0])[0] || num(a[0])[1] - num(b[0])[1];
/** courses: [{ id, mod }] with mod = the hub's content.js. */
export function buildPlans(file, courses) {
  const old = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {}, out = {};
  for (const { id, mod } of courses) {
    const all = Object.values(mod.QUESTIONS).flatMap((q) => (Array.isArray(q) ? q : [])).filter(Boolean), secs = {}, was = old[id];
    for (const q of all) { const m = /^(\d+\.\d+)\s+(.+)$/.exec(q.topic || ""); if (m) { const s = (secs[m[1]] ||= { n: 0, name: m[2] }); s.n++; } }
    const labeled = Object.values(secs).reduce((n, s) => n + s.n, 0);
    if (!was && (all.length < 150 || labeled < all.length * 0.95 || Object.keys(secs).length < 12)) continue; // not enough to build a plan on
    const skills = structuredClone(was?.skills || []), known = new Set(skills.flatMap((s) => [s[0], ...(s[2] || [])]));
    for (const [sec, s] of Object.entries(secs).sort(order)) {
      if (known.has(sec)) continue;
      const near = skills.filter((k) => num(k[0])[0] === num(sec)[0]).at(-1);
      if (s.n < FEW && near) { (near[2] ||= []).push(sec); if (!was) near[1] = `${near[1]}; ${s.name}`; } else skills.push([sec, s.name]);
    }
    skills.sort(order); const n = skills.length, essays = Object.values(mod.FRQ_CONTENT || {}).flatMap((u) => (Array.isArray(u) ? u : Object.values(u))).length;
    out[id] = { units: Object.fromEntries(mod.UNITS.map((u) => [u.id, u.name])), belts: was?.belts || [0.21, 0.5, 0.79].map((x) => Math.round(n * x)), essays, skills };
  }
  for (const id of Object.keys(old)) if (!out[id]) out[id] = old[id];
  writeFileSync(file, `{\n${Object.entries(out).map(([id, c]) => ` "${id}": { "units": ${JSON.stringify(c.units)}, "belts": ${JSON.stringify(c.belts)}, "essays": ${c.essays}, "skills": [\n${c.skills.map((s) => "  " + JSON.stringify(s)).join(",\n")}\n ] }`).join(",\n")}\n}\n`);
  return out;
}
