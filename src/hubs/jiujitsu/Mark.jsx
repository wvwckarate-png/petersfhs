import React from "react";
import { BELT_STOPS, DUSK_STOPS, Enso, WATER_STOPS } from "./Enso";

// The hub's icon: one belt folded into a triangle (the sankaku), in flat belt colors: white, blue, purple, brown, black, red.
// Each side tucks under the next, the way the legs lock in a triangle choke. Drawn as plain shapes so it stays sharp at any size.
const COLORS = ["#F4F1EA", "#2E6BC6", "#7F45C2", "#8B5A38", "#050607", "#D8472E"];
const rot = ([x, y], a) => { const c = Math.cos(a), s = Math.sin(a), dx = x - 50, dy = y - 50; return [50 + dx * c - dy * s, 50 + dx * s + dy * c]; };
const T3 = (2 * Math.PI) / 3, K = Math.sqrt(3);
// One side of the triangle, lying along the bottom and running right to left. H is the height of its far edge, W its width.
const R = 27, W = 15.500;          // distance from the center to the outer edge, and the width of the belt
const outerHalf = R * K;           // half the length of the outer edge
const at = (x, d) => [x, 50 + R - d]; // d = distance in from the outer edge
const xL = (d) => 50 - outerHalf + d / K, xR = (d) => 50 + outerHalf - d / K; // the slanted ends at depth d
const gap = 1.800, cut = xL(0) + (W * 2) / K; // the left end stops against the next side instead of running to the corner
const mid = (xR(0) + cut) / 2;
const first = [at(xR(0), 0), at(xR(W), W), at(mid - W / K / 2 + gap / 2, W), at(mid + W / K / 2 + gap / 2, 0)];
const second = [at(mid + W / K / 2 - gap / 2, 0), at(mid - W / K / 2 - gap / 2, W), at(xL(W) + (2 * W) / K + gap, W), at(xL(0) + (2 * W) / K + gap, 0)];
const pts = (P, a) => P.map((p) => rot(p, a).map((v) => v.toFixed(2)).join(",")).join(" ");
const SHAPES = [0, 1, 2].flatMap((k) => [[pts(first, T3 * (k + 1)), COLORS[k * 2]], [pts(second, T3 * (k + 1)), COLORS[k * 2 + 1]]]);

export function SankakuMark({ size = 36, x, y }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="2 -8 96 96" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
      {SHAPES.map(([p, c], i) => <polygon key={i} points={p} fill={c} stroke={c === "#050607" ? "#AEB6C0" : c} strokeWidth="1.400" strokeLinejoin="round" />)}
    </svg>
  );
}

// Split a label over two lines when it is long, so it can sit under a corner without running off the edge.
const lines2 = (t, max = 12) => { if (t.length <= max || !t.includes(" ")) return [t]; const w = t.split(" "), h = Math.ceil(w.length / 2); return [w.slice(0, h).join(" "), w.slice(h).join(" ")]; };
const NODE = ["#2E6BC6", "#7F45C2", "#8B5A38"];
const FONT = "'Manrope',sans-serif";

// The three keys at the three corners: the "keys to the position" on every position page.
export function KeysRing({ keys }) {
  const P = [[200, 78], [286, 208], [114, 208]];
  const label = { fill: "#ECE6D8", fontFamily: FONT, fontWeight: 700, fontSize: 18, textAnchor: "middle" };
  return (
    <svg viewBox="0 0 400 280" width="100%" style={{ maxWidth: 380, display: "block", margin: "0 auto" }} role="img" aria-label={`Three keys: ${keys.join(", ")}`}>
      <polygon points={P.map((p) => p.join(",")).join(" ")} fill="rgba(255,255,255,.03)" stroke="#4A5360" strokeWidth="3" strokeLinejoin="round" />
      {P.map(([x, y], i) => {
        const ls = lines2(keys[i]);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="13" fill={NODE[i]} stroke="#171B21" strokeWidth="5" />
            {ls.map((ln, k) => <text key={k} x={x} y={i === 0 ? y - 26 - (ls.length - 1 - k) * 22 : y + 36 + k * 22} {...label}>{ln}</text>)}
          </g>
        );
      })}
    </svg>
  );
}

// Three moves that answer each other: follow the numbered arrows clockwise.
export function SystemDiagram({ nodes }) {
  const P = [[160, 50], [266, 232], [54, 232]], r = 49;
  return (
    <svg viewBox="0 0 320 286" width="100%" style={{ maxWidth: 330, display: "block", margin: "0 auto" }} role="img" aria-label={`A cycle of ${nodes.map((n) => n.label).join(", ")}`}>
      <defs><marker id="jjarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#8C96A3" /></marker></defs>
      {[0, 1, 2].map((i) => {
        const [x0, y0] = P[i], [x1, y1] = P[(i + 1) % 3], len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
        return (
          <g key={i}>
            <path d={`M${x0 + ux * (r + 6)} ${y0 + uy * (r + 6)}L${x1 - ux * (r + 8)} ${y1 - uy * (r + 8)}`} stroke="#8C96A3" strokeWidth="3" strokeLinecap="round" markerEnd="url(#jjarr)" />
            <circle cx={mx} cy={my} r="14" fill="#D8472E" stroke="#171B21" strokeWidth="5" />
            <text x={mx} y={my + 5} textAnchor="middle" fill="#fff" fontFamily={FONT} fontWeight="800" fontSize="14">{i + 1}</text>
          </g>
        );
      })}
      {nodes.map((n, i) => {
        const [x, y] = P[i], ls = lines2(n.label, 9), long = Math.max(...ls.map((l) => l.length));
        return (
          <g key={n.label}>
            <Enso x={x - 54} y={y - 54} size={108} radius={39} thickness={10} bristles={40} points={50} seed={5 + i} start={100 + i * 70} sweep={336} drift={0.8} splatter={false} stops={[[0, NODE[i]], [1, NODE[i]]]} />
            {ls.map((ln, k) => <text key={k} x={x} y={y + 5 + (k - (ls.length - 1) / 2) * 16} textAnchor="middle" fill="#fff" fontFamily={FONT} fontWeight="700" fontSize={long > 7 ? 12 : 14}>{ln}</text>)}
          </g>
        );
      })}
    </svg>
  );
}

// The ensō as a gauge: the brushed circle shortens as time runs out, or grows with progress. `progress` is 0 to 1.
const FILL = { belt: BELT_STOPS, rest: WATER_STOPS, ready: DUSK_STOPS }, GHOST = [[0, "#8C96A3"], [1, "#8C96A3"]];
export function ZenRing({ progress = 1, fill = "belt", children, style }) {
  const brush = { size: "100%", radius: 40, thickness: 13, seed: fill === "rest" ? 4 : 11 };
  return (
    <div style={{ position: "relative", aspectRatio: "1", ...style }}>
      {progress < 0.97 && <div aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: 0.16 }}><Enso {...brush} stops={GHOST} splatter={false} /></div>}
      {progress > 0.02 && <Enso {...brush} progress={progress} stops={FILL[fill]} style={{ position: "absolute", inset: 0 }} />}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
    </div>
  );
}
