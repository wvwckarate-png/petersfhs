// Figures for Physics 2 Exams 5 and 6 and for the replacement questions in Exams 1–4.
import { COL, svg, line, rect, circle, text, path, poly, dot, vec, chart, resistor, battery, meter, bulb, wire, node, lens, curve } from "./figlib.mjs";
export { chart, curve, COL };

/** 2×2 panel of small unlabeled-scale graphs, captioned Graph 1–4. each: { segs: [[[x,y],…],…], dash?: [...] } with x 0..1, y -1..1 (or 0..1 if zeroAtBottom) */
export function graphPanel({ graphs, xLabel, yLabel, bottom = false, xMark }) {
  const W = 540, cw = 270, ch = 178; let b = "";
  graphs.forEach((g, i) => {
    const ox = (i % 2) * cw + 46, oy = Math.floor(i / 2) * ch + 30, w = 196, h = 108;
    const y0 = bottom ? oy + h : oy + h / 2, sy = bottom ? h : h / 2;
    const X = (x) => ox + x * w, Y = (y) => y0 - y * sy;
    b += text(ox + w / 2, oy - 12, `Graph ${i + 1}`, { weight: 800, size: 14 });
    b += vec(ox, oy + h + (bottom ? 0 : 4), ox, oy - 6, { w: 1.5 }) + vec(ox, y0, ox + w + 10, y0, { w: 1.5 });
    b += text(ox - 14, oy + h / 2 - (bottom ? 0 : 26), yLabel, { rotate: -90, size: 13, italic: true }) + text(ox + w + 2, y0 + 17, xLabel, { size: 13, italic: true });
    if (xMark) b += line(X(xMark.x), y0 - 4, X(xMark.x), y0 + 4) + text(X(xMark.x), y0 + 17, xMark.label, { size: 13, italic: true });
    g.forEach((s) => { b += poly(s.map(([x, y]) => [X(x), Y(y)]), { stroke: COL.a, w: 2.6 }); });
  });
  return svg(W, ch * 2 + 4, b);
}

