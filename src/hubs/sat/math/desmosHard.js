// The 800-level question each Desmos move gets on its Day 7 review (and now and then after that). Used by review/TodayPage.jsx.
// Each entry is [math type, pattern number, how the move does it] or [generator, how]. scripts/check-sat-desmos.mjs checks that the math behind a
// question is taught before the move, or at most three skills after it, so nobody is asked about a topic they haven't met.
import { R, gr, mc, poly, rng } from "./lib.js";
import { make } from "./types/index.js";

const HALF = [["\\sin", 1, 6, 1], ["\\sin", 5, 6, 1], ["\\sin", 7, 6, -1], ["\\sin", 11, 6, -1], ["\\cos", 1, 3, 1], ["\\cos", 2, 3, -1], ["\\cos", 4, 3, -1], ["\\cos", 5, 3, 1]];
const ang = ([f, n, d]) => R`${f}\left(\frac{${n === 1 ? "" : n}\pi}{${d}}\right)`;
const squarefree = (n) => { for (let i = 2; i * i <= n; i++) if (n % (i * i) === 0) return false; return n > 1; };

const angles = (r) => { const [A, B] = r.shuffle(HALF), p = r.int(3, 20) * 2, q = r.int(2, 15) * 2, a = (p * A[3] + q * B[3]) / 2;
  return gr({ q: `What is the value of ~${p}${ang(A)} + ${q}${ang(B)}~?`, a, ex: [`Each piece is one half or negative one half: ~${p} \\cdot ${A[3] < 0 ? "\\left(-\\frac{1}{2}\\right)" : "\\frac{1}{2}"} = ${(p * A[3]) / 2}~ and ~${q} \\cdot ${B[3] < 0 ? "\\left(-\\frac{1}{2}\\right)" : "\\frac{1}{2}"} = ${(q * B[3]) / 2}~.`, `Together that is ~${a}~.`] }); };
const stacked = (r) => { const b = r.int(2, 3), n = r.int(3, 4), c = r.int(3, 9), t = r.int(2, 12), m = c * t - b ** n, k = r.int(2, 3), e = 2, u = r.int(2, 9); if (m >= 0 || m < -60) return null; const v = u * k ** e;
  return gr({ q: R`What is the value of ~\frac{${b}^${n} - ${-m}}{${c}} - \frac{${v}}{${k}^${e}}~?`, a: t - u, ex: [R`First fraction: ~\frac{${b ** n} - ${-m}}{${c}} = ${t}~.`, R`Second fraction: ~\frac{${v}}{${k ** e}} = ${u}~.`, `~${t} - ${u} = ${t - u}~.`] }); };
const table = (r) => { const p = r.not(-5, 5, 0), q = r.int(2, 5), x0 = r.int(-3, 3), y0 = r.nz(-6, 8), n = -p; if (Math.abs(p) % q === 0 || q % Math.abs(p) === 0) return null; // slope p/q, written as -px + qy = c
  const c = n * x0 + q * y0, e = (a, b, d) => { const s = a < 0 ? -1 : 1; return `~${two(s * a, s * b)} = ${s * d}~`; };
  return mc(r, { q: `A line in the ~xy~-plane passes through ~(${x0}, ${y0})~ and ~(${x0 + q}, ${y0 + p})~. Which equation represents the line?`, a: e(n, q, c), w: [e(p, q, p * x0 + q * y0), e(q, p, q * x0 + p * y0), e(-q, p, -q * x0 + p * y0)], ex: [R`Slope: ~\frac{${p}}{${q}}~. All four lines go through ~(${x0}, ${y0})~, so that point proves nothing.`, `Put in ~(${x0 + q}, ${y0 + p})~. Only ${e(n, q, c)} still works.`] }); };
const two = (a, b) => `${a === 1 ? "" : a === -1 ? "-" : a}x ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}y`;
const surd = (r) => { const a = r.int(2, 3), b = r.pick([-9, -7, -5, 5, 7, 9]), c = r.nz(-5, 5), D = b * b - 4 * a * c; if (!squarefree(D)) return null;
  const f = (m, s, d) => R`~\frac{${m} + \sqrt{${s}}}{${d}}~`, v = (m, s, d) => (m + Math.sqrt(s)) / d, D2 = b * b + 4 * a * c; if (D2 <= 0) return null;
  const good = [-b, D, 2 * a], w = [[b, D, 2 * a], [-b, D, a], [-b, D2, 2 * a]]; if (w.some((x) => Math.abs(a * v(...x) ** 2 + b * v(...x) + c) < 0.05)) return null;
  return mc(r, { q: `Which of the following is a solution to the equation ~${poly([a, b, 0])} = ${-c}~?`, a: f(...good), w: w.map((x) => f(...x)), ex: [`Move everything to one side first: ~${poly([a, b, c])} = 0~.`, R`Quadratic formula: ~\frac{-b \pm \sqrt{b^2 - 4ac}}{2a}~, with ~b^2 - 4ac = ${D}~.`, `That gives ${f(...good)}, which is about ${v(...good).toFixed(3)}.`] }); };
