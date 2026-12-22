import { R, mc, gr, fr, poly, sg, co, num, usd, gcd, root } from "../lib.js";

const pr = (n) => (n < 0 ? `(${n})` : `${n}`); // a number being plugged in
const fac = (z, v = "x") => (z === 0 ? v : `(${v}${sg(-z)})`); // the factor whose zero is z

export default [
{
  id: "equiv", name: "Equivalent expressions", 
  spot: ["“Which expression is equivalent to…”", "Long expressions with ~x^2~, and choices that all look alike."],
  method: ["**Adding or subtracting:** combine like terms. When subtracting, change the sign of **every** term in the second group.", "**Multiplying:** every term in the first group times every term in the second.", "**Factoring:** take out what the terms share, then look for ~a^2 - b^2 = (a-b)(a+b)~.", "Not sure? Let ~x = 2~. The right choice gives the same number as the original."],
  desmos: { use: "yes", type: ["(2x-3)(x+5)", "2x^2+7x-15"], steps: ["Type the original expression on line 1.", "Type a choice on line 2. If the graphs land exactly on top of each other, they are equivalent.", "Turn line 1 on and off by clicking its colored circle to be sure both are there.", "With two letters, give one of them a number like 2 first."] },
  traps: ["~(x + 5)^2~ is **not** ~x^2 + 25~. There is a middle term: ~x^2 + 10x + 25~.", "Changing only the first sign when subtracting a group."],
  video: "equivalent expressions, factoring and expanding, checking with Desmos",
  T: [
    [1, (r) => { const a = r.int(4, 9), b = r.nz(-8, 8), c = r.nz(-9, 9), d = r.int(1, a - 1), e = r.nz(-8, 8), f = r.nz(-9, 9);
      return mc(r, { q: R`Which expression is equivalent to ~(${poly([a, b, c])}) - (${poly([d, e, f])})~?`, a: `~${poly([a - d, b - e, c - f])}~`, w: [`~${poly([a - d, b + e, c + f])}~`, `~${poly([a - d, b - e, c + f])}~`, `~${poly([a + d, b + e, c + f])}~`, `~${poly([a - d, b + e, c - f])}~`],
        ex: ["Subtracting a group changes every sign in it.", R`~${poly([a, b, c])} ${poly([-d, -e, -f]).replace(/^-/, "- ")}~.`, R`Combine like terms: ~${poly([a - d, b - e, c - f])}~.`] }); }],
    [1, (r) => { const a = r.int(2, 9), k = r.int(2, 9);
      return mc(r, { q: R`Which expression is equivalent to ~${poly([a * a, 0, -k * k])}~?`, a: `~(${co(a)}x - ${k})(${co(a)}x + ${k})~`, w: [`~(${co(a)}x - ${k})^2~`, `~(${co(a * a)}x - ${k})(x + ${k})~`, `~(${co(a)}x - ${k * k})(${co(a)}x + 1)~`],
        ex: [R`Both parts are perfect squares: ~${a * a}x^2 = (${a}x)^2~ and ~${k * k} = ${k}^2~.`, R`Difference of squares: ~a^2 - b^2 = (a - b)(a + b)~.`, R`So it is ~(${a}x - ${k})(${a}x + ${k})~.`] }); }],
    [2, (r) => { const a = r.nz(-7, 7), b = r.int(2, 5), c = r.nz(-8, 8);
      return mc(r, { q: R`Which expression is equivalent to ~(x${sg(a)})(${poly([b, c])})~?`, a: `~${poly([b, c + a * b, a * c])}~`, w: [`~${poly([b, 0, a * c])}~`, `~${poly([b, c - a * b, a * c])}~`, `~${poly([b, c + a, a * c])}~`, `~${poly([b, c + a * b, a + c])}~`, `~${poly([b, a * b, a * c])}~`],
        ex: [R`Multiply each term: ~x \cdot ${b}x = ${b}x^2~, then ~x \cdot ${pr(c)} = ${co(c)}x~, then ~${pr(a)} \cdot ${b}x = ${co(a * b)}x~, then ~${pr(a)} \cdot ${pr(c)} = ${a * c}~.`, R`Combine the ~x~ terms: ~${poly([b, c + a * b, a * c])}~.`] }); }],
    [2, (r) => { const k = r.int(2, 6), a = r.int(2, 5), b = r.not(2, 9, a); if (gcd(a, b) > 1) return null;
      return mc(r, { q: R`Which expression is equivalent to ~${k * a}x^5 + ${k * b}x^3~?`, a: `~${k}x^3(${a}x^2 + ${b})~`, w: [`~${k}x^3(${a}x^2 + ${k * b})~`, `~${k}x^5(${a} + ${b}x^2)~`, `~${k * (a + b)}x^8~`, `~${k}x^3(${a}x^3 + ${b})~`],
        ex: [R`Both terms share ~${k}~ and ~x^3~.`, R`~${k * a}x^5 \div ${k}x^3 = ${a}x^2~ and ~${k * b}x^3 \div ${k}x^3 = ${b}~.`, R`So it is ~${k}x^3(${a}x^2 + ${b})~.`] }); }],
    [2, (r) => { const a = r.int(2, 6), b = r.nz(-7, 7);
      return mc(r, { q: R`Which expression is equivalent to ~(${poly([a, b])})^2~?`, a: `~${poly([a * a, 2 * a * b, b * b])}~`, w: [`~${poly([a * a, 0, b * b])}~`, `~${poly([a * a, a * b, b * b])}~`, `~${poly([a, 2 * a * b, b * b])}~`, `~${poly([a * a, 2 * a * b, -b * b])}~`],
        ex: [R`Squaring means multiplying it by itself: ~(${poly([a, b])})(${poly([a, b])})~.`, R`That gives ~${a * a}x^2 ${sg(a * b)}x ${sg(a * b)}x + ${b * b}~.`, R`~${poly([a * a, 2 * a * b, b * b])}~. The middle term is the one people forget.`] }); }],
    [3, (r) => { const p = r.int(2, 6), q = r.nz(-6, 7), s = r.int(2, 5), t = r.nz(-6, 7);
      return gr({ q: R`The expression ~(${poly([p, q])})(${poly([s, t])})~ is equivalent to ~ax^2 + bx + c~, where ~a~, ~b~ and ~c~ are constants. What is the value of ~b~?`, a: p * t + q * s,
        ex: [R`Only two products give an ~x~ term: ~${p}x \cdot ${pr(t)} = ${co(p * t)}x~ and ~${pr(q)} \cdot ${s}x = ${co(q * s)}x~.`, R`~b = ${p * t}${sg(q * s)} = ${p * t + q * s}~.`] }); }],
  ],
},
{
  id: "exponents", name: "Exponents and radicals", 
  basics: ["An exponent counts how many times you multiply: ~x^3 = x \\cdot x \\cdot x~.", "So ~x^3 \\cdot x^2~ is five ~x~'s multiplied together: ~x^5~. That is why you **add**.", "A fraction exponent is a root: ~x^{1/2} = \\sqrt{x}~ and ~x^{1/3} = \\sqrt[3]{x}~."],
  spot: ["Powers, roots, or fractions up in the exponent.", R`Something like ~\sqrt[3]{x^5}~ and choices with ~x^{5/3}~.`],
  method: [R`Multiply powers: **add** the exponents. ~x^a \cdot x^b = x^{a+b}~`, R`Divide: **subtract**. ~\frac{x^a}{x^b} = x^{a-b}~`, R`Power of a power: **multiply**. ~(x^a)^b = x^{ab}~`, R`Roots: ~\sqrt[n]{x^m} = x^{m/n}~ (the root goes on the bottom). Negative: ~x^{-a} = \frac{1}{x^a}~`],
  desmos: { use: "check", type: ["x^(5/3)", "nthroot3 → x^5"], steps: ["Type the original and a choice. If they match for ~x > 0~, they are equal.", "For a cube root, type **nthroot**, then **3**, press the **right arrow**, and type what goes inside.", "Knowing the four rules is faster."] },
  traps: ["Multiplying exponents when you should add.", "~(2x^3)^4~: the 2 gets the power too. It is ~16x^{12}~, not ~2x^{12}~ or ~8x^{12}~."],
  video: "exponent rules, rational exponents and radicals",
  T: [
    [1, (r) => { const a = r.int(4, 9), b = r.int(3, 8), c = r.int(2, a + b - 2);
      return mc(r, { q: R`Which expression is equivalent to ~\frac{x^{${a}} \cdot x^{${b}}}{x^{${c}}}~, where ~x \neq 0~?`, a: `~x^{${a + b - c}}~`, w: [`~x^{${a * b - c}}~`, `~x^{${a + b + c}}~`, `~x^{${a * b + c}}~`],
        ex: [R`Top: add. ~x^{${a}} \cdot x^{${b}} = x^{${a + b}}~.`, R`Divide: subtract. ~x^{${a + b} - ${c}} = x^{${a + b - c}}~.`] }); }],
    [1, (r) => { const [n, m] = r.pick([[2, 3], [2, 5], [3, 2], [3, 4], [3, 5], [4, 3], [5, 2], [5, 3], [2, 7]]), s = n === 2 ? `\\sqrt{x^${m}}` : `\\sqrt[${n}]{x^${m}}`;
      return mc(r, { q: R`Which expression is equivalent to ~${s}~, where ~x > 0~?`, a: `~x^{\\frac{${m}}{${n}}}~`, w: [`~x^{\\frac{${n}}{${m}}}~`, `~x^{${m * n}}~`, `~x^{${m + n}}~`],
        ex: ["The power goes on top and the root goes on the bottom.", R`~${s} = x^{\frac{${m}}{${n}}}~.`] }); }],
    [2, (r) => { const k = r.int(2, 4), n = r.int(2, 3), a = r.int(2, 6), b = r.int(2, 6);
      return mc(r, { q: R`Which expression is equivalent to ~(${k}x^{${a}}y^{${b}})^{${n}}~?`, a: `~${k ** n}x^{${a * n}}y^{${b * n}}~`, w: [`~${k}x^{${a * n}}y^{${b * n}}~`, `~${k ** n}x^{${a + n}}y^{${b + n}}~`, `~${k * n}x^{${a * n}}y^{${b * n}}~`, `~${k}x^{${a + n}}y^{${b + n}}~`],
        ex: [R`Everything inside gets the power, including the ${k}: ~${k}^${n} = ${k ** n}~.`, R`Multiply the exponents: ~x^{${a} \cdot ${n}} = x^{${a * n}}~ and ~y^{${b} \cdot ${n}} = y^{${b * n}}~.`] }); }],
    [2, (r) => { const d = r.pick([2, 3, 4, 5, 6]), a = r.int(1, 5), b = r.int(1, 7), e = r.pick([2, 3, 4]), n = a * e + b * d, m = d * e;
      if (gcd(a, d) > 1 || gcd(b, e) > 1 || d === e) return null;
      return gr({ q: R`The expression ~x^{\frac{${a}}{${d}}} \cdot x^{\frac{${b}}{${e}}}~ is equivalent to ~x^k~ for all ~x > 0~, where ~k~ is a constant. What is the value of ~k~?`, a: [n, m], ok: Math.abs(a / d + b / e - n / m) < 1e-9,
        ex: [R`Multiplying powers means adding exponents: ~k = \frac{${a}}{${d}} + \frac{${b}}{${e}}~.`, R`Common denominator: ~\frac{${a * e}}{${m}} + \frac{${b * d}}{${m}} = ${fr(n, m)}~.`] }); }],
    [2, (r) => { const a = r.int(2, 6), b = r.int(1, 5), c = r.int(2, 7), d = r.int(b + 1, 9);
      return mc(r, { q: R`Which expression is equivalent to ~\frac{x^{-${a}}y${b === 1 ? '' : `^{${b}}`}}{x^{${c}}y^{${d}}}~, where ~x \neq 0~ and ~y \neq 0~?`, a: R`~\frac{1}{x^{${a + c}}y^{${d - b}}}~`, w: [R`~\frac{x^{${a + c}}}{y^{${d - b}}}~`, a === c ? R`~\frac{1}{y^{${d - b}}}~` : R`~\frac{1}{x^{${Math.abs(c - a)}}y^{${d - b}}}~`, R`~x^{${a + c}}y^{${d - b}}~`],
        ex: [R`Subtract exponents. For ~x~: ~-${a} - ${c} = ${-a - c}~. For ~y~: ~${b} - ${d} = ${b - d}~.`, R`~x^{${-a - c}}y^{${b - d}}~. Negative exponents move to the bottom: ~\frac{1}{x^{${a + c}}y^{${d - b}}}~.`] }); }],
    [3, (r) => { const b = r.pick([2, 3, 5]), k = r.int(2, 4), p = 2;
      return mc(r, { q: R`If ~${p}x - y = ${k}~, what is the value of ~\frac{${b ** p}^x}{${b}^y}~?`, a: b ** k, w: [k, b ** p, b * k, (b ** p) ** k],
        ex: [R`Write both with the same base: ~${b ** p} = ${b}^${p}~, so ~${b ** p}^x = ${b}^{${p}x}~.`, R`Divide: ~\frac{${b}^{${p}x}}{${b}^y} = ${b}^{${p}x - y}~.`, R`You were told ~${p}x - y = ${k}~, so the value is ~${b}^{${k}} = ${b ** k}~.`] }); }],
  ],
},
{
  id: "rational", name: "Rational expressions (fractions with x)", 
  basics: ["These follow the same rules as ordinary fractions.", "To **add**, you need a common bottom. To **simplify**, factor the top and bottom and cancel matching **factors**.", "You can cancel things that are multiplied. You can never cancel things that are added."],
  spot: ["A fraction with ~x~ on the bottom.", "“Which expression is equivalent to…” with stacked fractions in the choices."],
  method: ["To simplify: factor the top and the bottom, then cancel matching factors.", "To add or subtract: multiply each fraction to get the same bottom, then combine the tops.", "In a hurry? Pick a number for ~x~ (like 2) and test the choices."],
  desmos: { use: "yes", type: ["(x^2+5x+6)/(x+2)", "x+3"], steps: ["Type the original as a fraction, then type a choice under it.", "Matching graphs means it is the same expression.", "Great for these, because the algebra has many places to slip."] },
  traps: [R`Canceling the ~x~'s in ~\frac{x + 5}{x + 3}~. You can't. They are added, not multiplied.`, "Adding the tops and adding the bottoms."],
  video: "simplifying and adding rational expressions",
  T: [
    [1, (r) => { const p = r.nz(-8, 8), q = r.not(-8, 8, 0, p, -p);
      return mc(r, { q: R`Which expression is equivalent to ~\frac{${poly([1, p + q, p * q])}}{x${sg(p)}}~, where ~x \neq ${-p}~?`, a: `~x${sg(q)}~`, w: [`~x${sg(-q)}~`, `~x${sg(p)}~`, `~x${sg(p * q)}~`],
        ex: [R`Factor the top: find two numbers that multiply to ~${p * q}~ and add to ~${p + q}~. They are ~${p}~ and ~${q}~.`, R`~\frac{(x${sg(p)})(x${sg(q)})}{x${sg(p)}} = x${sg(q)}~.`] }); }],
    [2, (r) => { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 6);
      return mc(r, { q: R`Which expression is equivalent to ~\frac{${a}}{x} + \frac{${b}}{${c}x}~, where ~x > 0~?`, a: R`~\frac{${a * c + b}}{${c}x}~`, w: [R`~\frac{${a + b}}{${c + 1}x}~`, R`~\frac{${a + b}}{${c}x}~`, R`~\frac{${a + b}}{${c}x^2}~`], ok: true,
        ex: [R`Make the bottoms match: ~\frac{${a}}{x} = \frac{${a * c}}{${c}x}~.`, R`Add the tops: ~\frac{${a * c} + ${b}}{${c}x} = \frac{${a * c + b}}{${c}x}~.`] }); }],
    [2, (r) => { const a = r.int(2, 9), b = r.not(1, 9, a);
      return mc(r, { q: R`Which expression is equivalent to ~\frac{x^2 - ${a * a}}{${poly([1, a + b, a * b])}}~, where ~x > ${a}~?`, a: R`~\frac{x - ${a}}{x + ${b}}~`, w: [R`~\frac{x + ${a}}{x + ${b}}~`, R`~\frac{x - ${a}}{x + ${a}}~`, R`~\frac{-${a}}{${a + b}x + ${b}}~`],
        ex: [R`Top: ~x^2 - ${a * a} = (x - ${a})(x + ${a})~.`, R`Bottom: ~(x + ${a})(x + ${b})~.`, R`Cancel ~(x + ${a})~: ~\frac{x - ${a}}{x + ${b}}~.`] }); }],
    [2, (r) => { const a = r.int(2, 9), b = r.int(1, 8);
      return gr({ q: R`~f(x) = \frac{x + ${a + 1}}{x^2 ${sg(a - b)}x - ${a * b}}~. The function ~f~ is undefined for two values of ~x~. What is the positive value of ~x~ for which ~f~ is undefined?`.replace(R` + 1x `, " + x ").replace(R` - 1x `, " - x "), a: b, ok: b * b + (a - b) * b - a * b === 0,
        ex: ["A fraction is undefined when its **bottom** is 0.", R`Factor the bottom: ~(x + ${a})(x - ${b}) = 0~.`, R`~x = -${a}~ or ~x = ${b}~. The positive one is ${b}.`] }); }],
    [3, (r) => { const a = r.int(1, 7), b = r.not(1, 9, a), m = r.int(2, 6), n = r.int(1, 6);
      return mc(r, { q: R`Which expression is equivalent to ~\frac{${m}}{x + ${a}} + \frac{${n}}{x + ${b}}~, where ~x > 0~?`, a: R`~\frac{${m + n}x + ${m * b + n * a}}{(x + ${a})(x + ${b})}~`, w: [R`~\frac{${m + n}}{(x + ${a})(x + ${b})}~`, R`~\frac{${m + n}}{2x + ${a + b}}~`, R`~\frac{${m + n}x + ${m * a + n * b}}{(x + ${a})(x + ${b})}~`],
        ex: [R`Common bottom: ~(x + ${a})(x + ${b})~.`, R`Top: ~${m}(x + ${b}) + ${n}(x + ${a}) = ${m}x + ${m * b} + ${co(n)}x + ${n * a}~.`, R`~\frac{${m + n}x + ${m * b + n * a}}{(x + ${a})(x + ${b})}~.`] }); }],
    [3, (r) => { const a = r.int(2, 4), q = r.nz(-6, 6), p = r.int(1, 5), k = r.int(1, 12), b = q - a * p, c = -p * q + k;
      return gr({ q: R`The expression ~\frac{${poly([a, b, c])}}{x - ${p}}~ is equivalent to ~${poly([a, q])} + \frac{k}{x - ${p}}~, where ~k~ is a constant and ~x \neq ${p}~. What is the value of ~k~?`, a: k, ok: a * p * p + b * p + c === k,
        ex: [R`~k~ is the remainder. Shortcut: the remainder when you divide by ~x - ${p}~ is the top with ~x = ${p}~ plugged in.`, R`~${a}(${p})^2 ${sg(b)}(${p}) ${sg(c)} = ${k}~.`] }); }],
  ],
},
{
  id: "quad-solve", name: "Solve a quadratic equation", 
  basics: ["A quadratic has an ~x^2~. Its graph is a U shape called a parabola.", "The solutions are where the U crosses the ~x~-axis. It can cross twice, touch once, or miss.", "If two things multiply to 0, one of them is 0. So ~(x - 3)(x + 5) = 0~ means ~x = 3~ or ~x = -5~."],
  spot: ["An ~x^2~ and an equals sign.", "“Positive solution”, “sum of the solutions”, “product of the solutions”, or choices with a square root."],
  method: ["Get everything on one side so the other side is 0.", "Try factoring. When there is no number in front of ~x^2~, look for two numbers that multiply to ~c~ and add to ~b~.", R`Won't factor? Use ~x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}~.`, R`Asked for the **sum**? It is ~-\frac{b}{a}~. The **product** is ~\frac{c}{a}~. No solving needed.`],
  desmos: { use: "yes", type: ["y=x^2-4x-21"], steps: ["Move everything to one side, then type ~y =~ that expression.", "Click the ~x~-axis crossings. Those are the solutions.", "If the choices have square roots, type each choice to get its decimal and match it to the crossing."] },
  traps: ["Giving the **factor's** number instead of the solution. ~(x - 7) = 0~ means ~x = +7~.", "Dividing both sides by ~x~. That throws away the solution ~x = 0~."],
  video: "solving quadratics by factoring, formula, and Desmos",
  T: [
    [1, (r) => { const p = r.int(2, 11), q = -r.not(1, 11, p);
      return gr({ q: R`What is the positive solution to the equation ~${poly([1, -p - q, p * q])} = 0~?`, a: p, ok: p * p - (p + q) * p + p * q === 0,
        ex: [R`Two numbers that multiply to ~${p * q}~ and add to ~${-p - q}~: ~${-p}~ and ~${-q}~.`, R`~${fac(p)}${fac(q)} = 0~, so ~x = ${p}~ or ~x = ${q}~.`, R`The positive one is ${p}.`] }); }],
    [1, (r) => { const a = r.nz(-6, 8), k = r.int(2, 9);
      return mc(r, { q: R`What are the solutions to the equation ~(x${sg(-a)})^2 = ${k * k}~?`, a: `~x = ${a - k}~ and ~x = ${a + k}~`, w: [`~x = ${-a - k}~ and ~x = ${-a + k}~`, `~x = ${-k}~ and ~x = ${k}~`, `~x = ${a - k * k}~ and ~x = ${a + k * k}~`],
        ex: [R`Take the square root of both sides, and remember **plus or minus**: ~x${sg(-a)} = \pm ${k}~.`, R`${a > 0 ? "Add" : "Subtract"} ${Math.abs(a)}: ~x = ${a + k}~ or ~x = ${a - k}~.`] }); }],
    [2, (r) => { const a = r.int(2, 6), b = r.nz(-9, 12), c = -r.int(1, 15);
      return mc(r, { q: R`What is the sum of the solutions to the equation ~${poly([a, b, c])} = 0~?`, a: `~${fr(-b, a)}~`, w: [`~${fr(b, a)}~`, `~${fr(c, a)}~`, `~${-b}~`, `~${fr(-b, 2 * a)}~`], ok: b * b - 4 * a * c > 0,
        ex: [R`Sum of solutions is ~-\frac{b}{a}~.`, R`Here ~a = ${a}~ and ~b = ${b}~, so the sum is ~${fr(-b, a)}~.`, "You could also find both crossings in Desmos and add them."] }); }],
    [2, (r) => { const m = r.int(2, 5), n = r.int(1, 9), q = -r.int(1, 7); if (gcd(m, n) > 1) return null; // (mx - n)(x - q)
      return gr({ q: R`What is the positive solution to the equation ~${poly([m, -m * q - n, n * q])} = 0~?`, a: [n, m], ok: Math.abs(m * (n / m) ** 2 + (-m * q - n) * n / m + n * q) < 1e-9,
        ex: [R`It factors as ~(${m}x - ${n})(x + ${-q}) = 0~.`, R`~${m}x = ${n}~ gives ~x = ${fr(n, m)}~. The other solution, ~${q}~, is negative.`, "In Desmos, click the positive crossing. If you see a decimal, type it as a fraction or enter it with as many digits as fit."] }); }],
    [3, (r) => { const p = r.nz(-5, 5), k = r.pick([2, 3, 5, 6, 7, 8, 10, 11, 12]), c = p * p - k;
      return mc(r, { q: R`Which of the following is a solution to the equation ~${poly([1, -2 * p, c])} = 0~?`, a: `~${p} + ${root(k)}~`, w: [`~${-p} + ${root(k)}~`, `~${p} + ${root(4 * k)}~`, `~${2 * p} + ${root(k)}~`],
        ex: [R`Formula: ~x = \frac{${2 * p} \pm \sqrt{${4 * p * p} - 4(${c})}}{2} = \frac{${2 * p} \pm \sqrt{${4 * k}}}{2}~.`, R`~\sqrt{${4 * k}} = ${root(4 * k)}~, so ~x = ${p} \pm ${root(k)}~.`, R`**Desmos:** one crossing is at about ${(p + Math.sqrt(k)).toFixed(3)}. Type the choices to see which one matches.`] }); }],
    [3, (r) => { const a = r.int(2, 5), p = r.int(2, 9), b = r.int(p * 3, 60), c = a * p; if (b * b <= 4 * a * c) return null;
      return gr({ q: R`The equation ~${poly([a, -b, c])} = 0~ has two solutions. What is the product of the two solutions?`, a: p, ok: b * b - 4 * a * c > 0,
        ex: [R`Product of solutions is ~\frac{c}{a}~.`, R`~\frac{${c}}{${a}} = ${p}~.`] }); }],
  ],
},
{
  id: "discriminant", name: "How many solutions does a quadratic have?", 
  basics: ["In the quadratic formula, the part under the square root is ~b^2 - 4ac~. It is called the **discriminant**.", "You can't take the square root of a negative number and get a real number, so that one part tells you how many solutions there are."],
  spot: ["“Exactly one solution”, “no real solutions” or “two distinct real solutions” with an ~x^2~.", "A mystery constant in a quadratic."],
  method: ["Get the equation to ~ax^2 + bx + c = 0~.", "Work out ~b^2 - 4ac~.", "**Positive:** two solutions. **Zero:** exactly one. **Negative:** none.", "If a constant is missing, set ~b^2 - 4ac~ to what they want (= 0, < 0 or > 0) and solve."],
  desmos: { use: "yes", type: ["y=2x^2-12x+c"], steps: ["Type the quadratic with the letter in it and add the slider.", "Drag until the U just touches the ~x~-axis (one solution), or floats clear of it (none).", "Confirm the exact value with ~b^2 - 4ac~."] },
  traps: [R`Forgetting to move everything to one side before reading off ~a~, ~b~ and ~c~.`, "Losing the minus sign when ~c~ is negative. ~-4ac~ then becomes positive."],
  video: "the discriminant and number of solutions of a quadratic",
  T: [
    [1, (r) => { const kind = r.int(0, 2); let a, b, c, D, t = 0; do { a = r.int(1, 4); b = r.nz(-9, 9); c = r.nz(-9, 9); if (kind === 1) { a = 1; b = 2 * r.nz(-6, 6); c = b * b / 4; } D = b * b - 4 * a * c; } while ((kind === 0 ? D <= 0 : kind === 2 ? D >= 0 : false) && t++ < 200);
      const L = ["Exactly two", "Exactly one", "Zero"];
      return mc(r, { q: R`How many distinct real solutions does the equation ~${poly([a, b, c])} = 0~ have?`, a: L[kind], w: [...L.filter((x) => x !== L[kind]), "Infinitely many"], keep: ["Zero", "Exactly one", "Exactly two", "Infinitely many"], ok: Math.sign(D) === 1 - kind,
        ex: [R`~b^2 - 4ac = ${pr(b)}^2 - 4(${a})(${c}) = ${D}~.`, D > 0 ? "Positive: two real solutions." : D === 0 ? "Zero: exactly one real solution." : "Negative: no real solutions."] }); }],
    [2, (r) => { const a = r.int(1, 4), h = r.int(2, 6), b = 2 * a * h, c = a * h * h;
      return gr({ q: R`~${a === 1 ? "" : a}x^2 - ${b}x + c = 0~. In the given equation, ~c~ is a constant. The equation has exactly one solution. What is the value of ~c~?`, a: c, ok: b * b - 4 * a * c === 0,
        ex: [R`Exactly one solution means ~b^2 - 4ac = 0~.`, R`~${b}^2 - 4(${a})c = 0~, so ~${4 * a}c = ${b * b}~.`, R`~c = ${c}~.`] }); }],
    [2, (r) => { const mk = (s) => { for (;;) { const a = r.int(1, 3), b = r.nz(-8, 8), c = r.nz(-9, 9), D = b * b - 4 * a * c; if (s < 0 ? D < 0 : D >= 0) return [a, b, c]; } }; const g = mk(-1), bad = [mk(1), mk(1), mk(1), mk(1)], s = (z) => `~${poly(z)} = 0~`;
      return mc(r, { q: "Which of the following equations has no real solution?", a: s(g), w: bad.map(s), ok: g[1] ** 2 - 4 * g[0] * g[2] < 0,
        ex: [R`No real solution means ~b^2 - 4ac~ is negative.`, R`~${pr(g[1])}^2 - 4(${g[0]})(${g[2]}) = ${g[1] ** 2 - 4 * g[0] * g[2]}~, which is negative.`, "Fast in Desmos: type all four left sides after ~y =~ and look for the U that never touches the ~x~-axis."] }); }],
    [3, (r) => { const b = 2 * r.int(2, 9) + 1, n = Math.floor(b * b / 4) + 1;
      return gr({ q: R`~x^2 - ${b}x + c = 0~. In the given equation, ~c~ is an integer constant. If the equation has no real solution, what is the least possible value of ~c~?`, a: n, ok: b * b - 4 * n < 0 && b * b - 4 * (n - 1) >= 0,
        ex: [R`~b^2 - 4ac < 0~: ~${b * b} - 4c < 0~.`, R`So ~c > \frac{${b * b}}{4} = ${b * b / 4}~.`, R`The smallest integer above that is ${n}.`] }); }],
    [3, (r) => { const h = r.nz(-6, 6), k = r.nz(-9, 9), b = -2 * h, c = h * h + k;
      return gr({ q: R`In the ~xy~-plane, the line ~y = k~, where ~k~ is a constant, intersects the graph of ~y = ${poly([1, b, c])}~ at exactly one point. What is the value of ~k~?`, a: k, ok: h * h + b * h + c === k,
        ex: ["A flat line touches a U shape once only at its lowest point, the vertex.", R`The vertex is at ~x = -\frac{b}{2a} = ${h}~.`, R`Plug it in: ~y = ${h * h}${sg(b * h)}${sg(c)} = ${k}~. In Desmos, just click the lowest point.`] }); }],
  ],
},
{
  id: "vertex", name: "Parabolas: vertex, maximum and minimum", 
  basics: ["Every parabola has one turning point, the **vertex**.", "If the number in front of ~x^2~ is positive, it opens up and the vertex is the lowest point (minimum).", "If it is negative, it opens down and the vertex is the highest point (maximum)."],
  spot: ["“Minimum value”, “maximum value” or “vertex”.", "“For what value of ~x~ does ~f(x)~ reach its minimum?”"],
  method: ["If it looks like ~a(x - h)^2 + k~, the vertex is ~(h, k)~. Flip the sign inside the parentheses.", R`If it looks like ~ax^2 + bx + c~, the vertex is at ~x = -\frac{b}{2a}~. Plug that in to get ~y~.`, "If you know two points at the same height, the vertex is halfway between them.", "Check: do they want the ~x~ (**where**) or the ~y~ (**the value**)?"],
  desmos: { use: "yes", type: ["y=x^2-8x+3"], steps: ["Type the function.", "Click the turning point. Desmos shows both numbers.", "~x~ is **where** it happens and ~y~ is the **minimum or maximum value**."] },
  traps: ["Giving ~x~ when they asked for the minimum **value** (which is ~y~).", "Reading ~(x + 4)^2~ as ~h = 4~. It is ~-4~."],
  video: "vertex form, maximum and minimum of a parabola",
  T: [
    [1, (r) => { const a = r.nz(-4, 4), h = r.nz(-8, 8), k = r.nz(-9, 9);
      return mc(r, { q: R`The function ~f~ is defined by ~f(x) = ${co(a)}(x${sg(-h)})^2${sg(k)}~. What is the vertex of the graph of ~y = f(x)~ in the ~xy~-plane?`, a: `~(${h}, ${k})~`, w: [`~(${-h}, ${k})~`, `~(${h}, ${-k})~`, `~(${-h}, ${-k})~`, `~(${k}, ${h})~`],
        ex: [R`In ~a(x - h)^2 + k~ the vertex is ~(h, k)~.`, R`The sign inside the parentheses flips: ~h = ${h}~. The number outside does not: ~k = ${k}~.`] }); }],
    [2, (r) => { const h = r.nz(-6, 8), k = r.nz(-20, 12), c = h * h + k;
      return gr({ q: R`The function ~f~ is defined by ~f(x) = ${poly([1, -2 * h, c])}~. What is the minimum value of ~f(x)~?`, a: k, ok: h * h - 2 * h * h + c === k,
        ex: [R`~x = -\frac{b}{2a} = ${h}~.`, R`Plug in: ~f(${h}) = ${h * h}${sg(-2 * h * h)}${sg(c)} = ${k}~.`, R`The minimum **value** is ${k}. (~x = ${h}~ is where it happens.)`] }); }],
    [2, (r) => { const p = r.int(-9, 3), d = 2 * r.int(2, 7), q = p + d, a = r.pick([-1, -2, -3]);
      return mc(r, { q: R`The function ~f~ is defined by ~f(x) = ${co(a)}${fac(p)}${fac(q)}~. For what value of ~x~ does ~f(x)~ reach its maximum?`, a: (p + q) / 2, w: [-(p + q) / 2, p, q, p + q],
        ex: [R`The zeros are ~x = ${p}~ and ~x = ${q}~.`, R`The vertex is halfway between: ~\frac{${p} + ${pr(q)}}{2} = ${(p + q) / 2}~.`] }); }],
    [2, (r) => { const h = r.nz(-5, 5), k = r.nz(-4, 4), a = r.pick([1, -1]);
      if (Math.abs(h) > 4) return null;
      return mc(r, { q: "Which equation represents the graph shown?", fig: { kind: "graph", x: [-7, 7], y: [-7, 7], curves: [{ f: (x) => a * (x - h) ** 2 + k }], pts: [[h, k], [h + 1, k + a]] }, a: `~y = ${co(a)}(x${sg(-h)})^2${sg(k)}~`, w: [`~y = ${co(a)}(x${sg(h)})^2${sg(k)}~`, `~y = ${co(-a)}(x${sg(-h)})^2${sg(k)}~`, `~y = ${co(a)}(x${sg(-h)})^2${sg(-k)}~`],
        ex: [R`The vertex is ~(${h}, ${k})~, so it is ~a(x${sg(-h)})^2${sg(k)}~.`, `It opens ${a > 0 ? "up, so ~a~ is positive" : "down, so ~a~ is negative"}.`] }); }],
    [3, (r) => { const h = r.nz(-6, 6), k = -r.int(2, 25), n = Math.round(Math.sqrt(-k)), m = -n * n; // use k = -n^2 so it also factors
      if (!n || n === 1 || Math.abs(h) === n) return null; const c = h * h + m, b = -2 * h;
      return mc(r, { q: R`The function ~f~ is defined by ~f(x) = ${poly([1, b, c])}~. Which equivalent form of ~f~ shows the minimum value of the function as a constant or coefficient?`, a: `~f(x) = (x${sg(-h)})^2${sg(m)}~`, w: [`~f(x) = ${fac(h - n)}${fac(h + n)}~`, `~f(x) = x(x${sg(b)})${sg(c)}~`, `~f(x) = ${poly([1, b, c])}~`],
        ex: ["Only **vertex form**, ~a(x - h)^2 + k~, shows the minimum value. It is ~k~.", R`~f(x) = (x${sg(-h)})^2${sg(m)}~ has minimum value ~${m}~.`, "The factored form shows the zeros. The standard form shows the ~y~-intercept."] }); }],
    [3, (r) => { const p = r.int(-6, 2), d = 2 * r.int(2, 6), q = p + d, y = r.nz(-9, 9);
      return gr({ q: R`The graph of ~y = f(x)~ is a parabola that passes through the points ~(${p}, ${y})~ and ~(${q}, ${y})~. The vertex of the parabola is ~(h, k)~. What is the value of ~h~?`, a: (p + q) / 2,
        ex: ["The two points are at the same height, and a parabola is symmetric.", R`So the vertex is halfway between: ~h = \frac{${p} + ${pr(q)}}{2} = ${(p + q) / 2}~.`] }); }],
  ],
},
{
  id: "quad-word", name: "Quadratic word problems", 
  spot: ["Something thrown or launched, with a height that goes up and then down.", "An area, or two numbers multiplied together, or a price that gives the most money."],
  method: ["If you have the equation, decide what they want: the **highest point** (vertex), when it **lands** (height = 0), or the **start** (time = 0).", "If you have to write the equation, name one thing ~x~ and write the other using ~x~.", "Solve, then throw away answers that make no sense, such as a negative length."],
  desmos: { use: "yes", type: ["y=-16x^2+64x+80"], steps: ["Type the function with ~x~ for time.", "Zoom out, or set the window with the wrench, until you see the whole arch.", "Click the top for the maximum. Click the ~x~-axis crossing for when it lands. Click the ~y~-axis crossing for the start."] },
  traps: ["Mixing up the **time** of the highest point with the **height** of the highest point.", "Using the negative solution for a time or a length."],
  video: "quadratic word problems projectile motion and area",
  T: [
    [1, (r) => { const v = 16 * r.int(2, 7), h = r.int(3, 40);
      return mc(r, { q: R`The function ~h(t) = -16t^2 + ${v}t + ${h}~ gives the height above the ground, in feet, of a ball ~t~ seconds after it is thrown. What is the best interpretation of ~${h}~ in this context?`, a: "The height, in feet, of the ball when it is thrown", w: ["The greatest height, in feet, the ball reaches", "The speed, in feet per second, of the ball when it is thrown", "The number of seconds until the ball hits the ground"],
        ex: [R`~${h}~ is what is left when ~t = 0~.`, R`~t = 0~ is the moment it is thrown, so it is the starting height.`] }); }],
    [2, (r) => { const t = r.int(1, 4), h0 = 4 * r.int(1, 15), v = 32 * t, m = 16 * t * t + h0;
      return gr({ q: R`An object is launched upward. The function ~h(t) = -16t^2 + ${v}t + ${h0}~ gives its height above the ground, in feet, ~t~ seconds after launch. What is the maximum height, in feet, the object reaches?`, a: m, ok: -16 * t * t + v * t + h0 === m,
        ex: [R`Time of the top: ~t = -\frac{b}{2a} = \frac{${v}}{32} = ${t}~ seconds.`, R`Height then: ~-16(${t})^2 + ${v}(${t}) + ${h0} = ${m}~ feet.`, R`${t} is the time. They asked for the height.`] }); }],
    [2, (r) => { const T = r.int(2, 6), s = r.int(1, T - 1), b = 16 * (T - s), c = 16 * T * s;
      return gr({ q: R`The function ~h(t) = -16t^2 + ${b}t + ${c}~ gives the height, in feet, of a rock ~t~ seconds after it is thrown from a cliff. How many seconds after it is thrown does the rock hit the ground?`, a: T, ok: -16 * T * T + b * T + c === 0,
        ex: [R`On the ground, ~h = 0~. Divide everything by ~-16~: ~${poly([1, -(T - s), -T * s], "t")} = 0~.`, R`~(t - ${T})(t + ${s}) = 0~, so ~t = ${T}~ or ~t = -${s}~.`, R`Time can't be negative: ${T} seconds.`] }); }],
    [2, (r) => { const w = r.int(4, 14), k = r.int(2, 9);
      return mc(r, { q: R`A rectangular garden has a length that is ${k} feet greater than its width. The area of the garden is ${w * (w + k)} square feet. What is the **length**, in feet, of the garden?`, a: w + k, w: [w, w + 2 * k, k, w + k + 2],
        ex: [R`Width ~x~, length ~x + ${k}~: ~x(x + ${k}) = ${w * (w + k)}~.`, R`~x^2 + ${k}x - ${w * (w + k)} = 0~ factors as ~(x - ${w})(x + ${w + k}) = 0~, so the width is ${w}.`, R`The length is ~${w} + ${k} = ${w + k}~ feet. (${w} is the width.)`] }); }],
    [3, (r) => { const b = r.int(2, 5), p = r.int(6, 20), a = 2 * b * p;
      return mc(r, { q: R`A shop estimates that if it charges ~p~ dollars for a phone case, it will sell ~${a} - ${b}p~ cases each week. At what price, in dollars, will the shop receive the most money from phone cases each week?`, a: p, w: [2 * p, a / 2, p / 2, p + b], ok: (2 * p) * b === a,
        ex: [R`Money is price times number sold: ~M = p(${a} - ${b}p)~.`, R`The zeros are ~p = 0~ and ~p = ${2 * p}~. The top is halfway between them.`, R`~p = ${p}~ dollars.`] }); }],
    [3, (r) => { const h = r.int(2, 6), k = r.int(30, 150);
      return mc(r, { q: R`The function ~f~ models the height, in meters, of a model rocket ~x~ seconds after it is launched. In the ~xy~-plane, the graph of ~y = f(x)~ is a parabola with a maximum at the point ~(${h}, ${k})~. Which is the best interpretation of this point?`, a: `The rocket reached its greatest height, ${k} meters, ${h} seconds after launch.`, w: [`The rocket reached its greatest height, ${h} meters, ${k} seconds after launch.`, `The rocket was launched from a height of ${k} meters and landed after ${h} seconds.`, `The rocket's height increased by ${k} meters every ${h} seconds.`],
        ex: [R`~x~ is the time and ~y~ is the height, so the point means ${h} seconds and ${k} meters.`, "It is a maximum, so that is the greatest height."] }); }],
  ],
},
{
  id: "nonlin-sys", name: "Systems with a line and a curve", 
  spot: ["One equation with ~x^2~ and one without.", "“The graphs intersect at the point ~(x, y)~” or “at how many points do they intersect?”"],
  method: ["Both equations equal ~y~, so set them equal to each other.", "Move everything to one side and solve the quadratic.", "Each solution is an ~x~. Plug it in to get its ~y~ if they want the point.", "For “how many” or “exactly one”, use ~b^2 - 4ac~ on the combined equation."],
  desmos: { use: "yes", type: ["y=x^2-4x+1", "y=2x-7"], steps: ["Type both equations and click where they cross.", "Zoom out to be sure you are not missing a second crossing.", "For “exactly one point” with a letter, use a slider and look for the line just touching the curve."] },
  traps: ["Setting the discriminant to zero using the parabola alone. Combine the two equations first.", "Stopping after ~x~ when they want ~y~."],
  video: "nonlinear systems of equations line and parabola",
  T: [
    [1, (r) => { const p = r.int(1, 8), q = -r.not(1, 8, p), m = r.nz(-4, 4), k = r.nz(-6, 6), b = m - p - q, c = k + p * q;
      return gr({ q: R`~y = ${poly([1, b, c])}~ and ~y = ${poly([m, k])}~. The graphs of the given equations intersect at two points. What is the positive ~x~-coordinate of one of these points?`, a: p, ok: p * p + b * p + c === m * p + k,
        ex: [R`Set them equal: ~${poly([1, b, c])} = ${poly([m, k])}~.`, R`Everything on one side: ~${poly([1, -p - q, p * q])} = 0~, which is ~${fac(p)}${fac(q)} = 0~.`, R`~x = ${p}~ or ~x = ${q}~. The positive one is ${p}.`] }); }],
    [2, (r) => { const p = r.nz(-4, 5), q = r.not(-4, 5, p, -p, 0), m = r.nz(-3, 3), k = r.nz(-6, 6), b = m - p - q, c = k + p * q, y = m * p + k; if (p === m * y + k) return null;
      return mc(r, { q: R`~y = ${poly([1, b, c])}~ and ~y = ${poly([m, k])}~. Which ordered pair ~(x, y)~ is a solution to the given system of equations?`, a: `~(${p}, ${y})~`, w: [`~(${-p}, ${-m * p + k})~`, `~(${y}, ${p})~`, `~(${p}, ${y + 2})~`, `~(${q}, ${m * q + k + 3})~`], ok: p * p + b * p + c === y,
        ex: ["The pair has to work in both equations.", R`Line: ~${m}(${p})${sg(k)} = ${y}~. Curve: ~${pr(p)}^2 ${sg(b * p)}${sg(c)} = ${y}~. Both match.`, "In Desmos, graph both and click the crossings."] }); }],
    [2, (r) => { const a = r.pick([1, 2]), h = r.int(-3, 3), v = r.int(-4, 4), kind = r.int(0, 2), m = r.int(-2, 2); // y = a(x-h)^2+v and y = mx + n
      const b = -2 * a * h, c = a * h * h + v, tang = c - (b - m) ** 2 / (4 * a); const n = kind === 0 ? tang - 2 : kind === 1 ? tang : tang + 3; if (!Number.isInteger(n) || !b && !c) return null;
      const L = ["Zero", "Exactly one", "Exactly two"], D = (b - m) ** 2 - 4 * a * (c - n);
      return mc(r, { q: R`At how many points do the graphs of ~y = ${poly([a, b, c])}~ and ~y = ${poly([m, n])}~ intersect in the ~xy~-plane?`, a: L[kind], w: [...L.filter((x) => x !== L[kind]), "Infinitely many"], keep: [...L, "Infinitely many"], ok: Math.sign(D) === kind - 1,
        ex: [R`Set them equal and move everything over: ~${poly([a, b - m, c - n])} = 0~.`, R`~b^2 - 4ac = ${D}~, which is ${D > 0 ? "positive: two points" : D === 0 ? "zero: exactly one point" : "negative: they never meet"}.`] }); }],
    [3, (r) => { const m = 2 * r.int(-4, 4), b = 2 * r.int(-4, 4), c = r.nz(-6, 12), k = c - (b - m) ** 2 / 4; if (b === m || !b || !m) return null;
      return gr({ q: R`In the ~xy~-plane, the graph of ~y = ${poly([1, b, c])}~ intersects the line ~y = ${co(m)}x + k~, where ~k~ is a constant, at exactly one point. What is the value of ~k~?`, a: k, ok: (b - m) ** 2 - 4 * (c - k) === 0,
        ex: [R`Set them equal: ~${poly([1, b - m, 0])} ${c > 0 ? "+" : "-"} ${Math.abs(c)} - k = 0~.`, R`Exactly one point means ~b^2 - 4ac = 0~: ~${pr(b - m)}^2 - 4(${c} - k) = 0~.`, R`~${(b - m) ** 2} ${sg(-4 * c)} + 4k = 0~, so ~k = ${k}~.`] }); }],
    [3, (r) => { const x = r.int(2, 9), a = r.not(1, 12, x), s = x * x + a;
      return mc(r, { q: R`~x^2 + y = ${s}~ and ~y = ${a}~. If ~(x, y)~ is a solution to the given system of equations and ~x > 0~, what is the value of ~x + y~?`, a: x + a, w: [x, x - a > 0 ? x - a : a, a, x * x, s - a + a], ok: x * x + a === s,
        ex: [R`Put ~y = ${a}~ into the first: ~x^2 = ${s - a}~, so ~x = ${x}~ (they said ~x > 0~).`, R`~x + y = ${x} + ${a} = ${x + a}~.`] }); }],
  ],
},
{
  id: "rad-abs", name: "Radical, absolute value and fraction equations", 
  spot: [R`An ~x~ inside a square root, inside ~|\ |~ bars, or on the bottom of a fraction.`],
  method: ["**Square root:** get the root alone, then square both sides.", R`**Absolute value:** get the bars alone, then split into two equations: inside ~=~ the number, and inside ~= -~the number.`, "**Fractions:** cross-multiply, or multiply through by the bottom.", "**Always check your answers in the original.** Squaring can create fake solutions."],
  desmos: { use: "yes", type: ["y=sqrt(2x+3)", "y=x-6"], steps: ["Type the left side as one ~y =~ and the right side as another.", "Click where they cross. The ~x~ is your solution.", "Desmos never shows fake solutions, which is exactly the trap in this type. Use it."] },
  traps: ["Choosing a fake (extraneous) solution without plugging it back in.", "Giving only one of the two solutions to an absolute value equation."],
  video: "radical equations with extraneous solutions, absolute value equations",
  T: [
    [1, (r) => { const b = r.int(2, 9), a = r.nz(-9, 15), x = b * b - a;
      return gr({ q: R`~\sqrt{x${sg(a)}} = ${b}~. What value of ~x~ satisfies the given equation?`, a: x, ok: Math.sqrt(x + a) === b,
        ex: [R`Square both sides: ~x${sg(a)} = ${b * b}~.`, R`~x = ${x}~.`] }); }],
    [2, (r) => { const a = r.int(2, 4), h = r.nz(-5, 6), k = r.int(1, 7), b = a * h, c = a * k;
      return mc(r, { q: R`What are all the solutions to ~|${poly([a, -b])}| = ${c}~?`, a: `~${h - k}~ and ~${h + k}~`, w: [`~${h + k}~ only`, `~${-h - k}~ and ~${-h + k}~`, `~${-(h + k)}~ and ~${h + k}~`, `~${h - k}~ only`],
        ex: [R`Split it: ~${poly([a, -b])} = ${c}~ or ~${poly([a, -b])} = -${c}~.`, R`First: ~x = ${h + k}~. Second: ~x = ${h - k}~.`] }); }],
    [2, (r) => { const a = r.nz(-9, 9), b = r.int(2, 8), m = r.int(1, 9);
      return gr({ q: R`What is the negative solution to the equation ~|x${sg(-a)}| + ${m} = ${b + Math.abs(a) + m}~?`, a: a - b - Math.abs(a), ok: Math.abs(-b - Math.abs(a)) === b + Math.abs(a),
        ex: [R`Get the bars alone first: subtract ${m} to get ~|x${sg(-a)}| = ${b + Math.abs(a)}~.`, R`~x${sg(-a)} = ${b + Math.abs(a)}~ gives ~x = ${a + b + Math.abs(a)}~. ~x${sg(-a)} = -${b + Math.abs(a)}~ gives ~x = ${a - b - Math.abs(a)}~.`, R`The negative one is ~${a - b - Math.abs(a)}~.`] }); }],
    [2, (r) => { const a = r.int(2, 9), c = r.not(2, 9, a), b = r.nz(-6, 6), x = r.nz(-8, 12); const n = c * (x + b), d0 = n / a - x; if (!Number.isInteger(d0) || d0 === 0 || d0 === b || x + b === 0 || x + d0 === 0) return null; // a/(x+b) = c/(x+d)
      return gr({ q: R`~\frac{${a}}{x${sg(b)}} = \frac{${c}}{x${sg(d0)}}~. What value of ~x~ is the solution to the given equation?`, a: x, ok: Math.abs(a / (x + b) - c / (x + d0)) < 1e-9,
        ex: [R`Cross-multiply: ~${a}(x${sg(d0)}) = ${c}(x${sg(b)})~.`, R`~${poly([a, a * d0])} = ${poly([c, c * b])}~, so ~${co(a - c)}x = ${c * b - a * d0}~.`, R`~x = ${x}~.`] }); }],
    [3, (r) => { const b = r.int(1, 6), s = b + r.int(2, 6), a = (s - b) ** 2 - s, t = 2 * b + 1 - s; if (t === s || a === 0) return null;
      return mc(r, { q: R`What are all the solutions to the equation ~\sqrt{x${sg(a)}} = x - ${b}~?`, a: `~${s}~ only`, w: [`~${t}~ and ~${s}~`, `~${t}~ only`, "There are no solutions."], ok: Math.sqrt(s + a) === s - b && t - b < 0,
        ex: [R`Square both sides: ~x${sg(a)} = ${poly([1, -2 * b, b * b])}~.`, R`~${poly([1, -2 * b - 1, b * b - a])} = 0~ gives ~x = ${s}~ or ~x = ${t}~.`, R`**Check both.** ~x = ${s}~: ~\sqrt{${s + a}} = ${s - b}~, true. ~x = ${t}~: the left side is ~${s - b - 0 === 0 ? 0 : Math.abs(t - b)}~ but the right side is ~${t - b}~, false.`, R`Only ~${s}~ works. ~${t}~ is a fake solution made by squaring.`] }); }],
    [3, (r) => { const p = r.int(3, 9), q = -r.int(1, p - 1);
      return gr({ q: R`~x = ${p + q} + \frac{${-p * q}}{x}~. What is the positive solution to the given equation?`, a: p, ok: Math.abs(p - (p + q) - (-p * q) / p) < 1e-9,
        ex: [R`Multiply every term by ~x~: ~x^2 = ${co(p + q)}x + ${-p * q}~.`, R`~${poly([1, -(p + q), p * q])} = 0~, so ~${fac(p)}${fac(q)} = 0~.`, R`The positive solution is ${p}.`] }); }],
  ],
},
{
  id: "exp-model", name: "Exponential growth and decay", 
  basics: ["**Linear** means adding the same amount each time: 100, 110, 120, 130.", "**Exponential** means multiplying by the same number each time: 100, 110, 121, 133.1.", "Growing 5% means keeping 100% and adding 5%: multiply by 1.05. Losing 5% means keeping 95%: multiply by 0.95."],
  spot: ["“Increases by 4% each year”, “doubles every 3 hours”, “half-life”.", "A letter up in the exponent, like ~200(1.04)^t~."],
  method: ["Form: ~\\text{amount} = \\text{start} \\cdot (\\text{multiplier})^{\\text{number of times}}~.", "Percent up: multiplier is ~1 + r~. Percent down: ~1 - r~. (6% is 0.06.)", R`“Every 3 hours” means the exponent is ~\frac{t}{3}~, because it happens once each 3 hours.`, "Test the easy moments: at ~t = 0~ you should get the start."],
  desmos: { use: "yes", type: ["y_1 ~ a*b^{x_1}"], steps: ["For a table, enter the points and type **y1 {t} a*b^x1** to get ~a~ and ~b~.", "To check a function choice, type it and look at the table (gear icon) for the values you know.", "To compute a value such as 800(1.03)^5, just type it."] },
  traps: [R`4% is ~0.04~, so the multiplier is ~1.04~. Not ~1.4~ and not ~0.04~.`, "~(1.04)^t~ means a 4% increase, not a 104% increase."],
  video: "exponential functions growth and decay percent and doubling",
  T: [
    [1, (r) => { const P = 100 * r.int(5, 80), p = r.int(2, 15), up = r.pick([true, false]), m = up ? 1 + p / 100 : 1 - p / 100, bad = up ? 1 - p / 100 : 1 + p / 100, f = (x) => num(Math.round(x * 100) / 100);
      return mc(r, { q: R`${up ? `The number of members in a club was ${num(P)} when it opened and increased by ${p}% each year.` : `The value of a machine was ${usd(P)} when it was bought and decreased by ${p}% each year.`} Which function gives the ${up ? "number of members" : "value, in dollars,"} ~t~ years later?`, a: `~f(t) = ${num(P)}(${f(m)})^t~`, w: [`~f(t) = ${num(P)}(${f(bad)})^t~`, `~f(t) = ${num(P)}(${f(p / 100)})^t~`, p === 10 ? `~f(t) = ${num(P)}(${f(2)})^t~` : `~f(t) = ${num(P)}(${f(1 + p / 10)})^t~`],
        ex: [R`${up ? `Up ${p}%: keep 100% and add ${p}%` : `Down ${p}%: keep ${100 - p}%`}, so multiply by ~${f(m)}~ each year.`, R`Start at ${num(P)}: ~f(t) = ${num(P)}(${f(m)})^t~.`] }); }],
    [1, (r) => { const P = 50 * r.int(3, 40), p = r.int(2, 9), up = r.pick([true, false]), m = num(up ? 1 + p / 100 : 1 - p / 100);
      return mc(r, { q: R`The function ~P(t) = ${num(P)}(${m})^t~ gives the estimated number of birds in a park ~t~ years after a study began. What is the best interpretation of ~${m}~ in this context?`, a: `The number of birds ${up ? "increases" : "decreases"} by ${p}% each year.`, w: [`The number of birds ${up ? "increases" : "decreases"} by ${up ? 100 + p : 100 - p}% each year.`, `The number of birds ${up ? "decreases" : "increases"} by ${p}% each year.`, `The number of birds ${up ? "increases" : "decreases"} by ${m} each year.`],
        ex: [R`Multiplying by ~${m}~ keeps ${up ? 100 + p : 100 - p}% each year.`, `That is ${p}% ${up ? "more" : "less"} than 100%, so it ${up ? "increases" : "decreases"} by ${p}% each year.`] }); }],
    [2, (r) => { const P = 100 * r.int(2, 20), k = r.int(3, 9), g = r.pick([[2, "doubles"], [3, "triples"]]);
      return mc(r, { q: R`A sample contains ${num(P)} bacteria. The number of bacteria ${g[1]} every ${k} hours. Which function gives the number of bacteria ~h~ hours later?`, a: R`~N(h) = ${num(P)}(${g[0]})^{\frac{h}{${k}}}~`, w: [R`~N(h) = ${num(P)}(${g[0]})^{${k}h}~`, R`~N(h) = ${num(P)}(${k})^{\frac{h}{${g[0]}}}~`, R`~N(h) = ${num(P)}(${g[0]})^{h}~`],
        ex: [R`It ${g[1]}, so the multiplier is ${g[0]}.`, R`Test: after ${k} hours it should have happened **once**, so the exponent must be 1 when ~h = ${k}~. That is ~\frac{h}{${k}}~.`] }); }],
    [2, (r) => { const n = r.int(2, 4), d = r.int(5, 20), A = r.int(3, 25), P = A * 2 ** n;
      return gr({ q: R`A certain material has a half-life of ${d} days, meaning that half of it remains after every ${d} days. A lab starts with ${num(P)} grams of the material. How many grams remain after ${n * d} days?`, a: A, ok: P / 2 ** n === A,
        ex: [R`${n * d} days is ~${n * d} \div ${d} = ${n}~ half-lives.`, R`Cut it in half ${n} times: ~${num(P)} \cdot (\frac{1}{2})^${n} = ${A}~ grams.`] }); }],
    [2, (r) => { const a = r.int(2, 9), b = r.pick([2, 3, 4, 5]);
      return mc(r, { q: R`The table shows values of ~x~ and ~f(x)~ for the exponential function ~f~. Which equation defines ~f~?`, fig: { kind: "table", head: ["~x~", "~f(x)~"], rows: [0, 1, 2].map((x) => [`~${x}~`, `~${num(a * b ** x)}~`]) }, a: `~f(x) = ${a}(${b})^x~`, w: [`~f(x) = ${b}(${a})^x~`, `~f(x) = ${a * b}^x~`, `~f(x) = ${a * b - a}x + ${a}~`, `~f(x) = ${a}(${b + 1})^x~`],
        ex: [R`At ~x = 0~ the value is ${a}, so that is the start.`, R`Each step multiplies by ${b}: ~${a} \cdot ${b} = ${a * b}~, then ~${a * b} \cdot ${b} = ${num(a * b * b)}~.`, R`~f(x) = ${a}(${b})^x~.`] }); }],
    [3, (r) => { const p = r.int(2, 9), P = 100 * r.int(5, 60), k = r.pick([4, 12, 6]);
      return mc(r, { q: R`The function ~V(t) = ${num(P)}(${num(1 + p / 100)})^{\frac{t}{${k}}}~ gives the value, in dollars, of an account ~t~ months after it was opened. Which statement best describes the value of the account?`, a: `It increases by ${p}% every ${k} months.`, w: [`It increases by ${p}% every month.`, `It increases by ${p}% ${k} times each month.`, `It increases by ${p * 10}% every ${k} months.`],
        ex: [R`The multiplier ~${num(1 + p / 100)}~ is a ${p}% increase.`, R`It is used once each time ~\frac{t}{${k}}~ goes up by 1, which takes ${k} months.`] }); }],
  ],
},
{
  id: "functions", name: "Function notation and shifts", 
  basics: ["~f(x)~ is just a name for the output. ~f(3)~ means “put 3 in for ~x~”.", "~f(2) = 9~ means the point ~(2, 9)~ is on the graph."],
  spot: ["~f(4)~, ~g(x) = f(x) + 3~ or ~f(x - 2)~.", "“Shifted up”, “translated 3 units left”."],
  method: ["~f(\\text{number})~: replace every ~x~ with that number, using parentheses.", "~f(x) + k~ moves the graph **up** ~k~. ~f(x) - k~ moves it **down**.", "~f(x - h)~ moves it **right** ~h~. ~f(x + h)~ moves it **left**. (Inside the parentheses it works backwards.)", "Read carefully: ~f(5)~ asks for the output, but ~f(x) = 5~ asks for the input."],
  desmos: { use: "yes", type: ["f(x)=2x^2-5x+1", "f(4)", "g(x)=f(x-3)+2"], steps: ["Define the function: type **f(x)=** and the rule.", "Then type **f(4)** on the next line and Desmos gives the value.", "Type **g(x)=f(x-3)+2** to see a shift with no algebra. Compare it with the choices."] },
  traps: ["~f(x + 3)~ moves **left**, not right.", "~(-3)^2~ is 9. On a calculator, ~-3^2~ gives ~-9~. Always use parentheses."],
  video: "function notation and transformations",
  T: [
    [1, (r) => { const a = r.int(1, 4), b = r.nz(-7, 7), c = r.nz(-9, 9), k = r.nz(-5, 5), v = a * k * k + b * k + c;
      return gr({ q: R`The function ~f~ is defined by ~f(x) = ${poly([a, b, c])}~. What is the value of ~f(${k})~?`, a: v,
        ex: [R`Put ${k} in for ~x~, with parentheses: ~${co(a)}(${k})^2 ${b < 0 ? "-" : "+"} ${co(Math.abs(b))}(${k})${sg(c)}~.`, R`~${a * k * k}${sg(b * k)}${sg(c)} = ${v}~.`] }); }],
    [1, (r) => { const xs = [-4, -1, 1, 4], ys = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)]; if (new Set(ys).size < 4) return null; const i = r.int(0, 3);
      return mc(r, { q: R`The graph of ~y = f(x)~ is shown. What is the value of ~f(${xs[i]})~?`, fig: { kind: "graph", x: [-6, 6], y: [-6, 6], path: xs.map((x, j) => [x, ys[j]]), pts: xs.map((x, j) => [x, ys[j]]) }, a: ys[i], w: [...ys.filter((_, j) => j !== i)],
        ex: [R`~f(${xs[i]})~ means the height of the graph at ~x = ${xs[i]}~.`, R`Go to ${xs[i]} on the ~x~-axis, then up or down to the graph: ~y = ${ys[i]}~.`] }); }],
    [2, (r) => { const h = r.nz(-6, 6), k = r.nz(-7, 7);
      return mc(r, { q: R`The graph of ~y = f(x)~ is translated ${Math.abs(h)} units ${h > 0 ? "to the right" : "to the left"} and ${Math.abs(k)} units ${k > 0 ? "up" : "down"} in the ~xy~-plane. Which equation represents the new graph?`.replace(/\b1 units/g, "1 unit"), a: `~y = f(x${sg(-h)})${sg(k)}~`, w: [`~y = f(x${sg(h)})${sg(k)}~`, `~y = f(x${sg(-h)})${sg(-k)}~`, `~y = f(x${sg(h)})${sg(-k)}~`],
        ex: [`${k > 0 ? "Up" : "Down"} ${Math.abs(k)} goes outside with the sign you expect: ~${sg(k).trim()}~.`, R`${h > 0 ? "Right" : "Left"} ${Math.abs(h)} goes **inside** with the opposite sign: ~x${sg(-h)}~.`] }); }],
    [2, (r) => { const a = r.int(2, 7), b = r.nz(-9, 9), h = r.int(2, 6);
      return mc(r, { q: R`The function ~f~ is defined by ~f(x) = ${poly([a, b])}~. Which expression is equivalent to ~f(x + ${h})~?`, a: `~${poly([a, b + a * h])}~`, w: [`~${poly([a, b + h])}~`, `~${poly([a + h, b])}~`, `~${poly([a, b - a * h])}~`, `~${poly([a, a * h])}~`],
        ex: [R`Replace ~x~ with the whole ~(x + ${h})~: ~${a}(x + ${h})${sg(b)}~.`, R`~${a}x + ${a * h}${sg(b)} = ${poly([a, b + a * h])}~.`, R`Adding ${h} at the end is the trap. That would be ~f(x) + ${h}~.`] }); }],
    [2, (r) => { const a = r.int(2, 5), k = r.int(2, 7), b = r.nz(-9, 12), m = a * k * k + b;
      return gr({ q: R`The function ~f~ is defined by ~f(x) = ${poly([a, 0, b])}~. For what positive value of ~x~ does ~f(x) = ${m}~?`, a: k, ok: a * k * k + b === m,
        ex: [R`${m} is the **output**: ~${poly([a, 0, b])} = ${m}~.`, R`~${a}x^2 = ${m - b}~, so ~x^2 = ${k * k}~.`, R`The positive value is ${k}.`] }); }],
    [3, (r) => { const a = r.int(2, 9), b = r.pick([2, 3, 4, 5]), c = r.nz(-8, 8), k = r.nz(-6, 9); if (c + k === 0 || a + c + k === 0) return null;
      return mc(r, { q: R`The function ~f~ is defined by ~f(x) = ${a}(${b})^x${sg(c)}~, and ~g(x) = f(x)${sg(k)}~. What is the ~y~-intercept of the graph of ~y = g(x)~ in the ~xy~-plane?`, a: `~(0, ${a + c + k})~`, w: [`~(0, ${c + k})~`, `~(0, ${a * b + c + k})~`, `~(0, ${a + c})~`, `~(0, ${a})~`],
        ex: [R`At the ~y~-intercept, ~x = 0~, and ~${b}^0 = 1~.`, R`~f(0) = ${a}(1)${sg(c)} = ${a + c}~.`, R`~g(0) = ${a + c}${sg(k)} = ${a + c + k}~.`] }); }],
  ],
},
{
  id: "poly-zeros", name: "Polynomials: zeros and factors", 
  basics: ["A **zero** is an ~x~ that makes the function equal 0. On the graph, it is where the curve meets the ~x~-axis.", "Zeros and factors come in pairs with **opposite signs**: zero ~4~ goes with factor ~(x - 4)~."],
  spot: ["“Zeros”, “factor of”, “~x~-intercepts”, or a wavy graph.", "~p(3) = 0~ hidden in the question."],
  method: ["From a factor to a zero: set the factor equal to 0. ~(x + 5)~ gives ~-5~.", "From a zero to a factor: flip the sign. Zero ~-5~ gives ~(x + 5)~.", "~p(3) = 0~ means ~(x - 3)~ is a factor. If ~p(3) = 7~, the remainder when dividing by ~(x - 3)~ is 7.", "~y~-intercept: plug in ~x = 0~."],
  desmos: { use: "yes", type: ["y=x^3-2x^2-15x"], steps: ["Type the function and click the ~x~-axis crossings. Those are the zeros.", "To match a graph to an equation, type the choices one at a time.", "To find a remainder, define ~p(x)~ and type **p(3)**."] },
  traps: ["Sign flips: zero ~2~ means factor ~(x - 2)~.", "Forgetting that a plain ~x~ in front is a factor, with zero ~0~."],
  video: "zeros and factors of polynomials, remainder theorem",
  T: [
    [1, (r) => { const a = r.nz(-9, 9);
      return mc(r, { q: R`For the polynomial function ~p~, ~p(${a}) = 0~. Which of the following must be a factor of ~p(x)~?`, a: `~x${sg(-a)}~`, w: [`~x${sg(a)}~`, `~${co(a)}x~`, R`~x^2${sg(a)}~`],
        ex: [R`~p(${a}) = 0~ means ${a} is a zero.`, R`Zero to factor: flip the sign. ~x${sg(-a)}~ equals 0 when ~x = ${a}~.`] }); }],
    [2, (r) => { const z = r.shuffle([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 3).sort((a, b) => a - b), k = 0.25; if (z[1] - z[0] > 4 || z[2] - z[1] > 4) return null;
      const s = (q) => `~y = ${r.shuffle(q).map((x) => fac(x)).join("")}~`, good = `~y = ${z.map((x) => fac(x)).join("")}~`;
      return mc(r, { q: R`The graph of ~y = f(x)~ is shown, where ~f~ is a polynomial function. Which could be the equation of the graph, except for a constant multiple?`, fig: { kind: "graph", x: [-6, 6], y: [-8, 8], curves: [{ f: (x) => k * (x - z[0]) * (x - z[1]) * (x - z[2]) }], pts: z.map((x) => [x, 0]) }, a: good, w: [`~y = ${z.map((x) => fac(-x)).join("")}~`, `~y = ${[z[0], z[1], -z[2]].map((x) => fac(x)).join("")}~`, `~y = ${[-z[0], z[1], z[2]].map((x) => fac(x)).join("")}~`, `~y = ${[z[0], -z[1], z[2]].map((x) => fac(x)).join("")}~`], ok: !!s,
        ex: [R`The graph meets the ~x~-axis at ~${z[0]}~, ~${z[1]}~ and ~${z[2]}~.`, "Flip each sign to get the factors:", good + "."] }); }],
    [2, (r) => { const a = r.nz(-6, 6), b = r.not(-6, 6, a, 0), c = r.not(-6, 6, a, b, 0);
      return gr({ q: R`The function ~f~ is defined by ~f(x) = ${fac(a)}${fac(b)}${fac(c)}~. The graph of ~y = f(x)~ crosses the ~y~-axis at ~(0, k)~. What is the value of ~k~?`, a: -a * b * c,
        ex: [R`At the ~y~-axis, ~x = 0~.`, R`~(${-a})(${-b})(${-c}) = ${-a * b * c}~.`] }); }],
    [2, (r) => { const p = r.int(2, 9), q = -r.not(1, 9, p);
      return gr({ q: R`What is the positive zero of the function ~f(x) = ${poly([1, -p - q, p * q, 0])}~?`, a: p, ok: p ** 3 - (p + q) * p * p + p * q * p === 0,
        ex: [R`Take out ~x~: ~x(${poly([1, -p - q, p * q])})~.`, R`Factor: ~x${fac(p)}${fac(q)}~. The zeros are ~0~, ~${p}~ and ~${q}~.`, R`The positive one is ${p}.`] }); }],
    [3, (r) => { const a = r.int(2, 4), b = r.nz(-6, 6), c = r.nz(-9, 9), k = r.nz(-3, 4), v = a * k ** 3 + b * k + c;
      return mc(r, { q: R`What is the remainder when ~p(x) = ${poly([a, 0, b, c])}~ is divided by ~x${sg(-k)}~?`, a: v, w: [-a * k ** 3 - b * k + c, c, 0, v + k, v - c], ok: true,
        ex: [R`Shortcut (the remainder theorem): the remainder when dividing by ~x${sg(-k)}~ is ~p(${k})~.`, R`~p(${k}) = ${a}(${k})^3 ${sg(b)}(${k})${sg(c)} = ${v}~.`, "In Desmos: type ~p(x) =~ the rule, then ~p(~the number~)~."] }); }],
    [3, (r) => { const a = r.int(2, 8), n = r.int(1, 4), k = a * n, b = r.nz(-6, 6); // f(x) = x^2 + bx + c has factor (x - a); find c
      const c = -(a * a + b * a); if (!c) return null;
      return gr({ q: R`The function ~f~ is defined by ~f(x) = x^2 ${b < 0 ? "-" : "+"} ${co(Math.abs(b))}x + c~, where ~c~ is a constant. If ~x - ${a}~ is a factor of ~f(x)~, what is the value of ~c~?`, a: c, ok: k > 0 && a * a + b * a + c === 0,
        ex: [R`If ~x - ${a}~ is a factor, then ~f(${a}) = 0~.`, R`~${a * a}${sg(b * a)} + c = 0~, so ~c = ${c}~.`] }); }],
  ],
},
{
  id: "isolate", name: "Rearrange a formula", 
  spot: ["An equation full of letters, and “which equation correctly expresses ~h~ in terms of ~A~ and ~b~?”"],
  method: ["Circle the letter they want alone.", "Undo what is being done to it, one step at a time, doing the same to both sides.", "Undo adding and subtracting first, then multiplying and dividing, then squares and roots.", "Check: pick easy numbers that fit the original, and see which choice gives the right value."],
  desmos: { use: "no", steps: ["Desmos can't rearrange letters. If you get stuck, make up numbers that fit the original equation and test each choice."] },
  traps: ["Dividing only one term. If ~P = 2l + 2w~, dividing by 2 divides everything.", "Putting the root over only part of the fraction."],
  video: "solving for a variable in a formula, literal equations",
  T: [
    [1, (r) => { const [a, b, c] = r.pick([["d", "r", "t"], ["F", "m", "a"], ["V", "I", "R"], ["A", "l", "w"]]);
      return mc(r, { q: R`The equation ~${a} = ${b}${c}~ relates the positive numbers ~${a}~, ~${b}~ and ~${c}~. Which equation correctly expresses ~${c}~ in terms of ~${a}~ and ~${b}~?`, a: R`~${c} = \frac{${a}}{${b}}~`, w: [R`~${c} = \frac{${b}}{${a}}~`, `~${c} = ${a}${b}~`, `~${c} = ${a} - ${b}~`],
        ex: [R`~${c}~ is multiplied by ~${b}~, so divide both sides by ~${b}~.`, R`~${c} = \frac{${a}}{${b}}~.`] }); }],
    [1, (r) => { const m = r.int(2, 9), b = r.int(2, 12), [y, x] = r.pick([["y", "x"], ["C", "n"], ["T", "h"], ["p", "k"]]);
      return mc(r, { q: R`The equation ~${y} = ${m}${x} + ${b}~ relates the numbers ~${y}~ and ~${x}~. Which equation correctly expresses ~${x}~ in terms of ~${y}~?`, a: R`~${x} = \frac{${y} - ${b}}{${m}}~`, w: [R`~${x} = \frac{${y} + ${b}}{${m}}~`, R`~${x} = \frac{${y}}{${m}} - ${b}~`, R`~${x} = ${m}${y} - ${b}~`],
        ex: [R`Subtract ${b}: ~${y} - ${b} = ${m}${x}~.`, R`Divide the **whole** side by ${m}: ~${x} = \frac{${y} - ${b}}{${m}}~.`] }); }],
    [2, (r) => { const [P, l, w] = r.pick([["P", "l", "w"], ["S", "a", "b"], ["T", "m", "n"]]), k = r.int(2, 5);
      return mc(r, { q: R`The equation ~${P} = ${k}${l} + ${k}${w}~ relates the positive numbers ~${P}~, ~${l}~ and ~${w}~. Which equation correctly expresses ~${w}~ in terms of ~${P}~ and ~${l}~?`, a: R`~${w} = \frac{${P}}{${k}} - ${l}~`, w: [R`~${w} = \frac{${P} - ${l}}{${k}}~`, R`~${w} = ${P} - ${k}${l}~`, R`~${w} = \frac{${P}}{${k}} + ${l}~`],
        ex: [R`Subtract ~${k}${l}~: ~${P} - ${k}${l} = ${k}${w}~.`, R`Divide everything by ${k}: ~${w} = \frac{${P}}{${k}} - ${l}~.`] }); }],
    [2, (r) => { const [A, h, b] = r.pick([["A", "h", "b"], ["M", "p", "q"], ["K", "s", "t"]]), k = r.int(2, 4);
      return mc(r, { q: R`The equation ~${A} = \frac{1}{${k}}${b}${h}~ relates the positive numbers ~${A}~, ~${b}~ and ~${h}~. Which equation correctly expresses ~${h}~ in terms of ~${A}~ and ~${b}~?`, a: R`~${h} = \frac{${k}${A}}{${b}}~`, w: [R`~${h} = \frac{${A}}{${k}${b}}~`, R`~${h} = \frac{${b}}{${k}${A}}~`, R`~${h} = ${k}${A}${b}~`, R`~${h} = ${k}${A} - ${b}~`],
        ex: [R`Multiply both sides by ${k}: ~${k}${A} = ${b}${h}~.`, R`Divide by ~${b}~: ~${h} = \frac{${k}${A}}{${b}}~.`] }); }],
    [3, (r) => { const [v, g, h] = r.pick([["v", "g", "h"], ["s", "a", "d"], ["r", "k", "m"]]), n = r.int(2, 5);
      return mc(r, { q: R`The equation ~${v} = \sqrt{${n}${g}${h}}~ relates the positive numbers ~${v}~, ~${g}~ and ~${h}~. Which equation correctly expresses ~${h}~ in terms of ~${v}~ and ~${g}~?`, a: R`~${h} = \frac{${v}^2}{${n}${g}}~`, w: [R`~${h} = \frac{${v}}{${n}${g}}~`, R`~${h} = \frac{\sqrt{${v}}}{${n}${g}}~`, R`~${h} = ${v}^2 - ${n}${g}~`],
        ex: [R`Square both sides to remove the root: ~${v}^2 = ${n}${g}${h}~.`, R`Divide by ~${n}${g}~: ~${h} = \frac{${v}^2}{${n}${g}}~.`] }); }],
    [3, (r) => { const [a, b, c, d] = r.pick([["a", "b", "c", "d"], ["p", "q", "r", "s"], ["w", "x", "y", "z"]]);
      return mc(r, { q: R`The equation ~${a} = \frac{${b}}{${c} + ${d}}~ relates the positive numbers ~${a}~, ~${b}~, ~${c}~ and ~${d}~. Which equation correctly expresses ~${d}~ in terms of ~${a}~, ~${b}~ and ~${c}~?`, a: R`~${d} = \frac{${b}}{${a}} - ${c}~`, w: [R`~${d} = \frac{${b}}{${a}} + ${c}~`, R`~${d} = \frac{${b} - ${c}}{${a}}~`, R`~${d} = \frac{${a}}{${b}} - ${c}~`],
        ex: [R`Multiply by the bottom: ~${a}(${c} + ${d}) = ${b}~.`, R`Divide by ~${a}~: ~${c} + ${d} = \frac{${b}}{${a}}~.`, R`Subtract ~${c}~: ~${d} = \frac{${b}}{${a}} - ${c}~.`] }); }],
  ],
},
];
