import { R, mc, gr, fr, poly, sg, co, two, num, usd, gcd } from "../lib.js";

export default [
{
  id: "lin-eq", name: "Solve a linear equation", 
  spot: ["One letter, no exponents, one equals sign.", "The question asks “What value of ~x~ is the solution?”"],
  method: ["Clear any parentheses by multiplying them out.", "Clear fractions by multiplying **every** term by the bottom number.", "Get all the ~x~ terms on one side and the plain numbers on the other.", "Divide by the number in front of ~x~, then plug your answer back in to check."],
  desmos: { use: "yes", type: ["3(x+4)=5x-2"], steps: ["Type the whole equation exactly as it is written.", "Desmos draws a vertical line. Click where it crosses the ~x~-axis: that ~x~ is the answer.", "If the letter is not ~x~, change it to ~x~ first."] },
  traps: ["Losing a minus sign when multiplying out something like ~-2(x - 5)~. It becomes ~-2x + 10~.", "Multiplying only some of the terms when clearing a fraction."],
  video: "solving linear equations with parentheses and fractions",
  T: [
    [1, (r) => { const a = r.int(3, 9), x = r.nz(-6, 9), b = r.nz(-15, 15), c = a * x + b;
      return mc(r, { q: R`If ~${poly([a, b])} = ${c}~, what is the value of ~x~?`, a: x, w: [-x, c - b, x + 1, x + 2], ok: a * x + b === c,
        ex: [R`${b > 0 ? "Subtract" : "Add"} ${Math.abs(b)} on both sides: ~${a}x = ${c - b}~.`, R`Divide both sides by ${a}: ~x = ${x}~.`] }); }],
    [1, (r) => { const a = r.int(2, 9), b = r.nz(-9, 9), k = r.int(2, 9), x = a * k, c = k + b;
      return gr({ q: R`~\frac{x}{${a}}${sg(b)} = ${c}~. What value of ~x~ is the solution to the given equation?`, a: x, ok: x / a + b === c,
        ex: [R`${b > 0 ? "Subtract" : "Add"} ${Math.abs(b)} on both sides: ~\frac{x}{${a}} = ${k}~.`, R`Multiply both sides by ${a}: ~x = ${x}~.`] }); }],
    [2, (r) => { const a = r.int(3, 8), b = r.nz(-6, 6), c = r.not(1, 7, a), x = r.nz(-7, 9), d = a * (x + b) - c * x;
      return mc(r, { q: R`What value of ~x~ is the solution to the equation ~${a}(x${sg(b)}) = ${poly([c, d])}~?`, a: x, w: [-x, x + b, x - b, x + 2], ok: a * (x + b) === c * x + d,
        ex: [R`Multiply out: ~${poly([a, a * b])} = ${poly([c, d])}~.`, R`Move the ~x~ terms to the left and the numbers to the right: ~${co(a - c)}x = ${d - a * b}~.`, a - c === 1 ? R`So ~x = ${x}~.` : R`Divide by ${a - c}: ~x = ${x}~.`] }); }],
    [2, (r) => { const [p, q] = r.pick([[2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [4, 7]]), x = q * r.int(2, 6), b = r.nz(-9, 9), c = p * x / q + b;
      return gr({ q: R`If ~\frac{${p}}{${q}}x${sg(b)} = ${c}~, what is the value of ~x~?`, a: x, ok: Math.abs(p / q * x + b - c) < 1e-9,
        ex: [R`${b > 0 ? "Subtract" : "Add"} ${Math.abs(b)} on both sides: ~\frac{${p}}{${q}}x = ${c - b}~.`, R`Multiply both sides by the flipped fraction ~\frac{${q}}{${p}}~: ~x = ${c - b} \cdot \frac{${q}}{${p}} = ${x}~.`] }); }],
    [3, (r) => { const p = r.int(4, 9), q = r.int(2, 6), s = r.int(2, p - 1), t = r.int(1, 6), x = r.nz(-5, 8), k = p * (x - q) - s * (x - t);
      return gr({ q: R`~${p}(x - ${q}) - ${s}(x - ${t}) = ${k}~. What value of ~x~ is the solution to the given equation?`, a: x, ok: p * (x - q) - s * (x - t) === k,
        ex: [R`Multiply out, watching the minus sign: ~${p}x - ${p * q} - ${s}x + ${s * t} = ${k}~.`, R`Combine like terms: ~${poly([p - s, s * t - p * q])} = ${k}~.`, p - s === 1 ? R`So ~x = ${k - s * t + p * q}~.` : R`So ~${p - s}x = ${k - s * t + p * q}~ and ~x = ${x}~.`] }); }],
    [3, (r) => { let a, c, b, d; do { a = r.int(5, 12); c = r.int(1, a - 3); b = r.nz(-9, 9); d = r.nz(-9, 12); } while ((d - b) % (a - c) === 0 || d === b); const n = d - b, m = a - c;
      return gr({ q: R`What value of ~x~ satisfies the equation ~${poly([a, b])} = ${poly([c, d])}~?`, a: [n, m], ok: Math.abs(a * n / m + b - c * n / m - d) < 1e-9,
        ex: [R`Move the ~x~ terms left and the numbers right: ~${m}x = ${n}~.`, R`Divide by ${m}: ~x = ${fr(n, m)}~. A fraction is fine as an answer; type it as a fraction so you never have to round.`] }); }],
  ],
},
{
  id: "lin-expr", name: "Find the value of an expression", 
  spot: ["It asks for something like ~2x + 6~ or ~x - 3~ instead of just ~x~.", "The expression it wants looks a lot like part of the equation."],
  method: ["Before solving, compare what you **have** with what they **want**.", "Ask: can I multiply, divide or add one number to the whole equation to turn it into what they want?", "If yes, do that one step and you are done.", "If you can't see it in five seconds, solve for ~x~ and plug in. That works too."],
  desmos: { use: "check", type: ["6x+18=42", "2x+6"], steps: ["For one letter, type the equation and click the ~x~-axis crossing to get ~x~.", "Then type the expression with that number in place of ~x~.", "The shortcut is usually faster than typing. Use Desmos when you do not see it."] },
  traps: ["Solving for ~x~ and choosing it, when they asked for something else. The value of ~x~ is almost always one of the wrong answers.", "Not circling what the question asks for."],
  video: "find the value of the expression without solving for x shortcut",
  T: [
    [1, (r) => { const a = r.int(3, 9), b = r.int(2, 9), v = r.int(b + 1, 20), x = v - b;
      return mc(r, { q: R`If ~${a}x + ${a * b} = ${a * v}~, what is the value of ~x + ${b}~?`, a: v, w: [x, a * v, v + b, a * v - a * b], ok: a * x + a * b === a * v,
        ex: [R`They want ~x + ${b}~. Dividing the left side by ${a} gives exactly that.`, R`Divide the whole equation by ${a}: ~x + ${b} = ${v}~.`] }); }],
    [1, (r) => { const a = r.int(2, 7), b = r.int(1, 9), v = r.int(10, 40), k = r.int(2, 9);
      return mc(r, { q: R`If ~${a}x + ${b} = ${v}~, what is the value of ~${a}x + ${b + k}~?`, a: v + k, w: [v - k, v, v + b + k, k],
        ex: [R`~${a}x + ${b + k}~ is just ~${a}x + ${b}~ with ${k} more.`, R`So add ${k}: ~${v} + ${k} = ${v + k}~. No need to find ~x~.`] }); }],
    [2, (r) => { const k = r.int(2, 5), a = r.int(2, 6), b = r.nz(-9, 9), v = r.int(4, 30);
      return gr({ q: R`If ~${poly([a, b])} = ${v}~, what is the value of ~${poly([a * k, b * k])}~?`, a: v * k,
        ex: [R`~${poly([a * k, b * k])}~ is ${k} times ~${poly([a, b])}~.`, R`Multiply the whole equation by ${k}: ~${k} \cdot ${v} = ${v * k}~.`] }); }],
    [2, (r) => { let a, b; do { a = r.int(2, 7); b = r.int(1, 7); } while (gcd(a, b) > 1 || a === b); const k = r.int(2, 5), v = r.int(5, 24);
      return gr({ q: R`If ~${two(a * k, b * k)} = ${v * k}~, what is the value of ~${two(a, b)}~?`, a: v,
        ex: [R`There are two letters and one equation, so you **can't** find ~x~ and ~y~. That is the clue to look for a shortcut.`, R`Divide everything by ${k}: ~${two(a, b)} = ${v}~.`] }); }],
    [3, (r) => { const k = r.int(3, 12);
      return mc(r, { q: R`If ~\frac{a + b}{b} = ${k}~, what is the value of ~\frac{a}{b}~?`, a: k - 1, w: [k, k + 1, 1],
        ex: [R`Split the fraction: ~\frac{a+b}{b} = \frac{a}{b} + \frac{b}{b} = \frac{a}{b} + 1~.`, R`So ~\frac{a}{b} + 1 = ${k}~, and ~\frac{a}{b} = ${k - 1}~.`] }); }],
    [3, (r) => { const p = r.int(4, 9), s = r.int(2, 6), t = r.int(1, p + s - 2), b = r.int(2, 9), v = r.int(2, 9), c = p + s - t;
      return gr({ q: R`If ~${p}(x - ${b}) + ${s}(x - ${b}) = ${co(t)}(x - ${b}) + ${c * v}~, what is the value of ~x - ${b}~?`, a: v, ok: p * v + s * v === t * v + c * v,
        ex: [R`Treat ~(x - ${b})~ as one block. You have ~${p} + ${s} = ${p + s}~ blocks on the left and ${t} on the right.`, R`Take ${t} from both sides: ~${c}(x - ${b}) = ${c * v}~.`, R`Divide by ${c}: ~x - ${b} = ${v}~. Do not go on to find ~x~.`] }); }],
  ],
},
{
  id: "lin-word", name: "Linear word problems", 
  spot: ["A starting amount plus a steady amount “per” hour, mile, month or item.", "It asks for the equation, or for how many."],
  method: ["Find the **starting amount** (one time only). That is the plain number.", "Find the **steady rate** (look for “per”, “each” or “every”). That goes with the letter.", "Write: total = start + rate × number. If it goes down, subtract.", "Solve it, or match it to the choices. Test with an easy number such as 1 or 2."],
  desmos: { use: "yes", type: ["45+30x=285"], steps: ["Once you have the equation, type it and click where the line crosses the ~x~-axis.", "When two plans are compared, type each as its own ~y =~ line and click where they cross.", "Desmos can't read the story for you. Setting it up is the real skill."] },
  traps: ["Swapping the rate and the starting amount.", "“The first hour costs $50 and **each additional** hour costs $30”: the ~30~ goes with ~(h - 1)~, not ~h~."],
  video: "linear equation word problems",
  T: [
    [1, (r) => { const f = 5 * r.int(4, 15), m = 5 * r.int(3, 9), n = r.int(4, 12);
      return gr({ q: R`A gym charges a one-time sign-up fee of ${usd(f)} and then ${usd(m)} per month. A member has paid a total of ${usd(f + m * n)}. For how many months has this person been a member?`, a: n, ok: f + m * n === f + m * n,
        ex: [R`Start + rate × months = total: ~${f} + ${m}x = ${f + m * n}~.`, R`Subtract ${f}: ~${m}x = ${m * n}~.`, R`Divide by ${m}: ~x = ${n}~ months.`] }); }],
    [1, (r) => { const f = r.int(12, 60), m = r.int(3, 11), [who, a, b] = r.pick([["A bike shop", "a flat fee of", "for each hour the bike is rented"], ["A printing shop", "a setup fee of", "for each poster printed"], ["A plumber", "a visit fee of", "for each hour worked"]]);
      const v = "x"; return mc(r, { q: R`${who} charges ${a} ${usd(f)} plus ${usd(m)} ${b}. Which equation gives the total charge ~y~, in dollars, for ~${v}~ ${b.includes("poster") ? "posters" : "hours"}?`, a: `~y = ${m}x + ${f}~`, w: [`~y = ${f}x + ${m}~`, `~y = ${f + m}x~`, `~y = ${m}x - ${f}~`],
        ex: [R`${usd(f)} is paid once, so it is the plain number.`, R`${usd(m)} is paid **each** time, so it multiplies ~x~: ~y = ${m}x + ${f}~.`, R`Quick test: for ~x = 1~ the charge should be ~${f} + ${m} = ${f + m}~.`] }); }],
    [2, (r) => { const k = r.int(2, 3), b = r.int(2, 9), w = r.int(5, 15), l = k * w + b, P = 2 * (l + w);
      return gr({ q: R`The length of a rectangle is ${b} inches more than ${k === 2 ? "twice" : "3 times"} its width. The perimeter of the rectangle is ${P} inches. What is the width, in inches, of the rectangle?`, a: w, ok: 2 * w + 2 * (k * w + b) === P,
        ex: [R`Call the width ~x~. The length is ~${k}x + ${b}~.`, R`Perimeter is 2 widths + 2 lengths: ~2x + 2(${k}x + ${b}) = ${P}~.`, R`~${2 + 2 * k}x + ${2 * b} = ${P}~, so ~${2 + 2 * k}x = ${P - 2 * b}~ and ~x = ${w}~.`] }); }],
    [2, (r) => { const m = r.int(3, 15), V = m * r.int(12, 40);
      return mc(r, { q: R`A tank holds ${num(V)} gallons of water. Water drains from the tank at a constant rate of ${m} gallons per minute. Which function gives the number of gallons ~g(t)~ left in the tank after ~t~ minutes?`, a: `~g(t) = ${num(V)} - ${m}t~`, w: [`~g(t) = ${num(V)} + ${m}t~`, `~g(t) = ${m} - ${num(V)}t~`, `~g(t) = ${m}t~`],
        ex: [R`It starts with ${num(V)} gallons, so that is the plain number.`, R`It **loses** ${m} gallons each minute, so subtract ~${m}t~.`] }); }],
    [3, (r) => { const m = 5 * r.int(4, 9), f = m + 5 * r.int(3, 10);
      return mc(r, { q: R`A repair service charges ${usd(f)} for the first hour of work and ${usd(m)} for each additional hour. Which function gives the total charge ~C(h)~, in dollars, for ~h~ hours of work, where ~h~ is a whole number and ~h \geq 1~?`, a: `~C(h) = ${m}h + ${f - m}~`, w: [`~C(h) = ${m}h + ${f}~`, `~C(h) = ${f}h + ${m}~`, `~C(h) = ${m}h - ${f - m}~`], ok: m + f - m === f,
        ex: [R`The first hour is ${usd(f)}. The other ~h - 1~ hours are ${usd(m)} each: ~C(h) = ${f} + ${m}(h - 1)~.`, R`Multiply out: ~${f} + ${m}h - ${m} = ${m}h + ${f - m}~.`, R`Test it with ~h = 1~: ~${m} + ${f - m} = ${f}~. Correct. The choice ending in ~+ ${f}~ would charge ${usd(f + m)} for one hour.`] }); }],
    [3, (r) => { const n = r.int(4, 12), m1 = r.int(6, 12), d = r.int(2, 5), m2 = m1 + d, f2 = r.int(5, 20), f1 = f2 + d * n;
      return gr({ q: R`Plan A costs ${usd(f1)} to join plus ${usd(m1)} per class. Plan B costs ${usd(f2)} to join plus ${usd(m2)} per class. For what number of classes is the total cost of the two plans the same?`, a: n, ok: f1 + m1 * n === f2 + m2 * n,
        ex: [R`Set the two costs equal: ~${f1} + ${m1}x = ${f2} + ${m2}x~.`, R`Move the terms: ~${f1 - f2} = ${d}x~.`, R`Divide by ${d}: ~x = ${n}~ classes.`, R`**Desmos:** graph ~y = ${f1} + ${m1}x~ and ~y = ${f2} + ${m2}x~, zoom out, and click where they cross.`] }); }],
  ],
},
{
  id: "lin-interpret", name: "What does this number mean?", 
  spot: ["You are given an equation about a real situation.", "It asks for the “best interpretation” of one number or one part of it."],
  method: ["Cover the choices. Say out loud what each letter stands for, with units.", "The number **multiplied by** the letter is a rate: how much it changes for **each 1** of that letter.", "The number **alone** is the starting value: what you have when the letter is 0.", "Pick the choice that matches your own sentence. Read every word; wrong choices are only slightly off."],
  desmos: { use: "no", steps: ["Desmos does not help here. This is a reading question, and it should take under a minute."] },
  traps: ["Choices that swap the rate and the starting value.", "Choices that say “total” when the number is “per one”."],
  video: "interpreting linear functions slope and y-intercept in context",
  T: [
    [1, (r) => { const m = r.int(3, 14), b = r.int(20, 90);
      return mc(r, { q: R`The equation ~C = ${m}x + ${b}~ gives the total cost ~C~, in dollars, of renting a kayak for ~x~ hours. What is the best interpretation of ~${m}~ in this context?`, a: "The cost, in dollars, for each hour of renting the kayak", w: ["The total cost, in dollars, of renting the kayak", "The fixed cost, in dollars, before any hours are charged", "The number of hours the kayak is rented"],
        ex: [R`~${m}~ is multiplied by ~x~, the number of hours.`, R`So the cost goes up by $${m} for each 1 hour. The ~${b}~ is the fixed cost.`] }); }],
    [1, (r) => { const m = r.int(2, 9), b = r.int(12, 60);
      return mc(r, { q: R`The function ~h(t) = ${m}t + ${b}~ gives the height, in centimeters, of a plant ~t~ weeks after it was moved to a garden. What is the best interpretation of ~${b}~ in this context?`, a: "The height, in centimeters, of the plant when it was moved to the garden", w: ["The number of centimeters the plant grows each week", "The number of weeks the plant has been in the garden", "The greatest height, in centimeters, the plant will reach"],
        ex: [R`~${b}~ is the plain number, so it is the value when ~t = 0~.`, R`~t = 0~ is the moment the plant was moved. Its height then was ${b} centimeters.`] }); }],
    [2, (r) => { const m = r.int(3, 25), b = m * r.int(20, 50);
      return mc(r, { q: R`The function ~p(d) = ${num(b)} - ${m}d~ gives the number of pages a student has left to read ~d~ days after starting a reading assignment. What is the best interpretation of ~${m}~ in this context?`, a: `The student reads ${m} pages each day.`, w: [`The student has ${m} pages left to read.`, `The student will finish the assignment in ${m} days.`, `The assignment has a total of ${m} pages.`],
        ex: [R`~${m}~ is multiplied by ~d~, the number of days, so it is a rate per day.`, R`It is subtracted, so the pages left go **down** by ${m} each day: the student reads ${m} pages a day.`] }); }],
    [2, (r) => { const a = r.int(2, 6), b = r.not(3, 9, a), x = r.int(4, 9), y = r.int(3, 9), t = a * x + b * y;
      return mc(r, { q: R`A baker sells muffins for ${usd(a)} each and pies for ${usd(b)} each. The equation ~${two(a, b)} = ${t}~ represents one day of sales, where ~x~ is the number of muffins sold and ~y~ is the number of pies sold. What is the best interpretation of ~${a}x~ in this context?`, a: "The amount, in dollars, the baker received from muffins that day", w: ["The number of muffins sold that day", "The price, in dollars, of one muffin", "The amount, in dollars, the baker received from all sales that day"],
        ex: [R`~${a}~ is the price of one muffin and ~x~ is the number of muffins.`, R`Price times number is money: ~${a}x~ is the dollars from muffins. (~${t}~ is the dollars from everything.)`] }); }],
    [2, (r) => { const m = r.int(3, 12) / 2, b = r.int(10, 60), k = 2 * r.int(2, 8);
      return gr({ q: R`The function ~T(x) = ${num(m)}x + ${b}~ gives the temperature, in degrees Fahrenheit, of an oven dish ~x~ minutes after it is placed in an oven. According to the function, by how many degrees does the temperature increase in ${k} minutes?`, a: m * k,
        ex: [R`~${num(m)}~ is the rate: the temperature rises ${num(m)} degrees **each** minute.`, R`In ${k} minutes it rises ~${num(m)} \cdot ${k} = ${num(m * k)}~ degrees. The ~${b}~ does not matter, because the question asks about the change.`] }); }],
    [3, (r) => { const m = r.int(3, 12), t = r.int(8, 25), b = m * t;
      return mc(r, { q: R`The function ~f(x) = ${b} - ${m}x~ gives the amount of gas, in gallons, left in a generator's tank after it has run for ~x~ hours. In the ~xy~-plane, what is the best interpretation of the ~x~-intercept of the graph of ~y = f(x)~?`, a: `The generator runs out of gas after ${t} hours.`, w: [`The tank holds ${b} gallons when the generator starts.`, `The generator uses ${m} gallons each hour.`, `The tank holds ${t} gallons when the generator starts.`], ok: b - m * t === 0,
        ex: [R`At the ~x~-intercept, ~y = 0~: no gas is left.`, R`Solve ~${b} - ${m}x = 0~: ~x = ${t}~ hours.`, R`So the tank is empty after ${t} hours. (The ~y~-intercept, ${b}, is the starting amount.)`] }); }],
  ],
},
{
  id: "lin-func", name: "Linear functions from points and tables", 
  spot: ["The words “linear function” plus two facts, like ~f(2) = 7~ and ~f(5) = 16~.", "A table of ~x~ and ~y~ values that goes up or down by the same amount."],
  method: ["Turn each fact into a point: ~f(2) = 7~ means ~(2, 7)~.", R`Slope ~m = \frac{\text{change in } y}{\text{change in } x}~.`, "Put the slope and one point into ~y = mx + b~ to get ~b~.", "Answer what was asked: the equation, a new value, or a missing entry."],
  desmos: { use: "yes", type: ["y_1 ~ mx_1+b"], steps: ["Click **+** and choose **table**. Type in the points.", "On a new line type **y1 {t} mx1 + b** (that squiggle is the {t} key, not an equals sign).", "Desmos gives you ~m~ and ~b~. That is the whole equation, with no algebra.", "This is one of the best Desmos tricks on the test. Practice it until it takes 20 seconds."] },
  traps: ["Turning the slope upside down (change in ~x~ over change in ~y~).", "Using ~f(3) = 10~ as the point ~(10, 3)~."],
  video: "linear functions from two points or a table, Desmos regression",
  T: [
    [1, (r) => { const m = r.nz(-6, 8), b = r.nz(-9, 12), x = r.int(2, 9);
      return mc(r, { q: R`The function ~f~ is defined by ~f(x) = ${poly([m, b])}~. For what value of ~x~ does ~f(x) = ${m * x + b}~?`, a: x, w: [m * (m * x + b) + b, -x, x + 2, x - 1],
        ex: [R`~f(x)~ is the output, so set the rule equal to ${m * x + b}: ~${poly([m, b])} = ${m * x + b}~.`, R`~${co(m)}x = ${m * x}~, so ~x = ${x}~.`, "Plugging the number in for ~x~ instead is the trap: that finds the output of that number."] }); }],
    [1, (r) => { const m = r.nz(-5, 7), b = r.nz(-8, 12), xs = [0, 1, 2, 3];
      return mc(r, { q: R`The table shows four values of ~x~ and their corresponding values of ~f(x)~ for the linear function ~f~. Which equation defines ~f~?`, fig: { kind: "table", head: ["~x~", "~f(x)~"], rows: xs.map((x) => [`~${x}~`, `~${m * x + b}~`]) },
        a: `~f(x) = ${poly([m, b])}~`, w: [`~f(x) = ${poly([b, m])}~`, `~f(x) = ${poly([-m, b])}~`, `~f(x) = ${poly([m, -b])}~`, `~f(x) = ${poly([m, m + b])}~`],
        ex: [R`When ~x = 0~, ~f(x) = ${b}~. That is ~b~.`, R`Each time ~x~ goes up by 1, ~f(x)~ ${m > 0 ? "goes up" : "goes down"} by ${Math.abs(m)}. That is the slope, ~${m}~.`, R`~f(x) = ${poly([m, b])}~.`] }); }],
    [2, (r) => { const m = r.nz(-5, 7), b = r.int(-9, 12), x1 = r.int(1, 3), x2 = x1 + r.int(2, 4), x3 = x2 + r.int(3, 6), f = (x) => m * x + b;
      return gr({ q: R`For the linear function ~f~, ~f(${x1}) = ${f(x1)}~ and ~f(${x2}) = ${f(x2)}~. What is the value of ~f(${x3})~?`, a: f(x3),
        ex: [R`Slope: ~\frac{${f(x2)} - ${f(x1) < 0 ? `(${f(x1)})` : f(x1)}}{${x2} - ${x1}} = ${m}~.`, R`From ~x = ${x2}~ to ~x = ${x3}~ is ${x3 - x2} steps of ~${m}~.`, R`~${f(x2)}${sg(m * (x3 - x2))} = ${f(x3)}~.`] }); }],
    [2, (r) => { const m = r.int(2, 9), a = r.int(2, 5), d = r.int(2, 4), b = r.nz(-8, 10), f = (x) => m * x + b, x3 = a + d * 3;
      return gr({ q: R`The table shows values of ~x~ and ~y~ for a linear relationship. What is the value of ~p~?`, fig: { kind: "table", head: ["~x~", "~y~"], rows: [[a, f(a)], [a + d, f(a + d)], [x3, "p"]].map((z) => z.map((c) => `~${c}~`)) }, a: f(x3),
        ex: [R`From the first row to the second, ~x~ goes up ${d} and ~y~ goes up ${m * d}. The slope is ~\frac{${m * d}}{${d}} = ${m}~.`, R`From the second row to the third, ~x~ goes up ${x3 - a - d}, so ~y~ goes up ~${m} \cdot ${x3 - a - d} = ${m * (x3 - a - d)}~.`, R`~p = ${f(a + d)} + ${m * (x3 - a - d)} = ${f(x3)}~. (The ~x~ jump was bigger in the second gap. That is the trap.)`] }); }],
    [3, (r) => { const m = r.nz(-6, 6), k = r.int(2, 6), c = r.nz(-9, 15), b = c - m * k, j = r.not(-3, 9, k);
      return gr({ q: R`The function ~f~ is defined by ~f(x) = ${co(m)}x + b~, where ~b~ is a constant. If ~f(${k}) = ${c}~, what is the value of ~f(${j})~?`, a: m * j + b, ok: m * k + b === c,
        ex: [R`Use the fact to find ~b~: ~${co(m)}(${k}) + b = ${c}~, so ~b = ${b}~.`, R`Now plug in ${j}: ~f(${j}) = ${m * j}${sg(b)} = ${m * j + b}~.`] }); }],
    [3, (r) => { const m = r.int(2, 6), t1 = r.int(1, 4), t2 = t1 + r.int(3, 6), b = r.int(8, 30), t3 = t2 + r.int(4, 12), h = (t) => m * t + b;
      return mc(r, { q: R`A tree's height increases at a constant rate. The tree was ${h(t1)} inches tall ${t1} ${t1 === 1 ? "year" : "years"} after it was planted and ${h(t2)} inches tall ${t2} years after it was planted. How many years after it was planted will the tree be ${h(t3)} inches tall?`, a: t3, w: [t3 - t1, t3 - t2, t3 + t1, t3 + 2], ok: h(t3) === m * t3 + b,
        ex: [R`Points: ~(${t1}, ${h(t1)})~ and ~(${t2}, ${h(t2)})~. Slope: ~\frac{${h(t2) - h(t1)}}{${t2 - t1}} = ${m}~ inches per year.`, R`From ${h(t2)} to ${h(t3)} inches is ${h(t3) - h(t2)} more inches, which takes ~\frac{${h(t3) - h(t2)}}{${m}} = ${t3 - t2}~ more years.`, R`~${t2} + ${t3 - t2} = ${t3}~ years. (${t3 - t2} by itself is a trap: that counts from year ${t2}, not from planting.)`] }); }],
  ],
},
{
  id: "lin-graph", name: "Lines: slope, intercepts, parallel and perpendicular", 
  spot: ["The words “line”, “slope”, “intercept”, “parallel” or “perpendicular”.", "A picture of a straight line on a grid."],
  method: ["Get the line into ~y = mx + b~ form. ~m~ is the slope and ~b~ is where it crosses the ~y~-axis.", "~y~-intercept: put in ~x = 0~. ~x~-intercept: put in ~y = 0~.", "**Parallel** lines have the **same** slope.", R`**Perpendicular** lines have slopes that are flipped **and** opposite in sign: ~\frac{2}{3}~ and ~-\frac{3}{2}~.`],
  desmos: { use: "yes", type: ["3x-4y=24"], steps: ["Type the line in any form. You do not need to solve for ~y~ first.", "Click the line, then click the grey dots to read the intercepts.", "To check a parallel or perpendicular choice, graph it with the first line and make sure it goes through the given point."] },
  traps: ["Flipping the slope but forgetting to change the sign (or the other way around).", "Reading the slope of ~4x + 2y = 10~ as 4. Solve for ~y~ first: the slope is ~-2~."],
  video: "slope, intercepts, parallel and perpendicular lines",
  T: [
    [1, (r) => { const [n, d] = r.pick([[1, 2], [2, 1], [3, 1], [1, 3], [3, 2], [2, 3], [-1, 2], [-2, 1], [-3, 2], [-2, 3], [-1, 3]]), b = n > 0 ? r.int(-3, 0) : r.int(0, 3);
      return mc(r, { q: "The graph of a line is shown. What is the slope of the line?", fig: { kind: "graph", x: [-6, 6], y: [-6, 6], curves: [{ f: (x) => n / d * x + b }], pts: [[0, b], [d, b + n]] },
        a: `~${fr(n, d)}~`, w: [`~${fr(d, n)}~`, `~${fr(-n, d)}~`, `~${fr(-d, n)}~`],
        ex: [R`Use the two marked points: ~(0, ${b})~ and ~(${d}, ${b + n})~.`, R`Up or down over across: ~\frac{${b + n} - ${b < 0 ? `(${b})` : b}}{${d} - 0} = ${fr(n, d)}~.`, n > 0 ? "It rises from left to right, so the slope is positive." : "It falls from left to right, so the slope is negative."] }); }],
    [1, (r) => { const b = r.int(2, 9), k = r.nz(-7, 8), a = r.nz(-9, 9);
      return gr({ q: R`The graph of ~${two(a, b)} = ${b * k}~ in the ~xy~-plane crosses the ~y~-axis at the point ~(0, k)~. What is the value of ~k~?`, a: k,
        ex: [R`On the ~y~-axis, ~x = 0~. Put that in: ~${b}y = ${b * k}~.`, R`Divide by ${b}: ~y = ${k}~.`] }); }],
    [2, (r) => { const m = r.nz(-5, 5), x0 = r.nz(-4, 5), y0 = r.nz(-6, 8), b = y0 - m * x0, b0 = r.not(-9, 9, b);
      return mc(r, { q: R`Line ~k~ is parallel to the line ~y = ${poly([m, b0])}~ and passes through the point ~(${x0}, ${y0})~. Which equation defines line ~k~?`, a: `~y = ${poly([m, b])}~`, ok: m * x0 + b === y0,
        w: [`~y = ${poly([-m, y0 + m * x0])}~`, `~y = ${poly([m, y0 + m * x0])}~`, `~y = ${poly([m, y0])}~`, `~y = ${poly([m, -b - 1])}~`, `~y = ${poly([m, b + 3])}~`],
        ex: [R`Parallel means the same slope: ~m = ${m}~.`, R`Put in the point: ~${y0} = ${m}(${x0}) + b~, so ~b = ${b}~.`, R`~y = ${poly([m, b])}~.`] }); }],
    [2, (r) => { let a, b; do { a = r.int(2, 9); b = r.int(2, 9); } while (gcd(a, b) > 1); const s = r.pick([1, -1]), c = r.int(3, 30);
      return gr({ q: R`Line ~\ell~ is defined by ~${two(a, s * b)} = ${c}~. Line ~n~ is perpendicular to line ~\ell~ in the ~xy~-plane. What is the slope of line ~n~?`, a: [s * b, a], ok: Math.abs((-a / (s * b)) * (s * b / a) + 1) < 1e-9,
        ex: [R`Solve line ~\ell~ for ~y~: the slope is ~${fr(-a, s * b)}~.`, R`Flip it and change the sign: ~${fr(s * b, a)}~.`] }); }],
    [3, (r) => { const m = r.pick([2, 3, -2, -3, 4]), xi = r.nz(-6, 7), x1 = xi + r.int(1, 3), x2 = x1 + r.int(1, 4), f = (x) => m * (x - xi);
      return gr({ q: R`A line in the ~xy~-plane passes through the points ~(${x1}, ${f(x1)})~ and ~(${x2}, ${f(x2)})~. The line crosses the ~x~-axis at ~(a, 0)~. What is the value of ~a~?`, a: xi, ok: f(xi) === 0,
        ex: [R`Slope: ~\frac{${f(x2)} - ${f(x1) < 0 ? `(${f(x1)})` : f(x1)}}{${x2} - ${x1 < 0 ? `(${x1})` : x1}} = ${m}~.`, R`Equation: ~y - ${f(x1) < 0 ? `(${f(x1)})` : f(x1)} = ${m}(x - ${x1 < 0 ? `(${x1})` : x1})~, which is ~y = ${poly([m, -m * xi])}~.`, R`Set ~y = 0~: ~x = ${xi}~.`] }); }],
    [3, (r) => { const d = r.pick([2, 3, 4]), n = r.pick([1, 3, 5, -1, -3, -5].filter((z) => gcd(z, d) === 1)), k = r.nz(-3, 3), x0 = n * k, b = r.nz(-6, 6), y0 = -d * k + b;
      return mc(r, { q: R`In the ~xy~-plane, line ~p~ has equation ~y = ${fr(n, d).replace(/^(-?)1$/, "$1")}x + 7~. Line ~q~ is perpendicular to line ~p~ and passes through ~(${x0}, ${y0})~. What is the ~y~-coordinate of the ~y~-intercept of line ~q~?`, a: b, w: [-b, y0, -2 * d * k + b, 7, b + 4], ok: Math.abs(-d / n * x0 + b - y0) < 1e-9,
        ex: [R`Line ~p~ has slope ~${fr(n, d)}~, so line ~q~ has slope ~${fr(-d, n)}~ (flip and change the sign).`, R`Put the point into ~y = mx + b~: ~${y0} = ${fr(-d, n)}(${x0}) + b = ${-d * k} + b~.`, R`So ~b = ${b}~.`] }); }],
  ],
},
{
  id: "sys-solve", name: "Solve a system of two equations", 
  spot: ["Two equations with ~x~ and ~y~, and “the solution to the system is ~(x, y)~”.", "Two lines crossing on a graph."],
  method: ["Check what they want first: ~x~, ~y~, or something like ~x + y~.", "If one equation already says ~y =~ something, put that into the other one (substitution).", "Otherwise add or subtract the equations to make one letter disappear (elimination).", "If they want ~x + y~ or ~x - y~, try adding or subtracting the equations first. Often that is the whole problem."],
  desmos: { use: "yes", type: ["2x+3y=12", "y=x-1"], steps: ["Type both equations on separate lines, exactly as given.", "Click where they cross. The point is ~(x, y)~.", "This takes about 15 seconds and nearly always beats algebra. Make it your default."] },
  traps: ["Finding ~x~ when they asked for ~y~. Both numbers are usually in the choices.", "Forgetting to subtract **every** term when subtracting equations."],
  video: "solving systems of equations with Desmos and by hand",
  T: [
    [1, (r) => { const x = r.nz(-4, 6), y = r.nz(-5, 7), m = r.pick([1, 2, 3, -1, -2]), b = y - m * x, m2 = r.not(-3, 3, m, 0), b2 = y - m2 * x;
      return mc(r, { q: R`The graph of a system of two linear equations is shown. What is the solution ~(x, y)~ to the system?`, fig: { kind: "graph", x: [-8, 8], y: [-8, 8], curves: [{ f: (t) => m * t + b }, { f: (t) => m2 * t + b2, c: 1 }] },
        a: `~(${x}, ${y})~`, w: [`~(${y}, ${x})~`, `~(${-x}, ${y})~`, `~(${x}, ${-y})~`, `~(0, ${b})~`, `~(${x + 1}, ${y})~`], ok: m2 * x + b2 === y,
        ex: ["The solution is the one point that is on **both** lines: where they cross.", R`Go to the crossing and read across, then up or down: ~(${x}, ${y})~.`] }); }],
    [1, (r) => { const x = r.int(1, 9), m = r.pick([2, 3, 4, -2]), b = r.nz(-7, 7), y = m * x + b, a = r.int(2, 6), c = r.int(1, 3);
      return gr({ q: R`~y = ${poly([m, b])}~ and ~${two(a, c)} = ${a * x + c * y}~. The solution to the given system of equations is ~(x, y)~. What is the value of ~x~?`, a: x, ok: a * x + c * y === a * x + c * (m * x + b),
        ex: [R`Put ~${poly([m, b])}~ in place of ~y~: ~${a}x + ${c === 1 ? "" : c}(${poly([m, b])}) = ${a * x + c * y}~.`, R`Combine: ~${poly([a + c * m, c * b])} = ${a * x + c * y}~.`, R`Solve: ~x = ${x}~.`] , }); }],
    [2, (r) => { const x = r.nz(-5, 7), y = r.nz(-6, 8), a = r.int(2, 5), b = r.int(2, 7), c = r.int(2, 5);
      return mc(r, { q: R`~${two(a, b)} = ${a * x + b * y}~ and ~${two(c, -b)} = ${c * x - b * y}~. If ~(x, y)~ is the solution to the given system of equations, what is the value of ~y~?`, a: y, w: [x, -y, x + y, y + 2, y - 1], ok: a !== -c,
        ex: [R`The ~y~ terms are opposites, so **add** the equations: ~${a + c}x = ${(a + c) * x}~, so ~x = ${x}~.`, R`Put ~x = ${x}~ into the first: ~${a * x} + ${b}y = ${a * x + b * y}~, so ~y = ${y}~.`, R`They asked for ~y~. (~${x}~ is the value of ~x~.)`] }); }],
    [2, (r) => { const a = r.int(2, 6), b = r.not(1, 7, a), x = r.int(1, 9), y = r.int(1, 9), p = a * x + b * y, q = b * x + a * y;
      return gr({ q: R`~${two(a, b)} = ${p}~ and ~${two(b, a)} = ${q}~. The solution to the given system of equations is ~(x, y)~. What is the value of ~x + y~?`, a: x + y, ok: (a + b) * (x + y) === p + q,
        ex: [R`They want ~x + y~, so try adding the equations: ~${a + b}x + ${a + b}y = ${p + q}~.`, R`Divide by ${a + b}: ~x + y = ${x + y}~. Done, without finding either letter.`] }); }],
    [2, (r) => { const x = r.nz(-5, 6), y = r.nz(-6, 6), a = r.int(1, 4), b = r.int(2, 5), c = r.int(2, 6), d = r.int(1, 4) * -1;
      if (a * d - b * c === 0) return null;
      return mc(r, { q: R`~${two(a, b)} = ${a * x + b * y}~ and ~${two(c, d)} = ${c * x + d * y}~. Which ordered pair ~(x, y)~ is the solution to the given system of equations?`, a: `~(${x}, ${y})~`, w: [`~(${y}, ${x})~`, `~(${-x}, ${y})~`, `~(${x}, ${-y})~`, `~(${x + b}, ${y - a})~`],
        ex: [R`With number choices, you can just test them. A pair must work in **both** equations.`, R`~(${x}, ${y})~: ~${a}(${x}) + ${b}(${y}) = ${a * x + b * y}~ and ~${c}(${x}) ${d < 0 ? "-" : "+"} ${Math.abs(d)}(${y}) = ${c * x + d * y}~. Both work.`, "Or graph both lines in Desmos and click the crossing point."] }); }],
    [3, (r) => { const x = r.int(2, 9), y = r.nz(-5, 8), a = r.int(2, 5), b = r.pick([3, 5, 7]), c = r.int(2, 4), k = r.int(2, 6), d = a * c + 1; // second equation: d x + c b y, so subtracting c times the first leaves x
      return gr({ q: R`~${two(a, b)} = ${a * x + b * y}~ and ~${two(d, c * b)} = ${d * x + c * b * y}~. The solution to the given system of equations is ~(x, y)~. What is the value of ~${k}x~?`, a: k * x, ok: (d - a * c) * x === x,
        ex: [R`Make the ~y~ terms match: multiply the first equation by ${c}: ~${two(a * c, b * c)} = ${c * (a * x + b * y)}~.`, R`Subtract it from the second: ~x = ${x}~.`, R`They asked for ~${k}x~, so ~${k} \cdot ${x} = ${k * x}~.`] }); }],
  ],
},
{
  id: "sys-word", name: "Systems word problems", 
  spot: ["Two kinds of things (adult and child tickets, small and large boxes).", "Two totals: usually how many altogether, and how much altogether."],
  method: ["Name the two things: ~x~ and ~y~.", "Write one equation that counts **how many**.", "Write one equation that counts **how much** (price × number, or weight × number).", "Graph both in Desmos and click the crossing, then read the question again to see which one they want."],
  desmos: { use: "yes", type: ["x+y=120", "12x+8y=1160"], steps: ["Type your two equations.", "You probably won't see the crossing right away. Zoom out, or click the wrench and set the ~x~ and ~y~ ranges near the total.", "Click the crossing. ~x~ is the first number."] },
  traps: ["Answering with the wrong item (children instead of adults).", "Putting the prices in the “how many” equation."],
  video: "systems of equations word problems",
  T: [
    [1, (r) => { const p = r.int(9, 16), q = r.int(4, p - 2), x = r.int(20, 80), y = r.int(20, 80);
      return mc(r, { q: R`A theater sold ${x + y} tickets to a play. Adult tickets cost ${usd(p)} each and student tickets cost ${usd(q)} each. The theater collected ${usd(p * x + q * y)}. Which system of equations represents this situation, where ~a~ is the number of adult tickets and ~s~ is the number of student tickets?`,
        a: R`~a + s = ${x + y}~ and ~${p}a + ${q}s = ${num(p * x + q * y)}~`, w: [R`~a + s = ${x + y}~ and ~${q}a + ${p}s = ${num(p * x + q * y)}~`, R`~a + s = ${num(p * x + q * y)}~ and ~${p}a + ${q}s = ${x + y}~`, R`~${p}a + s = ${x + y}~ and ~a + ${q}s = ${num(p * x + q * y)}~`],
        ex: [R`How many: adults plus students is ${x + y} tickets: ~a + s = ${x + y}~.`, R`How much: ~${p}~ dollars per adult and ~${q}~ dollars per student adds up to ${usd(p * x + q * y)}.`] }); }],
    [2, (r) => { const p = r.int(9, 16), q = r.int(4, p - 2), x = r.int(20, 80), y = r.not(20, 80, x);
      return mc(r, { q: R`A museum sold ${x + y} tickets in one day. Adult tickets cost ${usd(p)} each and child tickets cost ${usd(q)} each. The museum collected a total of ${usd(p * x + q * y)}. How many adult tickets were sold?`, a: x, w: [y, x + y - Math.abs(x - y), x + 5, x - 4], ok: x + y - x === y,
        ex: [R`~a + c = ${x + y}~ and ~${p}a + ${q}c = ${num(p * x + q * y)}~.`, R`Multiply the first by ${q}: ~${q}a + ${q}c = ${num(q * (x + y))}~. Subtract: ~${p - q}a = ${num((p - q) * x)}~.`, R`~a = ${x}~. (${y} is the number of **child** tickets, which is the trap.)`] }); }],
    [2, (r) => { const s = r.int(4, 12), b = s + r.int(4, 15), x = r.int(5, 20), y = r.int(5, 20);
      return gr({ q: R`A truck is carrying ${x + y} boxes. Each small box weighs ${s} pounds and each large box weighs ${b} pounds. The boxes weigh a total of ${num(s * x + b * y)} pounds. How many large boxes is the truck carrying?`, a: y,
        ex: [R`~x + y = ${x + y}~ (boxes) and ~${s}x + ${b}y = ${num(s * x + b * y)}~ (pounds), where ~y~ is large boxes.`, R`Replace ~x~ with ~${x + y} - y~: ~${s}(${x + y} - y) + ${b}y = ${num(s * x + b * y)}~.`, R`~${b - s}y = ${num((b - s) * y)}~, so ~y = ${y}~.`] }); }],
    [2, (r) => { const p = r.int(2, 6), n = r.int(4, 11), a = r.int(2, 5), b = r.int(1, 4), c = r.not(1, 6, a), d = r.int(1, 5);
      if (a * d - b * c === 0) return null;
      return gr({ q: R`At a school store, ${a} pens and ${b} ${b === 1 ? "notebook" : "notebooks"} cost a total of ${usd(a * p + b * n)}. At the same prices, ${c} ${c === 1 ? "pen" : "pens"} and ${d} ${d === 1 ? "notebook" : "notebooks"} cost a total of ${usd(c * p + d * n)}. What is the cost, in dollars, of one notebook?`, a: n,
        ex: [R`~${two(a, b, "p", "n")} = ${a * p + b * n}~ and ~${two(c, d, "p", "n")} = ${c * p + d * n}~.`, R`Solve by elimination, or type both into Desmos with ~x~ for pens and ~y~ for notebooks.`, R`The solution is ~p = ${p}~, ~n = ${n}~. A notebook costs ${usd(n)}.`] }); }],
    [3, (r) => { const lo = 5 * r.int(2, 4), hi = lo + 10 * r.int(2, 4), x = 10 * r.int(2, 6), y = 10 * r.int(2, 6), tot = x + y, pct = (lo * x + hi * y) / tot;
      if (!Number.isInteger(pct)) return null;
      return gr({ q: R`A chemist mixes a ${lo}% salt solution with a ${hi}% salt solution to make ${tot} milliliters of a ${pct}% salt solution. How many milliliters of the ${hi}% salt solution does the chemist use?`, a: y, ok: Math.abs(lo * x + hi * y - pct * tot) < 1e-9,
        ex: [R`Amounts: ~x + y = ${tot}~. Salt: ~${lo / 100}x + ${hi / 100}y = ${num(pct / 100)}(${tot})~.`, R`Multiply the salt equation by 100: ~${lo}x + ${hi}y = ${num(pct * tot)}~.`, R`Subtract ${lo} times the first: ~${hi - lo}y = ${num((hi - lo) * y)}~, so ~y = ${y}~ milliliters.`] }); }],
    [3, (r) => { const k = r.int(2, 4), d = r.int(3, 12), y = r.int(8, 25), x = k * y - d;
      return mc(r, { q: R`Two teams collected a total of ${x + y} pounds of recycling. Team A collected ${d} pounds less than ${k === 2 ? "twice" : `${k} times`} the amount Team B collected. How many pounds did Team A collect?`, a: x, w: [y, k * y + d, x + d, x - y], ok: x === k * y - d,
        ex: [R`Let ~b~ be Team B's pounds. Team A has ~${k}b - ${d}~.`, R`~(${k}b - ${d}) + b = ${x + y}~, so ~${k + 1}b = ${x + y + d}~ and ~b = ${y}~.`, R`Team A: ~${k}(${y}) - ${d} = ${x}~. (${y} is Team B.)`] }); }],
  ],
},
{
  id: "num-sol", name: "No solution, one, or infinitely many", 
  basics: ["Think of two lines. They can **cross once** (one solution), be **parallel** and never meet (no solution), or be the **same line** (infinitely many solutions).", "The slope decides it. Different slopes always cross once.", "With one equation, it is the same idea: each side is a line."],
  spot: ["The words “no solution” or “infinitely many solutions”.", "An equation or system with a mystery constant like ~k~ or ~a~, and a question about its value."],
  method: ["**One solution:** the ~x~ numbers are different.", "**No solution:** the ~x~ numbers match, but the plain numbers don't.", "**Infinitely many:** everything matches.", R`For a system ~ax + by = c~ and ~dx + ey = f~, compare ~\frac{a}{d}~, ~\frac{b}{e}~ and ~\frac{c}{f}~. First two equal, third different: no solution. All three equal: infinitely many.`],
  desmos: { use: "yes", type: ["6x+2y=10", "kx+3y=4"], steps: ["Type both equations. When Desmos offers a slider for ~k~, add it.", "Drag the slider until the lines are parallel (no solution) or on top of each other (infinitely many).", "Sliders move in steps, so use the picture to find the answer and the ratio to confirm the exact value."] },
  traps: ["Saying “no solution” when you get ~x = 0~. Zero is a perfectly good solution.", "Matching the ~x~ numbers and forgetting to check the plain numbers."],
  video: "no solution, one solution, infinitely many solutions",
  T: [
    [1, (r) => { const kind = r.int(0, 2), a = r.int(2, 7), b = r.nz(-6, 6), c = kind === 0 ? r.not(2, 8, a) : a, d = kind === 2 ? a * b : kind === 1 ? a * b + r.nz(-5, 5) : a * b + r.nz(-9, 9);
      const L = ["Exactly one", "Zero", "Infinitely many", "Exactly two"];
      return mc(r, { q: R`How many solutions does the equation ~${a}(x${sg(b)}) = ${poly([c, d])}~ have?`, a: L[kind], w: L.filter((x) => x !== L[kind]), keep: ["Zero", "Exactly one", "Exactly two", "Infinitely many"],
        ex: [R`Multiply out the left side: ~${poly([a, a * b])} = ${poly([c, d])}~.`, kind === 0 ? R`The ~x~ numbers are different (${a} and ${c}), so there is exactly one solution.` : kind === 1 ? R`The ~x~ numbers match but ~${a * b}~ and ~${d}~ do not, so nothing can make it true: zero solutions.` : "Both sides are exactly the same, so every value of ~x~ works: infinitely many."] }); }],
    [2, (r) => { const a = r.int(2, 9), b = r.nz(-9, 9), d = r.not(-9, 9, b, 0);
      return gr({ q: R`~ax${sg(b)} = ${poly([a, d])}~. In the given equation, ~a~ is a constant. If the equation has no solution, what is the value of ~a~?`, a,
        ex: ["No solution means the ~x~ numbers match and the plain numbers don't.", R`~${b}~ and ~${d}~ are already different, so just match the ~x~ numbers: ~a = ${a}~.`] }); }],
    [2, (r) => { const p = r.int(2, 6), q = r.nz(-7, 7), s = p * q;
      return mc(r, { q: R`~${p}(x${sg(q)}) = ${p}x + c~. In the given equation, ~c~ is a constant. If the equation has infinitely many solutions, what is the value of ~c~?`, a: s, w: [q, -s, p, p + q],
        ex: [R`Multiply out: ~${poly([p, s])} = ${p}x + c~.`, R`For infinitely many solutions, both sides must be exactly the same: ~c = ${s}~.`] }); }],
    [2, (r) => { const m = r.nz(-5, 5), b = r.nz(-7, 7), k = r.int(2, 4), b2 = r.not(-7, 7, b, 0);
      return mc(r, { q: R`One of the two equations in a system is ~y = ${poly([m, b])}~. The system has no solution. Which could be the other equation?`, a: `~${two(-m * k, k)} = ${k * b2}~`, ok: b2 !== b,
        w: [`~${two(-m * k, k)} = ${k * b}~`, `~${two(m * k, k)} = ${k * b2}~`, `~y = ${poly([m + 1 || 2, b])}~`],
        ex: [R`No solution means parallel: the same slope, ~${m}~, but a different ~y~-intercept.`, R`Solve the correct choice for ~y~: ~y = ${poly([m, b2])}~. Same slope, different intercept.`, R`~${two(-m * k, k)} = ${k * b}~ is the **same line**, which gives infinitely many solutions.`] }); }],
    [3, (r) => { let a, b; do { a = r.int(2, 7); b = r.int(2, 7); } while (gcd(a, b) > 1); const s = r.pick([1, -1]), j = r.int(2, 5), c = r.int(3, 12), d = r.not(3, 30, c * j);
      return gr({ q: R`~${two(a, s * b)} = ${c}~ and ~kx ${s < 0 ? "-" : "+"} ${b * j}y = ${d}~. In the given system of equations, ~k~ is a constant. If the system has no solution, what is the value of ~k~?`, a: a * j, ok: a / (a * j) === b / (b * j) && d !== c * j,
        ex: [R`Compare the ~y~ numbers: ~${s * b}~ times ${j} is ~${s * b * j}~.`, R`For parallel lines the ~x~ numbers must have the same ratio: ~k = ${a} \cdot ${j} = ${a * j}~.`, R`Check the plain numbers: ~${c} \cdot ${j} = ${c * j}~, not ${d}, so the lines are parallel and not the same.`] }); }],
    [3, (r) => { const a = r.int(2, 5), b = r.int(2, 7), j = r.int(2, 4), c = r.int(2, 9);
      return gr({ q: R`~${two(a, b)} = ${c}~ and ~${a * j}x + py = q~. In the given system of equations, ~p~ and ~q~ are constants. If the system has infinitely many solutions, what is the value of ~p + q~?`, a: b * j + c * j, ok: true,
        ex: [R`Infinitely many solutions means the second equation is a multiple of the first.`, R`~${a}~ became ~${a * j}~, so everything is multiplied by ${j}: ~p = ${b * j}~ and ~q = ${c * j}~.`, R`~p + q = ${b * j + c * j}~.`] }); }],
  ],
},
{
  id: "lin-ineq", name: "Linear inequalities", 
  spot: [R`Signs like ~<~, ~>~, ~\leq~ or ~\geq~.`, "Words like “at least”, “at most”, “no more than”, “minimum” or “maximum”."],
  method: [R`Translate: **at least** is ~\geq~, **at most** and **no more than** are ~\leq~.`, "Solve just like an equation.", "**If you multiply or divide by a negative number, flip the sign.**", "For “how many can they buy”, round in the direction that keeps the rule true. For a graph question, test a point."],
  desmos: { use: "yes", type: ["y>2x-3", "y<=-x+4"], steps: [R`Type the inequality. For ~\leq~ type **<=** and for ~\geq~ type **>=**.`, "Desmos shades the answers. With two inequalities, the answer is where the shading overlaps.", "To test the choices, type each point, like **(2, 5)**, and see which one lands in the overlap."] },
  traps: ["Forgetting to flip the sign after dividing by a negative.", "A point on a **dashed** line is not a solution. A point on a solid line is."],
  video: "linear inequalities and systems of inequalities with Desmos",
  T: [
    [1, (r) => { const a = r.int(2, 7), x = r.nz(-5, 7), b = r.nz(-9, 9), c = -a * x + b, s = r.pick(["<", ">"]), f = s === "<" ? ">" : "<";
      return mc(r, { q: R`Which inequality gives all solutions to ~${poly([-a, b])} ${s} ${c}~?`, a: `~x ${f} ${x}~`, w: [`~x ${s} ${x}~`, `~x ${f} ${-x}~`, `~x ${s} ${-x}~`],
        ex: [R`${b > 0 ? "Subtract" : "Add"} ${Math.abs(b)}: ~-${a}x ${s} ${c - b}~.`, R`Divide by ~-${a}~ and **flip the sign**: ~x ${f} ${x}~.`] }); }],
    [1, (r) => { const f = r.int(5, 30), m = r.int(4, 13), n = r.int(5, 14), extra = r.int(1, m - 1), B = f + m * n + extra;
      return gr({ q: R`Joining an arcade costs ${usd(f)}, and each game costs ${usd(m)}. A visitor has ${usd(B)} to spend in total. What is the greatest number of games the visitor can play after joining?`, a: n, ok: f + m * n <= B && f + m * (n + 1) > B,
        ex: [R`~${f} + ${m}g \leq ${B}~, so ~${m}g \leq ${B - f}~.`, R`~g \leq ${num(Math.round((B - f) / m * 100) / 100)}~${(B - f) / m * 100 % 1 ? " (rounded)" : ""}.`, R`You can't play part of a game, and rounding up would cost too much, so the answer is ${n}.`] }); }],
    [2, (r) => { const a = r.int(8, 15), b = r.not(9, 20, a), H = r.int(15, 30), M = 10 * Math.floor(Math.min(a, b) * H * r.pick([0.6, 0.7, 0.8, 0.9]) / 10);
      return mc(r, { q: R`A student has two jobs. Tutoring pays ${usd(a)} per hour and lifeguarding pays ${usd(b)} per hour. The student can work no more than ${H} hours each week and wants to earn at least ${usd(M)} each week. Which system of inequalities represents this situation, where ~t~ is the hours tutoring and ~g~ is the hours lifeguarding?`,
        a: R`~t + g \leq ${H}~ and ~${a}t + ${b}g \geq ${M}~`, w: [R`~t + g \geq ${H}~ and ~${a}t + ${b}g \leq ${M}~`, R`~t + g \leq ${H}~ and ~${a}t + ${b}g \leq ${M}~`, R`~t + g \geq ${H}~ and ~${a}t + ${b}g \geq ${M}~`],
        ex: [R`“No more than ${H} hours” means ~t + g \leq ${H}~.`, R`“At least ${usd(M)}” means the pay is ~\geq ${M}~: ~${a}t + ${b}g \geq ${M}~.`] }); }],
    [2, (r) => { const m = r.int(1, 3), b = r.int(-5, 0), n = -r.int(1, 2), c = r.int(4, 9), good = (p) => p[1] > m * p[0] + b && p[1] < n * p[0] + c;
      let g, bad = [], t = 0; while ((!g || bad.length < 3) && t++ < 400) { const p = [r.int(-3, 5), r.int(-6, 9)]; if (good(p)) g ||= p; else if (!bad.some((z) => z[0] === p[0] && z[1] === p[1])) { if (bad.length < 3) bad.push(p); } }
      if (!g || bad.length < 3) return null; const s = (p) => `~(${p[0]}, ${p[1]})~`;
      return mc(r, { q: R`~y > ${poly([m, b])}~ and ~y < ${poly([n, c])}~. Which point ~(x, y)~ is a solution to the given system of inequalities?`, a: s(g), w: bad.map(s), ok: good(g) && !bad.some(good),
        ex: [R`Test each point in both inequalities. It must pass **both**.`, R`~(${g[0]}, ${g[1]})~: is ~${g[1]} > ${m * g[0] + b}~? Yes. Is ~${g[1]} < ${n * g[0] + c}~? Yes.`, "In Desmos, type both inequalities and all four points. The right point is where the shading overlaps."] }); }],
    [2, (r) => { const m = r.pick([1, 2, -1, -2]), b = r.int(-3, 3), up = r.pick([true, false]);
      return mc(r, { q: "The shaded region shown represents the solutions to an inequality. Which inequality is it?", fig: { kind: "graph", x: [-6, 6], y: [-6, 6], curves: [{ f: (x) => m * x + b }], shade: { f: (x) => m * x + b, up } },
        a: R`~y ${up ? "\\geq" : "\\leq"} ${poly([m, b])}~`, w: [R`~y ${up ? "\\leq" : "\\geq"} ${poly([m, b])}~`, R`~y ${up ? "\\geq" : "\\leq"} ${poly([-m, b])}~`, R`~y ${up ? "\\leq" : "\\geq"} ${poly([-m, b])}~`],
        ex: [R`The line crosses the ~y~-axis at ~${b}~ and its slope is ~${m}~: ~y = ${poly([m, b])}~.`, `The shading is ${up ? "above" : "below"} the line, so ~y~ is ${up ? "greater" : "less"} than or equal to it.`] }); }],
    [3, (r) => { const a = r.int(9, 14), b = a + r.int(2, 7), x = r.int(4, 12), n = r.int(5, 15), M = a * x + b * n - r.int(0, b - 1);
      return gr({ q: R`A worker earns ${usd(a)} per hour at one job and ${usd(b)} per hour at a second job. This week the worker will spend exactly ${x} hours at the first job. What is the least whole number of hours the worker must spend at the second job to earn at least ${usd(M)} this week?`, a: n, ok: a * x + b * n >= M && a * x + b * (n - 1) < M,
        ex: [R`~${a}(${x}) + ${b}h \geq ${M}~, so ~${b}h \geq ${M - a * x}~.`, R`~h \geq ${num(Math.round((M - a * x) / b * 100) / 100)}~, so ${Number.isInteger((M - a * x) / b) ? "the least whole number is" : "round **up** to"} ${n}.`] }); }],
  ],
},
];