const disk = (r) => { const [p, q, h] = r.pick([[6, 8, 10], [8, 6, 10], [10, 24, 26], [12, 16, 20], [24, 10, 26], [16, 12, 20], [16, 30, 34], [2, 6, 0], [4, 10, 0], [6, 2, 0]]), x = r.int(-9, 5), y = r.int(-12, 3), s = p * p + q * q, n = s / 4; if (h && h * h !== s) return null;
  return gr({ q: R`In the ~xy~-plane, the points ~(${x}, ${y})~ and ~(${x + p}, ${y + q})~ are the endpoints of a diameter of a circle. The area of the circle is ~n\pi~. What is the value of ~n~?`, a: n, ex: [R`Diameter: ~\sqrt{${p}^2 + ${q}^2} = \sqrt{${s}}~.`, R`The radius is half of that, and the area uses the radius **squared**: ~\frac{${s}}{4} = ${n}~.`] }); };

export const HARD = {
  settings: [[angles, "There is a ~\\pi~ in each angle, so set the wrench to **Radians**, not Degrees. Then type it exactly as given."]],
  arrow: [[stacked, "Press the **right arrow** after each exponent and again to leave each fraction. If the second fraction lands on the bottom of the first one, you forgot."]],
  oneline: [["percents", 6, "Going forward you multiply by both numbers, so going back you divide by both, on one line: the total, then **/(**, both multipliers, **)**. Keep them together in parentheses."], ["percents", 7, "Invent 1,000 students and do the whole thing on one line: athletes who ride the bus, divided by all the athletes. Put the bottom in parentheses."]],
  store: [["lin-expr", 6, "Only the ratio matters, so make up numbers that fit it. Store the top one as **a** and the bottom one as **b**, then type the expression with ~a~ and ~b~ in place of ~x~ and ~y~."]],
  stats: [["center-spread", 6, "Type **n=10**. On the next line type **median(** and the whole list, with **n** for the missing value. Change ~n~ until the median is the one they gave you."]],
  solve: [["lin-eq", 6, "Type the whole equation on one line and click the vertical line where it meets the ~x~-axis. Use the right arrow to get out of each fraction."]],
  split: [["rad-abs", 6, "Left side after one **y=**, right side after another. Click both crossings, then multiply the two ~x~'s."], ["rad-abs", 7, "Type the left side after one **y=**, using **sqrt** for the root, and the number on the right after another. Click the crossing."]],
  system: [["sys-solve", 6, "Type both equations exactly as given, fractions and all. Click the crossing, then add the two numbers."]],
  window: [["sys-word", 7, "Write one equation for each year. The numbers are in the hundreds, so set the wrench to about 0 to 500 both ways before you look for the crossing."], ["lin-word", 7, "Type the total pay as a function of the sales ~x~, and the week's pay as a flat line. Sales are in the thousands, so set ~x~ from 0 to 10,000 with the wrench."]],
  yline: [["lin-word", 7, "Type the pay as a function: **y=** the base pay plus the percent times **(x-** the cutoff **)**. The finish line is **y=** what they earned. Zoom out and click the crossing."]],
  function: [["lin-func", 7, "Type ~f~ with its name, then **g(x)=f(x)** minus the shift. Desmos moves it, and you click where ~g~ crosses the ~x~-axis."]],
  quadratic: [["quad-solve", 7, "Type the left side after **y=**, exactly as given. Click both zeros and add them."]],
  zeros: [["poly-zeros", 6, "Type **p(x)=** the product and then ~g~ exactly as given, using ~p~. Click the zero of ~g~ that is farthest right."], ["quad-solve", 7, "Type the left side after **y=**, exactly as given. The zeros are the solutions. Add them."]],
  count: [["discriminant", 5, "Move everything to one side and type it after **y=** with a number in place of ~k~. Count crossings. Jump up by 5 until the curve misses the ~x~-axis completely, then back up by 1 to find the **first** whole number that misses."]],
  points: [[table, "Type **both** points, then the choices one at a time, just as they are. Every choice goes through the first point. Only one hits the second."]],
  circle: [["circle-eq", 6, "Type it exactly as given. Click the top and bottom dots, subtract the heights, and cut that in half."]],
  distance: [[disk, "Type **distance((** and the two points to get the diameter. Then type **(that/2)^2**. The ~\\pi~ is already in the question, so leave it out."]],
  inequality: [["lin-ineq", 6, "Type both and find where the colors overlap. The point farthest to the right is the corner. Click it. (Type the two lines with **=** if the dot won't show.)"]],
  whole: [["lin-ineq", 7, "Let ~x~ be the hardcovers. Type the cost as **f(x)=**, with (the number of books **-x**) paperbacks, and the budget as a flat line. Then test the whole numbers on both sides of the crossing."], ["discriminant", 5, "Type **f(x)=** ~b^2 - 4ac~, with ~x~ in place of ~k~. You need it below 0. Find where it crosses the ~x~-axis, then test the whole numbers on both sides."]],
  shift: [["lin-func", 7, "Type ~f~, then **g(x)=f(x)** minus the shift. Down is outside the parentheses. Click where ~g~ crosses the ~x~-axis."]],
  circleline: [["nonlin-sys", 6, "Type both exactly as given and zoom out until you see the whole circle. Click the crossing on the right side."], ["circle-eq", 8, "Type the circle. Then type the line **x=** the number they gave you. Click the upper crossing."]],
  choices: [[surd, "Type the left side minus the right side after **y=** and click the zeros. Then type each choice with **sqrt** and see which decimal matches."]],
  equivalent: [["equiv", 7, "Type the original after **y=**, then each choice under it. Three of them make a second curve. The right one lands on top."]],
  fourup: [["scatter", 7, "Type the points from the table, then put all four choices on the screen at once. Look for the one that stays close to **every** dot."]],
  formula: [["volume", 6, "Set the two volumes equal, with ~x~ for the rise: the cylinder formula on one side, the sphere formula on the other. A vertical line appears at the answer."], ["right-tri", 6, "The height of an equilateral triangle is half a side times ~\\sqrt{3}~. Type **x/2**, right arrow, **sqrt(3)**, right arrow, **=** the height. That gives one side. Then multiply by 3."]],
  anyletter: [["lin-word", 6, "Write the two heights with ~h~ for the hours. Then type the taller one, {t}, and 2 times the shorter one in parentheses. Desmos gives you ~h~."], ["lin-word", 7, "Use ~s~ for the sales. Type the base pay plus the percent times **(s-** the cutoff **)**, then {t} and the total."]],
  mystery: [["percents", 6, "Tell the story forward: **k**, times what is left after the sale, times 1 plus the tax. Then {t} and the total."], ["pct-change", 6, "Start with 100. Type **100**, times January's multiplier, times **k**, then {t} and where the price ended up. Then ~k~ is the part that was **left** in February, so the drop is ~1 - k~."]],
  plugin: [["poly-zeros", 7, "A factor means the function is **0** at the number that makes the factor 0. Type the function with that number in parentheses for every ~x~, then **{t}0**."], ["vertex", 6, "Write vertex form with the ~a~ still in it. Put in the other point and use {t} for the equals sign. Once you have ~a~, plug in the ~x~ they asked about."]],
  regression: [["lin-func", 6, "Only the gaps matter, so pretend ~k = 0~. Put the two full points in a table and type **y1{t}mx1+b**. Then work out ~mx + b~ at the last ~x~."]],
  regression2: [["exp-model", 7, "Put the two points in a table and type **y1{t}a*b^x1**. Read off ~a~ and ~b~, then work out the value they want."]],
  identity: [["equiv", 6, "Type **x1=[1...10]**. Then type the whole equation with ~x1~ for every ~x~ and {t} for the equals sign. Both letters come out at once."], ["rational", 6, "Type **x1=[1...10]**. Then type both sides with ~x1~ for every ~x~ and {t} in the middle. Desmos gives you ~c~."]],
  slider: [["nonlin-sys", 5, "Type both, with a slider for ~k~. Two different values make the line just touch the curve. Slide both ways and take the greater one."], ["discriminant", 6, "Type the left side after **y=** with a slider for ~k~. Type a bigger number into the slider's end so it can go past 10, then stop when the curve just touches the axis."]],
  nosol: [["num-sol", 7, "Type each side after its own **y=**, with a slider for ~k~. No solution means parallel lines, so the two slopes must match. Use the slider to find it and the ~x~ parts to prove it."]],
  unknowns: [["functions", 7, "Type ~x~ for ~a~ and ~y~ for ~b~. Each point is one equation: **x**, to the power they plug in, **+y=** what comes out. Click the crossing with a positive ~x~, then multiply."]],
};
/** One 800-level question for a move. The first line of the answer shows how the move does it. */
export function dealHard(id, seed = Math.floor(Math.random() * 1e9)) {
  const all = HARD[id], e = all[seed % all.length], how = e[e.length - 1]; let q = null;
  if (typeof e[0] === "string") q = make(e[0], e[1], seed); else for (let i = 0; !q || q.ok === false; i++) q = e[0](rng(seed + i * 7919));
  return { ...q, level: 4, move: id, ex: [`**In Desmos:** ${how}`, `**By hand:** ${q.ex[0]}`, ...q.ex.slice(1)] };
}
