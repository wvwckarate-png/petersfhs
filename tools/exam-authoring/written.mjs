// Helpers for the "exam skill" lessons, the written questions with graphs, and the point drills (written_bio, written_chem, written_phys). Built by build_written.mjs.
export * from "./figlib.mjs";
import { COL, svg, text, rect, line, circle } from "./figlib.mjs";
/** One lesson: a heading, a short opening, numbered steps with a picture each, then anything else (say, trap, worked). */
export const lesson = (title, intro, ...rest) => `<h3>${title}</h3>\n<p>${intro}</p>\n${rest.join("\n")}`;
let n = 0;
export const steps = (...l) => ((n = 0), `<div class="vsteps">${l.map(([t, p, f]) => `<div class="vstep${f ? "" : " plain"}"><div class="vstep-w"><b class="vstep-n">Step ${++n}</b><h4>${t}</h4>${p}</div>${f ? `<div class="vstep-f" role="img" aria-label="${f.alt.replace(/"/g, "&quot;")}">${f.svg}</div>` : ""}</div>`).join("")}</div>`);
export const trap = (p) => `<div class="trap"><span class="tag-label trap">Watch Out For This</span><p>${p}</p></div>`;
export const worked = (q, a) => `<div class="worked"><span class="tag-label example">Try One</span><p>${q}</p><details class="solution"><summary>Show the reasoning</summary><div class="sol-content">${a}</div></details></div>`;
/** Written question: parts = [ask, [steps]] */
export const frq = (title, prompt, figures, ...parts) => ({ source: "Original", title, prompt, figures: [figures].flat(), parts: parts.map(([ask, s], i) => ({ label: `(${"abcdef"[i]})`, ask, steps: s })) });
/** Point drill: answers = [text, earns it?, why] */
export const drill = (skill, title, ask, answers, rule, figures) => ({ skill, title, ask, ...(figures ? { figures: [figures].flat() } : {}), answers: answers.map(([t, ok, why]) => ({ t, ok, why })), rule });
/** A label with a pointer line to the thing it names. */
export const call = (x, y, s, tx, ty, o = {}) => line(x + (o.dx || 0), y + (o.dy ?? 5), tx, ty, { stroke: COL.b, w: 1.5, arrow: true }) + text(x, y, s, { size: 13, weight: 800, fill: "#A8452F", anchor: o.anchor || "middle" });
/** A row of boxes joined by arrows, for following a mistake through a calculation. mark = { index: "up" | "down" | "same" } */
export const chain = (items, mark = {}, o = {}) => {
  const W = o.w || 520, k = items.length, bw = (W - 20 - (k - 1) * 28) / k, y = 26; let b = "";
  items.forEach((t, i) => {
    const x = 10 + i * (bw + 28), m = mark[i], col = m === "up" ? "#A8452F" : m === "down" ? "#2F6388" : COL.ink, l = t.split("\n");
    b += rect(x, y, bw, 62, { rx: 10, fill: m ? (m === "up" ? "#FBEAE4" : m === "down" ? "#E5F0F6" : "#F3F1EA") : "#fff", stroke: col, w: 1.8 }) + l.map((s, j) => text(x + bw / 2, y + 36 - (l.length - 1) * 8 + j * 16, s, { size: 13, weight: 700 })).join("");
    if (m) b += text(x + bw / 2, y + 82, m === "up" ? "▲ too high" : m === "down" ? "▼ too low" : "no change", { size: 13, weight: 800, fill: col });
    if (i < k - 1) b += line(x + bw + 4, y + 31, x + bw + 24, y + 31, { arrow: true, w: 2 });
  });
  return svg(W, Object.keys(mark).length ? 118 : 100, b);
};
/** Dot with force arrows. forces = [[dx, dy, label, color, label side]] in picture units. */
export const fbd = (forces, o = {}) => { const W = o.w || 300, H = o.h || 260, cx = o.cx ?? W / 2, cy = o.cy ?? H / 2; return svg(W, H, forces.map(([dx, dy, s, c, lx = 0, ly = 0]) => line(cx, cy, cx + dx, cy + dy, { arrow: true, w: 3, stroke: c || COL.ink }) + text(cx + dx + lx, cy + dy + ly, s, { size: 14, weight: 800, fill: c || COL.ink })).join("") + (o.extra || "") + circle(cx, cy, 6, { fill: COL.ink })); };