/** Vertical equipotential lines at uneven spacing. lines: [{x, V}] px; points [{x,y,name}] */
export function isolines({ lines, points, W = 500, H = 260 }) {
  let b = "";
  lines.forEach((l) => { b += line(l.x, 24, l.x, 206, { stroke: COL.d, dash: "7 5", w: 2 }) + text(l.x, 228, `${l.V} V`, { size: 13, weight: 700, fill: COL.d }); });
  points.forEach((p) => { b += dot(p.x, p.y, 4.5) + text(p.x + 12, p.y - 9, p.name, { weight: 800, size: 15, anchor: "start" }); });
  return svg(W, H - 14, b);
}
const ball = (x, y, q, r = 15) => circle(x, y, r, { fill: q === "+" ? "#F6D5CC" : q === "-" ? "#CFE0EA" : "#EEE", stroke: q === "+" ? COL.b : q === "-" ? COL.a : COL.g, w: 2 }) + text(x, y + 5, q === "-" ? "−" : q, { weight: 800, size: 17 });
export function rightAngleCharges() {
  let b = line(80, 60, 260, 60, { stroke: COL.g, dash: "5 4" }) + line(260, 60, 260, 220, { stroke: COL.g, dash: "5 4" });
  b += ball(80, 60, "+") + ball(260, 220, "+") + dot(260, 60, 5) + text(276, 54, "P", { weight: 800, size: 15, anchor: "start" });
  b += text(170, 48, "d", { italic: true, size: 15 }) + text(276, 146, "d", { italic: true, size: 15, anchor: "start" }) + text(80, 96, "+q", { size: 14 }) + text(292, 226, "+q", { size: 14, anchor: "start" });
  return svg(360, 256, b);
}
/** Charged particle entering between plates. */
export function plateLaunch() {
  let b = line(130, 50, 390, 50, { w: 5, stroke: COL.b }) + line(130, 190, 390, 190, { w: 5, stroke: COL.a });
  b += text(112, 56, "+", { weight: 800, size: 19, fill: COL.b }) + text(112, 197, "−", { weight: 800, size: 19, fill: COL.a });
  [180, 250, 320, 370].forEach((x) => (b += vec(x, 62, x, 100, { stroke: COL.soft, w: 1.6 })));
  b += text(346, 92, "E", { italic: true, weight: 700, size: 15 });
  b += ball(70, 120, "+", 11) + vec(83, 120, 124, 120, { w: 2.4 }) + text(104, 110, "v₀", { italic: true, size: 14, weight: 700 });
  b += poly(curve((x) => 120 + 0.00072 * (x - 130) ** 2, 130, 390, 40), { stroke: COL.ink, dash: "6 5", w: 1.8 });
  b += line(130, 218, 390, 218, { arrow: true, arrow2: true, w: 1.4 }) + text(260, 238, "L", { italic: true, size: 15 });
  return svg(440, 250, b);
}
export function pendulumField() {
  let b = line(90, 30, 290, 30, { w: 3 });
  for (let x = 96; x < 290; x += 14) b += line(x, 30, x + 8, 20, { stroke: COL.g, w: 1.2 });
  const L = 165, a = (37 * Math.PI) / 180, x = 190 + L * Math.sin(a), y = 30 + L * Math.cos(a);
  b += line(190, 30, 190, 205, { stroke: COL.g, dash: "5 4" }) + line(190, 30, x, y, { w: 2 }) + ball(x, y, "+", 12);
  b += path(`M190 82 A52 52 0 0 0 ${(190 + 52 * Math.sin(a)).toFixed(1)} ${(30 + 52 * Math.cos(a)).toFixed(1)}`, { w: 1.4 }) + text(207, 101, "37°", { size: 13 });
  [70, 125, 180].forEach((yy) => (b += vec(330, yy, 392, yy, { stroke: COL.b, w: 2 }))); b += text(362, 60, "E", { italic: true, weight: 700, size: 16, fill: COL.b });
  return svg(420, 220, b);
}
/** Generic battery + series element + two parallel branches. labels are strings. */
export function branchCircuit({ emf, top, mid, right, midKind = "R", rightKind = "R", sw, ammeter, kind = "R" }) {
  const W = 500, H = 266, yT = 58, yB = 224, xL = 66, xM = 270, xR = 410; let b = "";
  const part = (k, x, y0, y1, label, vertical) => {
    if (!vertical) { // horizontal from x=y0 .. y1 at height x
      return k === "B" ? wire([[y0, x], [(y0 + y1) / 2 - 15, x]]) + bulb((y0 + y1) / 2, x, "", 15) + wire([[(y0 + y1) / 2 + 15, x], [y1, x]]) + text((y0 + y1) / 2, x - 24, label, { weight: 700 }) : resistor(y0, x, y1 - y0, "") + text((y0 + y1) / 2, x - 18, label, { weight: 700 });
    }
    const m = (y0 + y1) / 2;
    if (k === "B") return wire([[x, y0], [x, m - 15]]) + bulb(x, m, "", 15) + wire([[x, m + 15], [x, y1]]) + text(x + 24, m + 5, label, { anchor: "start", weight: 700 });
    if (k === "C") return wire([[x, y0], [x, m - 5]]) + line(x - 16, m - 5, x + 16, m - 5, { w: 3 }) + line(x - 16, m + 5, x + 16, m + 5, { w: 3 }) + wire([[x, m + 5], [x, y1]]) + text(x + 26, m + 5, label, { anchor: "start", weight: 700 });
    return resistor(x, y0, y1 - y0, "", true) + text(x + 20, m + 5, label, { anchor: "start", weight: 700 });
  };
  // left side with battery
  b += wire([[xL, yT], [xL, 118]]) + battery(xL, 118, "", true) + wire([[xL, 162], [xL, yB]]) + text(xL - 20, 146, emf, { anchor: "end", weight: 700 }) + text(xL + 19, 134, "+", { size: 14, weight: 700 });
  let xs = xL;
  if (sw === "main") { b += wire([[xL, yT], [96, yT]]) + dot(96, yT, 3.5) + dot(128, yT, 3.5) + line(96, yT, 124, yT - 16, { w: 2 }) + text(112, yT + 20, "S", { weight: 700 }); xs = 128; }
  b += wire([[xs, yT], [150, yT]]) + part(kind, yT, 150, 236, top, false) + wire([[236, yT], [xR, yT]]) + node(xM, yT) + node(xM, yB);
  if (ammeter) b += wire([[xM, yT], [xM, 78]]) + meter(xM, 91, "A") + wire([[xM, 104], [xM, 126]]) + part(midKind, xM, 126, 200, mid, true) + wire([[xM, 200], [xM, yB]]);
  else b += wire([[xM, yT], [xM, 100]]) + part(midKind, xM, 100, 184, mid, true) + wire([[xM, 184], [xM, yB]]);
  if (sw === "right") b += wire([[xR, yT], [xR, 74]]) + dot(xR, 74, 3.5) + line(xR, 74, xR, 104, { w: 2 }) + dot(xR, 104, 3.5) + text(xR + 14, 94, "S", { anchor: "start", weight: 700 }) + wire([[xR, 104], [xR, 118]]) + part(rightKind, xR, 118, 196, right, true) + wire([[xR, 196], [xR, yB]]);
  else b += wire([[xR, yT], [xR, 100]]) + part(rightKind, xR, 100, 184, right, true) + wire([[xR, 184], [xR, yB]]);
  b += wire([[xL, yB], [xR, yB]]);
  return svg(W, H, b);
}
/** Two bulbs in series, ammeter across bulb 2. */
export function ammeterAcross() {
  const yT = 90, yB = 210; let b = "";
  b += wire([[60, yT], [60, 122]]) + battery(60, 122, "", true) + wire([[60, 166], [60, yB]]) + wire([[60, yB], [420, yB], [420, yT]]);
  b += wire([[60, yT], [145, yT]]) + bulb(160, yT, "", 15) + text(160, yT + 36, "Bulb 1", { weight: 700 }) + wire([[175, yT], [305, yT]]) + bulb(320, yT, "", 15) + text(320, yT + 36, "Bulb 2", { weight: 700 }) + wire([[335, yT], [420, yT]]);
  b += node(262, yT) + node(378, yT) + wire([[262, yT], [262, 38], [307, 38]]) + meter(320, 38, "A") + wire([[333, 38], [378, 38], [378, yT]]);
  return svg(470, 236, b);
}
/** Battery, bulb, open switch, voltmeter across the switch. */
export function voltmeterSwitch() {
  const yT = 90, yB = 200; let b = "";
  b += wire([[70, yT], [70, 118]]) + battery(70, 118, "", true) + wire([[70, 162], [70, yB], [400, yB], [400, yT]]) + text(50, 146, "9.0 V", { anchor: "end", weight: 700 });
  b += wire([[70, yT], [145, yT]]) + bulb(160, yT, "", 15) + text(160, yT + 36, "bulb", { weight: 700 }) + wire([[175, yT], [290, yT]]) + dot(290, yT, 4) + line(290, yT, 326, yT - 20, { w: 2.2 }) + dot(330, yT, 4) + wire([[330, yT], [400, yT]]) + text(310, yT + 26, "open switch", { weight: 700 });
  b += node(250, yT) + node(372, yT) + wire([[250, yT], [250, 36], [298, 36]]) + meter(311, 36, "V") + wire([[324, 36], [372, 36], [372, yT]]);
  return svg(440, 224, b);
}
/** Three small resistor networks between terminals. */
export function threeNetworks() {
  let b = ""; const T = (x, s) => text(x, 210, s, { weight: 800, size: 14 });
  const term = (x) => circle(x, 24, 4, { fill: "#fff" }) + circle(x, 180, 4, { fill: "#fff" });
  const r = (x, y, l = 50) => resistor(x, y, l, "", true);
  // I: (R+R) || R
  b += term(90) + wire([[90, 28], [90, 40]]) + wire([[60, 40], [120, 40]]) + r(60, 44, 58) + wire([[60, 40], [60, 44]]) + r(60, 102, 58) + wire([[60, 160], [60, 164]]) + wire([[120, 40], [120, 74]]) + r(120, 74, 58) + wire([[120, 132], [120, 164]]) + wire([[60, 164], [120, 164]]) + wire([[90, 164], [90, 176]]) + T(90, "Network 1");
  // II: R + (R||R)
  b += term(270) + r(270, 28, 58) + wire([[240, 90], [300, 90]]) + wire([[270, 86], [270, 90]]) + r(240, 90, 70) + r(300, 90, 70) + wire([[240, 160], [300, 160]]) + wire([[270, 160], [270, 176]]) + T(270, "Network 2");
  // III: R||R||R
  b += term(450) + wire([[450, 28], [450, 66]]) + wire([[405, 60], [495, 60]]); [405, 450, 495].forEach((x) => (b += wire([[x, 60], [x, 66]]) + r(x, 66, 70) + wire([[x, 136], [x, 144]]))); b += wire([[405, 144], [495, 144]]) + wire([[450, 144], [450, 176]]) + T(450, "Network 3");
  return svg(540, 222, b);
}
const fieldIn = (x0, x1, y0, y1, dx = 44, dy = 40) => { let b = ""; for (let x = x0; x <= x1; x += dx) for (let y = y0; y <= y1; y += dy) b += line(x - 5, y - 5, x + 5, y + 5, { w: 1.5, stroke: COL.g }) + line(x - 5, y + 5, x + 5, y - 5, { w: 1.5, stroke: COL.g }); return b; };
export function twoTracks() {
  let b = rect(150, 16, 300, 300, { stroke: COL.grid, w: 1.5 }) + fieldIn(172, 440, 38, 300);
  b += vec(40, 166, 146, 166, { w: 2.4 }) + text(92, 154, "v", { italic: true, weight: 700, size: 15 });
  b += path("M150 166 A60 60 0 0 0 150 46", { stroke: COL.b, w: 2.8 }) + path("M150 166 A120 120 0 0 1 270 286 A120 120 0 0 1 266 314", { stroke: COL.a, w: 2.8 });
  b += text(238, 104, "1", { weight: 800, size: 17, fill: COL.b }) + text(282, 224, "2", { weight: 800, size: 17, fill: COL.a });
  return svg(470, 330, b);
}
export function railRod() {
  let b = fieldIn(110, 400, 62, 190, 46, 42);
  b += wire([[70, 40], [440, 40]]) + wire([[70, 210], [440, 210]]) + wire([[70, 40], [70, 90]]) + resistor(70, 90, 70, "", true) + wire([[70, 160], [70, 210]]) + text(48, 130, "R", { italic: true, weight: 700, size: 15, anchor: "end" });
  b += line(285, 32, 285, 218, { stroke: COL.b, w: 6 }) + vec(292, 125, 362, 125, { w: 2.6 }) + text(317, 116, "v", { italic: true, weight: 800, size: 16 });
  b += line(462, 40, 462, 210, { arrow: true, arrow2: true, w: 1.4 }) + text(474, 130, "ℓ", { size: 17, anchor: "start" });
  return svg(500, 240, b);
}
const wireOut = (x, y) => circle(x, y, 13, { fill: "#fff", w: 2 }) + dot(x, y, 4);
const wireIn = (x, y) => circle(x, y, 13, { fill: "#fff", w: 2 }) + line(x - 8, y - 8, x + 8, y + 8, { w: 2 }) + line(x - 8, y + 8, x + 8, y - 8, { w: 2 });
export function wirePair() {
  const y = 60; let b = line(50, y, 470, y, { stroke: COL.grid, w: 1.4 }) + wireOut(80, y) + wireIn(300, y) + dot(190, y, 5) + dot(410, y, 5) + text(190, y - 16, "P", { weight: 800, size: 15 }) + text(410, y - 16, "Q", { weight: 800, size: 15 });
  b += text(80, y + 36, "current I, out of page", { size: 12 }) + text(300, y + 36, "current I, into page", { size: 12 });
  [[80, 190], [190, 300], [300, 410]].forEach(([a, c]) => (b += line(a, y + 58, c, y + 58, { arrow: true, arrow2: true, w: 1.3 }) + text((a + c) / 2, y + 76, "d", { italic: true, size: 14 })));
  return svg(500, 150, b);
}
export function wireAndLoop() {
  let b = line(40, 50, 420, 50, { w: 3 }) + vec(180, 50, 260, 50, { w: 3 }) + text(220, 36, "I (increasing)", { weight: 700 });
  b += rect(150, 96, 160, 86, { stroke: COL.b, w: 3 }) + text(230, 144, "loop", { weight: 700, fill: COL.b });
  return svg(460, 206, b);
}
export function loopLeaving() {
  let b = rect(30, 20, 230, 210, { stroke: COL.g, w: 1.4, dash: "6 4" }) + fieldIn(54, 250, 44, 220, 42, 40);
  b += rect(180, 75, 150, 100, { stroke: COL.b, w: 3 }) + vec(334, 125, 404, 125, { w: 2.6 }) + text(372, 114, "v", { italic: true, weight: 800, size: 16 }) + text(370, 206, "no field here", { size: 13, fill: COL.soft });
  return svg(450, 246, b);
}
export function balanceWire() {
  let b = rect(150, 150, 60, 50, { fill: "#F6D5CC", stroke: COL.b }) + text(180, 181, "N", { weight: 800, size: 17 }) + rect(290, 150, 60, 50, { fill: "#CFE0EA", stroke: COL.a }) + text(320, 181, "S", { weight: 800, size: 17 }) + rect(150, 200, 200, 14, { fill: "#DDD", stroke: COL.g });
  b += rect(120, 214, 260, 34, { fill: "#F4F2EB" }) + text(250, 236, "balance", { size: 13, weight: 700 });
  b += circle(250, 172, 10, { fill: "#fff", w: 2 }) + line(243, 165, 257, 179, { w: 2 }) + line(243, 179, 257, 165, { w: 2 }) + text(250, 138, "fixed wire, current into page", { size: 13 });
  [160, 188].forEach((y) => (b += vec(214, y, 236, y, { stroke: COL.soft, w: 1.4 }) + vec(264, y, 286, y, { stroke: COL.soft, w: 1.4 })));
  return svg(500, 142, `<g transform="translate(0,-118)">${b}</g>`);
}
/** Refraction at a horizontal boundary; angles from the normal in degrees, light travelling upward from below. */
export function refractUp({ below, above, a1, a2, l1, l2 }) {
  const R = Math.PI / 180, cx = 230, cy = 140, L = 128; let b = rect(20, cy, 420, 130, { fill: "#E4EEF2", stroke: "none", w: 0 }) + line(20, cy, 440, cy, { w: 2 });
  b += line(cx, 14, cx, 266, { stroke: COL.g, dash: "5 4" });
  const sx = cx - L * Math.sin(a1 * R), sy = cy + L * Math.cos(a1 * R), ex = cx + L * Math.sin(a2 * R), ey = cy - L * Math.cos(a2 * R);
  b += line(sx, sy, cx, cy, { stroke: COL.b, w: 2.6 }) + vec(sx, sy, (sx + cx) / 2, (sy + cy) / 2, { stroke: COL.b, w: 2.6 }) + line(cx, cy, ex, ey, { stroke: COL.b, w: 2.6 }) + vec(cx, cy, (cx + ex) / 2, (cy + ey) / 2, { stroke: COL.b, w: 2.6 });
  const r = 44, p = (ang) => `${(cx + r * Math.cos(ang * R)).toFixed(1)} ${(cy - r * Math.sin(ang * R)).toFixed(1)}`;
  b += path(`M${p(180)} A${r} ${r} 0 0 0 ${p(270 - a1)}`, { w: 1.5 }) + text(cx - 72, cy + 32, l1, { weight: 700 });
  b += path(`M${p(0)} A${r} ${r} 0 0 0 ${p(90 - a2)}`, { w: 1.5 }) + text(cx + 72, cy - 14, l2, { weight: 700 });
  b += text(50, 34, above, { anchor: "start", weight: 700 }) + text(50, 252, below, { anchor: "start", weight: 700 });
  return svg(460, 280, b);
}
export function threeLayers() {
  const R = Math.PI / 180, ang = [30, 45, 20], hts = [80, 80, 80], fills = ["#FBF7EC", "#E9F1F4", "#DDE7DA"]; let b = "", y = 14, x = 130;
  ang.forEach((a, i) => {
    b += rect(20, y, 380, hts[i], { fill: fills[i], stroke: "none", w: 0 }) + text(34, y + 24, `Medium ${i + 1}`, { anchor: "start", weight: 700 });
    const nx = x + hts[i] * Math.tan(a * R);
    b += line(x, y, nx, y + hts[i], { stroke: COL.b, w: 2.6 }) + vec(x, y, (x + nx) / 2, y + hts[i] / 2, { stroke: COL.b, w: 2.6 });
    b += line(x, y, x, y + hts[i], { stroke: COL.g, dash: "5 4", w: 1.2 }) + path(`M${x} ${y + 44} A44 44 0 0 0 ${(x + 44 * Math.sin(a * R)).toFixed(1)} ${(y + 44 * Math.cos(a * R)).toFixed(1)}`, { w: 1.4 }) + text(x - 9, y + 50, `${a}°`, { weight: 700, anchor: "end" });
    x = nx; y += hts[i]; if (i < 2) b += line(20, y, 400, y, { w: 1.8 });
  });
  return svg(420, 268, b);
}
export function prism45() {
  let b = poly([[140, 40], [140, 210], [310, 210]], { close: true, fill: "#E4EEF2", w: 2 });
  b += line(40, 130, 230, 130, { stroke: COL.b, w: 2.6 }) + vec(40, 130, 100, 130, { stroke: COL.b, w: 2.6 }) + text(170, 196, "glass", { weight: 700 });
  b += line(230 - 46, 130 + 46, 230 + 50, 130 - 50, { stroke: COL.g, dash: "5 4", w: 1.3 }) + path("M196 130 A34 34 0 0 0 206 154", { w: 1.4 }) + text(180, 150, "45°", { weight: 700 }) + text(292, 78, "normal", { size: 12, fill: COL.soft, anchor: "start" });
  return svg(380, 232, b);
}
const tri = (x, w, h, y0) => `L${x - w / 2} ${y0}L${x} ${y0 - h}L${x + w / 2} ${y0}`;
export function pulseBoundary() {
  const y1 = 70, y2 = 190; let b = text(20, 22, "Before", { anchor: "start", weight: 800 }) + text(20, 142, "After", { anchor: "start", weight: 800 });
  b += path(`M20 ${y1}${tri(130, 60, 36, y1)}L260 ${y1}`, { stroke: COL.a, w: 2.6 }) + line(260, y1, 500, y1, { stroke: COL.b, w: 2.6 }) + vec(130, y1 - 46, 176, y1 - 46) + text(110, y1 + 22, "String 1") + text(400, y1 + 22, "String 2") + dot(260, y1, 5);
  b += path(`M20 ${y2}${tri(90, 60, -20, y2)}L260 ${y2}`, { stroke: COL.a, w: 2.6 }) + path(`M260 ${y2}${tri(350, 34, 24, y2)}L500 ${y2}`, { stroke: COL.b, w: 2.6 }) + vec(100, y2 + 34, 58, y2 + 34) + vec(340, y2 - 34, 378, y2 - 34) + dot(260, y2, 5);
  return svg(520, 236, b);
}
export function pulseMeet() {
  const y = 110; let b = path(`M20 ${y}${tri(120, 60, 60, y)}${tri(380, 60, -40, y)}L480 ${y}`, { stroke: COL.a, w: 2.6 });
  b += vec(120, 34, 170, 34) + vec(380, 172, 330, 172) + line(176, y - 60, 176, y, { arrow: true, arrow2: true, w: 1.3 }) + text(186, y - 26, "3.0 cm", { anchor: "start" }) + line(434, y, 434, y + 40, { arrow: true, arrow2: true, w: 1.3 }) + text(444, y + 26, "2.0 cm", { anchor: "start" });
  return svg(510, 190, b);
}
/** Pipe closed at the left end, open at the right, showing 3/4 wavelength of displacement. */
export function closedPipe() {
  const x0 = 60, x1 = 430, cy = 80, A = 34; let b = line(x0, cy - 42, x1, cy - 42, { w: 3 }) + line(x0, cy + 42, x1, cy + 42, { w: 3 }) + line(x0, cy - 42, x0, cy + 42, { w: 5 });
  [1, -1].forEach((s) => (b += poly(curve((t) => cy - s * A * Math.sin(1.5 * Math.PI * t), 0, 1, 80).map(([t, y]) => [x0 + t * (x1 - x0), y]), { stroke: COL.a, w: 2.2, dash: s < 0 ? "6 4" : undefined })));
  b += line(x0, 146, x1, 146, { arrow: true, arrow2: true, w: 1.4 }) + text(245, 166, "0.60 m") + text(48, cy + 5, "closed", { anchor: "end", size: 12 }) + text(440, cy + 5, "open", { anchor: "start", size: 12 });
  return svg(490, 178, b);
}
export function wavefronts() {
  const cy = 130; let b = ""; [104, 80, 56, 32].forEach((r, i) => (b += circle(170 + i * 14, cy, r, { stroke: COL.a, w: 1.8 })));
  b += dot(226, cy, 5, COL.b) + vec(226, cy, 262, cy, { stroke: COL.b, w: 2.6 }) + dot(36, cy, 5) + text(36, cy - 14, "X", { weight: 800, size: 15 }) + dot(334, cy, 5) + text(334, cy - 14, "Y", { weight: 800, size: 15 });
  return svg(370, 250, b);
}
export const joinedBars = () => svg(480, 170, rect(20, 40, 60, 80, { fill: "#F6D5CC", stroke: COL.b }) + text(50, 84, "hot", { weight: 700 }) + rect(400, 40, 60, 80, { fill: "#CFE0EA", stroke: COL.a }) + text(430, 84, "cold", { weight: 700 }) + rect(80, 58, 160, 44, { fill: "#EFE7D6" }) + rect(240, 58, 160, 44, { fill: "#DDE7DA" }) + text(160, 85, "Bar 1, 2k", { weight: 700 }) + text(320, 85, "Bar 2, k", { weight: 700 }) + line(80, 124, 240, 124, { arrow: true, arrow2: true, w: 1.3 }) + text(160, 144, "L", { italic: true }) + line(240, 124, 400, 124, { arrow: true, arrow2: true, w: 1.3 }) + text(320, 144, "L", { italic: true }));

