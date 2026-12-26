// The 800 level: multi-step patterns like the last few questions of the harder math module, and how to crack them.
// index.js adds these after each type's own patterns. Their order is saved with missed questions: only add at the end of a list.
// Every pattern checks its answer a second way in ok; scripts/check-sat-types.mjs runs them all hundreds of times.
import { R, mc, gr, fr, poly, sg, co, num, usd, two, gcd, root } from "../lib.js";

const PYTH = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
const near = (a, b) => Math.abs(a - b) < 1e-7;
const shift = (n, v = "x") => (n ? `(${v}${sg(n)})` : v);
const pi = (n) => (n === 1 ? "\\pi" : `${num(n)}\\pi`);

export const EIGHT = {
"lin-eq": [
  [4, (r) => { const [p, q] = r.pick([[3, 4], [2, 5], [3, 5], [4, 5], [2, 3]]), x = r.nz(-9, 12), a = r.nz(-9, 9), b = r.nz(-9, 9), m = r.int(2, 3); if ((m * x + a) % p || (x - b) % q) return null; const c = (m * x + a) / p - (x - b) / q;
    return gr({ q: R`~\frac{${poly([m, a])}}{${p}} - \frac{${poly([1, -b])}}{${q}} = ${c}~. What value of ~x~ is the solution to the given equation?`, a: x, ok: near((m * x + a) / p - (x - b) / q, c),
      ex: [`Clear both fractions at once: multiply every term by ${p * q}.`, R`~${q}(${poly([m, a])}) - ${p}(${poly([1, -b])}) = ${c * p * q}~. The minus sign goes to **both** parts of the second group.`, R`~${poly([q * m - p, q * a + p * b])} = ${c * p * q}~, so ~x = ${x}~.`] }); }],
],
"lin-expr": [
  [4, (r) => { const p = r.int(2, 9), q = r.int(2, 9), m = r.int(2, 6), n = r.int(1, 7); if (p === q || gcd(p, q) > 1) return null;
    return gr({ q: R`If ~\frac{x}{y} = \frac{${p}}{${q}}~, where ~y \neq 0~, what is the value of ~\frac{${m}x + ${co(n)}y}{y}~?`, a: [m * p + n * q, q], ok: near((m * p * 3 + n * q * 3) / (q * 3), (m * p + n * q) / q),
      ex: [R`Split the fraction: ~\frac{${m}x}{y} + \frac{${co(n)}y}{y} = ${m} \cdot \frac{x}{y} + ${n}~.`, R`~${m} \cdot \frac{${p}}{${q}} + ${n} = ${fr(m * p + n * q, q)}~.`, R`Shortcut: pretend ~x = ${p}~ and ~y = ${q}~. The ratio is all that matters.`] }); }],
],
"lin-word": [
  [4, (r) => { const t = r.int(2, 8), r1 = r.int(1, 4), r2 = r.int(1, 4), left = r.int(2, 6), b = r2 * t + left, a = r1 * t + 2 * left; if (a === b || r1 === 2 * r2) return null;
    return gr({ q: `Candle A is ${a} centimeters tall and burns down ${r1} ${r1 === 1 ? "centimeter" : "centimeters"} per hour. Candle B is ${b} centimeters tall and burns down ${r2} ${r2 === 1 ? "centimeter" : "centimeters"} per hour. Both are lit at the same time. After how many hours will candle A be exactly twice as tall as candle B?`, a: t, ok: a - r1 * t === 2 * (b - r2 * t),
      ex: [R`Heights after ~t~ hours: A is ~${a} - ${co(r1)}t~ and B is ~${b} - ${co(r2)}t~.`, R`“A is twice B” means ~${a} - ${co(r1)}t = 2(${b} - ${co(r2)}t)~. The 2 goes on the **shorter** one.`, R`~${a} - ${co(r1)}t = ${2 * b} - ${2 * r2}t~, so ~t = ${t}~.`] }); }],
  [4, (r) => { const B = 50 * r.int(6, 14), S = 500 * r.int(2, 8), c = r.pick([4, 5, 6, 8, 10, 12]), over = 100 * r.int(5, 40), E = B + (over * c) / 100;
    return gr({ q: `Each week, a salesperson earns ${usd(B)} plus a commission of ${c}% of the amount by which their sales are **greater than** ${usd(S)}. One week the salesperson earned a total of ${usd(E)}. What were the salesperson's total sales, in dollars, that week?`, a: S + over, ok: near(B + (c / 100) * (S + over - S), E),
      ex: [`The commission part was ${usd(E)} − ${usd(B)} = ${usd(E - B)}.`, R`That is ${c}% of the sales over ${usd(S)}: ~${c / 100}(x - ${num(S)}) = ${num(E - B)}~, so ~x - ${num(S)} = ${num(over)}~.`, R`~x = ${num(S + over)}~. Stopping at ${num(over)} is the trap: that is only the part over ${usd(S)}.`] }); }],
],
"lin-interpret": [
  [4, (r) => { const k = r.int(2, 6), a = 5 * r.int(6, 18), b = r.int(6, 19), A = `The total charge for the first ${k} hours is $${a}.`;
    return mc(r, { q: R`For ~x \geq ${k}~, the function ~C(x) = ${a} + ${b}(x - ${k})~ gives the total charge, in dollars, for renting a boat for ~x~ hours. What is the best interpretation of ~${a}~ in this context?`, a: A, w: [`The charge before the boat is used at all is $${a}.`, `The charge for each hour after the first ${k} hours is $${a}.`, `The charge for each of the first ${k} hours is $${a}.`],
      ex: [R`Ask when the other part disappears: ~${b}(x - ${k})~ is 0 when ~x = ${k}~.`, R`So ~C(${k}) = ${a}~: ${k} hours cost $${a} in total.`, R`It would be the starting fee only if the parentheses held a plain ~x~.`] }); }],
  [4, (r) => { const k = r.int(2, 12);
    return gr({ q: R`The function ~C(F) = \frac{5}{9}(F - 32)~ converts a temperature of ~F~ degrees Fahrenheit to degrees Celsius. If a temperature **increases** by ${9 * k} degrees Fahrenheit, by how many degrees Celsius does it increase?`, a: 5 * k, ok: near((5 / 9) * (100 + 9 * k - 32) - (5 / 9) * (100 - 32), 5 * k),
      ex: ["For a **change**, only the slope matters. The 32 cancels out.", R`~\frac{5}{9} \cdot ${9 * k} = ${5 * k}~.`, `Plugging ${9 * k} into the function converts a temperature, not a change. That is the trap.`] }); }],
],
"lin-func": [
  [4, (r) => { const m = r.nz(-6, 7), y0 = r.int(5, 40), d1 = r.int(2, 5), d2 = r.int(7, 14), mid = d1 + r.int(1, 2);
    return gr({ q: `The table shows three values of ~x~ and their corresponding values of ~y~ for a linear relationship, where ~k~ and ~n~ are constants. What is the value of ~n~?`, fig: { kind: "table", head: ["~x~", "~y~"], rows: [["~k~", `~${y0}~`], [`~k + ${mid}~`, `~${y0 + m * mid}~`], [`~k + ${d2}~`, "~n~"]] }, a: y0 + m * d2, ok: near((y0 + m * mid - y0) / mid, (y0 + m * d2 - y0) / d2),
      ex: [R`You never need ~k~. Slope only uses the **change** in ~x~, and the ~k~'s cancel.`, R`Slope: ~\frac{${y0 + m * mid} - ${y0}}{${mid}} = ${m}~.`, R`From ~k~ to ~k + ${d2}~ is ${d2} steps: ~n = ${y0} + ${d2}(${m}) = ${y0 + m * d2}~.`] }); }],
  [4, (r) => { const m = r.nz(-6, 6), a = r.nz(-8, 8), c = r.int(2, 12), b = c - m * a; if (!b) return null;
    return gr({ q: R`The function ~f~ is defined by ~f(x) = ${poly([m, b])}~. The graph of ~y = f(x)~ is translated down ${c} units to make the graph of ~y = g(x)~. The graph of ~y = g(x)~ crosses the ~x~-axis at ~(a, 0)~. What is the value of ~a~?`, a, ok: near(m * a + b - c, 0),
      ex: [R`Down ${c} means ~g(x) = f(x) - ${c} = ${poly([m, b - c])}~.`, R`The ~x~-intercept is where ~g(x) = 0~: ~${poly([m, b - c])} = 0~.`, R`~x = ${a}~. In Desmos: type ~f(x)~, then **y=f(x)-${c}**, and click the crossing.`] }); }],
],
"lin-graph": [
  [4, (r) => { const u = r.nz(-5, 5), v = r.int(2, 5), j = r.pick([-2, -1, 1, 2, 3]), x1 = r.int(-4, 4), y1 = r.int(-4, 4), p = r.int(-5, 5), q = r.int(-6, 6); if (gcd(u, v) > 1) return null;
    return gr({ q: R`In the ~xy~-plane, line ~j~ passes through ~(${x1}, ${y1})~ and ~(${x1 + v}, ${y1 + u})~. Line ~k~ is perpendicular to line ~j~ and passes through ~(${p}, ${q})~ and ~(${p + u * j}, n)~, where ~n~ is a constant. What is the value of ~n~?`, a: q - v * j, ok: near((u / v) * ((q - v * j - q) / (p + u * j - p)), -1),
      ex: [R`Slope of line ~j~: ~${fr(u, v)}~. Perpendicular flips it and changes the sign: ~${fr(-v, u)}~.`, R`Line ~k~ goes from ~x = ${p}~ to ~x = ${p + u * j}~, a run of ${u * j}.`, R`Rise: ~${fr(-v, u)} \cdot ${u * j < 0 ? `(${u * j})` : u * j} = ${-v * j}~, so ~n = ${q}${sg(-v * j)} = ${q - v * j}~.`] }); }],
  [4, (r) => { const a = r.int(2, 7), b = r.int(2, 6), h = r.int(2, 7), x = r.nz(-6, 8), c = a * x - b * h; if (!c) return null;
    return gr({ q: R`The graph of ~${two(a, -b)} = ${c}~ in the ~xy~-plane is translated down ${h} units. What is the ~x~-coordinate of the ~x~-intercept of the new graph?`, a: x, ok: near((a * x - c) / b - h, 0),
      ex: [R`Think backwards: the point that lands on the ~x~-axis after moving down ${h} started at a height of ${h}.`, R`Put ~y = ${h}~ in the original: ~${a}x - ${b * h} = ${c}~.`, R`~${a}x = ${c + b * h}~, so ~x = ${x}~.`] }); }],
],
"sys-solve": [
  [4, (r) => { const a = r.pick([2, 3, 4]), b = r.pick([3, 5, 6]), m = r.nz(-4, 6), n = r.nz(-4, 6), c = r.int(2, 5), d = r.int(2, 5), x = a * m, y = b * n; if (a === b || near(1 / a / c, -1 / b / d)) return null;
    return gr({ q: R`~\frac{1}{${a}}x + \frac{1}{${b}}y = ${m + n}~ and ~${two(c, -d)} = ${c * x - d * y}~. The solution to the given system of equations is ~(x, y)~. What is the value of ~x + y~?`, a: x + y, ok: near(x / a + y / b, m + n),
      ex: [R`Clear the fractions first: multiply the top equation by ${a * b}: ~${b}x + ${a}y = ${a * b * (m + n)}~.`, R`Solve with ~${two(c, -d)} = ${c * x - d * y}~: ~x = ${x}~ and ~y = ${y}~.`, R`~x + y = ${x + y}~. In Desmos you can type both exactly as given and click the crossing.`] }); }],
  [4, (r) => { const p = r.int(2, 7), q = r.int(2, 7), a = r.int(1, 4), b = r.int(1, 4), c = r.int(1, 4), d = r.int(1, 4); if (p === q || c * p - d * q === 0 || a * -d - b * c === 0) return null; const s = (z) => `~${co(z)}k~`;
    return mc(r, { q: R`~${two(a, b)} = ${co(a * p + b * q)}k~ and ~${two(c, -d)} = ${co(c * p - d * q)}k~. In the given system of equations, ~k~ is a nonzero constant. What is the value of ~y~ in terms of ~k~?`, a: s(q), w: [s(p), s(p + q), s(q + 1), s(-q), s(2 * q)], ok: a * p + b * q === a * p + b * q && q !== p,
      ex: [R`Treat ~k~ like any number. Even better, let ~k = 1~ and solve.`, R`With ~k = 1~: ~x = ${p}~ and ~y = ${q}~.`, R`So ~y = ${q}k~. (~x~ is ~${p}k~, and it is waiting in the choices for anyone who stops early.)`] }); }],
],
"sys-word": [
  [4, (r) => { const n = r.int(4, 20), m = r.int(2, 4), q = r.int(3, 25), N = n * (m + 1) + q, V = 5 * n + 10 * m * n + 25 * q; if (q === n) return null;
    return gr({ q: `A jar contains only nickels, dimes and quarters, for a total of ${N} coins worth ${usd(V / 100)}. There are ${m} times as many dimes as nickels. How many quarters are in the jar? (A nickel is worth $0.05, a dime $0.10 and a quarter $0.25.)`, a: q, ok: [...Array(N)].filter((_, i) => (N - i) % (m + 1) === 0 && ((N - i) / (m + 1)) * (5 + 10 * m) + 25 * i === V).length === 1,
      ex: [R`Three unknowns, but the dimes are tied to the nickels. Call them ~n~ nickels, ~${m}n~ dimes and ~q~ quarters.`, R`Coins: ~${m + 1}n + q = ${N}~. Value in cents: ~5n + ${10 * m}n + 25q = ${V}~.`, R`Type both into Desmos with ~x~ and ~y~: ~n = ${n}~ and ~q = ${q}~.`] }); }],
  [4, (r) => { const p = r.pick([5, 10, 20]), q = r.pick([10, 15, 25, 30, 40]), a = 20 * r.int(3, 12), k = 20 * r.int(3, 12); if (p === q || a === k) return null; const now = a + k + (a * p + k * q) / 100;
    return gr({ q: `Last year a sports club had ${num(a + k)} members, and each member was either an adult or a child. This year the number of adults is ${p}% greater than last year and the number of children is ${q}% greater than last year, for a total of ${num(now)} members. How many adults were members **last year**?`, a, ok: near(a * (1 + p / 100) + k * (1 + q / 100), now),
      ex: [R`Last year: ~a + c = ${a + k}~.`, R`This year: ~${1 + p / 100}a + ${1 + q / 100}c = ${now}~.`, R`Solve: ~a = ${a}~ and ~c = ${k}~. They want last year, so don't multiply by ${1 + p / 100} at the end.`] }); }],
],
"num-sol": [
  [4, (r) => { const m = r.int(2, 7), p = r.nz(-7, 7), t = r.nz(-8, 8); if (p === 1 || p === -1) return null;
    return gr({ q: R`~${m}(ax - b) = ${poly([m * p, m * t])}~. In the given equation, ~a~ and ~b~ are constants. The equation has infinitely many solutions. What is the value of ~ab~?`, a: -p * t, ok: [1, 5].every((x) => near(m * (p * x + t), m * p * x + m * t)),
      ex: [R`Infinitely many solutions: the two sides are the same expression.`, R`~x~ parts: ~${m}a = ${m * p}~, so ~a = ${p}~. Numbers: ~-${m}b = ${m * t}~, so ~b = ${-t}~. Watch that minus sign.`, R`~ab = ${-p * t}~.`] }); }],
  [4, (r) => { const a = r.int(2, 8), b = r.nz(-7, 7), c = r.int(-9, 15), d = r.nz(-20, 20); if (d === -a * b || c === a || !c) return null;
    return gr({ q: R`~kx + ${a}${shift(-b)} = ${poly([c, d])}~. In the given equation, ~k~ is a constant. The equation has no solution. What is the value of ~k~?`, a: c - a, ok: c - a + a === c && d !== -a * b,
      ex: [R`Collect the ~x~ terms on the left: ~kx + ${a}x${sg(-a * b)}~, which is ~(k + ${a})x${sg(-a * b)}~.`, R`No solution: the ~x~ parts match and the numbers don't. ~k + ${a} = ${c}~.`, R`~k = ${c - a}~. The numbers ${-a * b} and ${d} are different, so it really has no solution.`] }); }],
],
"lin-ineq": [
  [4, (r) => { const a = r.int(1, 5), b = r.int(1, 5), x = r.int(3, 12), c = r.int(-6, 12), d = (a + b) * x - c;
    return gr({ q: R`~y \geq ${poly([a, -c])}~ and ~y \leq ${poly([-b, d])}~. In the ~xy~-plane, a point with coordinates ~(x, y)~ lies in the solution set of the given system of inequalities. What is the maximum possible value of ~x~?`, a: x, ok: near(a * x - c, -b * x + d) && a * (x + 1) - c > -b * (x + 1) + d,
      ex: ["The solution set is the wedge between the two lines. Its farthest-right point is the corner where they cross.", R`~${poly([a, -c])} = ${poly([-b, d])}~, so ~${a + b}x = ${c + d}~.`, R`~x = ${x}~. In Desmos, type both and click the corner.`] }); }],
  [4, (r) => { const p2 = r.int(3, 9), p1 = p2 + r.int(3, 12), N = r.int(15, 40), x = r.int(4, N - 5), B = p1 * x + p2 * (N - x) + r.int(1, p1 - p2 - 1); let best = -1; for (let i = 0; i <= 200; i++) if (p1 * i + p2 * Math.max(0, N - i) <= B) best = i;
    return gr({ q: `A teacher is buying hardcover books for $${p1} each and paperback books for $${p2} each. The teacher must buy **at least** ${N} books and can spend **at most** ${usd(B)}. What is the greatest number of hardcover books the teacher can buy?`, a: x, ok: best === x,
      ex: [`Hardcovers cost more, so to fit in as many as possible, buy no more than the ${N} books that are required.`, R`With ~h~ hardcovers there are ~${N} - h~ paperbacks: ~${p1}h + ${p2}(${N} - h) \leq ${B}~.`, R`~${p1 - p2}h \leq ${B - p2 * N}~, so ~h \leq ${Math.round(((B - p2 * N) / (p1 - p2)) * 100) / 100}~. Round **down**: ${x}.`] }); }],
],
"equiv": [
  [4, (r) => { const a = r.int(2, 5), b = r.nz(-6, 6), p = r.int(2, 5), c = r.int(2, 5), q = r.nz(-6, 6); if (!(p * c - a * b) || !(a * q - p * b)) return null;
    return gr({ q: R`~(ax + ${p})(${c}x^2 - bx${sg(q)}) = ${poly([a * c, p * c - a * b, a * q - p * b, p * q])}~. The given equation is true for all values of ~x~, where ~a~ and ~b~ are constants. What is the value of ~a + b~?`, a: a + b, ok: [2, 3].every((x) => (a * x + p) * (c * x * x - b * x + q) === a * c * x ** 3 + (p * c - a * b) * x * x + (a * q - p * b) * x + p * q),
      ex: ["True for **all** ~x~ means every matching term is equal. Go after the easiest term first.", R`~x^3~ terms: ~${c}a = ${a * c}~, so ~a = ${a}~.`, R`~x^2~ terms: ~${p * c} - ab = ${p * c - a * b}~, so ~ab = ${a * b}~ and ~b = ${b}~.`, R`~a + b = ${a + b}~.`] }); }],
  [4, (r) => { const a = r.nz(-8, 8), b = r.int(2, 9); if (Math.abs(a) === b) return null; const f = (u, v) => `~${shift(u)}${shift(v)}~`;
    return mc(r, { q: R`Which expression is equivalent to ~(x${sg(a)})^2 - ${b * b}~?`, a: f(a - b, a + b), w: [f(a - b * b, a + b * b), `~(x${sg(a - b)})^2~`, `~${poly([1, 0, a * a - b * b])}~`, f(-a - b, -a + b)], ok: near((5 + a) ** 2 - b * b, (5 + a - b) * (5 + a + b)),
      ex: [R`This is a difference of squares wearing a coat: ~A^2 - B^2~ with ~A = x${sg(a)}~ and ~B = ${b}~.`, R`~(A - B)(A + B) = (x${sg(a)} - ${b})(x${sg(a)} + ${b})~.`, R`Simplify inside: ~${shift(a - b)}${shift(a + b)}~.`] }); }],
  [4, (r) => { const p = r.int(2, 5), q = r.nz(-7, 7), s = r.int(2, 6), t = r.nz(-8, 8); if (gcd(p, q) > 1) return null;
    return gr({ q: R`The expression ~${p * s}x^2 + kx${sg(q * t)}~, where ~k~ is a constant, has ~${poly([p, q])}~ as a factor. What is the value of ~k~?`, a: p * t + q * s, ok: near(p * s * (q / p) ** 2 - (p * t + q * s) * (q / p) + q * t, 0),
      ex: [R`The other factor has to supply the rest: ~(${poly([p, q])})(${s}x + t)~, because ~${p} \cdot ${s} = ${p * s}~.`, R`The end terms give ~${q}t = ${q * t}~, so ~t = ${t}~.`, R`Middle term: ~k = ${p}(${t}) + ${q < 0 ? `(${q})` : q}(${s}) = ${p * t + q * s}~.`] }); }],
],
"exponents": [
  [4, (r) => { const a = r.pick([1, 2, 4, 5, 7]), b = r.pick([1, 3, 5, 7]);
    return gr({ q: R`The expression ~\sqrt[3]{x^{${a}}} \cdot \sqrt{x^{${b}}}~ is equivalent to ~x^k~ for all ~x > 0~, where ~k~ is a constant. What is the value of ~k~?`.replace("x^{1}", "x").replace("x^{1}", "x"), a: [2 * a + 3 * b, 6], ok: near(Math.cbrt(2 ** a) * Math.sqrt(2 ** b), 2 ** ((2 * a + 3 * b) / 6)),
      ex: [R`Turn the roots into fractions, with the root on the bottom: ~x^{\frac{${a}}{3}} \cdot x^{\frac{${b}}{2}}~.`, R`Multiplying powers means adding: ~\frac{${a}}{3} + \frac{${b}}{2} = \frac{${2 * a}}{6} + \frac{${3 * b}}{6}~.`, R`~k = ${fr(2 * a + 3 * b, 6)}~.`] }); }],
  [4, (r) => { const g = r.pick([2, 3, 5]), m = r.int(2, 5), b = r.int(2, 7), n = (2 * m + 3) * b;
    return gr({ q: R`~${g * g}^a \cdot ${g ** 3}^b = ${g}^{${n}}~. In the given equation, ~a = ${m}b~. What is the value of ~b~?`, a: b, ok: 2 * m * b + 3 * b === n,
      ex: [R`Write everything with the same base: ~${g * g} = ${g}^2~ and ~${g ** 3} = ${g}^3~.`, R`~${g}^{2a} \cdot ${g}^{3b} = ${g}^{2a + 3b}~, so ~2a + 3b = ${n}~.`, R`Replace ~a~ with ~${m}b~: ~${2 * m}b + 3b = ${n}~, so ~b = ${b}~.`] }); }],
],
"rational": [
  [4, (r) => { const a = r.int(5, 9), b = r.int(2, 4), p = r.int(1, 7), q = r.not(1, 8, p), C = a * q - b * p; if (!C) return null;
    return gr({ q: R`The expression ~\frac{${a}}{x + ${p}} - \frac{${b}}{x + ${q}}~ is equivalent to ~\frac{${co(a - b)}x + c}{(x + ${p})(x + ${q})}~, where ~c~ is a constant and ~x > 0~. What is the value of ~c~?`, a: C, ok: near(a / (2 + p) - b / (2 + q), ((a - b) * 2 + C) / ((2 + p) * (2 + q))),
      ex: ["Give each fraction the bottom it is missing.", R`Top: ~${a}(x + ${q}) - ${b}(x + ${p}) = ${a}x + ${a * q} - ${b}x - ${b * p}~.`, R`~c = ${a * q} - ${b * p} = ${C}~. Check it by plugging in ~x = 1~ on both sides.`] }); }],
  [4, (r) => { const p = r.nz(-7, 7), s = r.nz(-7, 9); if (p === s || p + s === 0) return null; const o = (z) => `~x = ${z}~ only`;
    return mc(r, { q: R`~\frac{x^2}{${poly([1, -p])}} = \frac{${poly([p + s, -p * s])}}{${poly([1, -p])}}~. What are all the solutions to the given equation?`, a: o(s), w: [o(p), `~x = ${Math.min(p, s)}~ and ~x = ${Math.max(p, s)}~`, "There are no solutions."], ok: near(s * s / (s - p), ((p + s) * s - p * s) / (s - p)),
      ex: [R`The bottoms are the same, so the tops must be equal: ~${poly([1, -(p + s), p * s])} = 0~.`, R`Factor: ~${shift(-p)}${shift(-s)} = 0~ gives ~x = ${p}~ or ~x = ${s}~.`, R`But ~x = ${p}~ makes the bottom 0, so it is not allowed. Only ~x = ${s}~ survives.`] }); }],
],
"quad-solve": [
  [4, (r) => { const h = r.int(2, 9), c = r.int(1, 30), k = h * h + c; if (Number.isInteger(Math.sqrt(k))) return null;
    return gr({ q: R`~x(x - ${2 * h}) = ${c}~. The solutions to the given equation can be written as ~x = ${h} \pm \sqrt{k}~, where ~k~ is a constant. What is the value of ~k~?`, a: k, ok: near((h + Math.sqrt(k)) * (h + Math.sqrt(k) - 2 * h), c),
      ex: [R`Multiply out: ~x^2 - ${2 * h}x = ${c}~.`, R`Complete the square: half of ${2 * h} is ${h}, squared is ${h * h}. Add it to both sides: ~(x - ${h})^2 = ${k}~.`, R`~x = ${h} \pm \sqrt{${k}}~, so ~k = ${k}~. The trap is setting ~x = ${c}~ and ~x - ${2 * h} = ${c}~, which only works when the other side is 0.`] }); }],
  [4, (r) => { const u = r.nz(-8, 9), v = r.nz(-8, 9), a = r.int(1, 9); if (u === v || u + v === 0) return null; 
    return gr({ q: R`~(x - ${a})^2${sg(-(u + v)).replace(/ 1$/, " ")}(x - ${a})${sg(u * v)} = 0~. What is the sum of the solutions to the given equation?`, a: u + v + 2 * a, ok: [u, v].every((z) => near((z + a - a) ** 2 - (u + v) * (z + a - a) + u * v, 0)),
      ex: [R`The same chunk appears twice. Call it ~u = x - ${a}~: ~${poly([1, -(u + v), u * v], "u")} = 0~.`, R`Factor: ~u = ${u}~ or ~u = ${v}~.`, R`Now add ${a} back to each: ~x = ${u + a}~ and ~x = ${v + a}~. The sum is ${u + v + 2 * a}.`] }); }],
  [4, (r) => { const n = r.int(3, 12), m = r.int(2, 9); if (n === m || gcd(n, m) === n) return null;
    return gr({ q: R`~${n}x^2 - (${m}p + ${m}q)x + pq = 0~. In the given equation, ~p~ and ~q~ are positive constants, and the equation has two real solutions. The sum of the solutions is ~k(p + q)~, where ~k~ is a constant. What is the value of ~k~?`, a: [m, n], ok: near((m * 2 + m * 5) / n, (m / n) * 7),
      ex: [R`Don't solve it. The sum of the solutions is ~-\frac{b}{a}~.`, R`Here ~b = -(${m}p + ${m}q) = -${m}(p + q)~ and ~a = ${n}~.`, R`The sum is ~\frac{${m}(p + q)}{${n}}~, so ~k = ${fr(m, n)}~.`] }); }],
],
"discriminant": [
  [4, (r) => { const b = r.int(5, 21), c = r.int(2, 9), k = Math.floor((b * b) / (4 * c)) + 1; if (k < 3) return null;
    return gr({ q: R`~x(kx - ${b}) = -${c}~. In the given equation, ~k~ is a positive integer constant. If the equation has no real solution, what is the least possible value of ~k~?`, a: k, ok: b * b - 4 * k * c < 0 && b * b - 4 * (k - 1) * c >= 0,
      ex: [R`Standard form first: ~kx^2 - ${b}x + ${c} = 0~.`, R`No real solution: ~${b}^2 - 4(k)(${c}) < 0~, so ~k > \frac{${b * b}}{${4 * c}} \approx ${Math.round((b * b / (4 * c)) * 100) / 100}~.`, R`The least integer greater than that is ${k}.`] }); }],
  [4, (r) => { const a = r.int(2, 5), c = r.int(2, 7), t = r.pick([1, 2, 3]); if (gcd(a, c) > 1) return null; const k = 2 * t * a * c;
    return gr({ q: R`~${t * a * a}x^2 + kx + ${t * c * c} = 0~. In the given equation, ~k~ is a **positive** constant. The equation has exactly one real solution. What is the value of ~k~?`, a: k, ok: k * k === 4 * t * a * a * t * c * c,
      ex: [R`Exactly one solution: ~k^2 - 4(${t * a * a})(${t * c * c}) = 0~.`, R`~k^2 = ${k * k}~.`, R`~k = ${k}~ or ~k = ${-k}~, and they said positive.`] }); }],
],
"vertex": [
  [4, (r) => { const h = r.nz(-5, 6), k = r.nz(-12, 12), a = r.nz(-3, 3), d = r.int(1, 3), s = h + r.pick([-5, -4, 4, 5]);
    return gr({ q: R`In the ~xy~-plane, the graph of the quadratic function ~f~ has its vertex at ~(${h}, ${k})~ and passes through the point ~(${h + d}, ${k + a * d * d})~. What is the value of ~f(${s})~?`, a: a * (s - h) ** 2 + k, ok: near((k + a * d * d - k) / (d * d), a),
      ex: [R`A vertex means vertex form: ~f(x) = a(x${sg(-h)})^2${sg(k)}~.`, R`Use the other point to find ~a~: ~${k + a * d * d} = a(${d})^2${sg(k)}~, so ~a = ${a}~.`, R`~f(${s}) = ${a}(${s - h})^2${sg(k)} = ${a * (s - h) ** 2 + k}~.`] }); }],
  [4, (r) => { const h = r.not(-5, 6, 0, 1), k = r.nz(-20, 15), a = r.nz(-3, 3), y0 = a * h * h + k; if (!y0) return null;
    return gr({ q: R`In the ~xy~-plane, the graph of ~y = ax^2 + bx + c~ is a parabola with its vertex at ~(${h}, ${k})~, where ~a~, ~b~ and ~c~ are constants. The parabola passes through ~(0, ${y0})~. What is the value of ~a + b + c~?`, a: a * (1 - h) ** 2 + k, ok: near(a + -2 * a * h + (a * h * h + k), a * (1 - h) ** 2 + k),
      ex: [R`~a + b + c~ is a disguise. It is the value of ~y~ when ~x = 1~.`, R`Vertex form: ~y = a(x${sg(-h)})^2${sg(k)}~. The point ~(0, ${y0})~ gives ~${h * h}a${sg(k)} = ${y0}~, so ~a = ${a}~.`, R`At ~x = 1~: ~${a}(${1 - h})^2${sg(k)} = ${a * (1 - h) ** 2 + k}~.`] }); }],
],
"quad-word": [
  [4, (r) => { const T = r.int(3, 6), a = r.pick([2, 3, 4, 5, 16]), H = r.int(4, 40), M = H + a * T * T, t1 = r.int(1, 2 * T); if (t1 === T || t1 === 2 * T) return null;
    return gr({ q: `The height of a model rocket above the ground is a quadratic function of time. At time 0 seconds the rocket is launched from a platform at a height of ${H} feet, and ${T} seconds later it reaches its maximum height of ${num(M)} feet. What is the height, in feet, of the rocket ${t1} ${t1 === 1 ? "second" : "seconds"} after launch?`, a: M - a * (t1 - T) ** 2, ok: near(M - a * T * T, H),
      ex: [R`The maximum is the vertex, ~(${T}, ${M})~, so ~h(t) = a(t - ${T})^2 + ${M}~.`, R`Use the start, ~(0, ${H})~: ~${T * T}a + ${M} = ${H}~, so ~a = -${a}~.`, R`~h(${t1}) = -${a}(${t1 - T})^2 + ${M} = ${M - a * (t1 - T) ** 2}~.`] }); }],
  [4, (r) => { const k = r.int(2, 6), P = 5 * r.int(2, 8), x = r.int(2, 9), Q = k * (2 * x + P); const f = (z) => (P + z) * (Q - k * z);
    return gr({ q: `A theater sells ${num(Q)} tickets per show when the price is $${P} per ticket. For every $1 increase in the price, it sells ${k} fewer tickets. What is the **maximum revenue**, in dollars, the theater can receive from ticket sales for one show? (Revenue is the price times the number of tickets sold.)`, a: k * (P + x) ** 2, ok: f(x) === k * (P + x) ** 2 && f(x) > f(x + 1) && f(x) > f(x - 1),
      ex: [R`Let ~x~ be the number of $1 increases: revenue is ~(${P} + x)(${Q} - ${k}x)~.`, R`The zeros are ~x = -${P}~ and ~x = ${Q / k}~. The maximum is halfway between: ~x = ${x}~.`, R`Price $${P + x}, tickets ${Q - k * x}: ~${P + x} \cdot ${Q - k * x} = ${num(f(x))}~. In Desmos, zoom out and click the top.`] }); }],
],
"nonlin-sys": [
  [4, (r) => { const n = r.int(2, 6), b = r.nz(-6, 6), d = r.nz(-9, 9), c = d + n * n; if (!c) return null;
    return gr({ q: R`~y = ${poly([1, b, c])}~ and ~y = kx${sg(d)}~. In the given system of equations, ~k~ is a constant. The system has exactly one real solution. What is the **greatest** possible value of ~k~?`, a: b + 2 * n, ok: (b - (b + 2 * n)) ** 2 - 4 * (c - d) === 0,
      ex: [R`Set them equal and collect: ~x^2 + (${b} - k)x + ${c - d} = 0~.`, R`Exactly one solution: ~(${b} - k)^2 - 4(${c - d}) = 0~, so ~(${b} - k)^2 = ${4 * n * n}~ and ~${b} - k = \pm ${2 * n}~.`, R`~k = ${b - 2 * n}~ or ~k = ${b + 2 * n}~. The greatest is ${b + 2 * n}.`] }); }],
  [4, (r) => { const [p, q, c] = r.pick(PYTH), [a, b] = r.pick([[p, q], [q, p]]), k = c < 14 ? r.int(1, 2) : 1, x = a * k, y = b * k, R2 = (c * k) ** 2, m = y - x;
    return gr({ q: R`~x^2 + y^2 = ${R2}~ and ~y = x${sg(m)}~. If ~(x, y)~ is a solution to the given system of equations and ~x > 0~, what is the value of ~x~?`, a: x, ok: x * x + y * y === R2 && y === x + m && (-y) ** 2 + (-x) ** 2 === R2,
      ex: [R`Put the line into the circle: ~x^2 + (x${sg(m)})^2 = ${R2}~.`, R`~2x^2${sg(2 * m)}x${sg(m * m)} = ${R2}~, which gives ~x = ${x}~ or ~x = ${-y}~.`, R`They want the positive one: ${x}. In Desmos, type both and click the crossing on the right.`] }); }],
],
"rad-abs": [
  [4, (r) => { const a = r.nz(-8, 9), d = r.int(2, 9), p = r.int(4, 9), q = r.int(2, 3), n = r.int(1, 12), s = (p - q) * d + n;
    return gr({ q: R`~${p}|x${sg(-a)}| + ${n} = ${q}|x${sg(-a)}| + ${s}~. What is the **product** of the solutions to the given equation?`, a: a * a - d * d, ok: [a + d, a - d].every((x) => p * Math.abs(x - a) + n === q * Math.abs(x - a) + s),
      ex: [R`Treat ~|x${sg(-a)}|~ like one letter. Combine: ~${p - q}|x${sg(-a)}| = ${s - n}~, so ~|x${sg(-a)}| = ${d}~.`, R`~x${sg(-a)} = ${d}~ or ~x${sg(-a)} = -${d}~, so ~x = ${a + d}~ or ~x = ${a - d}~.`, R`Product: ~${a * a - d * d}~.`] }); }],
  [4, (r) => { const m = r.int(3, 9), n = r.int(1, m - 1); 
    return gr({ q: R`~x - ${co(m - n)}\sqrt{x} = ${m * n}~. What value of ~x~ is the solution to the given equation?`, a: m * m, ok: near(m * m - (m - n) * m, m * n) && !near(n * n - (m - n) * n, m * n),
      ex: [R`~x~ is ~(\sqrt{x})^2~, so this is a quadratic in disguise. Let ~u = \sqrt{x}~: ~${poly([1, -(m - n), -m * n], "u")} = 0~.`, R`~(u - ${m})(u + ${n}) = 0~, so ~u = ${m}~ or ~u = -${n}~. A square root is never negative, so ~u = ${m}~.`, R`~x = u^2 = ${m * m}~. Stopping at ${m} is the trap.`] }); }],
],
"exp-model": [
  [4, (r) => { const n = r.pick([2, 3, 4, 6]), p = r.int(2, 9), A = 100 * r.int(5, 60);
    return gr({ q: R`The function ~V(t) = ${num(A)}(1.0${p})^{${n}t}~ gives the value, in dollars, of an investment ~t~ **years** after it was made. According to the function, the value increases by ${p}% every ~m~ **months**. What is the value of ~m~?`, a: 12 / n, ok: near((1 + p / 100) ** (n * (12 / n / 12)), 1 + p / 100),
      ex: [R`One ${p}% increase happens each time the exponent goes up by 1.`, R`~${n}t = 1~ when ~t = \frac{1}{${n}}~ of a year.`, R`~\frac{1}{${n}} \cdot 12 = ${12 / n}~ months.`] }); }],
  [4, (r) => { const a = r.int(2, 9), b = r.pick([2, 3, 4]), p = r.int(1, 2), g = 2, q = p + g, s = q + 1; if (a * b ** s > 9999) return null;
    return gr({ q: R`The function ~f~ is defined by ~f(x) = a \cdot b^x~, where ~a~ and ~b~ are positive constants. If ~f(${p}) = ${num(a * b ** p)}~ and ~f(${q}) = ${num(a * b ** q)}~, what is the value of ~f(${s})~?`, a: a * b ** s, ok: near((a * b ** q) / (a * b ** p), b * b),
      ex: [R`Divide to get rid of ~a~: ~\frac{f(${q})}{f(${p})} = b^{${g}} = \frac{${num(a * b ** q)}}{${num(a * b ** p)}} = ${b * b}~, so ~b = ${b}~.`, R`Going from ~${q}~ to ~${s}~ is one more multiplication by ${b}.`, R`~${num(a * b ** q)} \cdot ${b} = ${num(a * b ** s)}~.`] }); }],
  [4, (r) => { const A = r.int(2, 9), b = r.pick([2, 3]), k = r.int(2, 3); const f = (c, e) => `~f(x) = ${c}(${b})^{x${sg(e)}}~`;
    return mc(r, { q: R`The function ~f~ is defined by ~f(x) = ${A}(${b})^x~. Which equivalent form shows the value of ~f(${k})~ as a constant or coefficient?`, a: f(A * b ** k, -k), w: [f(A * b, -1), f(A * b ** k, k), f(A, -k), f(A * b ** (k + 1), -k - 1)], ok: near(A * b ** k * b ** (5 - k), A * b ** 5),
      ex: [R`~f(${k}) = ${A}(${b})^${k} = ${A * b ** k}~, so the number in front must be ${A * b ** k}.`, R`For that number to stand alone, the exponent must be 0 when ~x = ${k}~: ~x - ${k}~.`, R`~f(x) = ${A * b ** k}(${b})^{x - ${k}}~.`] }); }],
],
"functions": [
  [4, (r) => { const h = r.int(2, 6), b = r.nz(-6, 6), c = r.nz(-9, 9), n = r.int(-3, 5), x = n + h;
    return gr({ q: R`For the function ~f~, ~f(x - ${h}) = ${poly([1, b, c])}~ for all values of ~x~. What is the value of ~f(${n})~?`, a: x * x + b * x + c, ok: x - h === n,
      ex: [R`Make the inside equal ${n}: ~x - ${h} = ${n}~ when ~x = ${x}~.`, R`Put **${x}** in the right side: ~${x * x}${sg(b * x)}${sg(c)} = ${x * x + b * x + c}~.`, R`Putting ${n} in the right side is the trap. That gives ~f(${n - h})~.`] }); }],
  [4, (r) => { const a = r.int(2, 6), b = r.nz(-8, 8), n = r.pick([2, 3]); if (n === 3 && a > 4) return null;
    return gr({ q: R`The function ~f~ is defined by ~f(x) = a^x + b~, where ~a~ and ~b~ are constants and ~a > 0~. In the ~xy~-plane, the graph of ~y = f(x)~ passes through ~(0, ${1 + b})~ and ~(${n}, ${a ** n + b})~. What is the value of ~ab~?`, a: a * b, ok: near((a ** n + b - b) ** (1 / n), a),
      ex: [R`Use ~x = 0~ first, because ~a^0 = 1~: ~1 + b = ${1 + b}~, so ~b = ${b}~.`, R`Now the other point: ~a^${n}${sg(b)} = ${a ** n + b}~, so ~a^${n} = ${a ** n}~ and ~a = ${a}~.`, R`~ab = ${a * b}~.`] }); }],
],
"poly-zeros": [
  [4, (r) => { const z = r.shuffle([-8, -6, -5, -3, -2, 1, 2, 4, 5, 7, 9]).slice(0, 3), h = r.int(2, 6), top = Math.max(...z);
    return gr({ q: R`The function ~p~ is defined by ~p(x) = ${z.map((v) => shift(-v)).join("")}~, and the function ~g~ is defined by ~g(x) = p(x + ${h})~. What is the greatest zero of ~g~?`, a: top - h, ok: near(z.reduce((m, v) => m * (top - h + h - v), 1), 0),
      ex: [R`The zeros of ~p~ are ${[...z].sort((x, y) => x - y).map((v) => `~${v}~`).join(", ")}.`, R`~p(x + ${h})~ moves the graph **left** ${h}, so every zero drops by ${h}.`, R`Greatest: ~${top} - ${h} = ${top - h}~.`] }); }],
  [4, (r) => { const s = r.nz(-3, 3), k = r.nz(-7, 7), b = r.nz(-9, 9), a = r.int(1, 3), d = -(a * s ** 3 + k * s * s + b * s); if (!d || Math.abs(s) === 1 && r.next() < 0.6) return null;
    return gr({ q: R`The function ~p~ is defined by ~p(x) = ${co(a)}x^3 + kx^2${sg(b).replace(/ 1$/, " ")}x${sg(d)}~, where ~k~ is a constant. If ~${poly([1, -s])}~ is a factor of ~p(x)~, what is the value of ~k~?`, a: k, ok: near(a * s ** 3 + k * s * s + b * s + d, 0),
      ex: [R`~${poly([1, -s])}~ is a factor, so ~p(${s}) = 0~. Mind the sign flip.`, R`~${a * s ** 3} + ${s * s === 1 ? "" : s * s}k${sg(b * s)}${sg(d)} = 0~.`, R`~k = ${k}~. In Desmos: type ~p(x)~ with ~x~ replaced by ~${s}~, then **{t}0**.`] }); }],
],
"isolate": [
  [4, (r) => { const a = r.int(2, 9), b = r.not(2, 9, a), [y, x] = r.pick([["y", "x"], ["P", "n"], ["R", "t"], ["w", "v"]]), f = (n, d) => R`~${x} = \frac{${n}}{${d}}~`, Y = 3;
    return mc(r, { q: R`The equation ~${y} = \frac{${x} + ${a}}{${x} - ${b}}~ relates the numbers ~${y}~ and ~${x}~, where ~${x} \neq ${b}~ and ~${y} \neq 1~. Which equation correctly expresses ~${x}~ in terms of ~${y}~?`, a: f(`${b}${y} + ${a}`, `${y} - 1`), w: [f(`${b}${y} + ${a}`, `${y} + 1`), f(`${b}${y} - ${a}`, `${y} - 1`), f(`${b}${y} + ${a}`, y)], ok: near(((b * Y + a) / (Y - 1) + a) / ((b * Y + a) / (Y - 1) - b), Y),
      ex: [R`Get out of the fraction: ~${y}(${x} - ${b}) = ${x} + ${a}~.`, R`The letter you want is in two places. Multiply out and gather them on one side: ~${y}${x} - ${x} = ${b}${y} + ${a}~.`, R`Factor it out: ~${x}(${y} - 1) = ${b}${y} + ${a}~. Divide.`] }); }],
  [4, (r) => { const [E, m, v, g, h] = r.pick([["E", "m", "v", "g", "h"], ["W", "k", "x", "p", "q"], ["T", "n", "r", "a", "s"]]), k = r.int(2, 5), f = (n, d) => R`~${m} = \frac{${n}}{${d}}~`;
    return mc(r, { q: R`The equation ~${E} = \frac{1}{${k}}${m}${v}^2 + ${m}${g}${h}~ relates the positive numbers ~${E}~, ~${m}~, ~${v}~, ~${g}~ and ~${h}~. Which equation correctly expresses ~${m}~ in terms of ~${E}~, ~${v}~, ~${g}~ and ~${h}~?`, a: f(`${k}${E}`, `${v}^2 + ${k}${g}${h}`), w: [f(`${k}${E}`, `${v}^2 + ${g}${h}`), f(E, `${k}${v}^2 + ${g}${h}`), f(`${k}${E} - ${g}${h}`, `${v}^2`)], ok: near((k * (7 * 9 / k + 7 * 2 * 5)) / (9 + k * 2 * 5), 7),
      ex: [R`~${m}~ is in both terms, so factor it out: ~${E} = ${m}(\frac{1}{${k}}${v}^2 + ${g}${h})~.`, R`Divide: ~${m} = \frac{${E}}{\frac{1}{${k}}${v}^2 + ${g}${h}}~.`, R`Multiply the top and bottom by ${k} to clear the small fraction: ~${m} = \frac{${k}${E}}{${v}^2 + ${k}${g}${h}}~.`] }); }],
],
"ratios": [
  [4, (r) => { const v = 5 * r.int(8, 14), h = r.int(2, 6), m = r.pick([20, 25, 28, 30, 35, 40]), c = r.pick([2.5, 3, 3.5, 4]), t = (v * h * c) / m; if (!Number.isInteger(t * 2)) return null;
    return gr({ q: `A van travels at an average speed of ${v} miles per hour and uses 1 gallon of gas for every ${m} miles. Gas costs ${usd(c)} per gallon. What is the total cost, in dollars, of the gas the van uses in ${h} hours? (Disregard the $ sign when entering your answer. For example, if your answer is $4.97, enter 4.97)`, a: t, ok: near((v / m) * c * h, t),
      ex: ["Line up the units so everything cancels except dollars.", R`~${h} \text{ h} \cdot \frac{${v} \text{ mi}}{1 \text{ h}} \cdot \frac{1 \text{ gal}}{${m} \text{ mi}} \cdot \frac{${c} \text{ dollars}}{1 \text{ gal}}~.`, R`~\frac{${h} \cdot ${v} \cdot ${c}}{${m}} = ${t}~.`] }); }],
],
"percents": [
  [4, (r) => { const d = r.pick([10, 20, 25, 30, 40]), t = r.pick([5, 6, 8, 10]), O = 10 * r.int(4, 30), F = (O * (100 - d) * (100 + t)) / 1e4; if (!Number.isInteger(Math.round(F * 1e6) / 1e4)) return null;
    return gr({ q: `During a sale, a store takes ${d}% off the regular price of every item, and then sales tax of ${t}% is added to the sale price. A customer paid a total of ${usd(F)} for one lamp. What was the regular price, in dollars, of the lamp?`, a: O, ok: near(O * (1 - d / 100) * (1 + t / 100), F),
      ex: [R`Going forward: regular price ~\times ${(100 - d) / 100} \times ${(100 + t) / 100}~ = total.`, R`~x(${(100 - d) / 100})(${(100 + t) / 100}) = ${F}~.`, R`Divide by both: ~x = ${O}~. Adding ${d}% back on is the trap.`] }); }],
  [4, (r) => { const p = 10 * r.int(2, 8), a = 10 * r.int(1, 8), b = 10 * r.int(1, 8), top = p * a, all = top + (100 - p) * b, x = (100 * top) / all; if (a === b || !Number.isInteger(x) || x === p) return null;
    return gr({ q: `At a school, ${p}% of the students ride the bus. Of the students who ride the bus, ${a}% play a sport. Of the students who do **not** ride the bus, ${b}% play a sport. What percent of the students who play a sport ride the bus? (Disregard the % sign when entering your answer.)`, a: x, ok: near((p / 100) * (a / 100) / ((p / 100) * (a / 100) + (1 - p / 100) * (b / 100)), x / 100),
      ex: [`Invent a school of 1,000 students: ${num(p * 10)} ride the bus and ${num(1000 - p * 10)} don't.`, `Athletes: ${num(top / 10)} from the bus and ${num((all - top) / 10)} from the rest, ${num(all / 10)} in all.`, R`~\frac{${num(top / 10)}}{${num(all / 10)}} = ${x}~%. The bottom is the **athletes**, not the whole school.`] }); }],
],
"pct-change": [
  [4, (r) => { const p = r.pick([20, 25, 30, 40, 50, 60]), x = 5 * r.int(2, 12), f = ((100 + p) * (100 - x)) / 100 - 100; if (!f || !Number.isInteger(f)) return null;
    return gr({ q: `The price of a stock increased by ${p}% in January and then decreased by ~x~% in February. The price at the end of February was ${Math.abs(f)}% ${f > 0 ? "greater" : "less"} than the price at the beginning of January. What is the value of ~x~?`, a: x, ok: near((1 + p / 100) * (1 - x / 100), 1 + f / 100),
      ex: [R`Start with 100. After January it is ${100 + p}. At the end of February it is ${100 + f}.`, R`From ${100 + p} to ${100 + f} is a drop of ${p - f}, out of ${100 + p}.`, R`~\frac{${p - f}}{${100 + p}} = ${x / 100}~, so ~x = ${x}~. The February percent is taken from the **new** price.`] }); }],
  [4, (r) => { const p = 5 * r.int(2, 12), q = 5 * r.int(2, 10), n = ((100 + p) * (100 - q)) / 100; if (p === q || !Number.isInteger(n * 10) || n === 100) return null;
    return gr({ q: `The length of a rectangle is increased by ${p}% and its width is decreased by ${q}%. The area of the new rectangle is what percent of the area of the original rectangle? (Disregard the % sign when entering your answer.)`, a: n, ok: near((1 + p / 100) * (1 - q / 100) * 100, n),
      ex: [R`Area is length times width, so the multipliers multiply.`, R`~${1 + p / 100} \cdot ${1 - q / 100} = ${n / 100}~.`, R`That is ${n}%. Doing ~${p} - ${q}~ is the trap.`] }); }],
],
"center-spread": [
  [4, (r) => { const v = [r.int(2, 6)]; for (let i = 0; i < 4; i++) v.push(v[i] + r.int(3, 6)); const x = r.int(v[1] + 1, v[3] - 1), m = (v[2] + x) / 2; if (x === v[2]) return null; const s = [...v, x].sort((a, b) => a - b);
    return gr({ q: `The data set ${r.shuffle(v).join(", ")}, ~x~ has six values and a median of ${m}. What is the value of ~x~?`, a: x, ok: near((s[2] + s[3]) / 2, m),
      ex: [`Put the known values in order: ${v.join(", ")}.`, `With six values, the median is the average of the 3rd and 4th. ${v[2]} has to be one of those two, and ~x~ is the other.`, R`~\frac{${v[2]} + x}{2} = ${m}~, so ~x = ${x}~. Check: in order, the list is ${s.join(", ")}.`] }); }],
  [4, (r) => { const M = r.int(10, 40), S = r.int(5, 25), k = r.int(2, 4), c = r.int(3, 15);
    return gr({ q: `A data set has a mean of ${M} and a range of ${S}. A second data set is made by multiplying each value in the first data set by ${k} and then adding ${c}. What is the sum of the mean and the range of the second data set?`, a: k * M + c + k * S, ok: near(k * (M + S) + c - (k * M + c), k * S),
      ex: [`The mean goes through everything: ~${k}(${M}) + ${c} = ${k * M + c}~.`, `Spread ignores the adding. Sliding every value over by ${c} doesn't change how far apart they are: ~${k}(${S}) = ${k * S}~.`, `~${k * M + c} + ${k * S} = ${k * M + c + k * S}~.`] }); }],
],
"avg-missing": [
  [4, (r) => { const a = r.int(1, 3), m = a + r.int(2, 3), c = m + r.int(1, 3), b = r.int(a + 1, m), f1 = r.int(2, 9), f2 = r.int(2, 9), n = (m * (f1 + f2) - a * f1 - b * f2) / (c - m); if (!Number.isInteger(n) || n < 2 || n > 40 || b === c) return null;
    return gr({ q: "The table shows the number of goals scored in each game of a season, where ~n~ is a constant. The mean number of goals per game was " + m + ". What is the value of ~n~?", fig: { kind: "table", head: ["Goals", "Number of games"], rows: [[String(a), String(f1)], [String(b), String(f2)], [String(c), "~n~"]] }, a: n, ok: near((a * f1 + b * f2 + c * n) / (f1 + f2 + n), m),
      ex: [R`Total goals: ~${a}(${f1}) + ${b}(${f2}) + ${c}n = ${a * f1 + b * f2} + ${c}n~.`, R`Total games: ~${f1 + f2} + n~. The unknown is in **both** places.`, R`~${a * f1 + b * f2} + ${c}n = ${m}(${f1 + f2} + n)~, so ~n = ${n}~.`] }); }],
  [4, (r) => { const k = r.int(3, 7), j = r.int(2, 5), a = r.int(70, 86), t = a + r.int(1, 5), need = (t * (k + j) - a * k) / j; if (!Number.isInteger(need) || need > 100) return null;
    return gr({ q: `A student has a mean score of ${a} on the first ${k} tests of the year. There are ${j} tests left. What mean score must the student earn on the remaining ${j} tests to have a mean score of ${t} on all ${k + j} tests?`, a: need, ok: near((a * k + need * j) / (k + j), t),
      ex: [R`Total needed: ~${t} \cdot ${k + j} = ${t * (k + j)}~. Total so far: ~${a} \cdot ${k} = ${a * k}~.`, R`Still needed: ${t * (k + j) - a * k} points over ${j} tests.`, R`~${t * (k + j) - a * k} \div ${j} = ${need}~.`] }); }],
],
"two-way": [
  [4, (r) => { const N = r.pick([80, 100, 120, 200, 240]), p = r.pick([25, 40, 50, 60, 75]), J = (N * p) / 100, a = r.pick([[1, 4], [1, 2], [3, 4], [2, 5], [1, 5]]), b = r.pick([[1, 4], [1, 2], [3, 4], [2, 5], [1, 5]]), x = (J * a[0]) / a[1], y = ((N - J) * b[0]) / b[1]; if (a === b || !Number.isInteger(x) || !Number.isInteger(y) || fr(...a) === fr(...b)) return null;
    return gr({ q: R`Of the ${N} students in a music program, ${p}% are juniors and the rest are seniors. If a junior is selected at random, the probability that the junior plays piano is ~${fr(...a)}~. If a senior is selected at random, the probability that the senior plays piano is ~${fr(...b)}~. If a student who plays piano is selected at random, what is the probability that the student is a junior?`, a: [x, x + y], ok: near(x / J, a[0] / a[1]) && near(y / (N - J), b[0] / b[1]),
      ex: [`Turn everything into people. Juniors: ${J}. Seniors: ${N - J}.`, R`Piano players: ~${fr(...a)} \cdot ${J} = ${x}~ juniors and ~${fr(...b)} \cdot ${N - J} = ${y}~ seniors.`, R`Now choose from piano players only: ~\frac{${x}}{${x} + ${y}} = ${fr(x, x + y)}~.`] }); }],
  [4, (r) => { const red = r.int(3, 12), blue = r.int(6, 24), [u, v] = r.pick([[1, 2], [2, 3], [3, 5], [3, 4], [2, 5]]), n = (u * (red + blue) - v * red) / (v - u); if (!Number.isInteger(n) || n < 2) return null;
    return gr({ q: R`A bag contains ${red} red marbles and ${blue} blue marbles. How many red marbles must be **added** to the bag so that the probability of selecting a red marble at random is ~${fr(u, v)}~?`, a: n, ok: near((red + n) / (red + blue + n), u / v),
      ex: ["Added marbles change the top **and** the bottom.", R`~\frac{${red} + n}{${red + blue} + n} = ${fr(u, v)}~.`, R`Cross-multiply: ~${v}(${red} + n) = ${u}(${red + blue} + n)~, so ~n = ${n}~.`] }); }],
],
"scatter": [
  [4, (r) => { const m = r.int(2, 9), b = r.int(5, 40), x1 = r.int(1, 4), x2 = x1 + r.int(3, 6), c = x2 + r.int(2, 6), d = r.int(2, 9), up = r.pick([1, -1]);
    return gr({ q: `The line of best fit for a data set passes through ~(${x1}, ${m * x1 + b})~ and ~(${x2}, ${m * x2 + b})~. One data point has an ~x~-value of ${c}, and its actual ~y~-value is ${d} ${up > 0 ? "greater" : "less"} than the ~y~-value predicted by the line. What is the actual ~y~-value of this data point?`, a: m * c + b + up * d, ok: near(((m * x2 + b) - (m * x1 + b)) / (x2 - x1), m),
      ex: [R`Slope: ~\frac{${m * (x2 - x1)}}{${x2 - x1}} = ${m}~, and the line is ~y = ${m}x + ${b}~.`, R`Predicted at ~x = ${c}~: ${m * c + b}.`, `The actual value is ${d} ${up > 0 ? "more" : "less"}: ${m * c + b + up * d}.`] }); }],
  [4, (r) => { const A = 10 * r.int(4, 20), b = r.pick([2, 3, 1.5]), y = [0, 1, 2, 3].map((x) => Math.round(A * b ** x) + (x ? r.pick([-2, -1, 1, 2]) : 0));
    return mc(r, { q: "The table shows the number of views of a video at the end of each of several days. Which equation best models the data?", fig: { kind: "table", head: ["Days, ~x~", "Views, ~y~"], rows: y.map((v, i) => [String(i), num(v)]) }, a: `~y = ${A}(${b})^x~`, w: [`~y = ${A} + ${num(y[1] - A)}x~`, `~y = ${b}(${A})^x~`, `~y = ${A}(${b + 1})^x~`], ok: [1, 2, 3].every((x) => Math.abs(A * b ** x - y[x]) < 3),
      ex: [`Check the jumps. Adding? The jumps are ${y[1] - y[0]}, ${y[2] - y[1]} and ${y[3] - y[2]}, so it is not a line.`, `Multiplying? Each day is about ${b} times the day before, so it is exponential.`, R`Start ${A}, multiplier ${b}: ~y = ${A}(${b})^x~. Real data is messy, so “about” is good enough.`] }); }],
],
"samples": [
  [4, (r) => { const m = r.int(35, 70), e = r.int(2, 5), n = 50 * r.int(4, 12), [who, what] = r.pick([["students at the university", "minutes they spend studying each day"], ["employees of the company", "minutes they spend traveling to work"], ["members of the gym", "minutes they spend on each visit"]]);
    return mc(r, { q: `A survey asked ${n} randomly selected ${who.replace("the", "a")} about the number of ${what}. The sample mean was ${m} minutes, with an associated margin of error of ${e} minutes. Which is the most appropriate conclusion?`, a: `It is plausible that the mean for all ${who} is between ${m - e} and ${m + e} minutes.`, w: [`All ${who} have times between ${m - e} and ${m + e} minutes.`, `The mean for all ${who} is exactly ${m} minutes.`, `It is plausible that most of the ${n} people in the sample have times between ${m - e} and ${m + e} minutes.`],
      ex: ["A margin of error is about the **mean of the whole group**. It says nothing about any one person.", `Believable values for that mean: ${m} − ${e} to ${m} + ${e}, or ${m - e} to ${m + e}.`, "“Plausible” is the word you want. “All” and “exactly” are the ones to run from."] }); }],
  [4, (r) => { const n = 100 * r.int(3, 9), [g, h, t] = r.pick([["adults in a city", "walk every day", "lower stress scores"], ["students in a school district", "eat breakfast every day", "higher test scores"], ["workers at a large company", "take a daily break outside", "higher satisfaction scores"]]);
    return mc(r, { q: `A researcher selected ${n} ${g} at random and asked each one about their habits. The people who said they ${h} had, on average, ${t} than those who did not. Based on this design, which conclusion is most appropriate?`, a: `There is an association for ${g}, but it can't be concluded that the habit is the cause.`, w: [`The habit causes ${t} for ${g}.`, "There is an association for the people in the sample only, and nothing can be said about anyone else.", `The habit causes ${t} for the people in the sample only.`],
      ex: ["Two separate questions. **Who?** and **why?**", `Who: the sample was chosen **at random** from all ${g}, so the result can be stretched to all of them.`, "Why: nobody was **assigned** to the habit. People chose it themselves, so something else could be the reason. Association, not cause."] }); }],
],
"area": [
  [4, (r) => { const L = r.int(8, 24), W = r.int(5, L - 1), w = r.int(1, 5), A = (L + 2 * w) * (W + 2 * w) - L * W;
    return gr({ q: `A rectangular pool is ${L} meters long and ${W} meters wide. A walkway of uniform width surrounds the pool on all four sides. The area of the walkway alone is ${A} square meters. What is the width, in meters, of the walkway?`, a: w, ok: [1, 2, 3, 4, 5, 6].filter((z) => (L + 2 * z) * (W + 2 * z) - L * W === A).length === 1,
      ex: [R`The walkway adds its width **twice** to each side: ~(${L} + 2x)(${W} + 2x)~ is the whole thing.`, R`Walkway = whole - pool: ~(${L} + 2x)(${W} + 2x) - ${L * W} = ${A}~.`, R`Type it into Desmos and take the positive solution: ~x = ${w}~.`] }); }],
  [4, (r) => { const s = r.int(4, 20), p = r.int(2, 7), A = (s + p) ** 2 - s * s;
    return gr({ q: `When the length of each side of a square is increased by ${p} inches, the area of the square increases by ${A} square inches. What is the side length, in inches, of the **original** square?`, a: s, ok: (s + p) ** 2 - s * s === A,
      ex: [R`~(s + ${p})^2 - s^2 = ${A}~.`, R`Multiply out: ~s^2 + ${2 * p}s + ${p * p} - s^2 = ${A}~. The squares cancel.`, R`~${2 * p}s = ${A - p * p}~, so ~s = ${s}~.`] }); }],
],
"volume": [
  [4, (r) => { const s = r.int(2, 6), R0 = r.int(s + 1, 12), n = 4 * s ** 3, d = 3 * R0 * R0; if (d / gcd(n, d) > 9) return null;
    return gr({ q: `A right circular cylinder with a radius of ${R0} centimeters is partly filled with water. A solid metal sphere with a radius of ${s} centimeters is dropped in and is completely under the water. No water spills. By how many centimeters does the water level rise?`, a: [n, d], ok: near(Math.PI * R0 * R0 * (n / d), (4 / 3) * Math.PI * s ** 3),
      ex: ["The water rises by exactly the volume of the ball, spread over the cylinder.", R`Sphere: ~\frac{4}{3}\pi(${s})^3 = ${fr(n, 3)}\pi~.`, R`That fills a thin cylinder of height ~h~: ~\pi(${R0})^2h = ${fr(n, 3)}\pi~, so ~h = ${fr(n, d)}~.`] }); }],
  [4, (r) => { const k = r.int(2, 5), V = r.int(3, 20), S = r.int(8, 40);
    return gr({ q: `Two rectangular prisms are similar. The volume of the smaller prism is ${V} cubic inches and the volume of the larger prism is ${num(V * k ** 3)} cubic inches. The surface area of the smaller prism is ${S} square inches. What is the surface area, in square inches, of the larger prism?`, a: S * k * k, ok: near((V * k ** 3) / V, k ** 3),
      ex: [`Volume ratio: ${num(V * k ** 3)} ÷ ${V} = ${k ** 3}.`, R`Volume scales by ~k^3~, so ~k = \sqrt[3]{${k ** 3}} = ${k}~. That is the **length** scale.`, R`Area scales by ~k^2 = ${k * k}~: ~${S} \cdot ${k * k} = ${num(S * k * k)}~.`] }); }],
],
"angles": [
  [4, (r) => { const x = r.int(8, 24), a = r.int(2, 3), b = r.int(1, 2), c = r.int(2, 25), k = a + b + r.int(1, 2), d = a * x + b * x + c - k * x, E = k * x + d; if (!d || E >= 170 || E < 60) return null;
    return gr({ q: R`In triangle ~ABC~, point ~D~ lies on the line through ~B~ and ~C~, with ~C~ between ~B~ and ~D~. The measure of angle ~A~ is ~${co(a)}x^\circ~, the measure of angle ~B~ is ~(${poly([b, c])})^\circ~, and the measure of angle ~ACD~ is ~(${poly([k, d])})^\circ~. What is the measure, in degrees, of angle ~A~?`, a: a * x, ok: a * x + b * x + c + (180 - E) === 180,
      ex: [R`Sketch it. Angle ~ACD~ is outside the triangle, so it equals the two far inside angles added: ~A + B~.`, R`~${co(a)}x + ${poly([b, c])} = ${poly([k, d])}~, so ~x = ${x}~.`, R`They want angle ~A~: ~${a}(${x}) = ${a * x}~. Not ~x~.`] }); }],
],
"similar": [
  [4, (r) => { const a = r.int(2, 6), b = r.int(1, 6), S = a * a * r.int(1, 5), T = (S * (a + b) ** 2) / (a * a);
    return gr({ q: R`In triangle ~ABC~, point ~D~ lies on ~\overline{AB}~ and point ~E~ lies on ~\overline{AC}~, and ~\overline{DE}~ is parallel to ~\overline{BC}~. The length of ~\overline{AD}~ is ${a} and the length of ~\overline{DB}~ is ${b}. The area of triangle ~ADE~ is ${S}. What is the area of quadrilateral ~DBCE~?`, a: T - S, ok: near(T / S, ((a + b) / a) ** 2),
      ex: [R`The small triangle and the big one are similar. The scale uses the **whole** side: ~\frac{AB}{AD} = \frac{${a + b}}{${a}}~.`, R`Area uses the scale squared: ~${S} \cdot \left(\frac{${a + b}}{${a}}\right)^2 = ${T}~.`, R`Take away the small triangle: ~${T} - ${S} = ${T - S}~.`] }); }],
  [4, (r) => { const p = r.int(2, 9), q = r.not(2, 12, p), k = r.int(2, 4), L = (p + q) * k; if (gcd(p, q) > 1) return null;
    return gr({ q: R`Segments ~\overline{AE}~ and ~\overline{BD}~ intersect at point ~C~, and ~\overline{AB}~ is parallel to ~\overline{DE}~. The length of ~\overline{AB}~ is ${p}, the length of ~\overline{DE}~ is ${q}, and the length of ~\overline{AE}~ is ${L}. What is the length of ~\overline{AC}~?`, a: p * k, ok: near((p * k) / (L - p * k), p / q),
      ex: [R`Sketch the bow tie. The parallel sides make equal angles, so triangle ~ABC~ is similar to triangle ~EDC~.`, R`~\frac{AC}{EC} = \frac{AB}{ED} = \frac{${p}}{${q}}~.`, R`~AC~ and ~EC~ add to ${L}, in the ratio ${p} to ${q}: ~AC = \frac{${p}}{${p + q}} \cdot ${L} = ${p * k}~.`] }); }],
],
"right-tri": [
  [4, (r) => { const k = r.int(2, 15);
    return gr({ q: R`The height of an equilateral triangle is ~${root(3, k)}~ centimeters. What is the perimeter, in centimeters, of the triangle?`, a: 6 * k, ok: near(2 * k * Math.sqrt(3) / 2, k * Math.sqrt(3)),
      ex: [R`The height cuts it into two 30-60-90 triangles. The height is the **long leg**, ~x\sqrt{3}~, so ~x = ${k}~.`, `That short leg is half of a side, so each side is ${2 * k}.`, `Perimeter: ~3 \\cdot ${2 * k} = ${6 * k}~.`] }); }],
  [4, (r) => { const [a, b, c] = r.pick(PYTH), k = c < 14 ? r.int(1, 3) : 1, [x, y] = r.pick([[a, b], [b, a]]);
    return gr({ q: `An isosceles triangle has two sides of length ${c * k} and one side of length ${2 * x * k}. What is the area of the triangle?`, a: x * y * k * k, ok: near(Math.sqrt((c * k) ** 2 - (x * k) ** 2), y * k),
      ex: [`Drop the height to the side of length ${2 * x * k}. It cuts that side in half: ${x * k} and ${x * k}.`, R`Height: ~\sqrt{${c * k}^2 - ${x * k}^2} = ${y * k}~.`, R`Area: ~\frac{1}{2}(${2 * x * k})(${y * k}) = ${x * y * k * k}~.`] }); }],
],
"trig": [
  [4, (r) => { const [a, b, c] = r.pick(PYTH), k = r.int(2, 5), A = (a * b * k * k) / 2;
    return gr({ q: R`In right triangle ~ABC~, angle ~C~ is the right angle and ~\tan A = \frac{${a}}{${b}}~. The area of the triangle is ${num(A)}. What is the length of the hypotenuse?`, a: c * k, ok: near(0.5 * a * k * b * k, A) && a * a + b * b === c * c,
      ex: [R`~\tan A~ gives the **ratio** of the legs, not the lengths. Call them ~${a}x~ and ~${b}x~.`, R`~\frac{1}{2}(${a}x)(${b}x) = ${num(A)}~, so ~x^2 = ${k * k}~ and ~x = ${k}~.`, R`The hypotenuse is ~${c}x = ${c * k}~.`] }); }],
  [4, (r) => { const [a, b, c] = r.pick(PYTH), [x, y] = r.pick([[a, b], [b, a]]);
    return gr({ q: R`In right triangle ~ABC~, angle ~C~ is the right angle, ~BC = ${x}~ and ~AC = ${y}~. Point ~D~ lies on ~\overline{AB}~ so that ~\overline{CD}~ is perpendicular to ~\overline{AB}~. What is the value of ~\cos(\angle BCD)~?`, a: [y, c], ok: near(Math.cos(Math.PI / 2 - Math.atan2(y, x)), y / c),
      ex: [R`In the small triangle ~BCD~, angle ~BCD~ and angle ~B~ add to ~90^\circ~.`, R`In the big triangle, angle ~A~ and angle ~B~ also add to ~90^\circ~. So angle ~BCD~ equals angle ~A~.`, R`~\cos A = \frac{AC}{AB} = ${fr(y, c)}~, since ~AB = ${c}~.`] }); }],
],
"circle-eq": [
  [4, (r) => { const n = r.int(2, 4), h = r.nz(-6, 6), k = r.nz(-6, 6), a = r.int(2, 9), c = n * (a * a - h * h - k * k); if (!c) return null;
    return gr({ q: R`~${n}x^2 + ${n}y^2${sg(-2 * h * n)}x${sg(-2 * k * n)}y = ${c}~. The graph of the given equation in the ~xy~-plane is a circle. What is the length of the radius of the circle?`, a, ok: near(n * ((h + a) ** 2 + k * k) - 2 * h * n * (h + a) - 2 * k * n * k, c),
      ex: [R`Divide everything by ${n} first: ~x^2 + y^2${sg(-2 * h)}x${sg(-2 * k)}y = ${c / n}~.`, R`Complete both squares: ~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${c / n} + ${h * h} + ${k * k} = ${a * a}~.`, R`~r = ${a}~. Or type it into Desmos as it is and measure top to bottom.`] }); }],
  [4, (r) => { const h = r.nz(-8, 8), k = r.nz(-9, 9); if (Math.abs(h) === Math.abs(k) || Math.abs(k) < 2) return null; const e = (u, v, w) => `~(x${sg(-u)})^2 + (y${sg(-v)})^2 = ${w}~`;
    return mc(r, { q: R`In the ~xy~-plane, a circle has its center at ~(${h}, ${k})~ and touches the ~x~-axis at exactly one point. Which equation represents the circle?`, a: e(h, k, k * k), w: [e(h, k, h * h), e(-h, -k, k * k), e(h, k, Math.abs(k))], ok: near((h - h) ** 2 + (0 - k) ** 2, k * k),
      ex: [R`Touching the ~x~-axis once means the center is exactly one radius away from it.`, R`The distance from ~(${h}, ${k})~ to the ~x~-axis is ${Math.abs(k)}, so ~r = ${Math.abs(k)}~ and ~r^2 = ${k * k}~.`, R`~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${k * k}~.`] }); }],
  [4, (r) => { const [p, q, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]]), h = r.nz(-7, 7), k = r.nz(-7, 7), s = r.pick([1, -1]);
    return gr({ q: R`In the ~xy~-plane, the graph of ~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${c * c}~ is a circle. The point ~(${h + s * p}, b)~ lies on the circle, where ~b > ${k}~. What is the value of ~b~?`, a: k + q, ok: p * p + q * q === c * c,
      ex: [R`Put in ~x = ${h + s * p}~: ~(${s * p})^2 + (b${sg(-k)})^2 = ${c * c}~.`, R`~(b${sg(-k)})^2 = ${c * c - p * p}~, so ~b${sg(-k)} = \pm ${q}~.`, R`~b > ${k}~ means the upper one: ~b = ${k + q}~.`] }); }],
],
"arcs": [
  [4, (r) => { const a = r.int(3, 15), d = r.pick([30, 40, 45, 60, 72, 80, 90, 120, 135, 150]), S = (a * a * d) / 360, c = (2 * a * d) / 360; if (!Number.isInteger(S) || !Number.isInteger(c)) return null;
    return gr({ q: R`A sector of a circle with a radius of ${a} has an area of ~${pi(S)}~. The length of the arc of the sector is ~c\pi~. What is the value of ~c~?`, a: c, ok: near(S / (a * a), c / (2 * a)),
      ex: [R`What fraction of the circle is it? ~\frac{${pi(S)}}{${a * a}\pi} = ${fr(S, a * a)}~.`, R`The arc is the same fraction of the circumference: ~${fr(S, a * a)} \cdot ${2 * a}\pi~.`, R`~c = ${c}~. You never need the angle.`] }); }],
  [4, (r) => { const t = r.pick([15, 20, 30, 36, 40, 45, 60]), a = r.int(3, 18), c = (2 * t * 2 * a) / 360; if (!Number.isInteger(c)) return null;
    return gr({ q: R`Points ~A~, ~B~ and ~C~ lie on a circle with center ~O~, and ~\overline{AB}~ is a diameter with a length of ${2 * a}. The measure of angle ~BAC~ is ~${t}^\circ~. The length of minor arc ~BC~ is ~c\pi~. What is the value of ~c~?`, a: c, ok: near((2 * t / 360) * 2 * a, c),
      ex: [R`Angle ~BAC~ has its corner **on** the circle, so its arc is twice as big: the central angle ~BOC~ is ~${2 * t}^\circ~.`, R`Radius: ${a}. Circumference: ~${2 * a}\pi~.`, R`Arc: ~\frac{${2 * t}}{360} \cdot ${2 * a}\pi = ${pi(c)}~, so ~c = ${c}~.`] }); }],
],
};

