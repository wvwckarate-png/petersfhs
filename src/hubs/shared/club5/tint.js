// Turns the Club 5 greens into another subject's color. Only greens change: gold, reds, greys and the right-answer greens stay as they are.
const KEEP = new Set(["#5E9A55", "#2F6B2A", "#E4F0DF"]);
const hsl = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo; if (!d) return [0, 0, l]; return [60 * (hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4), d / (1 - Math.abs(2 * l - 1)), l]; };
const hex = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); }; return `#${f(0)}${f(8)}${f(4)}`; };
/** tint = [hue in degrees, how strong the color is, how light it is], or nothing for the original greens. */
export const recolor = (css, tint) => (!tint ? css : css.replace(/#[0-9A-Fa-f]{6}\b/g, (c) => { if (KEEP.has(c.toUpperCase())) return c; const [h, s, l] = hsl(c); return h > 68 && h < 165 && s > 0.045 ? hex(tint[0], Math.min(1, s * tint[1]), l * (l < 0.75 ? tint[2] || 1 : 1)) : c; }));
