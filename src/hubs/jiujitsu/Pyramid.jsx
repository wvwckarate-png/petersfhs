import React from "react";
import { TIERS } from "./data";
import { Enso } from "./Enso";

// The positional hierarchy as five brushed rings: start on the outside (white, standing) and work inward to the finish (black, red center).
export const RINGS = ["#F4F1EA", "#2E6BC6", "#7F45C2", "#8B5A38", "#050607"];
const RADIUS = [100, 81, 62, 43, 24];

export default function Pyramid({ selected, onSelect }) {
  return (
    <svg viewBox="0 0 220 220" width="100%" style={{ display: "block", maxWidth: 330, margin: "0 auto" }} role="img" aria-label="Positional hierarchy as five rings">
      {TIERS.map((t, i) => {
        const dim = TIERS.some((x) => x.id === selected) && selected !== t.id;
        return (
          <g key={t.id} opacity={dim ? 0.38 : 1} style={{ cursor: "pointer", transition: "opacity .15s" }} onClick={() => onSelect(t.id)}>
            <title>{t.name}</title>
            <Enso size={220} stops={[[0, RINGS[i]], [1, RINGS[i]]]} radius={RADIUS[i] / 2.2} thickness={i === 4 ? 8.600 : 7.600} bristles={44} points={64} seed={30 + i} sweep={340} start={100 + i * 55} drift={0.5} splatter={false} />
            <circle cx="110" cy="110" r={RADIUS[i]} fill="none" stroke="transparent" strokeWidth="19" />
          </g>
        );
      })}
      <circle cx="110" cy="110" r="8" fill="#D8472E" />
    </svg>
  );
}
