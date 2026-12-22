// Works out every Math question in practice tests 2 and up a second way and checks that exactly one choice is right.
// Also checks the mix of areas, answer letters, repeated questions and math text. Run: node --import ./scripts/ext-hook.mjs scripts/check-sat-math.mjs 2 3
import katex from "katex";
import { TYPE } from "../src/hubs/sat/math/types/index.js";
import { gridOk } from "../src/hubs/sat/math/lib.js";
let bad = 0; const B = (...a) => { bad++; console.log("PROBLEM", ...a); };
const js = (s) => { let t = s.replace(/~|\$|%/g, "").replace(/\{,\}/g, "").replace(/^[A-Za-z](\([a-z]\))? = /, "").replace(/ /g, "").replace(/\\sqrt\[3\]\{([^{}]*)\}/g, "CB($1)"); for (let i = 0; i < 3; i++) t = t.replace(/\\sqrt\{([^{}]*)\}/g, "SQ($1)").replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))").replace(/\^\{([^{}]*)\}/g, "**($1)"); t = t.replace(/\^\\circ/g, "").replace(/\^(\w)/g, "**($1)").replace(/\\cdot/g, "*").replace(/\\pi/g, "P"); // letters next to each other multiply
  t = t.replace(/SQ/g, "§").replace(/CB/g, "¤").replace(/([a-zA-Z\d)])(?=[a-zA-Z(§¤])/g, (m, a, i) => (/\d/.test(a) && /\d/.test(t[i + 1]) ? a : a + "*")).replace(/§/g, "Math.sqrt").replace(/¤/g, "Math.cbrt").replace(/P/g, "Math.PI").replace(/Math\*\./g, "Math."); return t; };
const f = (c, v = "x") => Function(...v.split(","), `return ${js(c)}`), near = (a, b) => Math.abs(a - b) < 1e-6 * (1 + Math.abs(b));
const pt = (c) => c.replace(/~|[()]/g, "").split(",").map(Number);
const want = { m1: { algebra: 8, advanced: 7, data: 4, geometry: 3 }, hard: { algebra: 7, advanced: 8, data: 3, geometry: 4 }, easy: { algebra: 7, advanced: 8, data: 3, geometry: 4 } };
const seen = new Map(), eye = [];
for (const n of process.argv.slice(2)) {
  const T = (await import(`../src/hubs/sat/tests/math${n}.js`)).default;
  for (const [mod, qs] of Object.entries(T)) {
    const area = {}, letters = [0, 0, 0, 0]; let typed = 0;
    if (qs.length !== 22) B(n, mod, "has", qs.length);
    for (const q of qs) {
      if (!TYPE[q.type]) { B(q.id, "type", q.type); continue; } area[TYPE[q.type].area] = (area[TYPE[q.type].area] || 0) + 1;
      const key = q.q.replace(/\d+/g, "#"); if (seen.has(key) && key.length > 60) console.log("  same wording:", q.id, seen.get(key)); seen.set(key, q.id);
      if (q.ch) { letters[q.ans]++; if (new Set(q.ch).size !== 4) B(q.id, "choices"); } else { typed++; const s = String(q.grid); if (s.replace("-", "").length > 5 && !/\\frac/.test(q.show)) B(q.id, "too long to type"); if (!/\\frac/.test(q.show) && !gridOk(s, q.grid)) B(q.id, "grid"); }
      const c = q.check; let hit;
      try {
        if (!c) { eye.push(q.id); hit = null; }
        else if (typeof c === "function") { const v = c(); hit = q.ch ? q.ch.map((x, i) => { try { return near(f(x)(), v) ? i : -1; } catch { return -1; } }) : [near(q.grid, v) ? 0 : -1]; }
        else if (c.fn) hit = q.ch.map((x, i) => { try { const g = f(x, c.v); return (c.pos ? [0.5, 2.3, 4] : [2.7, 3.4, 5.1, 6.6]).every((t) => near(g(t), c.fn(t))) ? i : -1; } catch { return -1; } });
        else if (c.fn2) hit = q.ch.map((x, i) => { try { const g = f(x, c.v); return [[3, 5], [7, 2], [4, 9]].every(([a, b]) => { const r = c.fn2(a, b); return near(g(r[0], r[1]), r[2]); }) ? i : -1; } catch { return -1; } });
        else if (c.zero) hit = q.ch.map((x, i) => (near(c.zero(f(x)()) + 1, 1) ? i : -1));
        else if (c.ok) hit = q.ch.map((x, i) => (c.ok(f(x)()) ? i : -1));
        else if (c.pt) hit = q.ch.map((x, i) => (c.pt(...pt(x)) ? i : -1));
        else if (c.sol) hit = q.ch.map((x, i) => { const [l, r] = x.replace(/~/g, "").split(" = "); return near(f(l, c.v)(c.root) + 1, f(r, c.v)(c.root) + 1) ? i : -1; });
        else B(q.id, "unknown check");
      } catch (e) { B(q.id, e.message); }
      if (hit) { hit = hit.filter((i) => i >= 0); if (hit.length !== 1 || (q.ch && hit[0] !== q.ans)) B(q.id, "key", q.ch ? q.ch[q.ans] : q.grid, "check found", hit.map((i) => (q.ch ? q.ch[i] : "ok")), typeof c === "function" ? c() : ""); }
      for (const s of [q.q, ...(q.ch || []), ...q.ex, q.show || ""]) { const p = s.split("~"); if (p.length % 2 === 0) B(q.id, "tildes", s); p.forEach((x, i) => { if (i % 2) { try { katex.renderToString(x); } catch { B(q.id, "tex", x); } } else if (/\\|\^|undefined|NaN/.test(x)) B(q.id, "bare", x); }); if (s.split("**").length % 2 === 0) B(q.id, "bold"); }
    }
    for (const [a, k] of Object.entries(want[mod])) if (area[a] !== k) B(n, mod, a, area[a], "not", k);
    if (typed < 5 || typed > 6) B(n, mod, "typed", typed); if (Math.max(...letters) > 7) B(n, mod, "letters", letters.join("/"));
    console.log(`test ${n} ${mod}: letters ${letters.join("/")}, typed ${typed}`);
  }
}
console.log("checked by eye only:", eye.join(" ")); console.log("problems:", bad); process.exitCode = bad ? 1 : 0;
