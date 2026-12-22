import { R, mc, gr, fr, poly, sg, num, gcd, root } from "../lib.js";

const PYTH = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
const pi = (n, d = 1) => { const g = gcd(n, d), a = n / g, b = d / g, top = `${a === 1 ? "" : a}\\pi`; return b === 1 ? top : `\\frac{${top}}{${b}}`; };
// Right triangle with the right angle at bottom left; labels for the two legs and the long side, and the corner names.
const rt = (up, across, hyp, names = ["A", "B", "C"], marks = {}) => ({ kind: "draw", w: 260, h: 190, alt: `Right triangle ${names.join("")} with the right angle at ${names[2]}. Side ${names[1]}${names[2]}: ${up || "not labeled"}. Side ${names[0]}${names[2]}: ${across || "not labeled"}. Side ${names[0]}${names[1]}: ${hyp || "not labeled"}.`,
  items: [["poly", [[50, 150], [220, 150], [50, 35]]], ["sq", 50, 150], ["text", 34, 95, up || ""], ["text", 135, 170, across || ""], ["text", 150, 82, hyp || ""], ["name", 232, 158, names[0]], ["name", 42, 24, names[1]], ["name", 36, 162, names[2]], ...(marks.a ? [["text", 188, 141, marks.a]] : []), ...(marks.b ? [["text", 66, 66, marks.b]] : [])] });