/** What makes the hard version hard, and what to do about it. */
export const CRACK = {
"lin-eq": ["Fractions on both sides are only there to slow you down. Multiply everything by the bottoms once and they're gone."],
"lin-expr": ["Given only a ratio like ~\\frac{x}{y} = \\frac{3}{4}~? Pretend ~x = 3~ and ~y = 4~. It has to work."],
"lin-word": ["Look for “over,” “after the first” and “twice as tall.” Each one changes where a number goes.", "Reread the last sentence before you answer. Hard ones make you find ~x~ and then ask for something else."],
"lin-interpret": ["To read a number in a strange formula, ask what makes the rest of it equal 0.", "A question about a **change** uses only the slope."],
"lin-func": ["Letters in a table, such as ~k~ and ~k + 3~, cancel when you find the slope."],
"lin-graph": ["Moved graph? Ask where the point you want **used to be**, and use the original equation."],
"sys-solve": ["A ~k~ on the right side is just a number with a costume on. Let it be 1, solve, and put it back."],
"sys-word": ["Three unknowns always come with a sentence tying two of them together. Use it first, and two are left."],
"num-sol": ["Infinitely many: the ~x~ parts match **and** the numbers match. No solution: only the ~x~ parts match."],
"lin-ineq": ["Greatest or least possible value? It's always at a corner. Graph both and click it.", "For whole numbers, solve the equation, then think about which way to round."],
"equiv": ["“True for all values of ~x~” means match the terms one at a time. Start with the term that has only one unknown.", "Something squared minus a number squared is still a difference of squares, however long the something is."],
"exponents": ["Different bases? Rewrite them all as powers of the smallest one. Then only the exponents matter."],
"rational": ["Before you believe a solution, make sure it doesn't make a bottom equal 0. The impostor is always in the choices."],
"quad-solve": ["Sum of solutions ~= -\\frac{b}{a}~ and product ~= \\frac{c}{a}~, even when ~a~, ~b~ and ~c~ are full of letters.", "The same chunk twice? Rename it ~u~, solve, then change back."],
"discriminant": ["Get to ~ax^2 + bx + c = 0~ **before** you name ~a~, ~b~ and ~c~.", "For the least or greatest integer, work out the edge as a decimal and step past it."],
"vertex": ["Given the vertex? Write ~a(x - h)^2 + k~ right away. One more point gives you ~a~.", "~a + b + c~ is just ~y~ when ~x = 1~. And ~a - b + c~ is ~y~ when ~x = -1~."],
"quad-word": ["“Maximum” is the vertex. If they give you the vertex and the start, you can write the whole function.", "Price goes up, sales go down: revenue is ~(\\text{price} + x)(\\text{sales} - kx)~. Graph it and click the top."],
"nonlin-sys": ["“Exactly one solution”: set them equal, collect everything on one side, **then** use ~b^2 - 4ac = 0~.", "Squaring gives two answers for ~k~. Check whether they want the greatest, the least or the positive one."],
"rad-abs": ["The same bars on both sides? Combine them like ~3a~ and ~5a~ before you split into two cases.", "~x~ and ~\\sqrt{x}~ together is a quadratic in disguise. Let ~u = \\sqrt{x}~."],
"exp-model": ["“Increases by 5% every…”: find how long it takes the exponent to go up by exactly 1, then change the units.", "Two points? Divide them. The ~a~ disappears and only ~b~ is left."],
"functions": ["If you're given ~f(x - 3)~ and asked for ~f(2)~, make the inside equal 2 first."],
"poly-zeros": ["~p(x + 3)~ slides every zero 3 to the **left**. You don't have to multiply anything out.", "A factor gives you a point: ~x - 2~ is a factor means ~p(2) = 0~."],
"isolate": ["The letter you want is in two places? Gather those terms on one side, factor the letter out, divide.", "Out of time? Make up numbers that fit, and test the choices."],
"ratios": ["Write every number with its units and cancel. If the units come out right, so does the answer."],
"percents": ["Percents with no totals? Invent 1,000 people and count them."],
"pct-change": ["Start with 100. The second percent is taken from the new number, never the original."],
"center-spread": ["Adding a number moves the mean and median but not the spread. Multiplying changes them all."],
"avg-missing": ["If the unknown is **how many**, it shows up in the total and in the count. Write both before you solve."],
"two-way": ["No table? Turn the percents into people and make one.", "Adding things to the bag changes the top and the bottom."],
"scatter": ["Real data is never perfect. Look for “about the same jump” or “about the same multiplier.”"],
"samples": ["Ask two questions. Chosen at random? Then you can talk about the whole group. **Assigned** at random? Then you can say “causes.”"],
"area": ["A border or path adds its width twice, once on each end."],
"volume": ["Lengths scale by ~k~, areas by ~k^2~, volumes by ~k^3~. Get back to ~k~ first, then go where you need to.", "Water rising? The volume dropped in equals the extra slice of water."],
"angles": ["No picture? Draw one. It takes ten seconds and the answer is usually sitting in it."],
"similar": ["Ratio of areas is the scale **squared**. And in a nested triangle, the scale uses the whole side."],
"right-tri": ["Equilateral or isosceles? Drop a height. Now you have two right triangles you already know."],
"trig": ["A trig ratio gives the shape, not the size. Put an ~x~ on each side: ~3x~, ~4x~, ~5x~.", "An altitude to the hypotenuse makes small triangles with the **same angles** as the big one."],
"circle-eq": ["Numbers in front of ~x^2~ and ~y^2~? Divide them out before you complete the square.", "“Touches the axis at one point” means the radius is the distance from the center to that axis."],
"unit-circle": ["Point given as something like ~(-\\sqrt{3}, 1)~? Drop a line to the ~x~-axis. It is always a 30-60-90 or 45-45-90 triangle.", "Letters instead of numbers? Sine is a height. Ask what the new angle does to the height: same, or flipped."],
"tangents": ["Every tangent question is a right triangle in disguise. Draw the radius to the touching point first.", "Need the tangent's equation? Slope of the radius, flip it, change the sign, use the point."],
"arcs": ["Sector and arc are the same **fraction** of the circle. Find the fraction and you can skip the angle.", "Corner on the circle: the arc is twice the angle. Corner at the center: the arc is the angle."],
};
