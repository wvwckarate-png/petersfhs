// Questions swapped into Physics 2 Exams 1–4 (December 2026). The originals tested topics the current course no longer
// includes (decibels, heat-engine efficiency, latent heat, generators). Each replacement gets a new id (old id + "r"),
// so no saved answer can be scored against a different question. apply_overrides.mjs applies this after every build.
import { compose, fig } from "./pool2.mjs";
import * as F from "./p2figs2.mjs";
import { chart, COL } from "./figlib.mjs";

const R = (unit, stem, choices, why, figures, setId) => {
  const c = choices.map((x) => (Array.isArray(x) ? x[0] : x)), a = choices.findIndex((x) => !Array.isArray(x));
  const wrong = Object.fromEntries(choices.filter(Array.isArray));
  return { unit, setId, stem, figures, choices: c, correct: a, explanation: compose(c, a, why, wrong) };
};

export default {
  "exam1.js": {
    "p2e1-3": R(15, "The graph shows the spectrum of light from a blackbody. What is the temperature of the blackbody? (Wien's constant is b = 2.9 × 10⁻³ m·K.)",
      [["1500 K", "this is about half the correct temperature; it would put the peak near 1900 nm"], "2900 K", ["4100 K", "this uses 700 nm, the edge of the visible range, instead of the wavelength at the peak"], ["5800 K", "this is about the temperature of the Sun, whose spectrum peaks near 500 nm"]],
      "By Wien's law, λ<sub>max</sub> = b/T. The curve peaks at about 1000 nm = 1.0 × 10⁻⁶ m, so T = (2.9 × 10⁻³ m·K)/(1.0 × 10⁻⁶ m) = 2900 K.",
      [fig(F.blackbody([{ T: 2898 }], 3000), "A graph of intensity per unit wavelength against wavelength in nanometers. The curve rises steeply, peaks at 1000 nanometers, and falls gradually toward 3000 nanometers.")]),
  },
  "exam2.js": {
    "p2e2-7": R(9, "The graph shows the distributions of atomic speeds for equal numbers of atoms of helium and neon at the same temperature. Which curve represents neon, and why?",
      [["Curve 1, because its atoms have a smaller average kinetic energy.", "at the same temperature the average kinetic energies are equal, whatever the mass"],
       ["Curve 2, because its atoms have a greater average kinetic energy.", "at the same temperature the average kinetic energies are equal, whatever the mass"],
       "Curve 1, because its atoms have more mass and so move more slowly on average.",
       ["Curve 2, because its atoms have more mass and so move faster on average.", "with equal average kinetic energies, atoms with more mass must have the lower speeds"]],
      "Equal temperatures mean equal average kinetic energies, (1/2)mv². Neon atoms have about 5 times the mass of helium atoms, so their typical speeds are lower by a factor of about √5 = 2.2. Curve 1 is centered on the lower speeds.",
      [fig(F.maxwell({ v1: 300, v2: 670, l1: "1", l2: "2" }), "Two distributions of atomic speed. Curve 1 is tall and narrow with a peak at 300 meters per second. Curve 2 is low and wide with a peak at about 670 meters per second.")]),
    "p2e2-42": R(9, "A window pane has an area of 1.5 m² and a thickness of 4.0 mm. The thermal conductivity of the glass is 0.80 W/(m·K). One surface of the glass is at 12 °C and the other is at 8 °C. At what rate is energy conducted through the glass?",
      [["1.2 W", "this leaves the thickness in millimeters instead of converting it to meters"], "1200 W", ["2400 W", "this uses 8 K as the temperature difference; the difference between 12 °C and 8 °C is 4 K"], ["3600 W", "this uses only the 12 °C temperature instead of the difference between the two surfaces"]],
      "The rate of conduction is Q/Δt = kAΔT/L = (0.80)(1.5 m²)(4.0 K)/(4.0 × 10⁻³ m) = 1200 W. A difference of 4 °C is the same as a difference of 4 K."),
  },
  "exam3.js": {
    "p2e3-14": R(14, "A glass lens (n = 1.50) is coated with a thin film of magnesium fluoride (n = 1.38). What is the smallest film thickness that will minimize the reflection of light that has a wavelength of 552 nm in air?",
      ["100 nm", ["138 nm", "this is λ/4 using the wavelength in air; inside the film the wavelength is shorter, λ/n"], ["200 nm", "this is half a wavelength in the film, which makes the two reflected waves add up"], ["276 nm", "this is half of the wavelength in air; the wavelength in the film should be used, and the path difference must be half a wavelength"]],
      "Light reflects from the top of the film and from the glass beneath it. Both reflections are inverted, because each is from a medium of higher index, so the inversions make no difference between them. The waves cancel if the extra path 2t is half a wavelength in the film: 2t = λ/(2n), so t = λ/(4n) = (552 nm)/(4 × 1.38) = 100 nm."),
    "p2e3-32": R(9, "The graph shows three states, X, Y, and Z, of the same fixed sample of ideal gas. Which of the following correctly ranks the temperatures of the states?",
      [["T<sub>X</sub> > T<sub>Y</sub> > T<sub>Z</sub>", "this ranks the pressures; the temperature depends on the product of pressure and volume"],
       ["T<sub>Z</sub> > T<sub>Y</sub> > T<sub>X</sub>", "this ranks the volumes; the temperature depends on the product of pressure and volume"],
       ["T<sub>X</sub> = T<sub>Y</sub> = T<sub>Z</sub>", "the three points lie on a straight line, but states of equal temperature lie on a curve along which PV is constant"],
       "T<sub>Y</sub> > T<sub>X</sub> = T<sub>Z</sub>"],
      "For a fixed amount of ideal gas, PV = nRT, so the temperature is proportional to the product PV. The products are 300 kPa·L for X, (200)(2) = 400 kPa·L for Y, and 300 kPa·L for Z. State Y is the hottest, and X and Z are at the same temperature.",
      [fig(chart({ w: 480, h: 320, x: [0, 4, 1], y: [0, 400, 100], vgrid: true, xLabel: "Volume (L)", yLabel: "Pressure (kPa)", series: [{ name: "s", pts: [[1, 300], [2, 200], [3, 100]], line: false, markers: true, color: COL.b }], annotations: [{ type: "text", x: 1.12, y: 312, s: "X", size: 16 }, { type: "text", x: 2.12, y: 212, s: "Y", size: 16 }, { type: "text", x: 3.12, y: 112, s: "Z", size: 16 }] }), "A graph of pressure in kilopascals against volume in liters with three points: X at 1 liter and 300 kilopascals, Y at 2 liters and 200 kilopascals, and Z at 3 liters and 100 kilopascals.")]),
  },
  "exam4.js": {
    "p2e4-11": R(9, "What is the specific heat of the substance when it is a solid?",
      [["210 J/(kg·°C)", "this comes from a power-of-ten slip; the 4.2 kJ must be converted to 4200 J and divided by both the mass and the temperature change"], "2100 J/(kg·°C)", ["4200 J/(kg·°C)", "this is the specific heat of the liquid, found from segment C"], ["42 000 J/(kg·°C)", "this divides 4200 J by the mass but not by the 20 °C temperature change"]],
      "Segment A shows the solid warming from −20 °C to 0 °C while 4.2 kJ is added. From Q = mcΔT, c = (4200 J)/[(0.10 kg)(20 °C)] = 2100 J/(kg·°C).", undefined, "p2e4-set1"),
    "p2e4-23": R(9, "Samples of helium gas and neon gas are in contact and have reached thermal equilibrium. A neon atom has 5 times the mass of a helium atom. Which statement correctly compares the atoms?",
      ["The average kinetic energies are equal, and the root-mean-square speed is greater for helium.",
       ["The average kinetic energies are equal, and the root-mean-square speeds are equal.", "with equal average kinetic energies, atoms with less mass must move faster"],
       ["The average kinetic energy is greater for neon, and the root-mean-square speeds are equal.", "in equilibrium the temperatures are equal, and that makes the average kinetic energies equal"],
       ["The average kinetic energy is greater for helium, and the root-mean-square speed is greater for helium.", "helium atoms are faster, but their smaller mass makes the average kinetic energies equal"]],
      "In thermal equilibrium the gases have the same temperature, and the average kinetic energy per atom is (3/2)k<sub>B</sub>T for both. Since v<sub>rms</sub> = √(3k<sub>B</sub>T/m), the lighter helium atoms have the greater rms speed, by a factor of √5."),
    "p2e4-29": R(12, "A long, straight wire carries a current of 10 A. What is the magnitude of the magnetic field at a point 5.0 cm from the wire? (μ₀ = 4π × 10⁻⁷ T·m/A)",
      [["8.0 × 10⁻⁴ T", "this divides by r² instead of r; the field of a long, straight wire is proportional to 1/r"], ["1.3 × 10⁻⁴ T", "this leaves the factor of π out of the denominator 2πr"], "4.0 × 10⁻⁵ T", ["4.0 × 10⁻⁷ T", "this uses 5.0 m in place of 5.0 cm"]],
      "The field of a long, straight wire is B = μ₀I/(2πr) = (4π × 10⁻⁷ T·m/A)(10 A)/[2π(0.050 m)] = 4.0 × 10⁻⁵ T. The field lines are circles around the wire."),
  },
};