export default [
{
  id: "area", name: "Area, perimeter and scaling", 
  spot: ["Rectangles, triangles, squares or a shape cut out of another.", "“Each side is multiplied by 3. What happens to the area?”"],
  method: [R`Rectangle: ~A = lw~, ~P = 2l + 2w~. Triangle: ~A = \frac{1}{2}bh~. Circle: ~A = \pi r^2~, ~C = 2\pi r~. They are on the reference sheet.`, "Odd shapes: add the pieces, or take the hole away from the whole.", "Scaling: if lengths are multiplied by ~k~, **perimeter** is multiplied by ~k~ but **area** by ~k^2~.", "Going backwards from area to length, take the square root."],
  desmos: { use: "check", type: ["x(x+4)=96"], steps: ["Handy when a side is unknown: type the area equation and click the positive crossing."] },
  traps: ["Multiplying the area by ~k~ instead of ~k^2~.", R`Forgetting the ~\frac{1}{2}~ in a triangle.`],
  video: "area, perimeter and scale factor",
  T: [
    [1, (r) => { const b = 2 * r.int(3, 15), h = r.int(5, 20);
      return gr({ q: R`A triangle has a base of ${b} centimeters and a height of ${h} centimeters. What is the area, in square centimeters, of the triangle?`, a: b * h / 2, ex: [R`~A = \frac{1}{2}bh = \frac{1}{2}(${b})(${h}) = ${b * h / 2}~.`] }); }],
    [1, (r) => { const w = r.int(4, 15), l = r.int(w + 1, 25);
      return mc(r, { q: R`A rectangle has an area of ${l * w} square inches and a length of ${l} inches. What is the perimeter, in inches, of the rectangle?`, a: 2 * (l + w), w: [l + w, w, l * w / 2, 2 * l + w],
        ex: [R`Width: ~${l * w} \div ${l} = ${w}~.`, R`Perimeter: ~2(${l}) + 2(${w}) = ${2 * (l + w)}~ inches.`] }); }],
    [2, (r) => { const k = r.int(3, 9), a = r.int(4, 40);
      return mc(r, { q: R`Square A has an area of ${a} square units. Each side of square B is ${k} times as long as a side of square A. What is the area, in square units, of square B?`, a: a * k * k, w: [a * k, a + k * k, a * 4 * k, a * k * k * k].filter((x) => x !== a * k * k),
        ex: [R`Lengths are multiplied by ${k}, so the area is multiplied by ~${k}^2 = ${k * k}~.`, R`~${a} \cdot ${k * k} = ${num(a * k * k)}~. Multiplying by only ${k} is the trap.`] }); }],
    [2, (r) => { const L = r.int(14, 26), W = r.int(10, L - 2), t = r.int(1, 3), a = L * W - (L - 2 * t) * (W - 2 * t);
      return gr({ q: R`A rectangular picture frame measures ${L} inches by ${W} inches on the outside. The frame is ${t} ${t === 1 ? "inch" : "inches"} wide on all four sides. What is the area, in square inches, of the frame itself (not including the opening)?`, a,
        fig: { kind: "draw", w: 280, h: 180, alt: `Rectangle ${L} by ${W} with a smaller rectangle inside it`, items: [["poly", [[40, 20], [240, 20], [240, 145], [40, 145]], "fill"], ["poly", [[62, 42], [218, 42], [218, 123], [62, 123]], "white"], ["text", 140, 164, `${L} in`], ["text", 20, 84, `${W} in`]] },
        ex: [R`Outside: ~${L} \cdot ${W} = ${L * W}~.`, R`The opening loses ${t} on **both** sides: ~${L - 2 * t} \cdot ${W - 2 * t} = ${(L - 2 * t) * (W - 2 * t)}~.`, R`Frame: ~${L * W} - ${(L - 2 * t) * (W - 2 * t)} = ${a}~.`] }); }],
    [3, (r) => { const k = r.int(2, 9), p = r.int(5, 30);
      return gr({ q: R`Rectangles ~P~ and ~Q~ are similar. The area of rectangle ~Q~ is ${k * k} times the area of rectangle ~P~. If the perimeter of rectangle ~P~ is ${2 * p} inches, what is the perimeter, in inches, of rectangle ~Q~?`, a: 2 * p * k,
        ex: [R`Area is multiplied by ~${k * k}~, so lengths are multiplied by ~\sqrt{${k * k}} = ${k}~.`, R`Perimeter is a length: ~${2 * p} \cdot ${k} = ${2 * p * k}~ inches.`] }); }],
    [3, (r) => { const rr = r.int(2, 9), s = 2 * rr;
      return mc(r, { q: R`A circle is drawn inside a square so that it touches all four sides. The square has a side length of ${s}. What is the area of the region inside the square but outside the circle?`, fig: { kind: "draw", w: 200, h: 190, alt: `Circle inside a square with side ${s}`, items: [["poly", [[30, 15], [170, 15], [170, 155], [30, 155]], "fill"], ["circle", 100, 85, 70, "white"], ["text", 100, 175, String(s)]] },
        a: R`~${s * s} - ${pi(rr * rr)}~`, w: [R`~${s * s} - ${pi(s * s)}~`, R`~${4 * s} - ${pi(s)}~`, R`~${s * s} - ${pi(s)}~`],
        ex: [R`Square: ~${s}^2 = ${s * s}~.`, R`The circle's radius is **half** the side: ${rr}. Its area is ~${pi(rr * rr)}~.`, R`Subtract: ~${s * s} - ${pi(rr * rr)}~.`] }); }],
  ],
},
{
  id: "volume", name: "Volume and surface area", 
  spot: ["Boxes, cylinders, cones, spheres or pyramids.", "“How much does it hold?”"],
  method: ["Open the **reference sheet**. Every volume formula you need is on it.", "Write the formula, then put in the numbers you know.", "Check: did they give the **diameter**? Cut it in half first.", "Solve for the missing piece. Leave ~\\pi~ in if the choices have ~\\pi~."],
  desmos: { use: "check", type: ["pi*3^2*x=63pi"], steps: ["Type the formula with ~x~ for the missing length and click the crossing.", "Type **pi** and Desmos turns it into the symbol."] },
  traps: ["Using the diameter as the radius.", R`Forgetting the ~\frac{1}{3}~ for cones and pyramids.`],
  video: "volume of cylinders, cones, spheres and prisms",
  T: [
    [1, (r) => { const l = r.int(3, 12), w = r.int(3, 10), h = r.int(3, 15);
      return gr({ q: R`A box in the shape of a rectangular prism is ${l} inches long and ${w} inches wide, and has a volume of ${l * w * h} cubic inches. What is the height, in inches, of the box?`, a: h, ex: [R`~V = lwh~: ~${l * w * h} = ${l} \cdot ${w} \cdot h = ${l * w}h~.`, R`~h = ${h}~ inches.`] }); }],
    [1, (r) => { const a = r.int(2, 9), h = r.not(3, 15, a);
      return mc(r, { q: R`A right circular cylinder has a radius of ${a} centimeters and a height of ${h} centimeters. What is the volume, in cubic centimeters, of the cylinder?`, a: R`~${pi(a * a * h)}~`, w: [R`~${pi(2 * a * h)}~`, R`~${pi(a * h)}~`, R`~${pi(a * h * h)}~`, R`~${pi(4 * a * a * h)}~`],
        ex: [R`~V = \pi r^2 h = \pi (${a})^2(${h}) = ${pi(a * a * h)}~.`] }); }],
    [2, (r) => { const a = r.int(2, 9), h = r.int(3, 16);
      return gr({ q: R`A right circular cylinder has a volume of ~${pi(a * a * h)}~ cubic feet and a base **diameter** of ${2 * a} feet. What is the height, in feet, of the cylinder?`, a: h,
        ex: [R`Radius is half the diameter: ${a}.`, R`~\pi (${a})^2 h = ${pi(a * a * h)}~, so ~${a * a}h = ${a * a * h}~.`, R`~h = ${h}~ feet.`] }); }],
    [2, (r) => { const s = r.int(3, 12);
      return mc(r, { q: R`A cube has a volume of ${num(s ** 3)} cubic centimeters. What is the surface area, in square centimeters, of the cube?`, a: 6 * s * s, w: [s * s, 4 * s * s, s, 12 * s],
        ex: [R`Side: the number whose cube is ${num(s ** 3)}, which is ${s}.`, R`Six square faces: ~6 \cdot ${s}^2 = ${6 * s * s}~.`] }); }],
    [2, (r) => { const a = 3 * r.int(1, 4), cone = r.pick([true, false]), h = r.int(4, 14);
      return cone ? mc(r, { q: R`A right circular cone has a base radius of ${a} inches and a height of ${h} inches. What is the volume, in cubic inches, of the cone?`, a: R`~${pi(a * a * h / 3)}~`, w: [R`~${pi(a * a * h)}~`, R`~${pi(2 * a * h, 3)}~`, R`~${pi(a * h)}~`, R`~${pi(4 * a * a * h / 3)}~`], ex: [R`~V = \frac{1}{3}\pi r^2 h~ (on the reference sheet).`, R`~\frac{1}{3}\pi(${a * a})(${h}) = ${pi(a * a * h / 3)}~.`] })
        : mc(r, { q: R`A sphere has a **diameter** of ${2 * a} inches. What is the volume, in cubic inches, of the sphere?`, a: R`~${pi(4 * a ** 3 / 3)}~`, w: [R`~${pi(4 * (2 * a) ** 3 / 3)}~`, R`~${pi(a ** 3)}~`, R`~${pi(4 * a * a)}~`], ex: [R`Radius is half of ${2 * a}: ${a}.`, R`~V = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi(${a ** 3}) = ${pi(4 * a ** 3 / 3)}~.`] }); }],
    [3, (r) => { const k = r.int(2, 5), v = r.int(4, 30);
      return gr({ q: R`Two right circular cylinders are similar. The height of the larger cylinder is ${k} times the height of the smaller cylinder. The volume of the smaller cylinder is ${v} cubic inches. What is the volume, in cubic inches, of the larger cylinder?`, a: v * k ** 3,
        ex: [R`Similar means **every** length is multiplied by ${k}.`, R`Volume has three lengths in it, so it is multiplied by ~${k}^3 = ${k ** 3}~.`, R`~${v} \cdot ${k ** 3} = ${num(v * k ** 3)}~.`] }); }],
  ],
},
{
  id: "angles", name: "Lines, angles and triangles", 
  basics: ["A straight line is ~180^\\circ~.", "The three angles in any triangle add to ~180^\\circ~.", "When two lines cross, the angles across from each other (**vertical angles**) are equal."],
  spot: ["Crossing lines, parallel lines with a line cutting through them, or a triangle with angles marked."],
  method: ["Mark everything you know on the picture on your scratch paper.", "Parallel lines cut by a third line make only **two** sizes of angle: big and small. All the bigs are equal, all the smalls are equal, and big + small = ~180^\\circ~.", "Triangle: the angles add to ~180^\\circ~. Two equal sides mean two equal angles, **across from** those sides.", "An outside (exterior) angle equals the **two far inside angles** added together."],
  desmos: { use: "no", steps: ["Not needed, unless you want to solve a small equation such as ~3x + 10 + 2x = 180~."] },
  traps: ["Assuming a picture is to scale or that lines are parallel when it doesn't say so.", "Finding ~x~ when they want the angle, or the other way around."],
  video: "parallel lines, transversals and triangle angles",
  T: [
    [1, (r) => { const a = r.int(25, 80), b = r.int(25, 85);
      return gr({ q: R`In triangle ~ABC~, the measure of angle ~A~ is ~${a}^\circ~ and the measure of angle ~B~ is ~${b}^\circ~. What is the measure, in degrees, of angle ~C~?`, a: 180 - a - b, ex: [R`~180 - ${a} - ${b} = ${180 - a - b}~.`] }); }],
    [1, (r) => { const a = r.int(35, 75), same = r.pick([true, false]);
      return mc(r, { q: R`In the figure, lines ~m~ and ~n~ are parallel. What is the value of ~x~? (Figure not drawn to scale.)`, fig: { kind: "draw", w: 300, h: 200, alt: `Two parallel lines cut by a third line. One angle is ${a} degrees and another is x degrees.`, items: [["line", 20, 60, 270, 60], ["line", 20, 140, 270, 140], ["line", 90, 185, 210, 15], ["name", 284, 60, "m"], ["name", 284, 140, "n"], ["text", 208, 47, `${a}°`], same ? ["text", 152, 127, "x°"] : ["text", 98, 127, "x°"]] },
        a: same ? a : 180 - a, w: [same ? 180 - a : a, 90 - a > 0 ? 90 - a : 2 * a, 90, a + 90],
        ex: [`The line makes only two sizes of angle with the parallel lines: ${a}° and ${180 - a}°.`, same ? "~x~ is in the matching corner (corresponding angle), so they are equal." : R`~x~ is one of the big ones, so ~x = 180 - ${a} = ${180 - a}~.`] }); }],
    [2, (r) => { const a = r.int(30, 80), b = r.int(30, 80);
      return gr({ q: R`In the figure, points ~A~, ~C~ and ~D~ lie on a line. What is the value of ~x~? (Figure not drawn to scale.)`, fig: { kind: "draw", w: 320, h: 190, alt: `Triangle ABC with angle A ${a} degrees and angle B ${b} degrees. The exterior angle at C is x degrees.`, items: [["poly", [[40, 150], [105, 30], [215, 150]]], ["line", 215, 150, 300, 150], ["name", 28, 160, "A"], ["name", 105, 18, "B"], ["name", 215, 168, "C"], ["name", 306, 164, "D"], ["text", 68, 139, `${a}°`], ["text", 108, 62, `${b}°`], ["text", 234, 137, "x°"]] }, a: a + b,
        ex: [R`An outside angle equals the two far inside angles added: ~${a} + ${b} = ${a + b}~.`, R`(Or: the inside angle at ~C~ is ~${180 - a - b}^\circ~, and ~180 - ${180 - a - b} = ${a + b}~.)`] }); }],
    [2, (r) => { const v = 2 * r.int(10, 65);
      return gr({ q: R`In triangle ~PQR~, side ~PQ~ and side ~PR~ have the same length. The measure of angle ~P~ is ~${v}^\circ~. What is the measure, in degrees, of angle ~Q~?`, a: (180 - v) / 2,
        ex: [R`~PQ = PR~, so the angles across from them, ~R~ and ~Q~, are equal.`, R`They share what is left: ~\frac{180 - ${v}}{2} = ${(180 - v) / 2}~.`] }); }],
    [2, (r) => { const x = r.int(8, 25), a = r.int(2, 5), b = r.int(1, 30), c = r.int(1, a - 1), d = a * x + b - c * x, ang = a * x + b; if (ang >= 170 || ang === 90) return null;
      return mc(r, { q: R`Two lines intersect. A pair of vertical angles have measures of ~(${poly([a, b])})^\circ~ and ~(${poly([c, d])})^\circ~. What is the measure, in degrees, of one of these angles?`, a: ang, w: [x, 180 - ang, ang + b, ang - 10], ok: c * x + d === ang,
        ex: [R`Vertical angles are equal: ~${poly([a, b])} = ${poly([c, d])}~.`, R`~x = ${x}~. That is not the answer yet.`, R`The angle: ~${a}(${x}) + ${b} = ${ang}~ degrees.`] }); }],
    [3, (r) => { const x = r.int(10, 24), a = r.int(2, 4), b = r.int(1, 3), p = r.int(5, 20), q = 180 - a * x - b * x - x - p; if (q < 1 || q > 80) return null;
      return gr({ q: R`The angles of a triangle measure ~${a}x^\circ~, ~(${poly([b, p])})^\circ~ and ~(x + ${q})^\circ~. What is the value of ~x~?`, a: x, ok: a * x + b * x + p + x + q === 180,
        ex: [R`Add them to 180: ~${a}x + ${poly([b, p])} + x + ${q} = 180~.`, R`~${a + b + 1}x + ${p + q} = 180~, so ~${a + b + 1}x = ${180 - p - q}~.`, R`~x = ${x}~.`] }); }],
  ],
},
{
  id: "similar", name: "Similar and congruent triangles", 
  basics: ["**Similar** triangles have the same shape but can be different sizes. Their angles are equal and their sides are in the same ratio.", "**Congruent** triangles are the same shape **and** the same size."],
  spot: ["“Triangle ~ABC~ is similar to triangle ~DEF~.”", "A small triangle inside a big one, with a parallel line.", "Shadows."],
  method: ["Match the corners by the **order of the letters**. ~ABC~ similar to ~DEF~ means ~A~ goes with ~D~, ~B~ with ~E~, ~C~ with ~F~.", "Write matching sides as equal fractions, small over big both times.", "Cross-multiply and solve.", "Matching angles are **equal**. Never multiply an angle by the scale."],
  desmos: { use: "check", type: ["6x=9*10"], steps: [R`Cross-multiply first: ~\frac{6}{9} = \frac{10}{x}~ becomes ~6x = 9 \cdot 10~.`, "Type that and click the crossing."] },
  traps: ["In a triangle inside a triangle, using just the bottom **piece** instead of the whole side.", "Multiplying angles by the scale factor."],
  video: "similar triangles",
  T: [
    [1, (r) => { const a = r.int(25, 75), k = r.int(2, 5);
      return gr({ q: R`Triangle ~ABC~ is similar to triangle ~DEF~, where ~A~ corresponds to ~D~ and ~B~ corresponds to ~E~. Each side of triangle ~DEF~ is ${k} times the length of the corresponding side of triangle ~ABC~. The measure of angle ~A~ is ~${a}^\circ~. What is the measure, in degrees, of angle ~D~?`, a,
        ex: ["Similar triangles have **equal** angles, no matter how big they are.", R`Angle ~D~ matches angle ~A~: ~${a}^\circ~.`] }); }],
    [1, (r) => { const k = r.int(2, 5), a = r.int(3, 9), b = r.not(4, 14, a);
      return gr({ q: R`Triangle ~ABC~ is similar to triangle ~XYZ~, where ~A~, ~B~ and ~C~ correspond to ~X~, ~Y~ and ~Z~. If ~AB = ${a}~, ~BC = ${b}~ and ~XY = ${a * k}~, what is the length of ~YZ~?`, a: b * k,
        ex: [R`~XY~ matches ~AB~: the scale is ~${a * k} \div ${a} = ${k}~.`, R`~YZ~ matches ~BC~: ~${b} \cdot ${k} = ${b * k}~.`] }); }],
    [2, (r) => { const h = r.int(4, 7), s = r.int(2, 9), k = r.int(3, 9);
      return gr({ q: R`At the same time of day, a ${h}-foot-tall post casts a shadow that is ${s} feet long and a tree casts a shadow that is ${s * k} feet long. How tall, in feet, is the tree?`, a: h * k,
        ex: [R`~\frac{\text{height}}{\text{shadow}}~ is the same for both: ~\frac{${h}}{${s}} = \frac{x}{${s * k}}~.`, R`The shadow is ${k} times as long, so the tree is ~${h} \cdot ${k} = ${h * k}~ feet tall.`] }); }],
    [2, (r) => { const ad = r.int(2, 8), db = r.int(2, 9), u = r.int(1, 4), de = ad * u, bc = (ad + db) * u;
      return mc(r, { q: R`In triangle ~ABC~, point ~D~ is on side ~AB~ and point ~E~ is on side ~AC~. Segment ~DE~ is parallel to segment ~BC~. What is the length of ~BC~? (Figure not drawn to scale.)`, fig: { kind: "draw", w: 300, h: 215, alt: `Triangle ABC with DE parallel to BC. AD is ${ad}, DB is ${db}, DE is ${de}.`, items: [["poly", [[150, 25], [40, 180], [260, 180]]], ["line", 95, 102, 205, 102], ["name", 150, 13, "A"], ["name", 28, 190, "B"], ["name", 272, 190, "C"], ["name", 80, 98, "D"], ["name", 220, 98, "E"], ["text", 108, 60, String(ad)], ["text", 50, 142, String(db)], ["text", 150, 117, String(de)]] },
        a: bc, w: [db * u, de + db, bc + ad, de * 2, bc - 1],
        ex: [R`Triangle ~ADE~ is similar to triangle ~ABC~, because ~DE~ is parallel to ~BC~.`, R`Use the **whole** side ~AB = ${ad} + ${db} = ${ad + db}~: ~\frac{${ad}}{${ad + db}} = \frac{${de}}{BC}~.`, R`~BC = ${bc}~. Using ~${db}~ instead of ~${ad + db}~ is the trap.`] }); }],
    [3, (r) => { const a = r.int(30, 70), b = r.int(35, 75);
      return mc(r, { q: R`In triangles ~ABC~ and ~DEF~, angle ~A~ and angle ~D~ each measure ~${a}^\circ~. Which additional piece of information is sufficient to prove that the triangles are similar?`, a: R`Angle ~B~ and angle ~E~ each measure ~${b}^\circ~.`, w: [R`Side ~AB~ and side ~DE~ have equal length.`, R`Side ~BC~ is twice as long as side ~EF~.`, R`Angle ~B~ measures ~${b}^\circ~.`],
        ex: ["If **two** pairs of angles match, the third must match too, so the triangles are similar.", R`One matching pair (~A~ and ~D~) is given, so one more matching pair is enough.`, "A single side, or an angle in only one of the triangles, is not enough."] }); }],
    [3, (r) => { const [p, q, h] = r.pick(PYTH), k = r.int(2, 5), s = r.pick([true, false]); if (s && k === 1) return null;
      return gr({ q: R`Triangle ~ABC~ is similar to triangle ~DEF~, where angles ~C~ and ~F~ are right angles and ~A~ corresponds to ~D~. In triangle ~ABC~, ~BC = ${p * k}~ and ~AB = ${h * k}~. What is the value of ~\sin D~?`, a: [p, h], ok: p * p + q * q === h * h,
        ex: [R`Angle ~D~ equals angle ~A~, so ~\sin D = \sin A~. The sizes of the triangles don't matter.`, R`~\sin A = \frac{\text{opposite}}{\text{hypotenuse}} = \frac{${p * k}}{${h * k}} = ${fr(p, h)}~.`] }); }],
  ],
},
{
  id: "right-tri", name: "Pythagorean theorem and special right triangles", 
  basics: ["In a right triangle, the longest side (across from the square corner) is the **hypotenuse**. The other two are **legs**.", "~a^2 + b^2 = c^2~, where ~c~ is the hypotenuse.", R`Two special triangles are on the reference sheet: 45-45-90 with sides ~s, s, s\sqrt{2}~, and 30-60-90 with sides ~x, x\sqrt{3}, 2x~.`],
  spot: ["A right triangle and two known sides.", R`Angles of ~30^\circ~, ~45^\circ~ or ~60^\circ~, or choices with ~\sqrt{2}~ or ~\sqrt{3}~.`, "The diagonal of a square or rectangle, a ladder on a wall."],
  method: ["Find the hypotenuse first. It is always ~c~.", "Look for a common set: 3-4-5, 5-12-13, 8-15-17, 7-24-25 and their multiples (6-8-10, 10-24-26).", R`45-45-90: leg to hypotenuse, multiply by ~\sqrt{2}~.`, R`30-60-90: the **short leg** is across from ~30^\circ~. Double it for the hypotenuse. Multiply it by ~\sqrt{3}~ for the long leg.`],
  desmos: { use: "check", type: ["sqrt(17^2-8^2)", "5sqrt(3)"], steps: ["Use it to calculate roots.", R`If the choices have ~\sqrt{3}~, type each one to get a decimal you can compare.`] },
  traps: ["Adding when you should subtract: if you **have** the hypotenuse, ~\\text{leg}^2 = c^2 - \\text{other}^2~.", R`Putting ~\sqrt{3}~ on the wrong side. The long leg gets it, not the hypotenuse.`],
  video: "Pythagorean theorem, 30-60-90 and 45-45-90 triangles",
  T: [
    [1, (r) => { const [a, b, c] = r.pick(PYTH), k = r.int(1, 3);
      return gr({ q: "What is the length of the hypotenuse of the right triangle shown? (Figure not drawn to scale.)", fig: rt(String(a * k), String(b * k), "?"), a: c * k, ok: a * a + b * b === c * c,
        ex: [R`~${a * k}^2 + ${b * k}^2 = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2}~.`, R`~\sqrt{${(c * k) ** 2}} = ${c * k}~.`, k > 1 ? `Shortcut: it is ${a}-${b}-${c} times ${k}.` : `Shortcut: ${a}-${b}-${c} is one of the sets worth memorizing.`] }); }],
    [1, (r) => { const [a, b, c] = r.pick(PYTH), k = r.int(1, 3);
      return mc(r, { q: R`A ladder that is ${c * k} feet long leans against a vertical wall. The bottom of the ladder is ${a * k} feet from the wall on level ground. How many feet above the ground does the ladder touch the wall?`, a: b * k, w: [(c - a) * k, (a + c) * k, b * k + 2, b * k - 1],
        ex: [R`The ladder is the **hypotenuse**: ~h^2 = ${c * k}^2 - ${a * k}^2 = ${(b * k) ** 2}~.`, R`~h = ${b * k}~ feet. Just subtracting ${c * k} and ${a * k} is the trap.`] }); }],
    [2, (r) => { const s = r.int(3, 15);
      return mc(r, { q: R`A square has a side length of ${s} centimeters. What is the length, in centimeters, of a diagonal of the square?`, a: R`~${s}\sqrt{2}~`, w: [R`~${s}\sqrt{3}~`, `~${2 * s}~`, R`~${2 * s}\sqrt{2}~`],
        ex: ["The diagonal cuts the square into two 45-45-90 triangles.", R`Leg to hypotenuse: multiply by ~\sqrt{2}~. ~${s}\sqrt{2}~.`] }); }],
    [2, (r) => { const s = r.int(3, 14), wh = r.pick(["hyp", "long"]);
      return mc(r, { q: R`In a right triangle, one angle measures ~30^\circ~. The side opposite the ~30^\circ~ angle has a length of ${s}. What is the length of the ${wh === "hyp" ? "hypotenuse" : "side opposite the ~60^\\circ~ angle"}?`, a: wh === "hyp" ? `~${2 * s}~` : R`~${s}\sqrt{3}~`, w: [wh === "hyp" ? R`~${s}\sqrt{3}~` : `~${2 * s}~`, R`~${s}\sqrt{2}~`, R`~${2 * s}\sqrt{3}~`],
        ex: [R`30-60-90 sides are ~x~, ~x\sqrt{3}~ and ~2x~, with ~x~ across from ~30^\circ~.`, wh === "hyp" ? R`~x = ${s}~, so the hypotenuse is ~2x = ${2 * s}~.` : R`~x = ${s}~, so the side across from ~60^\circ~ is ~${s}\sqrt{3}~.`] }); }],
    [3, (r) => { const s = 2 * r.int(2, 10);
      return mc(r, { q: R`An equilateral triangle has a side length of ${s}. What is the area of the triangle?`, a: R`~${root(3, s * s / 4)}~`, w: [R`~${root(3, s * s / 2)}~`, `~${s * s / 2}~`, R`~${root(3, s / 2)}~`],
        ex: [R`Cut it in half to get a 30-60-90 triangle with short leg ${s / 2}.`, R`The height is ~${root(3, s / 2)}~.`, R`Area: ~\frac{1}{2}(${s})(${root(3, s / 2)}) = ${root(3, s * s / 4)}~.`] }); }],
    [3, (r) => { const k = r.int(3, 12);
      return gr({ q: R`An isosceles right triangle has a hypotenuse of length ~${root(2, k)}~. What is the perimeter of the triangle minus the length of its hypotenuse?`, a: 2 * k,
        ex: [R`45-45-90: hypotenuse is ~\text{leg} \cdot \sqrt{2}~, so each leg is ${k}.`, R`Take away the hypotenuse and only the two legs are left: ~${k} + ${k} = ${2 * k}~.`] }); }],
  ],
},
{
  id: "trig", name: "Sine, cosine and tangent", 
  basics: ["Trig is a way to compare sides of a right triangle. It only needs three ratios.", "Stand at the angle. **Opposite** is the side across from you. **Adjacent** is the leg next to you. **Hypotenuse** is the longest side.", R`**SOH CAH TOA:** ~\sin = \frac{O}{H}~, ~\cos = \frac{A}{H}~, ~\tan = \frac{O}{A}~.`, "Example: in a 3-4-5 triangle, stand at the angle across from the 3. Then sine is ~\\frac{3}{5}~, cosine is ~\\frac{4}{5}~ and tangent is ~\\frac{3}{4}~."],
  spot: [R`~\sin~, ~\cos~ or ~\tan~.`, R`Two angles that add to ~90^\circ~.`],
  method: ["Sketch the right triangle and label O, A and H from the angle they name.", "If a side is missing, find it with the Pythagorean theorem.", "Write the ratio with SOH CAH TOA.", R`**The favorite trick:** ~\sin(x) = \cos(90^\circ - x)~. If two angles add to ~90^\circ~, the sine of one equals the cosine of the other.`],
  desmos: { use: "check", type: ["sin(30)"], steps: ["Click the wrench and choose **Degrees** first. Desmos starts in radians.", "Then type things like **20sin(35)**.", "Most SAT trig questions want a fraction, and a sketch is faster."] },
  traps: ["Leaving Desmos in radians when the question uses degrees.", "Labeling opposite and adjacent from the wrong angle."],
  video: "SOH CAH TOA and sine cosine complementary angles",
  T: [
    [1, (r) => { const [a, b, c] = r.pick(PYTH), f = r.pick(["sin", "cos", "tan"]), v = { sin: [a, c], cos: [b, c], tan: [a, b] }[f];
      return mc(r, { q: R`In the right triangle shown, what is the value of ~\${f} A~? (Figure not drawn to scale.)`.replace("\\${f}", "\\" + f), fig: rt(String(a), String(b), String(c)), a: `~${fr(...v)}~`, w: [`~${fr(b, c)}~`, `~${fr(a, c)}~`, `~${fr(a, b)}~`, `~${fr(b, a)}~`],
        ex: [R`From angle ~A~: opposite is ${a}, adjacent is ${b}, hypotenuse is ${c}.`, { sin: R`Sine is opposite over hypotenuse: ~${fr(a, c)}~.`, cos: R`Cosine is adjacent over hypotenuse: ~${fr(b, c)}~.`, tan: R`Tangent is opposite over adjacent: ~${fr(a, b)}~.` }[f]] }); }],
    [2, (r) => { const [a, , c] = r.pick(PYTH), f = r.pick([["sin", "cos"], ["cos", "sin"]]);
      return gr({ q: R`In right triangle ~ABC~, angle ~C~ is the right angle and ~\@1 A = \frac{${a}}{${c}}~. What is the value of ~\@2 B~?`.replace("@1", f[0]).replace("@2", f[1]), a: [a, c],
        ex: [R`Angles ~A~ and ~B~ add to ~90^\circ~, because ~C~ is the right angle.`, `So the ${f[0] === "sin" ? "sine" : "cosine"} of one equals the ${f[1] === "sin" ? "sine" : "cosine"} of the other: ~${fr(a, c)}~. No calculating.`] }); }],
    [2, (r) => { const [a, b, c] = r.pick(PYTH), [x, y] = r.pick([[a, b], [b, a]]);
      return mc(r, { q: R`In triangle ~ABC~, angle ~C~ is a right angle and ~\tan A = \frac{${x}}{${y}}~. What is the value of ~\sin A~?`, a: `~${fr(x, c)}~`, w: [`~${fr(y, c)}~`, `~${fr(y, x)}~`, `~${fr(c, x)}~`],
        ex: [R`Tangent is opposite over adjacent, so sketch opposite ${x} and adjacent ${y}.`, R`Hypotenuse: ~\sqrt{${x}^2 + ${y}^2} = ${c}~.`, R`~\sin A = ${fr(x, c)}~.`] }); }],
    [2, (r) => { const [a, , c] = r.pick(PYTH), k = r.int(2, 9);
      return gr({ q: R`In right triangle ~PQR~, angle ~R~ is the right angle, ~\sin P = \frac{${a}}{${c}}~, and the hypotenuse ~PQ~ has a length of ${c * k}. What is the length of side ~QR~?`, a: a * k,
        ex: [R`~QR~ is opposite angle ~P~: ~\sin P = \frac{QR}{PQ}~.`, R`~\frac{${a}}{${c}} = \frac{QR}{${c * k}}~, so ~QR = ${a * k}~.`] }); }],
    [2, (r) => { const x = r.int(11, 79);
      return mc(r, { q: R`Which expression is equal to ~\sin ${x}^\circ~?`, a: R`~\cos ${90 - x}^\circ~`, w: [R`~\cos ${x}^\circ~`, R`~\cos ${180 - x}^\circ~`, R`~\sin ${90 - x}^\circ~`], ok: x !== 45,
        ex: [R`~\sin(x) = \cos(90^\circ - x)~.`, R`~90 - ${x} = ${90 - x}~, so it equals ~\cos ${90 - x}^\circ~.`] }); }],
    [3, (r) => { const x = r.int(5, 18), a = r.int(1, 3), c = r.int(1, 3), b = r.int(1, 25), d = 90 - a * x - c * x - b; if (d < 1 || a * x + b >= 90) return null;
      return gr({ q: R`~\sin(${poly([a, b])})^\circ = \cos(${poly([c, d])})^\circ~. In the given equation, both angles are acute. What is the value of ~x~?`, a: x, ok: a * x + b + c * x + d === 90,
        ex: [R`Sine of one equals cosine of the other, so the angles add to ~90^\circ~.`, R`~${poly([a, b])} + ${poly([c, d])} = 90~, so ~${a + c}x = ${90 - b - d}~.`, R`~x = ${x}~.`] }); }],
  ],
},
{
  id: "circle-eq", name: "Equation of a circle", 
  basics: ["A circle is every point that is the same distance (the **radius**) from the center.", "~(x - h)^2 + (y - k)^2 = r^2~ has its center at ~(h, k)~ and radius ~r~.", "Example: ~(x - 3)^2 + (y + 2)^2 = 25~ has center ~(3, -2)~ and radius ~5~."],
  spot: ["~x^2~ and ~y^2~ in the same equation.", "“Center”, “radius” or “diameter” in the ~xy~-plane."],
  method: ["Center: **flip the signs** inside the parentheses.", "Radius: take the **square root** of the number on the right.", R`Messy form such as ~x^2 + 6x + y^2 - 4y = 12~: complete the square. Take half of each middle number, square it, and add it to **both** sides.`, "Given two ends of a diameter: the center is the midpoint, and the radius is half the distance."],
  desmos: { use: "yes", type: ["x^2+6x+y^2-4y=12"], steps: ["Type the equation exactly as given, even the messy form. Desmos draws the circle.", "Click the grey dots at the very **top** and very **bottom**. Halfway between them is the center, and half the distance between them is the radius. (The other dots are only where the circle crosses the axes.)", "No completing the square. This is a huge time saver."] },
  traps: ["Saying the radius is 25 when the equation ends in ~= 25~. It is 5.", "Forgetting to flip the signs of the center."],
  video: "equation of a circle, completing the square, circles in Desmos",
  T: [
    [1, (r) => { const h = r.nz(-9, 9), k = r.nz(-9, 9), a = r.int(2, 10);
      return mc(r, { q: R`In the ~xy~-plane, a circle has the equation ~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${a * a}~. What is the center of the circle?`, a: `~(${h}, ${k})~`, w: [`~(${-h}, ${-k})~`, `~(${-h}, ${k})~`, `~(${h}, ${-k})~`, `~(${k}, ${h})~`],
        ex: ["Flip the signs inside the parentheses.", R`Center ~(${h}, ${k})~.`] }); }],
    [1, (r) => { const h = r.nz(-9, 9), k = r.nz(-9, 9), a = r.int(3, 14);
      return gr({ q: R`The equation ~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${a * a}~ represents a circle in the ~xy~-plane. What is the length of the **diameter** of the circle?`, a: 2 * a,
        ex: [R`~r^2 = ${a * a}~, so ~r = ${a}~.`, R`Diameter is twice the radius: ${2 * a}.`] }); }],
    [2, (r) => { const h = r.nz(-8, 8), k = r.nz(-8, 8), a = r.int(2, 9);
      return mc(r, { q: R`A circle in the ~xy~-plane has its center at ~(${h}, ${k})~ and a radius of ${a}. Which equation represents the circle?`, a: `~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${a * a}~`, w: [`~(x${sg(h)})^2 + (y${sg(k)})^2 = ${a * a}~`, `~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${a}~`, `~(x${sg(h)})^2 + (y${sg(k)})^2 = ${a}~`].concat(`~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${2 * a}~`),
        ex: [R`~(x - h)^2 + (y - k)^2 = r^2~.`, R`Put in the center and square the radius: ~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${a * a}~.`] }); }],
    [2, (r) => { const h = r.nz(-6, 6), k = r.nz(-6, 6), d = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5], [0, 7, 7]]);
      return gr({ q: R`A circle in the ~xy~-plane has its center at ~(${h}, ${k})~ and passes through the point ~(${h + d[0]}, ${k + d[1]})~. What is the radius of the circle?`, a: d[2], ok: d[0] ** 2 + d[1] ** 2 === d[2] ** 2,
        ex: ["The radius is the distance from the center to any point on the circle.", R`Across ${d[0]}, up ${d[1]}: ~\sqrt{${d[0]}^2 + ${d[1]}^2} = ${d[2]}~.`] }); }],
    [3, (r) => { const h = r.nz(-7, 7), k = r.nz(-7, 7), a = r.int(2, 11), c = a * a - h * h - k * k; if (!c) return null;
      return gr({ q: R`~x^2 ${-2 * h < 0 ? "-" : "+"} ${2 * Math.abs(h)}x + y^2 ${-2 * k < 0 ? "-" : "+"} ${2 * Math.abs(k)}y = ${c}~. The graph of the given equation in the ~xy~-plane is a circle. What is the length of the radius of the circle?`, a, ok: c + h * h + k * k === a * a,
        ex: [R`Half of ~${-2 * h}~ is ~${-h}~, squared is ${h * h}. Half of ~${-2 * k}~ is ~${-k}~, squared is ${k * k}. Add both to each side.`, R`~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${c} + ${h * h} + ${k * k} = ${a * a}~.`, R`~r = ${a}~. In Desmos: type it in and measure.`] }); }],
    [3, (r) => { const h = r.nz(-6, 6), k = r.nz(-6, 6), a = r.int(2, 8);
      return mc(r, { q: R`In the ~xy~-plane, the points ~(${h - a}, ${k})~ and ~(${h + a}, ${k})~ are the endpoints of a diameter of a circle. Which equation represents the circle?`, a: `~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${a * a}~`, w: [`~(x${sg(-h)})^2 + (y${sg(-k)})^2 = ${4 * a * a}~`, `~(x${sg(h)})^2 + (y${sg(k)})^2 = ${a * a}~`, `~(x${sg(h)})^2 + (y${sg(k)})^2 = ${4 * a * a}~`],
        ex: [R`Center is the midpoint: ~(${h}, ${k})~.`, R`The diameter is ${2 * a} long, so the radius is ${a}, and ~r^2 = ${a * a}~.`] }); }],
  ],
},
{
  id: "arcs", name: "Arcs, sectors and radians", 
  basics: ["An **arc** is a piece of the circle's edge. A **sector** is a slice, like pizza.", "Whatever fraction the angle is of ~360^\\circ~, the arc is that fraction of the circumference and the sector is that fraction of the area.", R`**Radians** are another way to measure angles: ~180^\circ = \pi~ radians.`],
  spot: ["“Arc”, “sector”, “central angle” or “radians”."],
  method: [R`Fraction of the circle: ~\frac{\text{angle}}{360}~.`, R`Arc length: that fraction of ~2\pi r~. Sector area: that fraction of ~\pi r^2~.`, R`Degrees to radians: multiply by ~\frac{\pi}{180}~. Radians to degrees: multiply by ~\frac{180}{\pi}~.`, "An angle with its corner **on** the circle is half the arc it opens to. A line that just touches a circle (tangent) makes a right angle with the radius."],
  desmos: { use: "check", type: ["60/360 → *2pi*9"], steps: ["Type the fraction, press the **right arrow** to get out of it, then type the rest.", "Compare the decimal with the choices: type each choice too, such as **3pi**."] },
  traps: ["Using the area formula for an arc, or the circumference for a sector.", "Using the diameter as the radius."],
  video: "arc length, sector area and radians",
  T: [
    [1, (r) => { const d = r.pick([30, 45, 60, 90, 120, 135, 150, 210, 225, 240, 270, 300]);
      return mc(r, { q: R`An angle has a measure of ~${d}^\circ~. What is the measure of the angle in radians?`, a: R`~${pi(d, 180)}~`, w: [R`~${pi(d, 360)}~`, R`~${pi(180, d)}~`, R`~${pi(d, 90)}~`],
        ex: [R`Multiply by ~\frac{\pi}{180}~: ~\frac{${d}\pi}{180} = ${pi(d, 180)}~.`] }); }],
    [1, (r) => { const [n, d] = r.pick([[1, 6], [1, 4], [1, 3], [2, 3], [3, 4], [5, 6], [7, 6], [4, 3], [5, 4], [3, 5], [2, 5], [4, 9]]);
      return gr({ q: R`The measure of angle ~A~ is ~${pi(n, d)}~ radians. What is the measure, in degrees, of angle ~A~?`, a: 180 * n / d, ex: [R`Replace ~\pi~ with 180: ~\frac{${n === 1 ? "" : `${n} \\cdot `}180}{${d}} = ${180 * n / d}~ degrees.`] }); }],
    [2, (r) => { const d = r.pick([30, 40, 45, 60, 72, 90, 120]), a = r.int(3, 18), n = 2 * a * d; if (n % 360) return null;
      return mc(r, { q: R`In a circle with radius ${a}, a central angle of ~${d}^\circ~ intercepts an arc. What is the length of the arc?`, a: R`~${pi(n, 360)}~`, w: [R`~${pi(a * a * d, 360)}~`, R`~${pi(a * d, 360)}~`, R`~${pi(2 * a)}~`],
        ex: [R`Fraction of the circle: ~\frac{${d}}{360} = ${fr(d, 360)}~.`, R`Whole circumference: ~2\pi(${a}) = ${pi(2 * a)}~.`, R`Arc: ~${fr(d, 360)} \cdot ${pi(2 * a)} = ${pi(n, 360)}~.`] }); }],
    [2, (r) => { const d = r.pick([30, 40, 45, 60, 72, 90, 120]), a = r.int(3, 18), n = a * a * d; if (n % 360) return null;
      return gr({ q: R`A sector of a circle has a central angle of ~${d}^\circ~, and the circle has a radius of ${a}. The area of the sector is ~k\pi~. What is the value of ~k~?`, a: n / 360,
        ex: [R`Fraction: ~\frac{${d}}{360} = ${fr(d, 360)}~. Whole area: ~\pi(${a})^2 = ${pi(a * a)}~.`, R`~${fr(d, 360)} \cdot ${a * a} = ${n / 360}~, so ~k = ${n / 360}~.`] }); }],
    [2, (r) => { const a = 2 * r.int(18, 70);
      return gr({ q: R`Points ~A~, ~B~ and ~C~ lie on a circle with center ~O~. Angle ~ABC~ and central angle ~AOC~ open to the same arc ~AC~. If the measure of angle ~AOC~ is ~${a}^\circ~, what is the measure, in degrees, of angle ~ABC~? (Figure not drawn to scale.)`, fig: { kind: "draw", w: 220, h: 215, alt: "Circle with center O. A and C are near the bottom and B is at the top. Lines join A and C to both O and B.", items: [["circle", 110, 108, 82], ["line", 110, 26, 52, 166], ["line", 110, 26, 168, 166], ["line", 110, 108, 52, 166], ["line", 110, 108, 168, 166], ["dot", 110, 108], ["name", 110, 13, "B"], ["name", 40, 180, "A"], ["name", 180, 180, "C"], ["name", 126, 100, "O"], ["text", 110, 134, `${a}°`]] }, a: a / 2,
        ex: ["An angle with its corner on the circle is **half** the central angle on the same arc.", R`~${a} \div 2 = ${a / 2}~.`] }); }],
    [3, (r) => { const d = r.pick([30, 45, 60, 72, 90, 120]), k = 360 / d, L = r.int(2, 12);
      return gr({ q: R`In a circle with center ~O~, the length of arc ~AB~ is ~${pi(L)}~ and the measure of central angle ~AOB~ is ~${d}^\circ~. The circumference of the circle is ~c\pi~. What is the value of ~c~?`, a: L * k,
        ex: [R`~${d}^\circ~ is ~\frac{${d}}{360} = \frac{1}{${k}}~ of the circle.`, R`So the whole circle is ${k} times the arc: ~${k} \cdot ${pi(L)} = ${pi(L * k)}~.`, R`~c = ${L * k}~.`] }); }],
  ],
},
];