const num = (v) => String(Math.round(v * 100) / 100).replace("-", "−");
export const pvPaths = () => { const P = (V, g) => 300 / Math.pow(V, g); return chart({ w: 500, h: 340, x: [0, 4, 1], y: [0, 400, 100], xLabel: "Volume (L)", yLabel: "Pressure (kPa)", series: [{ name: "1", pts: [[1, 300], [3, 300]], color: COL.a }, { name: "2", pts: curve((v) => P(v, 1), 1, 3), color: COL.b }, { name: "3", pts: curve((v) => P(v, 5 / 3), 1, 3), color: COL.c }], annotations: [{ type: "dot", x: 1, y: 300 }, { type: "text", x: 0.8, y: 322, s: "A", size: 15 }, { type: "text", x: 3.1, y: 294, s: "1", size: 16 }, { type: "text", x: 3.1, y: 98, s: "2", size: 16 }, { type: "text", x: 3.1, y: 38, s: "3", size: 16 }] }); };
const mb = (vp) => (v) => ((v * v) / (vp * vp * vp)) * Math.exp(-(v * v) / (vp * vp));
export const maxwell = ({ v1, v2, l1, l2 }) => { const s = 1 / mb(v1)(v1); return chart({ w: 500, h: 310, x: [0, 1600, 400], y: [0, 1.2, 1.3], yFmt: () => "", xLabel: "Atomic speed (m/s)", yLabel: "Relative number of atoms", series: [{ name: l1, pts: curve((v) => s * mb(v1)(v), 0, 1600, 90), color: COL.a }, { name: l2, pts: curve((v) => s * mb(v2)(v), 0, 1600, 90), color: COL.b }], annotations: [{ type: "text", x: v1 + 60, y: 0.98, s: l1, size: 15, fill: COL.a }, { type: "text", x: v2 + 170, y: (v1 / v2) * 0.92, s: l2, size: 15, fill: COL.b }] }); };
const planck = (T) => (l) => (l < 60 ? 0 : 1 / (Math.pow(l / 1000, 5) * (Math.exp(14388 / ((l / 1000) * T)) - 1)));
export const blackbody = (list, xMax = 2500) => { const mx = Math.max(...list.map((c) => planck(c.T)(2898000 / c.T))); return chart({ w: 520, h: 320, x: [0, xMax, 500], y: [0, 1.1, 1.2], yFmt: () => "", xFmt: (v) => v, vgrid: true, xLabel: "Wavelength (nm)", yLabel: "Intensity per unit wavelength", series: list.map((c, i) => ({ name: c.l || "s", pts: curve((l) => planck(c.T)(l) / mx, 0, xMax, 160), color: [COL.b, COL.a][i] })), annotations: list.filter((c) => c.l).map((c, i) => ({ type: "text", x: c.lx, y: c.ly, s: c.l, size: 15, fill: [COL.b, COL.a][i] })) }); };
export const slitPattern = () => chart({ w: 520, h: 300, x: [-15, 15, 3], y: [0, 1.1, 1.2], yFmt: () => "", xFmt: num, vgrid: true, xLabel: "Position on screen (mm)", yLabel: "Light intensity", series: [{ name: "I", pts: curve((x) => { const b = (Math.PI * x) / 6; return Math.abs(b) < 1e-6 ? 1 : (Math.sin(b) / b) ** 2; }, -15, 15, 240), color: COL.a }] });
export const twoSounds = () => chart({ w: 520, h: 290, x: [0, 8, 1], y: [-3, 3, 1], xFmt: num, yFmt: num, vgrid: true, xLabel: "Time (ms)", yLabel: "Pressure change (Pa)", series: [{ name: "X", pts: curve((t) => 2.5 * Math.sin((2 * Math.PI * t) / 4), 0, 8, 160), color: COL.a }, { name: "Y", pts: curve((t) => 1 * Math.sin((2 * Math.PI * t) / 2), 0, 8, 160), color: COL.b, dash: "6 4" }], annotations: [{ type: "text", x: 1.35, y: 2.35, s: "X", size: 16, fill: COL.a }, { type: "text", x: 2.7, y: 1.12, s: "Y", size: 16, fill: COL.b }] });
