// More 800-level patterns, added December 30, 2026 so that every type has about four different ones. Most are Algebra and Advanced Math,
// because the College Board's test blueprint gives those two areas about 70% of the questions. All original.
// index.js adds these last. Their order is saved with missed questions: only add at the end of a list.
import { R, mc, gr, fr, poly, sg, co, num, usd, gcd, root } from "../lib.js";

const near = (a, b) => Math.abs(a - b) < 1e-7;
const shift = (n, v = "x") => (n ? `(${v}${sg(n)})` : v);
const sq = (n, v = "x") => (n ? `(${v}${sg(n)})^2` : `${v}^2`);
const PYTH = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];

export const TOP = {
"lin-eq": [
  [4, (r) => { const [a, b] = r.pick([[3, 6], [4, 12], [2, 3], [3, 4], [6, 12], [4, 6]]), p = r.nz(-9, 9), k = r.int(1, 5), g = a * b / gcd(a, b), u = g * k / gcd(g, g / a + g / b), c = u / a + u / b;
    return gr({ q: R`~\frac{x${sg(p)}}{${a}} + \frac{x${sg(p)}}{${b}} = ${c}~. What value of ~x~ is the solution to the given equation?`, a: u - p, ok: Number.isInteger(c) && near(u / a + u / b, c),
      ex: [R`The same piece, ~x${sg(p)}~, shows up twice. Call it ~u~: ~\frac{u}{${a}} + \frac{u}{${b}} = ${c}~.`, R`Multiply by ${g}: ~${co(g / a)}u + ${co(g / b)}u = ${c * g}~, so ~u = ${u}~.`, R`Not done yet. ~x${sg(p)} = ${u}~, so ~x = ${u - p}~. Stopping at ${u} is the trap.`] }); }],
  [4, (r) => { const p = r.int(2, 5), x = r.int(2, 6), q = p + r.int(1, 4), m = x * (q - p) - p; if (m < 1) return null;
    return mc(r, { q: R`~${p}(x + k) = ${q}x - ${co(m)}k~. In the given equation, ~k~ is a nonzero constant. Which expression is equal to ~x~?`, a: R`~${x}k~`, w: [R`~${x + 1}k~`, R`~${fr(m - p, q - p) === "1" ? "" : fr(m - p, q - p)}k~`, R`~${fr(p + m, q + p)}k~`, R`~${x}~`, R`~-${x}k~`], ok: near(p * (x * 3 + 3), q * x * 3 - m * 3),
      ex: ["Treat ~k~ like any other number and get ~x~ alone.", R`~${p}x + ${p}k = ${q}x - ${co(m)}k~. Bring the ~x~'s to one side and the ~k~'s to the other: ~${p + m}k = ${co(q - p)}x~.`, R`~x = ${x}k~. In a hurry? Let ~k = 1~, solve in Desmos, and match.`] }); }],
],
"lin-expr": [
  [4, (r) => { const a = r.int(2, 7), b = r.int(1, 9), c = r.int(3, 9), q = r.int(2, 6), k = r.int(1, 4), p = r.int(2, 11), m = q * k; if (gcd(p, q) > 1 || gcd(a, b) > 1 || c === q) return null;
    return gr({ q: R`If ~\frac{${a}x + ${b}}{${c}} = \frac{${p}}{${q}}~, what is the value of ~${a * m}x + ${b * m}~?`, a: c * p * k, ok: near(m * (c * p / q), c * p * k),
      ex: [R`Look before you solve: ~${a * m}x + ${b * m} = ${m}(${a}x + ${b})~. You only need ~${a}x + ${b}~.`, R`~${a}x + ${b} = \frac{${p} \cdot ${c}}{${q}} = ${fr(p * c, q)}~.`, R`Times ${m}: ~${c * p * k}~. You never needed ~x~ at all.`] }); }],
],
"lin-word": [
  [4, (r) => { const late = r.int(1, 3), v1 = 5 * r.int(6, 11), t = r.int(2, 6), v2 = v1 * (t + late) / t; if (!Number.isInteger(v2) || v2 > 85) return null;
    return gr({ q: `A truck leaves a warehouse and drives at a constant speed of ${v1} miles per hour. A car leaves the same warehouse ${late} ${late === 1 ? "hour" : "hours"} later and follows the same road at a constant speed of ${v2} miles per hour. How many hours after the **car** leaves does it catch up to the truck?`, a: t, ok: near(v2 * t, v1 * (t + late)),
      ex: ["“Catches up” means the two **distances** are equal.", R`Let ~t~ be the car's time. The truck has been driving longer: ~t + ${late}~ hours.`, R`~${v2}t = ${v1}(t + ${late})~, so ~${v2 - v1}t = ${v1 * late}~ and ~t = ${t}~.`, `${t + late} is the truck's time. They asked about the car.`] }); }],
  [4, (r) => { const a = r.int(4, 9), b = r.int(2, 6), t1 = r.int(2, 6), t2 = r.int(3, 10); if (a === b) return null; const V = (a + b) * t1 + b * t2;
    return gr({ q: `Two hoses fill an empty pool that holds ${num(V * 100)} gallons. Hose A adds ${a * 100} gallons per hour, and hose B adds ${b * 100} gallons per hour. Both hoses run for ${t1} hours, and then hose A is shut off. How many hours in all does it take to fill the pool?`, a: t1 + t2, ok: near(a * t1 + b * (t1 + t2), V),
      ex: [`Together they add ${(a + b) * 100} gallons an hour. In ${t1} hours that's ${num((a + b) * t1 * 100)} gallons.`, `Left to fill: ${num(V * 100)} − ${num((a + b) * t1 * 100)} = ${num(b * t2 * 100)} gallons, with hose B alone. That takes ${t2} hours.`, `**In all:** ${t1} + ${t2} = ${t1 + t2}. The trap is answering ${t2}.`] }); }],
],
"lin-interpret": [
  [4, (r) => { const a = r.pick([4, 5, 6, 8]), b = r.pick([9, 10, 12, 15]), n = r.int(5, 12), c = a * b * n / gcd(a, b), A = `The number of adult tickets sold if no child tickets were sold`;
    return mc(r, { q: R`The equation ~${a}x + ${b}y = ${num(c).replace(/,/g, "{,}")}~ gives the relationship between the number of child tickets, ~x~, and the number of adult tickets, ~y~, that a theater sold for a total of ${usd(c)}. What is the best interpretation of ~\frac{${num(c).replace(/,/g, "{,}")}}{${b}}~ in this context?`, a: A, w: ["The number of child tickets sold if no adult tickets were sold", "The price, in dollars, of one adult ticket", "The total number of tickets sold", "The amount, in dollars, taken in from adult tickets"], ok: Number.isInteger(c / b),
      ex: [R`Dividing the total by ${b} is what's left when ~x = 0~: ~${b}y = ${c}~.`, R`So ~\frac{${c}}{${b}} = ${c / b}~ is a value of ~y~: **adult tickets**, when there are zero child tickets.`, "On a graph, that's the ~y~-intercept."] }); }],
],
"lin-func": [
  [4, (r) => { const m = r.nz(-6, 6), h = r.int(2, 5), a = r.int(-4, 4), fa = r.nz(-12, 15), z = a + r.int(6, 12);
    return gr({ q: R`For the linear function ~f~, ~f(x + ${h}) = f(x)${sg(m * h)}~ for all values of ~x~, and ~f(${a}) = ${fa}~. What is the value of ~f(${z})~?`, a: fa + m * (z - a), ok: near(((fa + m * (a + h - a)) - fa) / h, m),
      ex: [`Translate: every time ~x~ goes up by ${h}, the output changes by ${m * h}.`, R`So the slope is ~\frac{${m * h}}{${h}} = ${m}~.`, R`From ${a} to ${z} is ${z - a} steps: ~${fa} + ${z - a}(${m}) = ${fa + m * (z - a)}~.`] }); }],
],
"lin-graph": [
  [4, (r) => { const a = r.int(1, 6), b = r.int(1, 6), k = r.int(1, 5); if (gcd(a, b) > 1 || a === b) return null; const c = a * b * k, area = [c * c, 2 * a * b]; if (area[0] % area[1]) return null; const A = area[0] / area[1];
    return gr({ q: R`In the ~xy~-plane, the line ~${co(a)}x + ${co(b)}y = c~, where ~c~ is a **positive** constant, forms a triangle with the ~x~-axis and the ~y~-axis. The area of the triangle is ${A}. What is the value of ~c~?`, a: c, ok: near((c / a) * (c / b) / 2, A),
      ex: [R`The sides of the triangle are the intercepts: ~\frac{c}{${a}}~ on the ~x~-axis and ~\frac{c}{${b}}~ on the ~y~-axis.`, R`Area: ~\frac{1}{2} \cdot \frac{c}{${a}} \cdot \frac{c}{${b}} = ${A}~.`, R`~c^2 = ${2 * a * b * A}~, so ~c = ${c}~.`] }); }],
  [4, (r) => { const m = r.int(2, 6), k = r.nz(-6, 9), a = r.nz(-6, 6), b = k * (1 + m) - m * a; if (k === a || Math.abs(b) > 40) return null;
    return gr({ q: R`In the ~xy~-plane, a line with a slope of ${m} passes through the points ~(${a}, k)~ and ~(k, ${b})~, where ~k~ is a constant. What is the value of ~k~?`, a: k, ok: near((b - k) / (k - a), m),
      ex: ["Just use the slope formula and let the letter ride along.", R`~\frac{${b} - k}{k${sg(-a)}} = ${m}~, so ~${b} - k = ${m}k${sg(-m * a)}~.`, R`~${1 + m}k = ${b + m * a}~, so ~k = ${k}~. Desmos will solve it too: put ~x~ where ~k~ is.`] }); }],
],
"sys-solve": [
  [4, (r) => { const p = r.nz(-6, 7), q = r.nz(-6, 7), a = r.nz(-6, 6), b = r.nz(-6, 6), c1 = a * p + b * q, c2 = a * p - b * q; if (!c1 || !c2 || Math.abs(p) === 1 && Math.abs(q) === 1) return null;
    return gr({ q: R`~ax + by = ${c1}~ and ~ax - by = ${c2}~. In the given system of equations, ~a~ and ~b~ are constants. The solution to the system is ~(${p}, ${q})~. What is the value of ~a + b~?`, a: a + b, ok: near((c1 + c2) / (2 * p) + (c1 - c2) / (2 * q), a + b),
      ex: [R`You know ~x~ and ~y~, so ~a~ and ~b~ are the unknowns. Add the equations: ~2ax = ${c1 + c2}~.`, R`~x = ${p}~, so ~${2 * p}a = ${c1 + c2}~ and ~a = ${a}~.`, R`Subtract them: ~2by = ${c1 - c2}~, and ~y = ${q}~, so ~b = ${b}~.`, R`~a + b = ${a + b}~.`] }); }],
  [4, (r) => { const x = r.nz(-6, 8), y = r.nz(-6, 8), a = r.int(3, 8), b = r.int(1, 6), c = r.int(1, 6), d = r.int(3, 8), m = r.int(2, 4); if (a + c === b + d || a * d === b * c) return null; const e1 = a * x + b * y, e2 = c * x + d * y;
    return gr({ q: R`~${co(a)}x + ${co(b)}y = ${e1}~ and ~${co(c)}x + ${co(d)}y = ${e2}~. The solution to the given system of equations is ~(x, y)~. What is the value of ~${m * (a + c)}x + ${m * (b + d)}y~?`, a: m * (e1 + e2), ok: near(m * (a + c) * x + m * (b + d) * y, m * (e1 + e2)),
      ex: [R`Before solving, try **adding** the equations: ~${a + c}x + ${b + d}y = ${e1 + e2}~.`, R`What they want is exactly ${m} times that.`, R`~${m} \cdot ${e1 + e2} = ${m * (e1 + e2)}~. Ten seconds.`] }); }],
],
"sys-word": [
  [4, (r) => { const s = 10 * r.int(12, 22), w = 10 * r.int(1, 4), k = r.int(1, 6), g = (s - w) * (s + w) / gcd(s - w, s + w), d = g * (g < 400 ? k : 1); if (d > 3000) return null; const t1 = d / (s - w), t2 = d / (s + w); if (t1 === t2 || t1 > 20) return null;
    return gr({ q: `A small plane flies ${num(d)} miles against the wind in ${t1} hours. It flies back the same distance with the wind in ${t2} hours. The speed of the plane in still air and the speed of the wind are constant. What is the speed of the **wind**, in miles per hour?`, a: w, ok: near((s - w) * t1, d) && near((s + w) * t2, d),
      ex: [`Against the wind: ${num(d)} ÷ ${t1} = ${s - w} miles per hour. With it: ${num(d)} ÷ ${t2} = ${s + w}.`, R`Plane minus wind is ${s - w}, and plane plus wind is ${s + w}.`, R`Subtract: ~2w = ${2 * w}~, so the wind is ${w}. (${s} is the plane. That's the trap.)`] }); }],
  [4, (r) => { const T = 1000 * r.int(4, 12), a = r.int(2, 5), b = a + r.int(2, 4), x = 500 * r.int(2, 14); if (x >= T) return null; const I = (x * a + (T - x) * b) / 100;
    return gr({ q: `A total of ${usd(T)} was put into two accounts. One account earned ${a}% simple interest in a year, and the other earned ${b}%. The two accounts earned a total of ${usd(I)} in interest that year. How much money, in dollars, was put into the account that earned ${b}%?`, a: T - x, ok: near(0.01 * a * x + 0.01 * b * (T - x), I),
      ex: [R`Two facts, two equations: ~x + y = ${T}~ and ~${a / 100}x + ${b / 100}y = ${I}~.`, `Type both into Desmos and click the crossing, or pretend all the money earned ${a}%: that's only ${usd(T * a / 100)}.`, `The missing ${usd(I - T * a / 100)} is the extra ${b - a}% on the second account: ${usd(T - x)}.`] }); }],
],
"num-sol": [
  [4, (r) => { const a = r.int(2, 5), b = r.int(2, 7), c = r.int(3, 14), k = r.int(2, 4); if (gcd(a, b) > 1) return null; const t = (A, B, C) => R`~${co(A)}x - ${co(B)}y = ${C}~`;
    return mc(r, { q: R`One of the two equations in a system of linear equations is ~${co(a)}x - ${co(b)}y = ${c}~. The system has **no solution**. Which equation could be the second equation in the system?`, a: t(a * k, b * k, c * k + r.int(1, 5)), w: [t(a * k, b * k, c * k), R`~${co(a * k)}x + ${co(b * k)}y = ${c * k}~`, t(b, a, c + 1)], ok: a !== b,
      ex: ["No solution means parallel: **same slope, different line**.", R`Multiply the first equation by ${k}: ~${a * k}x - ${b * k}y = ${c * k}~. The left sides have to match like this.`, `If the right side is ${c * k} too, it's the same line, with infinitely many solutions. It has to be anything **except** ${c * k}.`] }); }],
],
"lin-ineq": [
  [4, (r) => { const a = r.int(2, 7), b = r.int(1, 6), d = r.int(1, 6), k = r.int(3, 14), extra = r.int(1, a + b - 1), c = a * k + b * (k + d) + extra;
    return gr({ q: R`~${co(a)}x + ${co(b)}y < ${c}~. In the ~xy~-plane, the point ~(k, k + ${d})~ is a solution to the given inequality, where ~k~ is an integer. What is the greatest possible value of ~k~?`, a: k, ok: a * k + b * (k + d) < c && !(a * (k + 1) + b * (k + 1 + d) < c),
      ex: [R`Put the point in: ~${co(a)}k + ${co(b)}(k + ${d}) < ${c}~.`, R`~${a + b}k < ${c - b * d}~, so ~k < ${fr(c - b * d, a + b)}~.`, `The greatest integer **below** that is ${k}.`] }); }],
],
"equiv": [
  [4, (r) => { const a = r.int(2, 5), b = r.int(1, 7), c = r.int(1, a), d = r.int(1, 7); if (a === c || b === d) return null; const A = a * a - c * c, B = 2 * (a * b - c * d) , C = b * b - d * d;
    return gr({ q: R`The expression ~(${a}x + ${b})^2 - (${co(c)}x + ${d})^2~ can be written as ~px^2 + qx + s~, where ~p~, ~q~ and ~s~ are constants. What is the value of ~p + q + s~?`, a: A + B + C, ok: near((a + b) ** 2 - (c + d) ** 2, A + B + C),
      ex: [R`Shortcut: ~p + q + s~ is what you get when ~x = 1~.`, R`~(${a} + ${b})^2 - (${c} + ${d})^2 = ${(a + b) ** 2} - ${(c + d) ** 2} = ${A + B + C}~.`, R`The long way gives ~${poly([A, B, C])}~, and the coefficients add to the same number.`] }); }],
  [4, (r) => { const p = r.int(2, 7), q = r.int(2, 7), m = r.int(2, 5); if (p === q) return null;
    return mc(r, { q: R`Which expression is a factor of ~${co(m)}x^4 - ${m * (p * p + q)}x^2 + ${m * p * p * q}~?`, a: R`~x + ${p}~`, w: [R`~x + ${p * p}~`, R`~x^2 + ${q}~`, R`~x^2 + ${p * p}~`], ok: near(m * p ** 4 - m * (p * p + q) * p * p + m * p * p * q, 0) && p * p !== q,
      ex: [R`Take out ${m}: ~${m}(x^4 - ${p * p + q}x^2 + ${p * p * q})~. It's a quadratic in disguise, with ~x^2~ in place of ~x~.`, R`~${m}(x^2 - ${p * p})(x^2 - ${q})~.`, R`~x^2 - ${p * p}~ still breaks up: ~(x + ${p})(x - ${p})~. So ~x + ${p}~ is a factor.`, "Fast check: a factor ~x + n~ means the graph crosses at ~-n~. Desmos shows it."] }); }],
],
"exponents": [
  [4, (r) => { const s = r.int(3, 12), d = r.int(2, 7);
    return gr({ q: R`If ~\frac{x^{a^2}}{x^{b^2}} = x^{${s * d}}~, where ~x > 1~, and ~a + b = ${s}~, what is the value of ~a - b~?`, a: d, ok: near(((s + d) / 2) ** 2 - ((s - d) / 2) ** 2, s * d),
      ex: [R`Dividing powers subtracts the exponents: ~a^2 - b^2 = ${s * d}~.`, R`That's a difference of squares: ~(a + b)(a - b) = ${s * d}~.`, R`~${s}(a - b) = ${s * d}~, so ~a - b = ${d}~.`] }); }],
  [4, (r) => { const b = r.pick([2, 3, 5]), n = r.pick([3, 4]), k = r.int(1, 3), m = r.int(1, n * 3 - 1); if (m % n === 0 || gcd(m, n) > 1 || b ** (n * k) > 700) return null; const A = b ** (n * k), rt = `\\sqrt[${n}]`, c = b ** k;
    return mc(r, { q: R`Which expression is equivalent to ~${rt}{${A}x^{${m}}}~, where ~x > 0~?`, a: R`~${c}x^{\frac{${m}}{${n}}}~`, w: [R`~${c}x^{\frac{${n}}{${m}}}~`, R`~${A}x^{\frac{${m}}{${n}}}~`, R`~${fr(A, n)}x^{\frac{${m}}{${n}}}~`, R`~${c}x^{${m * n}}~`], ok: near((A * 2 ** m) ** (1 / n), c * 2 ** (m / n)),
      ex: [R`A root is a fraction power, and it goes on **both** parts: ~${A}^{\frac{1}{${n}}} \cdot x^{\frac{${m}}{${n}}}~.`, R`~${c}^{${n}} = ${A}~, so the number part is ${c}.`, "Power over root: the power is on top, the root goes underneath, like the roots of a tree."] }); }],
],
"rational": [
  [4, (r) => { const a = r.int(1, 6), b = a + r.int(1, 6), P = R`${shift(a)}${shift(b)}`, Q = `2x + ${a + b}`;
    return mc(r, { q: R`If ~x > 0~, which expression is equivalent to ~\frac{1}{\frac{1}{x + ${a}} + \frac{1}{x + ${b}}}~?`, a: R`~\frac{${P}}{${Q}}~`, w: [R`~\frac{${Q}}{${P}}~`, `~${Q}~`, R`~\frac{2}{${Q}}~`], ok: near(1 / (1 / (1 + a) + 1 / (1 + b)), (1 + a) * (1 + b) / (2 + a + b)),
      ex: [R`Fix the bottom first: ~\frac{1}{x + ${a}} + \frac{1}{x + ${b}} = \frac{(x + ${b}) + (x + ${a})}{${P}} = \frac{${Q}}{${P}}~.`, "One over a fraction flips it.", R`Flipped: ~\frac{${P}}{${Q}}~. No time? Let ~x = 1~ and see which choice matches.`] }); }],
  [4, (r) => { const a = r.int(2, 12);
    return gr({ q: R`~\frac{x^2 - ${a * a}}{x - ${a}} = k~. In the given equation, ~k~ is a constant. If the equation has **no solution**, what is the value of ~k~?`, a: 2 * a, ok: near(2 * a - a, a),
      ex: [R`Factor and cancel: ~\frac{(x + ${a})(x - ${a})}{x - ${a}} = x + ${a}~, as long as ~x \neq ${a}~.`, R`So ~x + ${a} = k~, which gives ~x = k - ${a}~. That always works, unless it lands on the one number that isn't allowed.`, R`~k - ${a} = ${a}~, so ~k = ${2 * a}~.`] }); }],
],
"quad-solve": [
  [4, (r) => { const a = r.int(2, 5), b = r.nz(-9, 9), c = -r.int(1, 7), D = b * b - 4 * a * c, s = Math.sqrt(D); if (Number.isInteger(s) || root(D).indexOf("\\sqrt") > 0) return null;
    return gr({ q: R`~${poly([a, b, c])} = 0~. The solutions to the given equation can be written as ~x = \frac{${-b} \pm \sqrt{k}}{${2 * a}}~, where ~k~ is a constant. What is the value of ~k~?`, a: D, ok: near(a * ((-b + s) / (2 * a)) ** 2 + b * ((-b + s) / (2 * a)) + c, 0),
      ex: [R`The form matches the quadratic formula, so ~k~ is the part under the root: ~b^2 - 4ac~.`, R`~a = ${a}~, ~b = ${b}~, ~c = ${c}~. Keep the signs.`, R`~(${b})^2 - 4(${a})(${c}) = ${b * b} + ${-4 * a * c} = ${D}~.`] }); }],
  [4, (r) => { const n = r.int(2, 5), p = r.int(1, 8);
    return gr({ q: R`~x^2 - ${(n + 1) * p}x + c = 0~. In the given equation, ~c~ is a constant. One solution to the equation is ${n} times the other solution. What is the value of ~c~?`, a: n * p * p, ok: near(p * p - (n + 1) * p * p + n * p * p, 0),
      ex: [R`For ~x^2 + bx + c = 0~, the solutions **add** to ~-b~ and **multiply** to ~c~.`, R`Call them ~p~ and ~${n}p~. They add to ~${n + 1}p = ${(n + 1) * p}~, so ~p = ${p}~.`, R`The solutions are ${p} and ${n * p}, and ~c = ${p} \cdot ${n * p} = ${n * p * p}~.`] }); }],
],
"discriminant": [
  [4, (r) => { const a = r.int(1, 4), m = r.nz(-6, 6), b = r.nz(-8, 8), c = r.int(1, 12), d = b - m, v = c - d * d / (4 * a); if (!d) return null; const k = Math.ceil(v) - 1;
    return gr({ q: R`In the ~xy~-plane, the line ~y = ${co(m)}x + k~, where ~k~ is an integer constant, does **not** intersect the graph of ~y = ${poly([a, b, c])}~. What is the greatest possible value of ~k~?`, a: k, ok: d * d - 4 * a * (c - k) < 0 && d * d - 4 * a * (c - k - 1) >= 0,
      ex: [R`Set them equal and move everything over: ~${poly([a, d, 0])} + (${c} - k) = 0~.`, R`Never meeting means no real solution: ~${d * d} - ${4 * a}(${c} - k) < 0~.`, R`~k < ${fr(4 * a * c - d * d, 4 * a)}~, so the greatest integer is ${k}.`, "Or graph both in Desmos with a slider for ~k~ and watch the line fall off the curve."] }); }],
],
"vertex": [
  [4, (r) => { const p = r.int(-7, 3), w = 2 * r.int(1, 4), q = p + w, a = r.int(1, 4), min = -a * (w / 2) ** 2, h = (p + q) / 2; if (!p || !q) return null;
    return gr({ q: R`In the ~xy~-plane, the graph of the quadratic function ~f~ crosses the ~x~-axis at ~(${p}, 0)~ and ~(${q}, 0)~. The minimum value of ~f(x)~ is ${min}. What is the value of ~f(0)~?`, a: a * p * q, ok: near(a * (h - p) * (h - q), min),
      ex: [R`From the crossings: ~f(x) = a${shift(-p)}${shift(-q)}~.`, R`The minimum sits halfway between them, at ~x = ${h}~: ~a(${h - p})(${h - q}) = ${min}~, so ~a = ${a}~.`, R`~f(0) = ${a}(${-p})(${-q}) = ${a * p * q}~.`] }); }],
  [4, (r) => { const h = r.pick([-6, -5, -4, 3, 4, 5, 6, 7]), k = -r.int(8, 20), up = r.int(1, 4);
    return mc(r, { q: R`In the ~xy~-plane, a parabola has its vertex at ~(${h}, ${k})~ and intersects the ~x~-axis at two points. The equation of the parabola is ~y = ax^2 + bx + c~, where ~a~, ~b~ and ~c~ are constants. Which of the following could be the value of ~a + b + c~?`, a: k + up, w: [k, k - r.int(1, 3), k - r.int(4, 7)], ok: h !== 1 && up / (1 - h) ** 2 > 0,
      ex: [R`~a + b + c~ is just ~y~ when ~x = 1~.`, R`The vertex is **below** the ~x~-axis and the graph crosses it twice, so the parabola opens **up**. The vertex is the lowest point.`, R`~x = 1~ isn't the vertex, so ~y~ there must be **greater** than ${k}. Only ${k + up} is.`] }); }],
],
"quad-word": [
  [4, (r) => { const t1 = r.int(1, 3), w = r.int(1, 4), t2 = t1 + w, H = 16 * t1 * t2, v = 16 * (t1 + t2);
    return gr({ q: R`The function ~h(t) = -16t^2 + ${v}t~ gives the height, in feet, of a ball above the ground ~t~ seconds after it is launched from the ground. For how many seconds is the ball at a height of **at least** ${H} feet?`, a: w, ok: near(-16 * t1 * t1 + v * t1, H) && near(-16 * t2 * t2 + v * t2, H),
      ex: [R`Find when it's exactly at ${H}: ~-16t^2 + ${v}t = ${H}~.`, R`Divide by ~-16~: ~t^2 - ${t1 + t2}t + ${t1 * t2} = 0~, so ~t = ${t1}~ (going up) and ~t = ${t2}~ (coming down).`, `It's above ${H} feet between those times: ${t2} − ${t1} = ${w}. Graph it with the line y = ${H} and you can see it.`] }); }],
  [4, (r) => { const n = 4 * r.int(5, 20);
    return gr({ q: `A farmer has ${n} meters of fencing to build a rectangular pen against a long, straight barn wall. The side along the wall needs no fence. What is the greatest possible area, in square meters, of the pen?`, a: n * n / 8, ok: near((n / 4) * (n - 2 * (n / 4)), n * n / 8) && (n / 4 + 1) * (n - 2 * (n / 4 + 1)) < n * n / 8,
      ex: [R`Let the two sides that leave the wall be ~x~. The third side gets what's left: ~${n} - 2x~.`, R`Area: ~x(${n} - 2x)~. It's zero at ~x = 0~ and ~x = ${n / 2}~, so the peak is halfway, at ~x = ${n / 4}~.`, R`~${n / 4} \cdot ${n / 2} = ${n * n / 8}~. A square is **not** best here, because the wall does some of the work.`] }); }],
],
"nonlin-sys": [
  [4, (r) => { const b = r.nz(-9, 9), c = r.nz(-9, 9), m = r.nz(-6, 6), x1 = r.int(-6, 5), x2 = -(b - m) - x1, d = c - x1 * x2; if (x1 === x2 || b === m || !d || Math.abs(d) > 40) return null;
    return gr({ q: R`~y = ${poly([1, b, c])}~ and ~y = ${co(m)}x${sg(d)}~. The graphs of the given equations intersect at the points ~(x_1, y_1)~ and ~(x_2, y_2)~ in the ~xy~-plane. What is the value of ~x_1 + x_2~?`, a: m - b, ok: near(x1 * x1 + b * x1 + c, m * x1 + d) && near(x2 * x2 + b * x2 + c, m * x2 + d),
      ex: [R`Set them equal: ~${poly([1, b - m, c - d])} = 0~.`, R`The solutions of ~x^2 + bx + c = 0~ add to ~-b~: ~x_1 + x_2 = ${m - b}~. No solving needed.`, "Or click both crossings in Desmos and add the ~x~'s."] }); }],
  [4, (r) => { const h = r.nz(-6, 6), v = r.nz(-9, 9), a = r.int(1, 3), half = r.int(1, 5);
    return gr({ q: R`In the ~xy~-plane, the graph of ~y = ${co(a)}${sq(-h)}${sg(v)}~ intersects the line ~y = k~ at two points that are ${2 * half} units apart, where ~k~ is a constant. What is the value of ~k~?`, a: a * half * half + v, ok: near(a * ((h + half) - h) ** 2 + v, a * half * half + v),
      ex: [R`A parabola is the same on both sides of its vertex, which is at ~x = ${h}~.`, `Points ${2 * half} apart are each ${half} away from the middle.`, R`At ~x = ${h + half}~: ~k = ${co(a)}(${half})^2${sg(v)} = ${a * half * half + v}~.`] }); }],
],
"rad-abs": [
  [4, (r) => { const m = r.int(2, 5), b = r.nz(-9, 9), top = r.int(6, 20), half = r.int(1, 6), k = top - m * half;
    return gr({ q: R`~${top} - ${m}|x${sg(b)}| = k~. In the given equation, ~k~ is a constant. The equation has two solutions, and the greater solution is ${2 * half} more than the lesser solution. What is the value of ~k~?`, a: k, ok: near(top - m * Math.abs(-b + half + b), k),
      ex: [`Absolute value measures distance from the middle, ~x = ${-b}~. Two solutions ${2 * half} apart are each ${half} from the middle.`, R`So ~|x${sg(b)}| = ${half}~.`, R`~k = ${top} - ${m}(${half}) = ${k}~.`] }); }],
  [4, (r) => { const x = r.int(2, 9), c = r.int(1, x), s = x - c, e = r.int(2, 6), n = s * s - e * x; const o = 2 * c + e - x; if (s < 1 || !n || o === x || o < -20) return null; // (x-c)^2 = ex + n has the other root 2c+e-x
    if (o - c >= 0) return null;
    return gr({ q: R`~\sqrt{${poly([e, n])}} = x - ${c}~. What value of ~x~ is the solution to the given equation?`, a: x, ok: near(Math.sqrt(e * x + n), x - c) && near((o - c) ** 2, e * o + n),
      ex: [R`Square both sides: ~${poly([e, n])} = x^2 - ${2 * c}x + ${c * c}~, so ~${poly([1, -2 * c - e, c * c - n])} = 0~.`, R`That gives ~x = ${x}~ and ~x = ${o}~. **Check both.** Squaring can invent a fake answer.`, R`At ~x = ${o}~ the right side is ~${o - c}~, and a square root is never negative. Fake. The answer is ${x}.`] }); }],
],
"exp-model": [
  [4, (r) => { const b = r.pick([2, 3, 4, 5]), p = r.int(2, 3), q = p === 2 ? r.pick([1, 3, 4]) : r.pick([1, 2, 4]); if (b ** q > 700) return null;
    return gr({ q: R`For the exponential function ~f~, ~f(x + ${p}) = ${b ** p} \cdot f(x)~ for all values of ~x~, and ~f(x + ${q}) = k \cdot f(x)~, where ~k~ is a constant. What is the value of ~k~?`, a: b ** q, ok: near((b ** p) ** (q / p), b ** q),
      ex: [`Moving ${p} to the right multiplies the output by ${b ** p}.`, R`So one step multiplies by ~b~, where ~b^${p} = ${b ** p}~. That's ~b = ${b}~.`, R`${q === 1 ? "One step" : `${q} steps`}: ~${b}^{${q}} = ${b ** q}~.`] }); }],
  [4, (r) => { const P = 100 * r.int(3, 40), g = r.pick([[2, "doubles"], [3, "triples"]]), y = r.pick([2, 4, 5, 8, 10]), f = (e) => R`~P(m) = ${num(P).replace(/,/g, "{,}")}(${g[0]})^{${e}}~`;
    return mc(r, { q: `The number of fish in a lake ${g[1]} every ${y} **years**. There are ${num(P)} fish in the lake now. Which function gives the number of fish ~m~ **months** from now?`, a: f(R`\frac{m}{${12 * y}}`), w: [f(R`\frac{m}{${y}}`), f(R`\frac{12m}{${y}}`), f(`${12 * y}m`)], ok: near(P * g[0] ** ((12 * y) / (12 * y)), P * g[0]),
      ex: [`The exponent counts how many times it ${g[1]}. It should equal 1 when ${y} years, which is ${12 * y} months, have gone by.`, R`~\frac{m}{${12 * y}}~ is 1 when ~m = ${12 * y}~.`, `Test it: put in ${12 * y} for ~m~ and you should get ${num(P * g[0])}.`] }); }],
],
"functions": [
  [4, (r) => { const m = r.int(2, 5), b = r.nz(-9, 9), k = r.nz(-5, 6), v = m * (m * k + b) + b;
    return gr({ q: R`The function ~f~ is defined by ~f(x) = ${poly([m, b])}~. If ~f(f(a)) = ${v}~, what is the value of ~a~?`, a: k, ok: near(m * (m * k + b) + b, v),
      ex: ["Peel it from the outside. First: ~f~ of **what** gives " + v + "?", R`~${poly([m, b])} = ${v}~ gives ~${(v - b) / m}~. So ~f(a) = ${(v - b) / m}~.`, R`Again: ~${m}a${sg(b)} = ${(v - b) / m}~, so ~a = ${k}~.`] }); }],
  [4, (r) => { const m = r.nz(-4, 5), b = r.nz(-12, 12), s = r.int(1, 4), xs = [1, 2, 3, 4, 5, 6].map((d) => d - s).filter((x) => (m * x + b) % (x + s) === 0 && x !== 0); if (xs.length < 3 || b === m * s) return null; const rows = xs.slice(0, 3).map((x) => [`~${x}~`, `~${(m * x + b) / (x + s)}~`]);
    return gr({ q: R`The table shows three values of ~x~ and their corresponding values of ~g(x)~, where ~g(x) = \frac{f(x)}{x + ${s}}~ and ~f~ is a linear function. What is the ~y~-coordinate of the ~y~-intercept of the graph of ~y = f(x)~ in the ~xy~-plane?`, fig: { kind: "table", head: ["~x~", "~g(x)~"], rows }, a: b, ok: xs.slice(0, 3).every((x) => near(((m * x + b) / (x + s)) * (x + s) - m * x, b)),
      ex: [R`The table gives ~g~, but they want ~f~. Undo the division: ~f(x) = g(x) \cdot (x + ${s})~.`, `Points on ~f~: ${xs.slice(0, 3).map((x) => `~(${x}, ${m * x + b})~`).join(", ")}.`, R`The slope is ${m}, so ~f(x) = ${poly([m, b])}~ and the ~y~-intercept is ${b}.`] }); }],
],
"poly-zeros": [
  [4, (r) => { const p = r.int(2, 9), a = r.nz(-9, 9); if (Math.abs(a) === p) return null; const big = Math.max(p, -a);
    return gr({ q: R`~${poly([1, a, -p * p, -a * p * p])} = 0~. What is the **greatest** solution to the given equation?`, a: big, ok: near(big ** 3 + a * big ** 2 - p * p * big - a * p * p, 0),
      ex: [R`Four terms, so group them in pairs: ~x^2(x${sg(a)}) - ${p * p}(x${sg(a)}) = 0~.`, R`~(x${sg(a)})(x^2 - ${p * p}) = (x${sg(a)})(x + ${p})(x - ${p}) = 0~.`, R`Solutions: ~${-a}~, ~${-p}~ and ~${p}~. The greatest is ${big}. Desmos shows all three crossings in five seconds.`] }); }],
],
"isolate": [
  [4, (r) => { const k = r.int(2, 9), [T, L, g] = r.pick([["T", "L", "g"], ["w", "k", "m"], ["v", "P", "d"]]);
    return mc(r, { q: R`The equation ~${T} = ${k}\sqrt{\frac{${L}}{${g}}}~ relates the positive numbers ~${T}~, ~${L}~ and ~${g}~. Which equation correctly expresses ~${g}~ in terms of ~${T}~ and ~${L}~?`, a: R`~${g} = \frac{${k * k}${L}}{${T}^2}~`, w: [R`~${g} = \frac{${k}${L}}{${T}^2}~`, R`~${g} = \frac{${T}^2}{${k * k}${L}}~`, R`~${g} = \frac{${L}}{${k * k}${T}^2}~`], ok: near(k * Math.sqrt(3 / (k * k * 3 / 49)), 7),
      ex: [R`Square both sides, and square the ${k} too: ~${T}^2 = \frac{${k * k}${L}}{${g}}~.`, R`Multiply by ~${g}~: ~${g} \cdot ${T}^2 = ${k * k}${L}~.`, R`Divide by ~${T}^2~: ~${g} = \frac{${k * k}${L}}{${T}^2}~.`] }); }],
],
"ratios": [
  [4, (r) => { const a = r.int(2, 5), b = r.int(2, 6), c = r.int(2, 6), d = r.int(3, 9), k = r.int(1, 4); if (a === b || c === d || gcd(a, b) > 1 || gcd(c, d) > 1) return null; const f = b * c / gcd(b, c), A = a * f / b * k, C = d * f / c * k;
    return gr({ q: `At a camp, the ratio of counselors to teenagers is ${a} to ${b}, and the ratio of teenagers to children is ${c} to ${d}. There are ${A} counselors at the camp. How many children are at the camp?`, a: C, ok: near(A / (f * k), a / b) && near((f * k) / C, c / d),
      ex: ["Teenagers are in both ratios, so they're the bridge.", R`Teenagers: ~${A} \cdot \frac{${b}}{${a}} = ${f * k}~.`, R`Children: ~${f * k} \cdot \frac{${d}}{${c}} = ${C}~.`] }); }],
],
"percents": [
  [4, (r) => { const V = r.int(3, 20) * 10, p = r.pick([10, 15, 20, 25, 30]), q = r.pick([25, 30, 40, 50, 60]), w = V * (1 - p / q); if (q <= p || !Number.isInteger(w) || !Number.isInteger(V * p / 100)) return null;
    return gr({ q: `A tank holds ${V} liters of salt water that is ${p}% salt. Some of the **water** evaporates, and no salt is lost. The salt water that is left is ${q}% salt. How many liters of water evaporated?`, a: w, ok: near(V * p / 100 / (V - w), q / 100),
      ex: [`The salt never changes: ${p}% of ${V} is ${V * p / 100} liters.`, R`After, that same salt is ${q}% of what's left: ~${V * p / 100} = ${q / 100}L~, so ~L = ${V - w}~.`, `Evaporated: ${V} − ${V - w} = ${w}. Find the thing that stays the same and the rest falls over.`] }); }],
],
"pct-change": [
  [4, (r) => { const x = r.pick([10, 20, 30, 40, 50]), P = 100 * r.int(2, 9), F = P * (1 + x / 100) ** 2;
    return gr({ q: `The value of a painting increased by ~x~% one year and then increased by ~x~% again the next year. Over the two years, the value went from ${usd(P)} to ${usd(F)}. What is the value of ~x~?`, a: x, ok: near(P * (1 + x / 100) * (1 + x / 100), F),
      ex: [R`Two raises of the same size multiply: ~${P} \cdot m^2 = ${+F.toFixed(4)}~.`, R`~m^2 = ${num(F / P)}~, so ~m = ${1 + x / 100}~, which is a raise of ${x}%.`, `Cutting the total change in half (${num((F / P - 1) * 50)}) is the trap.`] }); }],
],
"center-spread": [
  [4, (r) => { const a = r.int(2, 6), b = r.int(2, 6), c = r.int(2, 6), d = r.int(1, 5), low = a + b, n = low - c - d; if (n < 2 || n > 12) return null; const v = r.int(1, 4);
    return gr({ q: `The table shows how many players scored each number of goals, where ~n~ is a constant. The median number of goals is **greater than** ${v + 1}. What is the least possible value of ~n~?`, fig: { kind: "table", head: ["Goals", "Players"], rows: [[v, a], [v + 1, b], [v + 2, "~n~"], [v + 3, c], [v + 4, d]].map((x) => x.map(String)) }, a: n, ok: (() => { const med = (k) => { const l = [a, b, k, c, d].flatMap((m, i) => Array(m).fill(v + i)), h = l.length; return h % 2 ? l[(h - 1) / 2] : (l[h / 2 - 1] + l[h / 2]) / 2; }; return med(n) > v + 1 && med(n - 1) <= v + 1; })(),
      ex: [`Low side: ${a} + ${b} = ${low} players scored ${v + 1} or less. High side: ~n~ + ${c + d}.`, `For the middle to sit above ${v + 1}, the high side has to be at least as big as the low side.`, `At a tie, the middle is between ${v + 1} and ${v + 2}, which still counts as greater.`, R`~n + ${c + d} \geq ${low}~, so ~n \geq ${low - c - d}~.`] }); }],
],
"avg-missing": [
  [4, (r) => { const m1 = r.int(60, 80), m2 = m1 + r.int(4, 15), n1 = r.int(8, 30), n2 = r.int(8, 30), M = (m1 * n1 + m2 * n2) / (n1 + n2); if (!Number.isInteger(M) || n1 === n2) return null;
    return gr({ q: `In a science class, the mean score of the ${n1} students in the morning group was ${m1}. The mean score of the students in the afternoon group was ${m2}. The mean score of all the students in both groups was ${M}. How many students are in the afternoon group?`, a: n2, ok: near(m1 * n1 + m2 * n2, M * (n1 + n2)),
      ex: ["You can't average the averages. Turn every mean into a **total**.", R`~${m1}(${n1}) + ${m2}n = ${M}(${n1} + n)~.`, R`~${m2 - M}n = ${(M - m1) * n1}~, so ~n = ${n2}~.`] }); }],
],
"two-way": [
  [4, (r) => { const a = r.int(4, 20), b = r.int(6, 30), c = r.int(4, 20), g = gcd(a, a + b), n = a / g, d = (a + b) / g; if (d > 9 || d < 3) return null;
    return gr({ q: R`The table shows the number of students in two grades who play or don't play an instrument, where ~k~ is a constant. If a student who does **not** play an instrument is selected at random, the probability that the student is in grade 9 is ~\frac{${n}}{${d}}~. What is the value of ~k~?`, fig: { kind: "table", head: ["", "Plays", "Doesn't play"], rows: [["Grade 9", String(c), String(a)], ["Grade 10", String(c + r.int(1, 9)), "~k~"]] }, a: b, ok: near(a / (a + b), n / d),
      ex: ["“If a student who does **not** play…” Only the last column counts. Cover the rest with your hand.", R`~\frac{${a}}{${a} + k} = \frac{${n}}{${d}}~.`, R`~${n}(${a} + k) = ${a * d}~, so ~${a} + k = ${a + b}~ and ~k = ${b}~.`] }); }],
],
"scatter": [
  [4, (r) => { const s = r.pick([10, 20, 40, 50]), add = s * r.pick([5, 6, 8, 10, 12]), start = s * r.int(1, 2); let t = 0; while (start * 2 ** t <= start + add * t || t === 0) { t++; if (t > 12) return null; } if (t < 3 || start * 2 >= start + add) return null;
    return gr({ q: `Two channels each have ${start} subscribers today. Channel A gains ${add} subscribers every month. The number of subscribers of channel B doubles every month. After how many **whole** months will channel B have more subscribers than channel A for the first time?`, a: t, ok: start * 2 ** t > start + add * t && start * 2 ** (t - 1) <= start + add * (t - 1),
      ex: ["Adding the same amount is linear. Multiplying by the same amount is exponential, and it always wins in the end.", R`A: ~${start} + ${add}t~. B: ~${start} \cdot 2^t~.`, `Make a table. After ${t - 1} months: A has ${num(start + add * (t - 1))}, B has ${num(start * 2 ** (t - 1))}. After ${t}: A has ${num(start + add * t)}, B has ${num(start * 2 ** t)}.`] }); }],
],
"area": [
  [4, (r) => { const s = 2 * r.int(1, 10);
    return gr({ q: R`A regular hexagon has a perimeter of ${6 * s} centimeters. The area of the hexagon is ~k\sqrt{3}~ square centimeters, where ~k~ is a constant. What is the value of ~k~?`, a: 3 * s * s / 2, ok: near(3 * s * s / 2 * Math.sqrt(3), 6 * (Math.sqrt(3) / 4) * s * s),
      ex: [`Each side is ${s}. Draw lines from the center to the corners and the hexagon becomes **6 equilateral triangles**.`, R`Each triangle has a base of ${s} and a height of ~${s / 2 === 1 ? "" : s / 2}\sqrt{3}~, so an area of ~${s * s / 4 === 1 ? "" : s * s / 4}\sqrt{3}~.`, R`Six of them: ~${3 * s * s / 2}\sqrt{3}~.`] }); }],
],
"volume": [
  [4, (r) => { const n = r.pick([2, 3]), v = r.int(2, 9), V = v * n ** 3;
    return gr({ q: `A paper cup in the shape of a right circular cone, with its point at the bottom, holds ${V} cubic inches when it is full. Water is poured in until it reaches ${n === 2 ? "one-half" : "one-third"} of the height of the cup. How many cubic inches of water are in the cup?`, a: v, ok: near(V * (1 / n) ** 3, v),
      ex: [`The water is a smaller cone with the **same shape**. Its height is ${n === 2 ? "half" : "a third"}, so its radius is too.`, R`Lengths times ~\frac{1}{${n}}~ means volume times ~\frac{1}{${n}^3} = \frac{1}{${n ** 3}}~.`, `${V} ÷ ${n ** 3} = ${v}. Dividing by ${n} is the trap: most of the cup is up top.`] }); }],
],
"angles": [
  [4, (r) => { const c = 2 * r.int(25, 44);
    return gr({ q: R`In triangle ~ABC~, point ~D~ lies on ~\overline{BC}~ so that ~AD = BD~ and ~AD = AC~. The measure of angle ~C~ is ~${c}^\circ~. What is the measure, in degrees, of angle ~BAC~? (Disregard the degree sign when entering your answer.)`, a: 180 - 1.5 * c, ok: near(180 - c - c / 2, 180 - 1.5 * c) && 180 - 1.5 * c > 180 - 2 * c,
      ex: ["Draw it. Equal sides mean equal angles, twice.", R`~AD = AC~, so angle ~ADC~ is also ~${c}^\circ~.`, R`Angle ~ADC~ is outside triangle ~ABD~, so it equals the two far angles added. Those are equal, since ~AD = BD~: each is ~${c / 2}^\circ~. So angle ~B~ is ~${c / 2}^\circ~.`, R`~180 - ${c} - ${c / 2} = ${180 - 1.5 * c}~.`] }); }],
],
"similar": [
  [4, (r) => { const m = r.int(1, 4), n = r.int(1, 4), k = r.int(1, 5); if (gcd(m, n) > 1) return null; const S = m * m * k, T = (m + n) ** 2 * k;
    return gr({ q: R`In triangle ~ABC~, point ~D~ lies on ~\overline{AB}~ and point ~E~ lies on ~\overline{AC}~, and ~\overline{DE}~ is parallel to ~\overline{BC}~. The ratio of ~AD~ to ~DB~ is ${m} to ${n}. The area of triangle ~ADE~ is ${S}. What is the area of quadrilateral ~DBCE~?`, a: T - S, ok: near(S * ((m + n) / m) ** 2 - S, T - S),
      ex: [R`The small triangle and the big one are similar. Compare **whole** sides: ~AD : AB = ${m} : ${m + n}~, not ~${m} : ${n}~.`, R`Areas go by the square: ~\left(\frac{${m + n}}{${m}}\right)^2 = \frac{${(m + n) ** 2}}{${m * m}}~. The big triangle's area is ${T}.`, `Take the small one away: ${T} − ${S} = ${T - S}.`] }); }],
],
"right-tri": [
  [4, (r) => { const [a, b, c, d] = r.pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13]]), k = d < 5 ? r.int(1, 5) : r.int(1, 2);
    return gr({ q: `A box in the shape of a rectangular prism has edges of length ${a * k} inches, ${b * k} inches and ${c * k} inches. What is the length, in inches, of the longest straight rod that fits inside the box?`, a: d * k, ok: near(Math.sqrt((a * k) ** 2 + (b * k) ** 2 + (c * k) ** 2), d * k),
      ex: ["The longest rod goes from one corner to the opposite corner, through the middle of the box.", R`It's the Pythagorean theorem with a third piece: ~\sqrt{${a * k}^2 + ${b * k}^2 + ${c * k}^2}~.`, R`~\sqrt{${(d * k) ** 2}} = ${d * k}~.`] }); }],
],
"trig": [
  [4, (r) => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [4, 3, 5], [12, 5, 13]]), k = r.int(2, 6);
    return gr({ q: R`In triangle ~ABC~, angle ~C~ is a right angle and ~\cos B = \frac{${a}}{${c}}~. The perimeter of the triangle is ${(a + b + c) * k}. What is the length of ~\overline{AC}~?`, a: b * k, ok: near((a * k) / (c * k), a / c) && a * a + b * b === c * c,
      ex: [R`~\cos B~ is adjacent over hypotenuse, so ~BC : AB = ${a} : ${c}~. The third side of that family is ${b}.`, R`The sides are ~${a}k~, ~${b}k~ and ~${c}k~, and they add to ~${a + b + c}k = ${(a + b + c) * k}~. So ~k = ${k}~.`, R`~AC~ is **across** from ~B~: ~${b} \cdot ${k} = ${b * k}~.`] }); }],
],
"circle-eq": [
  [4, (r) => { const [a, b, c] = r.pick(PYTH), h = r.pick([-a, a]), k = r.nz(-7, 7);
    return gr({ q: R`In the ~xy~-plane, the graph of ~${sq(-h)} + ${sq(-k, "y")} = ${c * c}~ is a circle that crosses the ~y~-axis at two points. What is the distance between the two points?`, a: 2 * b, ok: near(h * h + b * b, c * c),
      ex: [R`On the ~y~-axis, ~x = 0~: ~${a * a} + ${sq(-k, "y")} = ${c * c}~.`, R`~${sq(-k, "y")} = ${b * b}~, so ~y~ is ${b} above or ${b} below ${k}.`, `The two points are ${b} + ${b} = ${2 * b} apart.`] }); }],
],
"arcs": [
  [4, (r) => { const n = 3 * r.int(1, 8);
    return gr({ q: R`Points ~A~ and ~B~ lie on a circle with center ~O~ and a radius of ${n}. The length of chord ~\overline{AB}~ is also ${n}. The length of minor arc ~AB~ is ~k\pi~, where ~k~ is a constant. What is the value of ~k~?`, a: n / 3, ok: near((60 / 360) * 2 * n, n / 3),
      ex: [R`~OA~, ~OB~ and ~AB~ are all ${n}, so triangle ~OAB~ is **equilateral** and the central angle is ~60^\circ~.`, R`~60^\circ~ is one-sixth of the circle.`, R`~\frac{1}{6} \cdot 2\pi(${n}) = ${n / 3 === 1 ? "" : n / 3}\pi~.`] }); }],
],
};
