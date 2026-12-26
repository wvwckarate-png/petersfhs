import { R, mc, gr, fr, num, usd, gcd } from "../lib.js";

const list = (a) => a.map(num).join(", ");
const med = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const sum = (a) => a.reduce((x, y) => x + y, 0);
const sd = (a) => { const m = sum(a) / a.length; return Math.sqrt(sum(a.map((x) => (x - m) ** 2)) / a.length); };
const T2 = (rows, cols, d, unit) => ({ kind: "table", head: [unit || "", ...cols, "Total"], rows: [...rows.map((n, i) => [n, ...d[i].map(num), num(sum(d[i]))]), ["Total", ...cols.map((_, j) => num(sum(d.map((x) => x[j])))), num(sum(d.map(sum)))]] });

export default [
{
  id: "ratios", name: "Ratios, rates and unit conversions", 
  spot: ["“The ratio of ~a~ to ~b~ is 3 to 5”.", "“At this rate”, “per”, or a change of units such as yards to feet or minutes to hours."],
  method: ["For a ratio, set up two equal fractions with the **same thing on top** in both.", "For units, multiply by fractions that equal 1, placed so the old unit cancels.", "Write the units down every time. If they cancel to the unit you want, the setup is right.", "For **square** units, convert twice: 1 square yard is ~3 \\times 3 = 9~ square feet.", "**Density** is just a rate: people **per** square mile, grams **per** cubic centimeter. “Per” means divide, and the units tell you what goes on top."],
  desmos: { use: "check", type: ["3/5 → =x/40"], steps: ["Type the proportion with ~x~. Press the **right arrow** after the 5 to get out of the fraction. Then click the crossing.", "Desmos is also a fine calculator for long unit conversions."] },
  traps: ["Flipping one of the two fractions.", "Using 3 instead of 9 for square feet in a square yard."],
  video: "ratios, rates, proportions and unit conversion",
  T: [
    [1, (r) => { let a, b; do { a = r.int(2, 9); b = r.int(2, 9); } while (a === b || gcd(a, b) > 1); const k = r.int(3, 15), [A, B] = r.pick([["cups of flour", "cups of sugar"], ["red tiles", "blue tiles"], ["dogs", "cats"], ["oak trees", "pine trees"]]);
      return gr({ q: R`The ratio of ${A} to ${B} is ${a} to ${b}. If there are ${a * k} ${A}, how many ${B} are there?`, a: b * k,
        ex: [R`~\frac{${a}}{${b}} = \frac{${a * k}}{x}~, with ${A} on top both times.`, R`${a} was multiplied by ${k}, so multiply ${b} by ${k} too: ${b * k}.`] }); }],
    [1, (r) => { const s = r.int(3, 15) * 10, t = r.int(2, 6), T = r.not(3, 12, t);
      return gr({ q: R`A machine fills ${num(s * t)} bottles in ${t} minutes. At this rate, how many bottles does the machine fill in ${T} minutes?`, a: s * T,
        ex: [R`Find the rate for **one** minute: ~${num(s * t)} \div ${t} = ${s}~ bottles.`, R`Then ~${s} \cdot ${T} = ${num(s * T)}~ bottles.`] }); }],
    [2, (r) => { const n = r.int(2, 12), h = r.int(2, 8);
      return mc(r, { q: R`A pump moves ${n} gallons of water every second. How many gallons of water does the pump move in ${h} hours?`, a: n * 3600 * h, w: [n * 60 * h, n * h, n * 3600, n * 360 * h],
        ex: [R`One hour is ~60 \times 60 = 3{,}600~ seconds.`, R`~${n} \cdot 3{,}600 \cdot ${h} = ${num(n * 3600 * h)}~ gallons.`, R`Using only 60 changes seconds to **minutes**, not hours.`] }); }],
    [2, (r) => { const c = r.int(2, 6), m = r.pick([15, 20, 25, 40, 50]), k = r.int(2, 8);
      return gr({ q: R`On a map, ${c} centimeters represents an actual distance of ${c * m} miles. Two towns are ${num(k + 0.5)} centimeters apart on the map. What is the actual distance, in miles, between the towns?`, a: (k + 0.5) * m,
        ex: [R`One centimeter is ~${c * m} \div ${c} = ${m}~ miles.`, R`~${num(k + 0.5)} \cdot ${m} = ${num((k + 0.5) * m)}~ miles.`] }); }],
    [3, (r) => { const a = r.int(3, 30), [big, small, f] = r.pick([["yards", "feet", 3], ["feet", "inches", 12]]);
      return mc(r, { q: R`An area of ${a} square ${big} is equivalent to how many square ${small}? (1 ${big === "yards" ? "yard" : "foot"} = ${f} ${small})`, a: a * f * f, w: [a * f, a * 2 * f, a + f * f, a * f * f * f],
        ex: [R`Square units convert **twice**: 1 square ${big === "yards" ? "yard" : "foot"} is ~${f} \times ${f} = ${f * f}~ square ${small}.`, R`~${a} \cdot ${f * f} = ${num(a * f * f)}~ square ${small}.`] }); }],
    [3, (r) => { const v = 15 * r.int(2, 5), f = v * 5280 / 3600;
      return gr({ q: R`A car is traveling at a constant speed of ${v} miles per hour. What is the car's speed, in feet per second? (1 mile = 5,280 feet)`, a: f, ok: Math.abs(f * 3600 / 5280 - v) < 1e-9,
        ex: [R`Miles to feet: ~${v} \cdot 5{,}280 = ${num(v * 5280)}~ feet in one hour.`, R`One hour is 3,600 seconds: ~${num(v * 5280)} \div 3{,}600 = ${num(f)}~ feet per second.`] }); }],
  ],
},
{
  id: "percents", name: "Percents", 
  spot: ["The % sign, tax, tips, discounts, or “what percent of”."],
  method: ["Turn the percent into a decimal: 35% is 0.35.", "“Of” means multiply. “Is” means equals. “What” is ~x~.", "So “18 is 30% of what number” is ~18 = 0.30x~.", "For an increase or discount in one step, multiply: 20% off is ~\\times 0.80~, and 6% tax is ~\\times 1.06~."],
  desmos: { use: "check", type: ["18=.3x", "35%80"], steps: ["Type **35%** and Desmos adds the word “of” by itself. Then type **80** for 35% of 80.", "For “of what number”, type the equation with ~x~ and click the crossing."] },
  traps: ["Undoing a 20% discount by adding 20%. Divide by 0.80 instead.", "Taking the percent of the wrong number. “20% more **than Tuesday**” means 20% of Tuesday."],
  video: "percent problems, percent of, tax and discount, finding the original",
  T: [
    [1, (r) => { const p = 5 * r.int(1, 19), n = 20 * r.int(2, 30);
      return gr({ q: R`What is ${p}% of ${num(n)}?`, a: p * n / 100, ex: [R`${p}% is ~${num(p / 100)}~.`, R`~${num(p / 100)} \cdot ${num(n)} = ${num(p * n / 100)}~.`] }); }],
    [1, (r) => { const p = r.pick([10, 15, 20, 24, 25, 30, 35, 40, 45, 60, 65]), n = 20 * r.int(3, 20), [w, v] = r.pick([["students at a school", "ride the bus"], ["cars in a parking lot", "are electric"], ["books on a shelf", "are fiction"]]), k = p * n / 100; if (!Number.isInteger(k)) return null;
      return mc(r, { q: R`Of the ${num(n)} ${w}, ${k} ${v}. What percentage of these ${w.split(" ")[0]} ${v}?`, a: `${p}%`, w: [`${100 - p}%`, `${num(p / 10)}%`, `${p + 5}%`],
        ex: [R`Part over whole: ~\frac{${k}}{${num(n)}} = ${num(p / 100)}~.`, `That is ${p}%.`] }); }],
    [2, (r) => { const p = r.pick([5, 15, 20, 30, 35, 40, 45, 60, 80]), n = 20 * r.int(2, 25), k = p * n / 100;
      return gr({ q: R`${num(k)} is ${p}% of what number?`, a: n, ok: Math.abs(n * p / 100 - k) < 1e-9, ex: [R`“Is” is equals and “of” is multiply: ~${num(k)} = ${num(p / 100)}x~.`, R`Divide: ~x = ${num(k)} \div ${num(p / 100)} = ${n}~.`] }); }],
    [2, (r) => { const p = r.int(12, 60), q = r.pick([10, 15, 20, 25, 30, 40]), n = 20 * r.int(2, 9), f = n * (100 - q) / 100 * 1.05;
      return mc(r, { q: R`A jacket has a regular price of ${usd(n)}. It is on sale for ${q}% off, and a 5% sales tax is added to the sale price. What is the total cost of the jacket?`, a: usd(Math.round(f * 100) / 100), w: [usd(Math.round(n * (100 - q + 5)) / 100), usd(Math.round(n * (100 - q)) / 100), usd(Math.round(n * (100 - q) * 0.95) / 100)], ok: p > 0,
        ex: [R`${q}% off means you pay ${100 - q}%: ~${n} \cdot ${num((100 - q) / 100)} = ${num(n * (100 - q) / 100)}~.`, R`Add 5% tax: ~${num(n * (100 - q) / 100)} \cdot 1.05 = ${num(Math.round(f * 100) / 100)}~.`, "Subtracting the two percents first is the trap, because the tax is on the smaller sale price."] }); }],
    [3, (r) => { const q = r.pick([10, 15, 20, 25, 30, 35, 40]), n = 20 * r.int(2, 15), s = n * (100 - q) / 100;
      return mc(r, { q: R`After a ${q}% discount, the price of a pair of shoes is ${usd(s)}. What was the price, in dollars, before the discount?`, a: n, w: [Math.round(s * (100 + q)) / 100, Math.round(s * (100 - q)) / 100, s + q], ok: Math.abs(n * (1 - q / 100) - s) < 1e-9,
        ex: [R`You paid ${100 - q}% of the original: ~${num((100 - q) / 100)}x = ${num(s)}~.`, R`Divide: ~x = ${num(s)} \div ${num((100 - q) / 100)} = ${n}~.`, R`Adding ${q}% to ${usd(s)} is the trap. The ${q}% was of the **bigger** price.`] }); }],
    [3, (r) => { const p = r.pick([5, 12, 15, 18, 20, 25, 30, 35, 40, 45]), up = r.pick([true, false]);
      return mc(r, { q: R`The number ~a~ is ${p}% ${up ? "greater" : "less"} than the positive number ~b~. Which equation gives ~a~ in terms of ~b~?`, a: `~a = ${num(up ? 1 + p / 100 : 1 - p / 100)}b~`, w: [`~a = ${num(up ? 1 - p / 100 : 1 + p / 100)}b~`, `~a = ${num(p / 100)}b~`, `~a = ${num(p < 10 ? 1 + p / 10 : p)}b~`],
        ex: [R`Start with 100% of ~b~ and ${up ? "add" : "take away"} ${p}%: ${up ? 100 + p : 100 - p}% of ~b~.`, R`~a = ${num(up ? 1 + p / 100 : 1 - p / 100)}b~.`] }); }],
  ],
},
{
  id: "pct-change", name: "Percent change and percents in a row", 
  spot: ["“By what percent did it increase?”", "Two percent changes, one after the other, or a percent of a percent."],
  method: [R`Percent change ~= \frac{\text{new} - \text{old}}{\text{old}} \times 100~. The **old** number is always on the bottom.`, "For percents in a row, **multiply** the multipliers. Up 10% then down 20%: ~1.10 \\times 0.80 = 0.88~.", "Read the result: 0.88 means 12% less than the start.", "No starting number given? Use 100."],
  desmos: { use: "check", type: ["1.1*.8"], steps: ["Use it as a calculator for the chain of multipliers.", "With no starting number, type 100 and multiply."] },
  traps: ["Adding percents. Up 10% then down 10% is **not** back where you started. It is 1% less.", "Dividing by the new number instead of the old one."],
  video: "percent change and successive percent changes",
  T: [
    [1, (r) => { const o = 20 * r.int(2, 20), p = 5 * r.int(1, 16), n = o * (100 + p) / 100; if (!Number.isInteger(n)) return null;
      return gr({ q: R`The number of visitors to a park increased from ${num(o)} in one week to ${num(n)} the next week. By what percent did the number of visitors increase? (Disregard the % sign when entering your answer.)`, a: p, ok: Math.abs((n - o) / o * 100 - p) < 1e-9,
        ex: [R`Change: ~${num(n)} - ${num(o)} = ${num(n - o)}~.`, R`Divide by the **old** number: ~\frac{${num(n - o)}}{${num(o)}} = ${num(p / 100)}~, which is ${p}%.`] }); }],
    [1, (r) => { const o = 20 * r.int(2, 20), p = 5 * r.int(1, 15), n = o * (100 - p) / 100; if (!Number.isInteger(n)) return null;
      return mc(r, { q: R`The price of a bicycle was reduced from ${usd(o)} to ${usd(n)}. By what percent was the price reduced?`, a: `${p}%`, w: [`${100 - p}%`, `${num(Math.round((o - n) / n * 100))}%`, `${o - n}%`, `${p + 5}%`],
        ex: [R`Change: ${usd(o - n)}. Old price: ${usd(o)}.`, R`~\frac{${o - n}}{${o}} = ${num(p / 100)}~, which is ${p}%.`] }); }],
    [2, (r) => { const a = 10 * r.int(1, 5), b = r.not(1, 5, a / 10) * 10, m = (100 + a) * (100 - b) / 10000;
      return mc(r, { q: R`A quantity ~x~ is increased by ${a}%, and the result is then decreased by ${b}%. Which expression represents the final quantity?`, a: `~(${num(1 + a / 100)})(${num(1 - b / 100)})x~`, w: [`~(${num(1 + a / 100)})(${num(b / 100)})x~`, `~(${num(1 + (a - b) / 100)})x~`, `~(${num(a / 100)})(${num(b / 100)})x~`, `~(${num(1 - a / 100)})(${num(1 + b / 100)})x~`], ok: m > 0,
        ex: [R`Up ${a}%: multiply by ~${num(1 + a / 100)}~. Down ${b}%: multiply by ~${num(1 - b / 100)}~.`, "One after the other means multiply both. You can't just combine the percents."] }); }],
    [2, (r) => { const a = 10 * r.int(1, 6), b = 10 * r.int(1, 6), v = Math.round((100 + a) * (100 + b) / 100 - 100);
      return mc(r, { q: R`The population of a town increased by ${a}% during one decade and by ${b}% during the next decade. By what percent did the population increase over the two decades?`, a: `${v}%`, w: [`${a + b}%`, `${num(a * b / 100)}%`, `${100 + v}%`], ok: (100 + a) * (100 + b) % 100 === 0,
        ex: [R`Start with 100. After ${a}% up: ${100 + a}.`, R`After ${b}% up: ~${100 + a} \cdot ${num(1 + b / 100)} = ${100 + v}~.`, `From 100 to ${100 + v} is ${v}% more. (Adding to get ${a + b}% is the trap.)`] }); }],
    [3, (r) => { const a = r.pick([20, 25, 40, 50, 60, 80]), b = r.pick([20, 30, 40, 50, 60, 75, 80]), v = a * b / 100;
      return gr({ q: R`The number ~a~ is ${a}% of the number ~b~, and ~b~ is ${b}% of the number ~c~, where ~c > 0~. ~a~ is what percent of ~c~? (Disregard the % sign when entering your answer.)`, a: v,
        ex: [R`Let ~c = 100~. Then ~b = ${b}~.`, R`~a = ${num(a / 100)} \cdot ${b} = ${num(v)}~.`, R`Out of 100, that is ${num(v)}%.`] }); }],
    [3, (r) => { const p = r.pick([10, 20, 25, 30, 40, 50]), q = r.pick([10, 20, 50]), n = 100 * r.int(1, 9), f = n * (100 + p) * (100 - q) / 10000; if (!Number.isInteger(f) || f === n) return null;
      return gr({ q: R`The price of a ticket was increased by ${p}%. Later, the new price was decreased by ${q}%. The final price was ${usd(f)}. What was the original price, in dollars, of the ticket?`, a: n, ok: Math.abs(n * (1 + p / 100) * (1 - q / 100) - f) < 1e-6,
        ex: [R`~x \cdot ${num(1 + p / 100)} \cdot ${num(1 - q / 100)} = ${num(f)}~.`, R`~${num(Math.round((100 + p) * (100 - q)) / 10000)}x = ${num(f)}~.`, R`Divide: ~x = ${n}~ dollars.`] }); }],
  ],
},
{
  id: "center-spread", name: "Mean, median, range and spread", 
  basics: ["**Mean:** add them up and divide by how many.", "**Median:** the middle number when they are in order. With an even count, average the middle two.", "**Range:** biggest minus smallest.", "**Standard deviation:** how spread out the numbers are from the mean. The SAT never makes you calculate it. You only compare: bunched together is small, spread out is large."],
  spot: ["A list, dot plot, histogram, box plot or frequency table.", "“Mean”, “median”, “range”, “standard deviation”, or two data sets to compare."],
  method: ["Put the numbers in order before you look for the median.", "In a **frequency table**, the frequency tells you how many times to count each value.", "In a **histogram**, each bar's height is how many values are in that interval. Count through the bars to find the middle one.", "A **box plot** shows five numbers: least, first quartile, median, third quartile, greatest. The line inside the box is the median. The range goes from the end of one whisker to the end of the other.", "For standard deviation, just look: which set is more spread out from its middle?", "A far-away value (an **outlier**) pulls the **mean** toward it, but barely moves the median."],
  desmos: { use: "yes", type: ["mean([4,7,9,12])", "median([4,7,9,12])", "stdev([4,7,9,12])"], steps: ["Type **mean([ ... ])**, **median([ ... ])** or **stdev([ ... ])** with the numbers inside square brackets.", "Desmos puts them in order for you.", "To compare two standard deviations, type both."] },
  traps: ["Finding the middle of a list that isn't in order.", "In a frequency table, finding the median of the frequencies instead of the values."],
  video: "mean, median, range, standard deviation and outliers",
  T: [
    [1, (r) => { const n = r.pick([7, 9]), a = Array.from({ length: n }, () => r.int(2, 40)), s = [...a].sort((x, y) => x - y); if (new Set(a).size < n || s[(n - 1) / 2] === a[(n - 1) / 2]) return null;
      return gr({ q: R`What is the median of the data set ${list(a)}?`, a: med(a), ex: [`Put them in order first: ${list(s)}.`, R`There are ${n} numbers, so the median is number ${(n + 1) / 2}: ${med(a)}.`] }); }],
    [2, (r) => { const v = [r.int(1, 3)]; for (let i = 0; i < 3; i++) v.push(v[i] + r.int(1, 2)); const f = v.map(() => r.int(2, 9)), n = sum(f), all = v.flatMap((x, i) => Array(f[i]).fill(x)), S = sum(all); if (S % n) return null;
      return gr({ q: R`The table shows the number of books read last month by each of ${n} students. What is the mean number of books read by these students?`, fig: { kind: "table", head: ["Books read", "Number of students"], rows: v.map((x, i) => [num(x), num(f[i])]) }, a: S / n,
        ex: [R`Each row counts more than once: ~${v.map((x, i) => `${x}(${f[i]})`).join(" + ")} = ${S}~ books.`, R`Divide by all ${n} students: ~${S} \div ${n} = ${S / n}~.`] }); }],
    [2, (r) => { const c = r.int(10, 30), a = [-2, -1, 0, 0, 1, 2].map((d) => c + d), k = r.int(3, 6), b = [-2 * k, -k, 0, 0, k, 2 * k].map((d) => c + d), sw = r.pick([true, false]), [A, B] = sw ? [b, a] : [a, b], big = sw ? "A" : "B", small = sw ? "B" : "A";
      return mc(r, { q: R`Data set A consists of the values ${list(A)}. Data set B consists of the values ${list(B)}. Which statement best compares the means and the standard deviations of the two data sets?`, a: `The means are equal, and the standard deviation of data set ${big} is greater.`, w: [`The means are equal, and the standard deviation of data set ${small} is greater.`, `The mean of data set ${big} is greater, and the standard deviations are equal.`, "The means are equal, and the standard deviations are equal."], ok: sum(A) === sum(B) && (sd(A) > sd(B)) === (big === "A"),
        ex: [R`Both sets are balanced around ${c}, so the means are equal.`, `The values in data set ${big} are more spread out, so its standard deviation is greater. No calculating needed.`] }); }],
    [2, (r) => { const base = r.int(20, 40), a = [0, 1, 2, 3, 4, 5].map((i) => base + i * r.int(1, 2) + i), hi = r.int(90, 160), all = [...a, hi].sort((x, y) => x - y), m1 = sum(all) / 7, m2 = sum(a) / 6;
      return mc(r, { q: R`A data set consists of the values ${list(all)}. If the value ${hi} is removed from the data set, which of the following will change the most?`, a: "The mean", w: ["The median", "The number of values", "The least value"], ok: Math.abs(m1 - m2) > Math.abs(med(all) - med(a)) + 1 && Math.abs(m1 - m2) > 1,
        ex: [R`${hi} is an outlier, far above the rest, and it pulls the mean up. Mean before: about ${num(Math.round(m1 * 10) / 10)}. After: about ${num(Math.round(m2 * 10) / 10)}.`, R`The median barely moves (${num(med(all))} to ${num(med(a))}), one value is removed, and the least value stays ${all[0]}.`] }); }],
    [2, (r) => { const lo = r.int(1, 4), f = [0, 1, 2, 3, 4].map(() => r.int(1, 5)), all = f.flatMap((n, i) => Array(n).fill(lo + i)), wh = r.pick(["median", "range"]);
      if (wh === "median" && all.length % 2 === 0) return null; const v = wh === "median" ? med(all) : 4;
      return gr({ q: R`The dot plot shows the number of pets owned by each of ${all.length} families. What is the ${wh} of the data set?`, fig: { kind: "dots", from: lo, counts: f, label: "Number of pets" }, a: v,
        ex: wh === "median" ? [`Each dot is one family. There are ${all.length} dots, so the median is dot number ${(all.length + 1) / 2}.`, `Count dots from the left: dot ${(all.length + 1) / 2} is above ${v}.`] : [R`Range is the greatest value minus the least: ~${lo + 4} - ${lo} = 4~.`, "Use the values on the number line, not the number of dots."] }); }],
    [3, (r) => { const k = r.int(3, 20), n = r.int(5, 40);
      return mc(r, { q: R`A data set has ${n} values. A second data set is made by adding ${k} to each value in the first data set. Which statement about the two data sets is true?`, a: `The mean increases by ${k}, and the standard deviation stays the same.`, w: [`The mean and the standard deviation both increase by ${k}.`, `The mean stays the same, and the standard deviation increases by ${k}.`, "The mean and the standard deviation both stay the same."],
        ex: [`Every value slides up by ${k}, so the center slides up by ${k}.`, "The gaps between the values don't change, so the spread (standard deviation) is the same."] }); }],
  ],
},
{
  id: "avg-missing", name: "Averages with a missing number", 
  spot: ["You are told the mean and asked for a value, or a new value is added or removed.", "Two groups with different averages are combined."],
  method: [R`Turn every average into a **total**: ~\text{total} = \text{mean} \times \text{how many}~.`, "Add or subtract totals, never averages.", "Missing value = the total you need minus the total you have.", "For combined groups: add the totals, then divide by **everyone**."],
  desmos: { use: "check", type: ["(82+90+77+x)/4 → =85"], steps: ["Type the average as an equation with ~x~ for the missing number. Press the **right arrow** after the 4 to get out of the fraction.", "Click the crossing. You may need to zoom out."] },
  traps: ["Averaging the two averages when the groups are different sizes.", "Forgetting that adding a value also changes how many there are."],
  video: "average problems find the missing value, combined averages",
  T: [
    [1, (r) => { const n = r.int(4, 5), a = Array.from({ length: n - 1 }, () => r.int(60, 98)), m = r.int(75, 90), x = m * n - sum(a); if (x < 55 || x > 100) return null;
      return gr({ q: R`The mean of ${n} test scores is ${m}. ${n === 4 ? "Three" : "Four"} of the scores are ${list(a)}. What is the other score?`, a: x, ok: (sum(a) + x) / n === m,
        ex: [R`Total needed: ~${m} \cdot ${n} = ${m * n}~.`, R`Total so far: ~${a.join(" + ")} = ${sum(a)}~.`, R`Missing score: ~${m * n} - ${sum(a)} = ${x}~.`] }); }],
    [2, (r) => { const n = r.int(4, 8), m = r.int(10, 40), d = r.nz(1, 4), x = (m + d) * (n + 1) - m * n;
      return gr({ q: R`The mean of ${n} numbers is ${m}. When one more number is included, the mean of the ${n + 1} numbers is ${m + d}. What number was included?`, a: x, ok: (m * n + x) / (n + 1) === m + d,
        ex: [R`Old total: ~${n} \cdot ${m} = ${n * m}~. New total: ~${n + 1} \cdot ${m + d} = ${(n + 1) * (m + d)}~.`, R`The new number is the difference: ${x}.`] }); }],
    [2, (r) => { const a = r.int(5, 20), b = r.not(5, 30, a), m1 = r.int(60, 95), m2 = r.not(60, 95, m1), t = a * m1 + b * m2, n = a + b; if (t % n || (m1 + m2) / 2 === t / n) return null;
      return mc(r, { q: R`In one class, ${a} students have a mean score of ${m1}. In another class, ${b} students have a mean score of ${m2}. What is the mean score of all ${n} students?`, a: t / n, w: [(m1 + m2) / 2, m1, m2, t / n + 1],
        ex: [R`Totals: ~${a} \cdot ${m1} = ${num(a * m1)}~ and ~${b} \cdot ${m2} = ${num(b * m2)}~.`, R`Together: ~${num(t)} \div ${n} = ${t / n}~.`, `Averaging ${m1} and ${m2} is the trap, because the groups are different sizes.`] }); }],
    [2, (r) => { const n = r.int(5, 9), m = r.int(12, 40), x = r.int(5, 60), t = n * m - x; if (t % (n - 1) || x === m) return null;
      return gr({ q: R`The mean of ${n} numbers is ${m}. If the number ${x} is removed, what is the mean of the remaining ${n - 1} numbers?`, a: t / (n - 1),
        ex: [R`Total: ~${n} \cdot ${m} = ${n * m}~. Take out ${x}: ${t}.`, R`Divide by the ${n - 1} that are left: ~${t} \div ${n - 1} = ${t / (n - 1)}~.`] }); }],
    [3, (r) => { const n = r.int(3, 5), g = r.int(85, 92), lo = r.int(76, g - 2), need = g * (n + 1) - lo * n; if (need > 100 || need < g) return null;
      return mc(r, { q: R`A student has a mean score of ${lo} on ${n} quizzes. What is the lowest score the student can earn on the next quiz to have a mean of at least ${g} on all ${n + 1} quizzes?`, a: need, w: [g, 2 * g - lo, need - 1, need + 2], ok: (lo * n + need) / (n + 1) >= g && (lo * n + need - 1) / (n + 1) < g,
        ex: [R`Total needed: ~${g} \cdot ${n + 1} = ${g * (n + 1)}~.`, R`Total so far: ~${lo} \cdot ${n} = ${lo * n}~.`, R`Needed on the next quiz: ${need}.`] }); }],
    [3, (r) => { const m = r.int(8, 30), n = r.int(5, 25), c = 3 * n - 2 * m; if (c <= 0 || n === m) return null;
      return gr({ q: R`The mean of ~x~ and ~y~ is ${m}. The mean of ~x~, ~y~ and ~z~ is ${n}. What is the value of ~z~?`, a: c, ok: (2 * m + c) / 3 === n,
        ex: [R`~x + y = 2 \cdot ${m} = ${2 * m}~.`, R`~x + y + z = 3 \cdot ${n} = ${3 * n}~.`, R`~z = ${3 * n} - ${2 * m} = ${c}~.`] }); }],
  ],
},
{
  id: "two-way", name: "Probability and two-way tables", 
  basics: [R`Probability ~= \frac{\text{the ones you want}}{\text{all the ones you are choosing from}}~.`, "It is always between 0 and 1."],
  spot: ["A table with rows, columns and totals.", "“If a student is selected at random, what is the probability…” or “**given that**…”"],
  method: ["First find the **bottom**: who are we choosing from? Everyone, or just one row or column?", "“**Given that** the student is a senior” (or “if a **senior** is selected”) means use only the senior total.", "Then find the **top**: how many of those fit what is asked?", "Write top over bottom."],
  desmos: { use: "no", steps: ["Nothing to graph here. Reading the table carefully is the whole question.", "Desmos can turn your fraction into a decimal if the choices are decimals."] },
  traps: ["Using the grand total when the question narrowed it to one group.", "Mixing up “seniors who drive” with “drivers who are seniors”. Same top, different bottom."],
  video: "two-way tables and conditional probability",
  T: [
    [1, (r) => { const d = [[r.int(12, 40), r.int(12, 40)], [r.int(12, 40), r.int(12, 40)]], t = sum(d.map(sum)), i = r.int(0, 1), j = r.int(0, 1), R1 = ["Juniors", "Seniors"], C = ["Bus", "Car"], x = d[i][j];
      return mc(r, { q: R`The table shows how ${t} students get to school. If one of these students is selected at random, what is the probability that the student is a ${R1[i].toLowerCase().slice(0, -1)} who comes by ${C[j].toLowerCase()}?`, fig: T2(R1, C, d), a: R`~\frac{${x}}{${t}}~`, w: [R`~\frac{${x}}{${sum(d[i])}}~`, R`~\frac{${x}}{${d[0][j] + d[1][j]}}~`, R`~\frac{${sum(d[i])}}{${t}}~`], ok: x < t,
        ex: [R`Choosing from **all** the students, so the bottom is ${t}.`, `${R1[i]} who come by ${C[j].toLowerCase()}: ${x}.`, R`~\frac{${x}}{${t}}~.`] }); }],
    [2, (r) => { const d = [[r.int(12, 40), r.int(12, 40)], [r.int(12, 40), r.int(12, 40)]], t = sum(d.map(sum)), i = r.int(0, 1), j = r.int(0, 1), R1 = ["Morning", "Evening"], C = ["Satisfied", "Not satisfied"], x = d[i][j], b = sum(d[i]);
      return mc(r, { q: R`The table shows survey results for ${t} customers. If a customer from the ${R1[i].toLowerCase()} group is selected at random, what is the probability that the customer was ${C[j].toLowerCase()}?`, fig: T2(R1, C, d, "Time of visit"), a: R`~\frac{${x}}{${b}}~`, w: [R`~\frac{${x}}{${t}}~`, R`~\frac{${x}}{${d[0][j] + d[1][j]}}~`, R`~\frac{${b}}{${t}}~`],
        ex: [`We are choosing only from the ${R1[i].toLowerCase()} group, so the bottom is ${b}, not ${t}.`, `Of those, ${x} were ${C[j].toLowerCase()}.`, R`~\frac{${x}}{${b}}~.`] }); }],
    [2, (r) => { const a = r.int(10, 40), b = r.int(10, 40), c = r.int(10, 40), d = r.int(10, 40), t = a + b + c + d;
      return gr({ q: R`The table shows the number of members of a sports club by age group and sport, with one value missing. What is the missing value, ~n~?`, fig: { kind: "table", head: ["", "Swimming", "Tennis", "Total"], rows: [["Under 18", num(a), num(b), num(a + b)], ["18 and over", num(c), "~n~", ""], ["Total", "", "", num(t)]] }, a: d,
        ex: [R`18 and over total: ~${t} - ${a + b} = ${c + d}~.`, R`~n = ${c + d} - ${c} = ${d}~.`] }); }],
    [2, (r) => { const n = r.pick([20, 24, 30, 36, 40, 50]), p = r.int(3, 9), q = r.int(3, 9), s = n - p - q; if (s < 3) return null;
      return gr({ q: R`A bag contains ${n} marbles: ${p} red, ${q} blue, and the rest green. If one marble is selected at random, what is the probability of selecting a marble that is **not** green?`, a: [p + q, n],
        ex: [R`Not green means red or blue: ~${p} + ${q} = ${p + q}~.`, R`Out of ${n}: ~${fr(p + q, n)}~.`] }); }],
    [3, (r) => { const [a, b] = r.pick([[2, 5], [3, 8], [3, 5], [1, 4], [5, 8], [3, 10], [7, 20]]), k = r.int(4, 15), n = b * k, x = a * k, more = r.pick([true, false]);
      return gr({ q: R`A box contains only black pens and blue pens. The probability of selecting a black pen at random is ~\frac{${a}}{${b}}~. If there are ${more ? `${n} pens in the box, how many are blue` : `${x} black pens in the box, how many pens are in the box`}?`, a: more ? n - x : n,
        ex: more ? [R`Black: ~\frac{${a}}{${b}} \cdot ${n} = ${x}~.`, R`Blue: ~${n} - ${x} = ${n - x}~. (${x} is the black pens.)`] : [R`~\frac{${a}}{${b}} = \frac{${x}}{n}~.`, R`${a} was multiplied by ${k}, so ~n = ${b} \cdot ${k} = ${n}~.`] }); }],
    [3, (r) => { const R1 = ["Ages 10–14", "Ages 15–19", "Ages 20–24"], C = ["Drama", "Comedy", "Action"], d = R1.map(() => C.map(() => r.int(8, 40))), j = r.int(0, 2), i = r.int(0, 2), cj = sum(d.map((x) => x[j])), t = sum(d.map(sum)), x = cj - d[i][j];
      return mc(r, { q: R`The table shows the favorite movie type of ${t} people. Given that a randomly selected person chose ${C[j].toLowerCase()}, what is the probability that the person is **not** in the ${R1[i].toLowerCase()} group?`, fig: T2(R1, C, d), a: R`~\frac{${x}}{${cj}}~`, w: [R`~\frac{${d[i][j]}}{${cj}}~`, R`~\frac{${x}}{${t}}~`, R`~\frac{${x}}{${t - sum(d[i])}}~`],
        ex: [`“Given that” the person chose ${C[j].toLowerCase()}: use only that column, ${cj} people.`, R`Not in that age group: ~${cj} - ${d[i][j]} = ${x}~.`, R`~\frac{${x}}{${cj}}~.`] }); }],
  ],
},
{
  id: "scatter", name: "Scatterplots and models", 
  spot: ["A cloud of dots with a line through it (“line of best fit”).", "A table or graph and “which type of model fits best?”"],
  method: ["**“Predicted”** or “according to the line of best fit” means use the **line**, not the dots.", "**“Actual”** means use the **dot**.", "For the equation, read the ~y~-intercept and count the slope using two points on the line.", "Linear goes up by **adding** the same amount. Exponential **multiplies** by the same number."],
  desmos: { use: "yes", type: ["y_1 ~ mx_1+b", "y_1 ~ a*b^{x_1}"], steps: ["If you are given a table, type it in and run a regression: **y1 {t} mx1 + b**.", "Try the exponential one too. The ~R^2~ closer to 1 is the better fit.", "If you only have a picture, type the choices and compare them with it."] },
  traps: ["Using a dot when they asked what the line predicts.", "Not reading the scale. Each grid line might be worth 5 or 10, not 1."],
  video: "scatterplots and line of best fit",
  T: [
    [1, (r) => { const m = r.int(2, 9), b = r.int(5, 40), x = r.int(6, 20);
      return gr({ q: R`The line of best fit for a scatterplot has the equation ~y = ${m}x + ${b}~, where ~x~ is the number of hours a plant is in sunlight each week and ~y~ is its height, in centimeters. According to the line, what is the predicted height, in centimeters, of a plant that gets ${x} hours of sunlight each week?`, a: m * x + b,
        ex: [R`Plug in ~x = ${x}~: ~${m}(${x}) + ${b} = ${m * x + b}~ centimeters.`] }); }],
    [2, (r) => { const m = r.pick([1, 2, 0.5, -1, -0.5]), b = m > 0 ? r.int(1, 3) : r.int(8, 9), pts = [1, 2, 3, 4, 5, 6, 7].map((x) => [x, Math.round((m * x + b + r.pick([-0.7, -0.4, 0.4, 0.7])) * 10) / 10]).filter((p) => p[1] > 0.3 && p[1] < 15), s = (k, c) => `~y = ${num(k)}x + ${c}~`.replace("~y = 1x", "~y = x").replace("~y = -1x", "~y = -x");
      const top = m === 2 ? 18 : 10;
      return mc(r, { q: "The scatterplot shows the relationship between two variables. A line of best fit is also shown. Which equation best represents the line?", fig: { kind: "graph", x: [0, 8], y: [0, top], stepY: top > 10 ? 2 : 1, curves: [{ f: (x) => m * x + b }], dots: pts }, a: s(m, b), w: [s(-m, b), s(b, m > 0 ? 1 : 2), s(m, b + (b > 5 ? -4 : 4)), s(m * 2, b)],
        ex: [R`The line crosses the ~y~-axis at ${b}.`, R`It goes ${m > 0 ? "up" : "down"} ${num(Math.abs(m))} for each 1 across, so the slope is ~${num(m)}~.`, R`${s(m, b)}.`] }); }],
    [2, (r) => { const m = r.int(12, 60), b = r.int(150, 400);
      return mc(r, { q: R`For a group of apartments, the line of best fit ~y = ${m}x + ${b}~ models the monthly rent ~y~, in dollars, for an apartment with ~x~ rooms... of storage space measured in square meters. What is the best interpretation of the slope of this line?`.replace("an apartment with ~x~ rooms... of storage space measured in square meters", "a storage unit with an area of ~x~ square meters").replace("a group of apartments", "a group of storage units"), a: `For each additional square meter of area, the predicted monthly rent increases by ${usd(m)}.`, w: [`For each additional dollar of rent, the predicted area increases by ${m} square meters.`, `The predicted monthly rent of a storage unit with no area is ${usd(m)}.`, `For each additional square meter of area, the predicted monthly rent increases by ${usd(b)}.`],
        ex: [R`Slope is the change in ~y~ for each 1 more of ~x~.`, `~y~ is rent and ~x~ is area: ${usd(m)} more rent per extra square meter.`] }); }],
    [2, (r) => { const m = r.int(2, 6), b = r.int(3, 20), x = r.int(4, 12), d = r.nz(-9, 9), p = m * x + b, a = p + d;
      return gr({ q: R`The line of best fit for a data set is ~y = ${m}x + ${b}~. One of the data points is ~(${x}, ${a})~. What is the positive difference between the actual ~y~-value of this data point and the ~y~-value predicted by the line of best fit?`, a: Math.abs(d),
        ex: [R`Predicted: ~${m}(${x}) + ${b} = ${p}~.`, R`Actual: ${a}. The difference is ${Math.abs(d)}.`] }); }],
    [2, (r) => { const lin = r.pick([true, false]), up = r.pick([true, false]), a = lin ? r.int(3, 9) * 100 : 1000 * r.pick([1, 2, 4]), s = lin ? r.int(5, 60) : 0, v = [0, 1, 2, 3].map((x) => (lin ? a + (up ? 1 : -1) * s * x : up ? a * 2 ** x : a / 2 ** x));
      const L = { li: "Increasing linear", ld: "Decreasing linear", ei: "Increasing exponential", ed: "Decreasing exponential" }, k = (lin ? "l" : "e") + (up ? "i" : "d");
      return mc(r, { q: R`The table shows the number of items in a warehouse at the end of each of four weeks. Which type of model best fits the data?`, fig: { kind: "table", head: ["Week", "Number of items"], rows: v.map((y, i) => [String(i), num(y)]) }, a: L[k], w: Object.values(L).filter((z) => z !== L[k]), keep: Object.values(L), ok: v.every(Number.isInteger),
        ex: [lin ? `The number ${up ? "goes up" : "goes down"} by the same **amount**, ${s}, every week. Adding the same amount is linear.` : `The number is ${up ? "doubled" : "cut in half"} every week. Multiplying by the same number is exponential.`, `It is ${up ? "increasing" : "decreasing"}.`] }); }],
    [3, (r) => { const m = 1, b = r.int(0, 2), xs = [1, 2, 3, 4, 5, 6, 7, 8], off = xs.map(() => r.pick([-1.5, -1, 1, 1.5])), n = off.filter((z) => z > 0).length; if (n < 2 || n > 6 || n === 4) return null; const dots = xs.map((x, i) => [x, m * x + b + off[i]]); if (dots.some((p) => p[1] < 0.3)) return null;
      return gr({ q: "The scatterplot shows 8 data points and a line of best fit. For how many of the data points is the actual ~y~-value greater than the ~y~-value predicted by the line of best fit?", fig: { kind: "graph", x: [0, 9], y: [0, 12], curves: [{ f: (x) => m * x + b }], dots }, a: n,
        ex: ["Actual greater than predicted means the dot is **above** the line.", `Count the dots above the line: ${n}.`] }); }],
  ],
},
{
  id: "samples", name: "Surveys, samples and margin of error", 
  basics: ["You usually can't ask everyone, so you ask a **sample** and use it to estimate the whole group.", "It only works if the sample is **random**, and only for the group you picked from.", "**Margin of error:** how far off the estimate might be, plus or minus."],
  spot: ["A survey or study described in words.", "“Margin of error”, “random sample”, or “which conclusion is most appropriate?”"],
  method: ["**Estimate:** sample percent × the whole group.", "**Margin of error:** estimate plus or minus it. That is a range of believable values for the whole group, not a promise.", "**Who can we talk about?** Only the group the random sample came from.", "**Cause?** Only if people were **randomly assigned** to groups. Otherwise the two things are just related."],
  desmos: { use: "no", steps: ["Nothing to graph. These are quick reading questions once you know the four rules."] },
  traps: ["Stretching the result to people who were never sampled.", "Choices with “exactly”, “all” or “must”. Samples only give estimates.", "“Causes” when nothing was randomly assigned."],
  video: "sampling, margin of error and study conclusions",
  T: [
    [1, (r) => { const n = r.pick([50, 80, 100, 120, 200]), p = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 60]), N = n * r.int(10, 60), k = n * p / 100; if (!Number.isInteger(k)) return null;
      return gr({ q: R`From a town of ${num(N)} residents, ${n} were selected at random and asked whether they own a bicycle. Of those surveyed, ${k} said yes. Based on the survey, what is the best estimate of the number of residents in the town who own a bicycle?`, a: N * p / 100,
        ex: [R`In the sample: ~\frac{${k}}{${n}} = ${p}~%.`.replace("~%", "\\%~"), R`Apply it to the town: ~${num(p / 100)} \cdot ${num(N)} = ${num(N * p / 100)}~.`] }); }],
    [2, (r) => { const p = r.int(35, 70), e = r.int(2, 6);
      return mc(r, { q: R`Based on a random sample of the voters in a city, it is estimated that ${p}% of the city's voters support a new park, with an associated margin of error of ${e}%. Which is the most appropriate conclusion?`, a: `It is plausible that between ${p - e}% and ${p + e}% of the city's voters support the new park.`, w: [`Exactly ${p}% of the city's voters support the new park.`, `Between ${p - e}% and ${p + e}% of the people in the sample support the new park.`, `At least ${p + e}% of the city's voters support the new park.`],
        ex: [R`Estimate plus or minus the margin: ~${p} - ${e} = ${p - e}~ and ~${p} + ${e} = ${p + e}~.`, "It is about **all the voters**, and it is a believable range, not an exact number. For the people in the sample we already know the exact percent."] }); }],
    [2, (r) => { const n = r.pick([60, 100, 150, 200]), [pl, all, q] = r.pick([["members of a gym", "all members of the gym", "sleep at least 8 hours"], ["students at one high school", "all students at that high school", "prefer online homework"], ["customers of one bakery", "all customers of that bakery", "buy bread every week"]]);
      return mc(r, { q: R`A researcher selected ${n} ${pl} at random and asked whether they ${q}. What is the largest group to which the results of the survey can be generalized?`, a: all[0].toUpperCase() + all.slice(1), w: [`The ${n} people who were surveyed`, "All people in the city", "All people in the country"],
        ex: [`The random sample was taken from ${pl}, so the results apply to that whole group.`, "They do not apply to people who had no chance of being picked."] }); }],
    [2, (r) => { const n = r.pick([100, 150, 200, 250]), e = r.int(4, 8);
      return mc(r, { q: R`A random sample of ${n} households in a county was used to estimate the mean number of televisions per household, with an associated margin of error. Which change would most likely give a **smaller** margin of error?`, a: `Randomly selecting ${num(n * 5)} households in the county`, w: [`Randomly selecting ${n / 2} households in the county`, `Selecting the first ${n} households that respond to an online ad`, `Randomly selecting ${n} households from one neighborhood in the county`], ok: e > 0,
        ex: ["A **larger random** sample gives a smaller margin of error.", "The other choices use fewer households, or a sample that isn't random from the whole county."] }); }],
    [3, (r) => { const n = r.pick([80, 120, 200]), assign = r.pick([true, false]), [x, y] = r.pick([["a new study app", "test scores"], ["a stretching routine", "flexibility scores"], ["a vitamin drink", "energy scores"]]);
      const cause = `Using ${x} was the cause of the higher ${y}.`, rel = `There is an association between using ${x} and higher ${y}, but it cannot be concluded that one causes the other.`;
      return mc(r, { q: assign ? R`In a study, ${n} volunteers were **randomly assigned** to two equal groups. One group used ${x} for a month and the other did not. Everything else was kept the same. The group that used it had significantly higher ${y}. Which conclusion about these volunteers is most appropriate?` : R`A researcher asked ${n} randomly selected people whether they use ${x} and also measured their ${y}. People who said they use it had higher ${y} on average. Which conclusion is most appropriate?`, a: assign ? cause : rel, w: [assign ? rel : cause, `Using ${x} will raise every person's ${y}.`, `There is no relationship between using ${x} and ${y}.`],
        ex: assign ? ["The people were **randomly assigned** to the groups, so the groups were alike except for this one thing.", "That is the one situation where you can say “cause”."] : ["Nobody was randomly assigned. People chose for themselves, so something else could explain the difference.", "You can only say the two are associated (related)."] }); }],
    [3, (r) => { const p = r.int(30, 60), e = r.int(3, 6), N = 100 * r.int(20, 90), a = N * (p - e) / 100, b = N * (p + e) / 100, g = N * p / 100;
      return mc(r, { q: R`A random sample of the ${num(N)} students at a college found that ${p}% have a part-time job, with an associated margin of error of ${e}%. Which is a plausible number of students at the college who have a part-time job?`, a: num(g + Math.round(N * (e - 1) / 100)), w: [num(a - Math.round(N * 0.04)), num(b + Math.round(N * 0.03)), num(b + Math.round(N * 0.12))], ok: g + N * (e - 1) / 100 < b,
        ex: [R`The believable range is ${p - e}% to ${p + e}%.`, R`Of ${num(N)} students, that is ${num(a)} to ${num(b)}.`, "Only one choice falls in that range."] }); }],
  ],
},
];
