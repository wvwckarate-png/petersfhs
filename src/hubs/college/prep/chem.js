/** "2SO4^2-" -> [["", "2SO"], ["sub", "4"], ["sup", "2−"]]. Digits after a letter or ")" go low; ^ goes high; "->" is an arrow; "CuSO4.5H2O" gets a dot. */
export function chem(s) {
  const out = [], push = (k, t) => { const l = out[out.length - 1]; if (l && l[0] === k) l[1] += t; else out.push([k, t]); };
  s = s.replace(/<->|<=>/g, "⇌").replace(/->/g, "→");
  for (let i = 0; i < s.length;) {
    const r = s.slice(i), prev = s[i - 1] || ""; let m;
    if ((m = /^\^(\d*[+-]|\d+)/.exec(r))) { push("sup", m[1].replace("-", "−")); i += m[0].length; }
    else if (r[0] === "." && /[\dA-Za-z)]/.test(prev) && /\d*[A-Z]/.test(r.slice(1, 4))) { push("", "·"); i++; }
    else if (/[A-Za-z)]/.test(prev) && (m = /^\d+/.exec(r))) { push("sub", m[0]); i += m[0].length; }
    else { push("", r[0]); i++; }
  }
  return out;
}
// Shared LaTeX shortcuts. The color codes have no "#": KaTeX would read "#1" as "argument 1".
const col = (c) => `\\textcolor{${c}}{\\boldsymbol{#1}}`;
export const macros = () => ({ "\\A": col("1F5FA8"), "\\B": col("9A5B00"), "\\C": col("6B46C1"), "\\D": col("1E6B41"), "\\x": "\\cancel{#1}" });
