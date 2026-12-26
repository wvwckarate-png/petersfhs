// AP Physics 2 — Exam 6 — 42 questions. Uses g = 10 m/s².
const EXAM = {
 "questions": [
  {
   "id": "p2e6-1",
   "unit": 15,
   "stem": "A carbon-14 nucleus, <sup>14</sup><sub>6</sub>C, undergoes beta-minus decay. Which of the following lists all of the products of the decay?",
   "choices": [
    "<sup>14</sup><sub>7</sub>N, an electron, and an antineutrino",
    "<sup>14</sup><sub>7</sub>N and an electron only",
    "<sup>14</sup><sub>5</sub>B, a positron, and a neutrino",
    "<sup>10</sup><sub>4</sub>Be and an alpha particle"
   ],
   "correct": 0,
   "explanation": "Correct: (A) <sup>14</sup><sub>7</sub>N, an electron, and an antineutrino. In beta-minus decay a neutron changes into a proton, and an electron and an antineutrino are emitted. The nucleon number stays 14 and the atomic number rises from 6 to 7, so the new nucleus is nitrogen-14. Charge is conserved: 6 = 7 + (−1).\n\n(B) is wrong because charge and nucleon number are conserved, but an antineutrino is also needed to conserve lepton number and energy.\n(C) is wrong because these would be the products of beta-plus decay, in which a proton changes into a neutron.\n(D) is wrong because these would be the products of alpha decay, which lowers the nucleon number by 4."
  },
  {
   "id": "p2e6-2",
   "unit": 10,
   "stem": "A light, neutral metal ball hangs from an insulating thread. A negatively charged rod is brought near. The ball swings toward the rod, touches it, and then swings away from it. Which statement explains why the ball is attracted at first and repelled afterward?",
   "choices": [
    "The ball becomes positive before it touches; on contact, protons move from the ball to the rod and make the ball negative.",
    "Neutral objects always attract charged ones; on contact, the ball and the rod trade all of their charge.",
    "Electrons leave the ball through the thread, so it is positive at first; on contact, it becomes neutral.",
    "Charge in the ball separates, with its positive side nearer the rod; on contact, electrons move to the ball and make it negative."
   ],
   "correct": 3,
   "explanation": "Correct: (D) Charge in the ball separates, with its positive side nearer the rod; on contact, electrons move to the ball and make it negative. The rod repels electrons to the far side of the ball. The nearer positive side is attracted more strongly than the farther negative side is repelled, so the neutral ball is pulled in. On contact, some of the rod's extra electrons move onto the ball. Both objects are then negative, so they repel.\n\n(A) is wrong because a hanging ball that has touched nothing stays neutral, and protons do not move from one object to another.\n(B) is wrong because attraction alone does not explain the repulsion, which needs the ball to end up with the same sign of charge as the rod.\n(C) is wrong because an insulating thread does not let charge flow, and a neutral ball would not be repelled."
  },
  {
   "id": "p2e6-3",
   "unit": 12,
   "stem": "Protons are accelerated from rest through a potential difference and then enter a uniform magnetic field perpendicular to their velocity. They move in a circle of radius r. If the accelerating potential difference is made 4 times as great, what is the new radius?",
   "choices": [
    "r/2",
    "√2 r",
    "2r",
    "4r"
   ],
   "correct": 2,
   "explanation": "Correct: (C) 2r. Energy conservation gives qΔV = (1/2)mv², so 4 times the potential difference gives twice the speed. In the field, qvB = mv²/r, so r = mv/(qB) is proportional to the speed. The radius doubles.\n\n(A) is wrong because faster protons move in larger circles, not smaller ones.\n(B) is wrong because this takes one square root too many; 4 times the kinetic energy means twice the speed.\n(D) is wrong because the kinetic energy is 4 times as great, but the speed is only 2 times as great."
  },
  {
   "id": "p2e6-4",
   "unit": 15,
   "stem": "The graph shows the binding energy per nucleon as a function of nucleon number. Which statement uses the graph correctly to explain why splitting a very heavy nucleus into two medium-sized nuclei releases energy?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 320\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><line x1=\"64\" y1=\"262\" x2=\"496\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"266\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"64\" y1=\"213.6\" x2=\"496\" y2=\"213.6\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"217.6\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">2</text><line x1=\"64\" y1=\"165.2\" x2=\"496\" y2=\"165.2\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"169.2\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">4</text><line x1=\"64\" y1=\"116.8\" x2=\"496\" y2=\"116.8\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"120.8\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">6</text><line x1=\"64\" y1=\"68.4\" x2=\"496\" y2=\"68.4\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"72.4\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">8</text><line x1=\"64\" y1=\"20\" x2=\"496\" y2=\"20\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"24\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">10</text><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"262\" x2=\"64\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"64\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"136\" y1=\"20\" x2=\"136\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"136\" y1=\"262\" x2=\"136\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"136\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">40</text><line x1=\"208\" y1=\"20\" x2=\"208\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"208\" y1=\"262\" x2=\"208\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"208\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">80</text><line x1=\"280\" y1=\"20\" x2=\"280\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"280\" y1=\"262\" x2=\"280\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"280\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">120</text><line x1=\"352\" y1=\"20\" x2=\"352\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"352\" y1=\"262\" x2=\"352\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"352\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">160</text><line x1=\"424\" y1=\"20\" x2=\"424\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"424\" y1=\"262\" x2=\"424\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"424\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">200</text><line x1=\"496\" y1=\"20\" x2=\"496\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"496\" y1=\"262\" x2=\"496\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"496\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">240</text><line x1=\"64\" y1=\"262\" x2=\"496\" y2=\"262\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"262\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"280\" y=\"310\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">Nucleon number</text><text x=\"16\" y=\"141\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" transform=\"rotate(-90 16 141)\">Binding energy per nucleon (MeV)</text><path d=\"M65.8 262L67.6 235.14L69.4 196.66L71.2 90.91L74.8 133.01L80.2 105.67L85.6 76.14L92.8 68.88L100 67.67L114.4 57.51L136 55.09L164.8 49.28L199 51.46L244 53.88L280 56.3L316 59.2L352 63.56L388 67.19L424 70.82L492.4 78.81\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
     "alt": "A graph of binding energy per nucleon in mega electron volts against nucleon number. The curve rises steeply for light nuclei, reaches a maximum of about 8.8 near nucleon number 56, and slowly falls to about 7.6 at 238."
    }
   ],
   "choices": [
    "The products have more binding energy per nucleon than the heavy nucleus, so their total mass is smaller.",
    "The products have less binding energy per nucleon than the heavy nucleus, so their total mass is smaller.",
    "The products have more binding energy per nucleon than the heavy nucleus, so their total mass is greater.",
    "The products contain fewer nucleons in total than the heavy nucleus, so the lost nucleons become energy."
   ],
   "correct": 0,
   "explanation": "Correct: (A) The products have more binding energy per nucleon than the heavy nucleus, so their total mass is smaller. Binding energy is the energy needed to pull a nucleus completely apart, and it equals the missing mass times c². The curve is higher for medium-sized nuclei than for very heavy ones, so the nucleons end up more tightly bound. The total mass drops, and the difference appears as released energy, E = Δmc².\n\n(B) is wrong because the graph is higher near nucleon numbers of 90 to 140 than near 238, so the products have more binding energy per nucleon.\n(C) is wrong because greater binding energy means that more mass has been converted, so the total mass is smaller.\n(D) is wrong because the total number of nucleons is conserved in nuclear reactions; no nucleons turn into energy."
  },
  {
   "id": "p2e6-5",
   "unit": 9,
   "stem": "A sealed, rigid tank holds an ideal gas. The gas is heated until the root-mean-square speed of its atoms has doubled. The pressure was P₀ before heating. What is it afterward?",
   "choices": [
    "√2 P₀",
    "2P₀",
    "4P₀",
    "8P₀"
   ],
   "correct": 2,
   "explanation": "Correct: (C) 4P₀. The average kinetic energy is (1/2)mv<sub>rms</sub>² = (3/2)k<sub>B</sub>T, so doubling the rms speed makes the absolute temperature 4 times as great. At constant volume the pressure is proportional to T, so it becomes 4P₀.\n\n(A) is wrong because this takes a square root where a square is needed; temperature depends on the speed squared.\n(B) is wrong because the temperature depends on the square of the speed, so doubling the speed does more than double the temperature.\n(D) is wrong because this cubes the change in speed, but kinetic energy depends on the speed squared."
  },
  {
   "id": "p2e6-6",
   "unit": 12,
   "stem": "A magnet rests on a balance, as shown. A fixed wire passes between the poles, where the uniform magnetic field has magnitude 0.10 T and is directed from N to S. A 0.040 m length of the wire is in the field. When a current of 5.0 A into the page is turned on, how does the force reading on the balance change?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 142\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><g transform=\"translate(0,-118)\"><rect x=\"150\" y=\"150\" width=\"60\" height=\"50\" fill=\"#F6D5CC\" stroke=\"#D2705A\" stroke-width=\"1.6\"/><text x=\"180\" y=\"181\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#2E332E\">N</text><rect x=\"290\" y=\"150\" width=\"60\" height=\"50\" fill=\"#CFE0EA\" stroke=\"#3F7A94\" stroke-width=\"1.6\"/><text x=\"320\" y=\"181\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#2E332E\">S</text><rect x=\"150\" y=\"200\" width=\"200\" height=\"14\" fill=\"#DDD\" stroke=\"#9AA096\" stroke-width=\"1.6\"/><rect x=\"120\" y=\"214\" width=\"260\" height=\"34\" fill=\"#F4F2EB\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><text x=\"250\" y=\"236\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">balance</text><circle cx=\"250\" cy=\"172\" r=\"10\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"2\"/><line x1=\"243\" y1=\"165\" x2=\"257\" y2=\"179\" stroke=\"#2E332E\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"243\" y1=\"179\" x2=\"257\" y2=\"165\" stroke=\"#2E332E\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"250\" y=\"138\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">fixed wire, current into page</text><line x1=\"214\" y1=\"160\" x2=\"236\" y2=\"160\" stroke=\"#767F73\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polygon points=\"236,160 228.62,163.29 228.62,156.71\" fill=\"#767F73\"/><line x1=\"264\" y1=\"160\" x2=\"286\" y2=\"160\" stroke=\"#767F73\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polygon points=\"286,160 278.62,163.29 278.62,156.71\" fill=\"#767F73\"/><line x1=\"214\" y1=\"188\" x2=\"236\" y2=\"188\" stroke=\"#767F73\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polygon points=\"236,188 228.62,191.29 228.62,184.71\" fill=\"#767F73\"/><line x1=\"264\" y1=\"188\" x2=\"286\" y2=\"188\" stroke=\"#767F73\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><polygon points=\"286,188 278.62,191.29 278.62,184.71\" fill=\"#767F73\"/></g></svg>",
     "alt": "A magnet with its north pole on the left and south pole on the right sits on a balance. Field arrows point to the right between the poles. A fixed wire with current into the page passes through the gap.",
     "maxWidth": 480
    }
   ],
   "choices": [
    "It increases by 0.020 N.",
    "It decreases by 0.50 N.",
    "It does not change.",
    "It decreases by 0.020 N."
   ],
   "correct": 3,
   "topic": "12.3 Magnetism and Current-Carrying Wires",
   "explanation": "Correct: (D) It decreases by 0.020 N. The force has magnitude IℓB = (5.0 A)(0.040 m)(0.10 T) = 0.020 N. With the current into the page and the field to the right, the right-hand rule gives a downward force on the wire. By Newton's third law the wire pushes the magnet upward with 0.020 N, so the balance reads 0.020 N less.\n\n(A) is wrong because the magnet pushes the wire down, so by Newton's third law the wire pushes the magnet up, which lowers the reading.\n(B) is wrong because this multiplies the current by the field but leaves out the 0.040 m length.\n(C) is wrong because the wire is fixed, but it still exerts a force on the magnet that is resting on the balance."
  },
  {
   "id": "p2e6-7",
   "unit": 14,
   "stem": "Light passes through two narrow slits separated by a distance d and forms bright fringes on a screen a distance L away, where L is much greater than d. The third bright fringe from the central maximum is a distance y from the center of the pattern. Which expression gives the wavelength of the light?",
   "choices": [
    "dy/(3L)",
    "3dy/L",
    "2dy/(5L)",
    "3L/(dy)"
   ],
   "correct": 0,
   "explanation": "Correct: (A) dy/(3L). For bright fringes the path length difference is a whole number of wavelengths: d sin θ = mλ. For small angles sin θ ≈ y/L, so d(y/L) = 3λ for the third bright fringe. Solving for the wavelength gives λ = dy/(3L).\n\n(B) is wrong because it multiplies by the order number m = 3 instead of dividing by it.\n(C) is wrong because this uses m = 5/2, which is the condition for a dark fringe.\n(D) is wrong because it is upside down, and it does not have units of length."
  },
  {
   "id": "p2e6-8",
   "unit": 11,
   "stem": "A battery with emf ℰ and internal resistance r is connected to a resistor of resistance R. Which expression gives the power dissipated in the resistor R?",
   "choices": [
    "ℰ²/R",
    "ℰ²/(R + r)",
    "ℰ²r/(R + r)²",
    "ℰ²R/(R + r)²"
   ],
   "correct": 3,
   "explanation": "Correct: (D) ℰ²R/(R + r)². The current is I = ℰ/(R + r), because the internal resistance is in series with R. The power dissipated in R alone is I²R = ℰ²R/(R + r)².\n\n(A) is wrong because this ignores the internal resistance; the potential difference across R is less than ℰ.\n(B) is wrong because this is the total power supplied by the emf, including the part dissipated inside the battery.\n(C) is wrong because this is the power dissipated in the internal resistance."
  },
  {
   "id": "p2e6-9",
   "unit": 13,
   "stem": "A ray of light passes through three transparent layers with parallel boundaries, as shown. The angle in each layer is measured from the normal. Which of the following correctly ranks the indices of refraction?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 268\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><rect x=\"20\" y=\"14\" width=\"380\" height=\"80\" fill=\"#FBF7EC\" stroke=\"none\" stroke-width=\"0\"/><text x=\"34\" y=\"38\" text-anchor=\"start\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">Medium 1</text><line x1=\"130\" y1=\"14\" x2=\"176.19\" y2=\"94\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"14\" x2=\"153.09\" y2=\"54\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><polygon points=\"153.09,54 144.41,47.71 151.99,43.34\" fill=\"#D2705A\"/><line x1=\"130\" y1=\"14\" x2=\"130\" y2=\"94\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><path d=\"M130 58 A44 44 0 0 0 152.0 52.1\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"121\" y=\"64\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">30°</text><line x1=\"20\" y1=\"94\" x2=\"400\" y2=\"94\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"94\" width=\"380\" height=\"80\" fill=\"#E9F1F4\" stroke=\"none\" stroke-width=\"0\"/><text x=\"34\" y=\"118\" text-anchor=\"start\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">Medium 2</text><line x1=\"176.19\" y1=\"94\" x2=\"256.19\" y2=\"174\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"176.19\" y1=\"94\" x2=\"216.19\" y2=\"134\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><polygon points=\"216.19,134 206.18,130.17 212.36,123.99\" fill=\"#D2705A\"/><line x1=\"176.19\" y1=\"94\" x2=\"176.19\" y2=\"174\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><path d=\"M176.18802153517007 138 A44 44 0 0 0 207.3 125.1\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"167.19\" y=\"144\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">45°</text><line x1=\"20\" y1=\"174\" x2=\"400\" y2=\"174\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><rect x=\"20\" y=\"174\" width=\"380\" height=\"80\" fill=\"#DDE7DA\" stroke=\"none\" stroke-width=\"0\"/><text x=\"34\" y=\"198\" text-anchor=\"start\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">Medium 3</text><line x1=\"256.19\" y1=\"174\" x2=\"285.31\" y2=\"254\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"256.19\" y1=\"174\" x2=\"270.75\" y2=\"214\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><polygon points=\"270.75,214 263.29,206.3 271.51,203.31\" fill=\"#D2705A\"/><line x1=\"256.19\" y1=\"174\" x2=\"256.19\" y2=\"254\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><path d=\"M256.18802153517004 218 A44 44 0 0 0 271.2 215.3\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"247.19\" y=\"224\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">20°</text></svg>",
     "alt": "A ray crosses three horizontal layers. Its angle from the vertical normal is 30 degrees in medium 1, 45 degrees in medium 2, and 20 degrees in medium 3.",
     "maxWidth": 420
    }
   ],
   "choices": [
    "n₃ > n₁ > n₂",
    "n₂ > n₁ > n₃",
    "n₁ > n₂ > n₃",
    "n₃ > n₂ > n₁"
   ],
   "correct": 0,
   "explanation": "Correct: (A) n₃ > n₁ > n₂. With parallel boundaries, Snell's law makes n sin θ the same in every layer. The layer with the smallest angle has the largest index. The angles are 20° in medium 3, 30° in medium 1, and 45° in medium 2, so n₃ is greatest and n₂ is least.\n\n(B) is wrong because it is backward; a larger angle from the normal means a smaller index of refraction.\n(C) is wrong because the ray bends back toward the normal when it enters medium 3, so n₃ is not the smallest.\n(D) is wrong because the ray bends away from the normal when it enters medium 2, so n₂ is less than n₁."
  },
  {
   "id": "p2e6-10",
   "unit": 10,
   "stem": "A parallel-plate capacitor stays connected to a battery while a slab with dielectric constant 3 is inserted so that it fills the space between the plates. How do the charge on the plates and the energy stored in the capacitor change?",
   "choices": [
    "The charge becomes 3 times as great, and the energy becomes 1/3 as great.",
    "The charge does not change, and the energy becomes 1/3 as great.",
    "Both the charge and the energy become 3 times as great.",
    "The charge becomes 3 times as great, and the energy becomes 9 times as great."
   ],
   "correct": 2,
   "explanation": "Correct: (C) Both the charge and the energy become 3 times as great. The battery keeps the potential difference ΔV constant. The dielectric makes the capacitance 3 times as great, so Q = CΔV and U = (1/2)CΔV² both become 3 times as great. The battery supplies the extra charge and energy.\n\n(A) is wrong because Q²/(2C) must use the new charge too; with ΔV fixed, (1/2)CΔV² grows along with C.\n(B) is wrong because that is the result for a capacitor disconnected from the battery; here the battery supplies more charge.\n(D) is wrong because the energy (1/2)QΔV depends on the first power of Q when ΔV is constant."
  },
  {
   "id": "p2e6-11",
   "unit": 13,
   "stem": "Light enters a glass prism along the normal and strikes the slanted face at an angle of 45° from the normal, as shown. The prism is in air. What is the smallest index of refraction the glass can have if no light is to pass out through the slanted face?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 232\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><path d=\"M140 40L140 210L310 210Z\" fill=\"#E4EEF2\" stroke=\"#2E332E\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40\" y1=\"130\" x2=\"230\" y2=\"130\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"130\" x2=\"100\" y2=\"130\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><polygon points=\"100,130 90.21,134.37 90.21,125.63\" fill=\"#D2705A\"/><text x=\"170\" y=\"196\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">glass</text><line x1=\"184\" y1=\"176\" x2=\"280\" y2=\"80\" stroke=\"#9AA096\" stroke-width=\"1.3\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><path d=\"M196 130 A34 34 0 0 0 206 154\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"180\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">45°</text><text x=\"292\" y=\"78\" text-anchor=\"start\" font-size=\"12\" font-weight=\"400\" fill=\"#767F73\">normal</text></svg>",
     "alt": "A right triangular glass prism with 45 degree angles. A horizontal ray enters through the vertical face and strikes the slanted face at 45 degrees from the dashed normal line.",
     "maxWidth": 380
    }
   ],
   "choices": [
    "2.00",
    "1.41",
    "1.33",
    "1.00"
   ],
   "correct": 1,
   "explanation": "Correct: (B) 1.41. Total internal reflection requires an angle of incidence at least as great as the critical angle, where n sin θ<sub>c</sub> = 1.00. Setting θ<sub>c</sub> = 45° gives n = 1/sin 45° = √2 = 1.41. A larger index has a smaller critical angle and also works, so 1.41 is the smallest.\n\n(A) is wrong because total internal reflection does occur for this index, but it is not the smallest index that works.\n(C) is wrong because the critical angle for this index is about 49°, so some light would still escape at 45°.\n(D) is wrong because with this index the prism would act like air, and the light would pass straight through."
  },
  {
   "id": "p2e6-12",
   "unit": 14,
   "stem": "Light passes through one polarizing filter and then through a second. As the second filter is rotated, the light that gets through varies from bright to almost none. When a similar test is tried with sound waves in air, there is no orientation that blocks the sound. What do these results show?",
   "choices": [
    "Light is a longitudinal wave and sound in air is transverse, because only longitudinal waves can be polarized.",
    "Light has a shorter wavelength than sound, because only short waves can be polarized.",
    "Light is a transverse wave and sound in air is longitudinal, because only transverse waves can be polarized.",
    "Light travels faster than sound, because only fast waves can be polarized."
   ],
   "correct": 2,
   "explanation": "Correct: (C) Light is a transverse wave and sound in air is longitudinal, because only transverse waves can be polarized. A polarizing filter passes vibrations along one direction perpendicular to the wave's travel. Rotating it matters only for a transverse wave, such as light, in which the fields vibrate perpendicular to the direction of travel. In a sound wave the air vibrates along the direction of travel, so there is nothing for the rotation to select.\n\n(A) is wrong because it switches the two types; a longitudinal wave vibrates along its direction of travel, so rotating a filter cannot block it.\n(B) is wrong because the difference in wavelength is real, but polarization depends on the direction of vibration, not on the wavelength.\n(D) is wrong because the difference in speed is real, but polarization does not depend on speed."
  },
  {
   "id": "p2e6-13",
   "unit": 13,
   "stem": "An object is placed 20 cm from a thin diverging lens whose focal length has a magnitude of 20 cm. Which of the following describes the image?",
   "choices": [
    "Real, inverted, and the same height as the object",
    "Virtual, upright, and half as tall as the object",
    "Virtual, upright, and twice as tall as the object",
    "No image is formed, because the object is at the focal point"
   ],
   "correct": 1,
   "explanation": "Correct: (B) Virtual, upright, and half as tall as the object. The focal length of a diverging lens is negative, so 1/s<sub>i</sub> = 1/(−20 cm) − 1/(20 cm) = −1/(10 cm) and s<sub>i</sub> = −10 cm. The negative sign means a virtual image. The magnification is −s<sub>i</sub>/s<sub>o</sub> = 10/20 = +1/2, so it is upright and half as tall.\n\n(A) is wrong because a diverging lens never forms a real image of a real object.\n(C) is wrong because it turns the magnification upside down; a diverging lens makes images smaller than the object.\n(D) is wrong because that is true for a converging lens; a diverging lens has a negative focal length, so the reciprocals do not cancel."
  },
  {
   "id": "p2e6-14",
   "unit": 12,
   "stem": "The table describes three flat loops, each in its own uniform magnetic field. Which of the following correctly ranks the magnitudes of the magnetic flux through the loops? (cos 60° = 0.50)",
   "figures": [
    {
     "table": {
      "headers": [
       "Loop",
       "Area (m²)",
       "Field (T)",
       "Angle between the field and the perpendicular to the loop"
      ],
      "rows": [
       [
        "1",
        "0.040",
        "0.50",
        "0°"
       ],
       [
        "2",
        "0.080",
        "0.50",
        "60°"
       ],
       [
        "3",
        "0.030",
        "1.0",
        "0°"
       ]
      ]
     }
    }
   ],
   "choices": [
    "Loop 3 > Loop 1 = Loop 2",
    "Loop 2 > Loop 3 > Loop 1",
    "Loop 3 > Loop 1 > Loop 2",
    "Loop 1 = Loop 2 = Loop 3"
   ],
   "correct": 0,
   "explanation": "Correct: (A) Loop 3 > Loop 1 = Loop 2. The flux is Φ = BA cos θ, where θ is measured from the perpendicular to the loop. Loop 1: (0.50)(0.040)(1) = 0.020 Wb. Loop 2: (0.50)(0.080)(0.50) = 0.020 Wb. Loop 3: (1.0)(0.030)(1) = 0.030 Wb.\n\n(B) is wrong because it multiplies area by field but ignores the angle, which cuts the flux through Loop 2 in half.\n(C) is wrong because it uses the correct largest value but misses that the greater area of Loop 2 makes up for its tilt.\n(D) is wrong because Loop 3 has less area, but its field is twice as strong and it is not tilted, so its flux is greater."
  },
  {
   "id": "p2e6-15",
   "unit": 9,
   "stem": "Two metal bars with equal lengths and equal cross-sectional areas are joined end to end between a hot object and a cold object, as shown. The thermal conductivity of bar 1 is twice that of bar 2. Energy flows steadily, and none is lost through the sides. Which statement correctly compares the bars?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 170\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><rect x=\"20\" y=\"40\" width=\"60\" height=\"80\" fill=\"#F6D5CC\" stroke=\"#D2705A\" stroke-width=\"1.6\"/><text x=\"50\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">hot</text><rect x=\"400\" y=\"40\" width=\"60\" height=\"80\" fill=\"#CFE0EA\" stroke=\"#3F7A94\" stroke-width=\"1.6\"/><text x=\"430\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">cold</text><rect x=\"80\" y=\"58\" width=\"160\" height=\"44\" fill=\"#EFE7D6\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><rect x=\"240\" y=\"58\" width=\"160\" height=\"44\" fill=\"#DDE7DA\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><text x=\"160\" y=\"85\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">Bar 1, 2k</text><text x=\"320\" y=\"85\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">Bar 2, k</text><line x1=\"80\" y1=\"124\" x2=\"240\" y2=\"124\" stroke=\"#2E332E\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><polygon points=\"240,124 232.82,127.2 232.82,120.8\" fill=\"#2E332E\"/><polygon points=\"80,124 87.18,120.8 87.18,127.2\" fill=\"#2E332E\"/><text x=\"160\" y=\"144\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">L</text><line x1=\"240\" y1=\"124\" x2=\"400\" y2=\"124\" stroke=\"#2E332E\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><polygon points=\"400,124 392.82,127.2 392.82,120.8\" fill=\"#2E332E\"/><polygon points=\"240,124 247.18,120.8 247.18,127.2\" fill=\"#2E332E\"/><text x=\"320\" y=\"144\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">L</text></svg>",
     "alt": "A hot object on the left and a cold object on the right are joined by two bars placed end to end. Bar 1, next to the hot object, has conductivity 2 k. Bar 2, next to the cold object, has conductivity k. Each bar has length L."
    }
   ],
   "choices": [
    "The rate of energy transfer in bar 1 is twice that in bar 2, and the temperature differences across the bars are equal.",
    "The rate of energy transfer is the same in both bars, and the temperature difference across bar 1 is twice that across bar 2.",
    "The rate of energy transfer is the same in both bars, and the temperature differences across the bars are equal.",
    "The rate of energy transfer is the same in both bars, and the temperature difference across bar 2 is twice that across bar 1."
   ],
   "correct": 3,
   "explanation": "Correct: (D) The rate of energy transfer is the same in both bars, and the temperature difference across bar 2 is twice that across bar 1. The bars are in series, so in a steady flow the same energy per second passes through each one. The rate is kAΔT/L, with equal A and L, so kΔT must be equal in the two bars. Bar 2 has half the conductivity, so it needs twice the temperature difference.\n\n(A) is wrong because in a steady flow, energy cannot pile up where the bars meet, so the two rates must be equal.\n(B) is wrong because it reverses the ratio; the better conductor needs the smaller temperature difference.\n(C) is wrong because with different conductivities, equal temperature differences would give different rates."
  },
  {
   "id": "p2e6-16",
   "unit": 13,
   "stem": "A student stands 2.0 m in front of a plane mirror and sees an image that appears to be 2.0 m behind it. The student places a sheet of white paper at the position of the image, 2.0 m behind the mirror. What appears on the paper?",
   "choices": [
    "Nothing, because no light actually reaches the position of the image",
    "An upright image of the student, because plane mirrors form upright images",
    "An inverted image of the student, because images on screens are inverted",
    "A dim image of the student, because most of the light reflects from the mirror"
   ],
   "correct": 0,
   "explanation": "Correct: (A) Nothing, because no light actually reaches the position of the image. The reflected rays spread out as if they came from a point behind the mirror, but no light really comes from there. This is a virtual image. A screen shows an image only where rays of light actually come together.\n\n(B) is wrong because the image is upright, but it is virtual, so it cannot be caught on paper.\n(C) is wrong because only real images can appear on a screen, and this image is virtual.\n(D) is wrong because light spreading out behind the mirror would not form an image even if some of it got through."
  },
  {
   "id": "p2e6-17",
   "unit": 11,
   "stem": "A cylindrical wire connected to an ideal battery dissipates power P₀. It is replaced by a wire of the same metal that has twice the length and half the radius. How much power does the new wire dissipate?",
   "choices": [
    "8P₀",
    "P₀/2",
    "P₀/4",
    "P₀/8"
   ],
   "correct": 3,
   "explanation": "Correct: (D) P₀/8. R = ρL/A. Twice the length doubles the resistance, and half the radius makes the area 1/4 as great, which multiplies the resistance by 4. The new resistance is 8 times the old one. The battery keeps ΔV the same, so P = (ΔV)²/R becomes P₀/8.\n\n(A) is wrong because the resistance is 8 times as great, but at a fixed potential difference the power is inversely proportional to resistance.\n(B) is wrong because this accounts for the length but not for the smaller radius.\n(C) is wrong because this treats the area as proportional to the radius instead of the radius squared."
  },
  {
   "id": "p2e6-18",
   "unit": 11,
   "setId": "p2e6-set1",
   "stem": "What is the resistance of the resistor?",
   "choices": [
    "2.0 kΩ",
    "20 kΩ",
    "50 kΩ",
    "200 kΩ"
   ],
   "correct": 1,
   "explanation": "Correct: (B) 20 kΩ. One time constant is the time for a charging capacitor to reach about 63% of its final potential difference. The capacitor reaches 6.3 V out of 10 V at 2.0 s, so τ = RC = 2.0 s. Then R = (2.0 s)/(100 × 10⁻⁶ F) = 2.0 × 10⁴ Ω = 20 kΩ.\n\n(A) is wrong because this comes from a power-of-ten slip in converting 100 μF to farads.\n(C) is wrong because this comes from taking 5 s as the time constant; the capacitor is about 92% charged by then.\n(D) is wrong because this comes from a power-of-ten slip in converting 100 μF to farads."
  },
  {
   "id": "p2e6-19",
   "unit": 11,
   "setId": "p2e6-set1",
   "stem": "The experiment is repeated with a resistor of greater resistance and the same battery and capacitor. How does the new graph compare with the original?",
   "choices": [
    "It rises more slowly, and it levels off at a lower value.",
    "It rises more quickly, and it levels off at the same value.",
    "It rises at the same rate, and it levels off at a lower value.",
    "It rises more slowly, and it levels off at the same value."
   ],
   "correct": 3,
   "explanation": "Correct: (D) It rises more slowly, and it levels off at the same value. The time constant is RC, so a greater resistance makes charging slower. In the end the current is zero, there is no potential difference across the resistor, and the capacitor has the battery's full 10 V, whatever the resistance is.\n\n(A) is wrong because once charging ends there is no current, so the resistor has no potential difference and does not lower the final value.\n(B) is wrong because a greater resistance makes the current smaller, so charge builds up more slowly.\n(C) is wrong because the time constant RC depends on the resistance, so the rate must change."
  },
  {
   "id": "p2e6-20",
   "unit": 14,
   "stem": "Two pulses with the same width travel toward each other on a string, as shown. One is 3.0 cm high and upright, and the other is 2.0 cm deep and inverted. What is the displacement of the string at the instant the two pulses overlap completely?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 510 190\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><path d=\"M20 110L90 110L120 50L150 110L350 110L380 150L410 110L480 110\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"120\" y1=\"34\" x2=\"170\" y2=\"34\" stroke=\"#2E332E\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"170,34 161.42,37.83 161.42,30.17\" fill=\"#2E332E\"/><line x1=\"380\" y1=\"172\" x2=\"330\" y2=\"172\" stroke=\"#2E332E\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"330,172 338.58,168.17 338.58,175.83\" fill=\"#2E332E\"/><line x1=\"176\" y1=\"50\" x2=\"176\" y2=\"110\" stroke=\"#2E332E\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><polygon points=\"176,110 172.8,102.82 179.2,102.82\" fill=\"#2E332E\"/><polygon points=\"176,50 179.2,57.18 172.8,57.18\" fill=\"#2E332E\"/><text x=\"186\" y=\"84\" text-anchor=\"start\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">3.0 cm</text><line x1=\"434\" y1=\"110\" x2=\"434\" y2=\"150\" stroke=\"#2E332E\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><polygon points=\"434,150 430.8,142.82 437.2,142.82\" fill=\"#2E332E\"/><polygon points=\"434,110 437.2,117.18 430.8,117.18\" fill=\"#2E332E\"/><text x=\"444\" y=\"136\" text-anchor=\"start\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">2.0 cm</text></svg>",
     "alt": "An upright triangular pulse 3.0 centimeters high moves to the right. An inverted triangular pulse 2.0 centimeters deep moves to the left toward it."
    }
   ],
   "choices": [
    "0 cm",
    "1.0 cm upward",
    "3.0 cm upward",
    "5.0 cm upward"
   ],
   "correct": 1,
   "explanation": "Correct: (B) 1.0 cm upward. By the principle of superposition, the displacements add with their signs: (+3.0 cm) + (−2.0 cm) = +1.0 cm. The pulses then pass through each other and continue with their original shapes.\n\n(A) is wrong because the pulses would cancel completely only if their sizes were equal.\n(C) is wrong because this ignores the inverted pulse, which also displaces the string.\n(D) is wrong because this adds the sizes of the pulses, but one of the displacements is downward."
  },
  {
   "id": "p2e6-21",
   "unit": 11,
   "stem": "Two identical bulbs are connected in series to an ideal battery. A student then connects an ideal ammeter as shown. What happens to the bulbs when the ammeter is connected?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 470 236\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><path d=\"M60 90L60 122\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60\" y1=\"122\" x2=\"60\" y2=\"140\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"46\" y1=\"140\" x2=\"74\" y2=\"140\" stroke=\"#2E332E\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"148\" x2=\"68\" y2=\"148\" stroke=\"#2E332E\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"148\" x2=\"60\" y2=\"166\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M60 166L60 210\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 210L420 210L420 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 90L145 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"160\" cy=\"90\" r=\"15\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><line x1=\"149.5\" y1=\"79.5\" x2=\"170.5\" y2=\"100.5\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><line x1=\"149.5\" y1=\"100.5\" x2=\"170.5\" y2=\"79.5\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"160\" y=\"126\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">Bulb 1</text><path d=\"M175 90L305 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"320\" cy=\"90\" r=\"15\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><line x1=\"309.5\" y1=\"79.5\" x2=\"330.5\" y2=\"100.5\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><line x1=\"309.5\" y1=\"100.5\" x2=\"330.5\" y2=\"79.5\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"320\" y=\"126\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">Bulb 2</text><path d=\"M335 90L420 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"262\" cy=\"90\" r=\"3.6\" fill=\"#2E332E\"/><circle cx=\"378\" cy=\"90\" r=\"3.6\" fill=\"#2E332E\"/><path d=\"M262 90L262 38L307 38\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"320\" cy=\"38\" r=\"13\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><text x=\"320\" y=\"43\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">A</text><path d=\"M333 38L378 38L378 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
     "alt": "A battery in series with bulb 1 and bulb 2. An ammeter is connected in parallel with bulb 2."
    }
   ],
   "choices": [
    "Bulb 2 goes out, and bulb 1 stays the same.",
    "Bulb 2 goes out, and bulb 1 becomes brighter.",
    "Both bulbs stay the same, because an ideal meter never affects a circuit.",
    "Both bulbs go out, because the ammeter shorts the battery."
   ],
   "correct": 1,
   "explanation": "Correct: (B) Bulb 2 goes out, and bulb 1 becomes brighter. An ideal ammeter has zero resistance. Connected in parallel with bulb 2, it carries all of the current, and the potential difference across bulb 2 is zero, so bulb 2 goes out. The circuit now has only bulb 1's resistance, so the current doubles and bulb 1 is brighter.\n\n(A) is wrong because removing bulb 2's resistance from the loop increases the current, so bulb 1 changes.\n(C) is wrong because an ideal ammeter has no effect only when it is in series; in parallel it gives the current a path with no resistance.\n(D) is wrong because bulb 1 is still in series with the battery and the ammeter, so the battery is not shorted."
  },
  {
   "id": "p2e6-22",
   "unit": 12,
   "stem": "A long, straight wire carries a current to the right that is steadily increasing. A conducting loop lies in the plane of the page below the wire, as shown. What are the direction of the current induced in the loop and the direction of the net magnetic force on the loop?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 206\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><line x1=\"40\" y1=\"50\" x2=\"420\" y2=\"50\" stroke=\"#2E332E\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"50\" x2=\"260\" y2=\"50\" stroke=\"#2E332E\" stroke-width=\"3\" stroke-linecap=\"round\"/><polygon points=\"260,50 249.41,54.73 249.41,45.27\" fill=\"#2E332E\"/><text x=\"220\" y=\"36\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">I (increasing)</text><rect x=\"150\" y=\"96\" width=\"160\" height=\"86\" fill=\"none\" stroke=\"#D2705A\" stroke-width=\"3\"/><text x=\"230\" y=\"144\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#D2705A\">loop</text></svg>",
     "alt": "A long horizontal wire carries an increasing current I to the right. A rectangular loop lies below the wire.",
     "maxWidth": 460
    }
   ],
   "choices": [
    "Counterclockwise, and the loop is pulled toward the wire",
    "Clockwise, and the loop is pulled toward the wire",
    "Counterclockwise, and the loop is pushed away from the wire",
    "Clockwise, and the loop is pushed away from the wire"
   ],
   "correct": 2,
   "explanation": "Correct: (C) Counterclockwise, and the loop is pushed away from the wire. Below the wire its field points into the page, and it is getting stronger. By Lenz's law the induced current makes a field out of the page, so it is counterclockwise. The top side of the loop then carries current to the left, opposite to the wire, so it is repelled. The top side is nearest, so its force is the largest and the loop is pushed away.\n\n(A) is wrong because the current in the loop's near side is opposite to the wire's current, and opposite currents repel.\n(B) is wrong because a clockwise current would add to the inward flux that is already increasing, which violates Lenz's law.\n(D) is wrong because a clockwise current violates Lenz's law, and it would also attract the loop to the wire."
  },
  {
   "id": "p2e6-23",
   "unit": 15,
   "stem": "In a model of the hydrogen atom, an electron in the n = 3 state moves in a circular orbit of radius r and acts as a standing wave around the orbit. Which expression gives the electron's de Broglie wavelength?",
   "choices": [
    "2πr/3",
    "6πr",
    "2πr",
    "r/3"
   ],
   "correct": 0,
   "explanation": "Correct: (A) 2πr/3. A standing wave fits around the orbit only if the circumference is a whole number of wavelengths: 2πr = nλ. For n = 3, λ = 2πr/3. This condition is why only certain orbits, and so only certain energies, are allowed.\n\n(B) is wrong because it multiplies the circumference by 3 instead of dividing it into 3 wavelengths.\n(C) is wrong because this fits only one wavelength around the orbit, which describes the n = 1 state.\n(D) is wrong because it uses the radius of the orbit in place of its circumference."
  },
  {
   "id": "p2e6-24",
   "unit": 10,
   "stem": "Two identical particles, each with mass m and charge q, are held at rest a distance d apart and then released. Gravity is negligible. What is the speed of each particle when they are very far apart?",
   "choices": [
    "√(2kq²/(md))",
    "√(kq²/(md))",
    "√(kq²/(2md))",
    "kq²/(md)"
   ],
   "correct": 1,
   "explanation": "Correct: (B) √(kq²/(md)). The system starts with electric potential energy kq²/d and no kinetic energy. Far apart, the potential energy is zero. By symmetry the particles have equal speeds, so kq²/d = 2 × (1/2)mv² = mv², and v = √(kq²/(md)).\n\n(A) is wrong because this gives all of the energy to one particle, but the two particles share it equally.\n(C) is wrong because this counts four particles' worth of kinetic energy; the total is 2 × (1/2)mv² = mv².\n(D) is wrong because this is v²; the square root still has to be taken."
  },
  {
   "id": "p2e6-25",
   "unit": 9,
   "stem": "A gas in a well-insulated cylinder pushes a piston outward as it expands. What happens to the temperature of the gas, and why?",
   "choices": [
    "It decreases, because energy leaves the gas by heating as it expands.",
    "It stays the same, because no energy enters or leaves by heating.",
    "It decreases, because the gas does work and no energy enters by heating.",
    "It increases, because the gas atoms strike the moving piston."
   ],
   "correct": 2,
   "explanation": "Correct: (C) It decreases, because the gas does work and no energy enters by heating. The first law is ΔU = Q + W, where W is the work done on the gas. The insulation makes Q = 0, and an expanding gas has negative work done on it, so ΔU is negative. The internal energy of an ideal gas depends only on its temperature, so the temperature drops.\n\n(A) is wrong because the cylinder is insulated, so no energy is transferred by heating in either direction.\n(B) is wrong because energy still leaves the gas as work, so the internal energy changes even without heating.\n(D) is wrong because atoms that bounce off a piston moving away from them leave with less speed, not more."
  },
  {
   "id": "p2e6-26",
   "unit": 10,
   "stem": "A solid metal sphere of radius R has a net positive charge and is in electrostatic equilibrium. Which graph best represents the magnitude E of the electric field as a function of the distance r from the center of the sphere?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 360\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><text x=\"144\" y=\"18\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#2E332E\">Graph 1</text><line x1=\"46\" y1=\"138\" x2=\"46\" y2=\"24\" stroke=\"#2E332E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"46,24 49.38,31.58 42.62,31.58\" fill=\"#2E332E\"/><line x1=\"46\" y1=\"138\" x2=\"252\" y2=\"138\" stroke=\"#2E332E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"252,138 244.42,141.38 244.42,134.62\" fill=\"#2E332E\"/><text x=\"32\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\" transform=\"rotate(-90 32 84)\">E</text><text x=\"244\" y=\"155\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">r</text><line x1=\"114.6\" y1=\"134\" x2=\"114.6\" y2=\"142\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"114.6\" y=\"155\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">R</text><path d=\"M46 46.2L114.6 46.2\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M114.6 46.2L117.79 50.27L120.97 54L124.16 57.42L127.34 60.58L130.52 63.5L133.71 66.2L136.89 68.72L140.08 71.06L143.26 73.25L146.45 75.31L149.64 77.23L152.82 79.05L156.01 80.75L159.19 82.36L162.38 83.89L165.56 85.33L168.75 86.69L171.93 87.99L175.11 89.23L178.3 90.4L181.49 91.52L184.67 92.59L187.86 93.61L191.04 94.58L194.23 95.51L197.41 96.41L200.6 97.26L203.78 98.09L206.97 98.88L210.15 99.64L213.34 100.37L216.52 101.07L219.71 101.75L222.89 102.4L226.08 103.03L229.26 103.64L232.45 104.22L235.63 104.79L238.82 105.34L242 105.87\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"414\" y=\"18\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#2E332E\">Graph 2</text><line x1=\"316\" y1=\"138\" x2=\"316\" y2=\"24\" stroke=\"#2E332E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"316,24 319.38,31.58 312.62,31.58\" fill=\"#2E332E\"/><line x1=\"316\" y1=\"138\" x2=\"522\" y2=\"138\" stroke=\"#2E332E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"522,138 514.42,141.38 514.42,134.62\" fill=\"#2E332E\"/><text x=\"302\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\" transform=\"rotate(-90 302 84)\">E</text><text x=\"514\" y=\"155\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">r</text><line x1=\"384.6\" y1=\"134\" x2=\"384.6\" y2=\"142\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"384.6\" y=\"155\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">R</text><path d=\"M316 138L384.6 46.2\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M384.6 46.2L387.79 54.17L390.97 61.14L394.16 67.27L397.34 72.7L400.53 77.53L403.71 81.84L406.9 85.71L410.08 89.19L413.27 92.34L416.45 95.19L419.64 97.78L422.82 100.14L426.01 102.3L429.19 104.28L432.38 106.1L435.56 107.78L438.75 109.33L441.93 110.76L445.12 112.09L448.3 113.32L451.49 114.47L454.67 115.53L457.86 116.53L461.04 117.46L464.23 118.34L467.41 119.16L470.6 119.92L473.78 120.65L476.97 121.33L480.15 121.97L483.34 122.57L486.52 123.14L489.71 123.68L492.89 124.19L496.08 124.68L499.26 125.14L502.45 125.57L505.63 125.99L508.82 126.38L512 126.75\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"144\" y=\"196\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#2E332E\">Graph 3</text><line x1=\"46\" y1=\"316\" x2=\"46\" y2=\"202\" stroke=\"#2E332E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"46,202 49.38,209.58 42.62,209.58\" fill=\"#2E332E\"/><line x1=\"46\" y1=\"316\" x2=\"252\" y2=\"316\" stroke=\"#2E332E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"252,316 244.42,319.38 244.42,312.62\" fill=\"#2E332E\"/><text x=\"32\" y=\"262\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\" transform=\"rotate(-90 32 262)\">E</text><text x=\"244\" y=\"333\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">r</text><line x1=\"114.6\" y1=\"312\" x2=\"114.6\" y2=\"320\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"114.6\" y=\"333\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">R</text><path d=\"M46 316L114.6 316\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M114.6 224.2L117.79 232.17L120.97 239.14L124.16 245.27L127.34 250.7L130.52 255.53L133.71 259.84L136.89 263.71L140.08 267.19L143.26 270.34L146.45 273.19L149.64 275.78L152.82 278.14L156.01 280.3L159.19 282.28L162.38 284.1L165.56 285.78L168.75 287.33L171.93 288.76L175.11 290.09L178.3 291.32L181.49 292.47L184.67 293.53L187.86 294.53L191.04 295.46L194.23 296.34L197.41 297.16L200.6 297.92L203.78 298.65L206.97 299.33L210.15 299.97L213.34 300.57L216.52 301.14L219.71 301.68L222.89 302.19L226.08 302.68L229.26 303.14L232.45 303.57L235.63 303.99L238.82 304.38L242 304.75\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"414\" y=\"196\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#2E332E\">Graph 4</text><line x1=\"316\" y1=\"316\" x2=\"316\" y2=\"202\" stroke=\"#2E332E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"316,202 319.38,209.58 312.62,209.58\" fill=\"#2E332E\"/><line x1=\"316\" y1=\"316\" x2=\"522\" y2=\"316\" stroke=\"#2E332E\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"522,316 514.42,319.38 514.42,312.62\" fill=\"#2E332E\"/><text x=\"302\" y=\"262\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\" transform=\"rotate(-90 302 262)\">E</text><text x=\"514\" y=\"333\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">r</text><line x1=\"384.6\" y1=\"312\" x2=\"384.6\" y2=\"320\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"384.6\" y=\"333\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" font-style=\"italic\">R</text><path d=\"M316 316L384.6 316L512 224.2\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
     "alt": "Four graphs of field magnitude E against distance r, with R marked. Graph 1: constant up to R, then falling gradually. Graph 2: rises in a straight line up to R, then falls. Graph 3: zero up to R, then jumps to a maximum and falls. Graph 4: zero up to R, then rises in a straight line."
    }
   ],
   "choices": [
    "Graph 1",
    "Graph 2",
    "Graph 3",
    "Graph 4"
   ],
   "correct": 2,
   "explanation": "Correct: (C) Graph 3. In electrostatic equilibrium the field inside a conductor is zero, and all the excess charge is on the surface. Outside, a charged sphere acts like a point charge at its center, so the field is largest at the surface and falls off as 1/r².\n\n(A) is wrong because this is the graph of the electric potential, which is constant inside a conductor; the field inside is zero.\n(B) is wrong because a field that grows steadily inside would need charge spread through the whole volume, but a conductor's charge is on its surface.\n(D) is wrong because the field inside is zero, but outside the sphere it is strongest at the surface and weakens with distance."
  },
  {
   "id": "p2e6-27",
   "unit": 10,
   "stem": "A small ball of mass m and charge +q hangs from a light string in a uniform horizontal electric field. It is at rest with the string at 37° from the vertical, as shown. What is the magnitude of the electric field? (sin 37° = 3/5, cos 37° = 4/5)",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 220\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><line x1=\"90\" y1=\"30\" x2=\"290\" y2=\"30\" stroke=\"#2E332E\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"96\" y1=\"30\" x2=\"104\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"30\" x2=\"118\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"124\" y1=\"30\" x2=\"132\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"138\" y1=\"30\" x2=\"146\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"30\" x2=\"160\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"166\" y1=\"30\" x2=\"174\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"30\" x2=\"188\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"30\" x2=\"202\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"208\" y1=\"30\" x2=\"216\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"30\" x2=\"230\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"236\" y1=\"30\" x2=\"244\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"30\" x2=\"258\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"264\" y1=\"30\" x2=\"272\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"278\" y1=\"30\" x2=\"286\" y2=\"20\" stroke=\"#9AA096\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"190\" y1=\"30\" x2=\"190\" y2=\"205\" stroke=\"#9AA096\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><line x1=\"190\" y1=\"30\" x2=\"289.3\" y2=\"161.77\" stroke=\"#2E332E\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"289.3\" cy=\"161.77\" r=\"12\" fill=\"#F6D5CC\" stroke=\"#D2705A\" stroke-width=\"2\"/><text x=\"289.3\" y=\"166.77\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"800\" fill=\"#2E332E\">+</text><path d=\"M190 82 A52 52 0 0 0 221.3 71.5\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"207\" y=\"101\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">37°</text><line x1=\"330\" y1=\"70\" x2=\"392\" y2=\"70\" stroke=\"#D2705A\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"392,70 383.42,73.83 383.42,66.17\" fill=\"#D2705A\"/><line x1=\"330\" y1=\"125\" x2=\"392\" y2=\"125\" stroke=\"#D2705A\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"392,125 383.42,128.83 383.42,121.17\" fill=\"#D2705A\"/><line x1=\"330\" y1=\"180\" x2=\"392\" y2=\"180\" stroke=\"#D2705A\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"392,180 383.42,183.83 383.42,176.17\" fill=\"#D2705A\"/><text x=\"362\" y=\"60\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#D2705A\" font-style=\"italic\">E</text></svg>",
     "alt": "A positively charged ball hangs from a ceiling by a string that makes an angle of 37 degrees with the vertical. Electric field arrows point to the right.",
     "maxWidth": 420
    }
   ],
   "choices": [
    "4mg/(3q)",
    "3mg/(5q)",
    "5mg/(4q)",
    "3mg/(4q)"
   ],
   "correct": 3,
   "topic": "10.3 Electric Fields",
   "explanation": "Correct: (D) 3mg/(4q). The ball is in equilibrium. Vertically F<sub>T</sub> cos 37° = mg, and horizontally F<sub>T</sub> sin 37° = qE. Dividing the second equation by the first gives tan 37° = qE/(mg), so E = (mg/q) tan 37° = 3mg/(4q).\n\n(A) is wrong because it turns the ratio upside down; the horizontal force is mg tan 37°, not mg/tan 37°.\n(B) is wrong because it uses sin 37° with the weight, but the tension, not the weight, is along the string.\n(C) is wrong because this is the tension mg/cos 37° divided by q, not the electric force divided by q."
  },
  {
   "id": "p2e6-28",
   "unit": 15,
   "stem": "When X-rays of a single wavelength scatter from a carbon target, some of the scattered X-rays have a longer wavelength than the original X-rays. What claim does this observation support?",
   "choices": [
    "Photons slow down when they pass through carbon, which increases their wavelength.",
    "Electrons in the carbon absorb energy only in certain fixed amounts.",
    "X-rays are waves that diffract as they pass between the carbon atoms.",
    "Photons carry momentum and energy, some of which they give to electrons in collisions."
   ],
   "correct": 3,
   "explanation": "Correct: (D) Photons carry momentum and energy, some of which they give to electrons in collisions. A longer wavelength means a smaller photon energy, hc/λ, and a smaller photon momentum, h/λ. The missing energy and momentum are carried off by an electron, as in a collision between two particles. This result, Compton scattering, is evidence for the particle nature of light.\n\n(A) is wrong because photons travel at c before and after the collision; the longer wavelength is measured outside the target.\n(B) is wrong because a fixed set of energies would explain spectral lines, but this shift changes smoothly with the scattering angle.\n(C) is wrong because diffraction changes the direction of a wave but does not change its wavelength."
  },
  {
   "id": "p2e6-29",
   "unit": 9,
   "stem": "A sample of monatomic ideal gas is taken from state A to state B along the straight-line path shown. How much energy is transferred to the gas by heating?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 320\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><line x1=\"64\" y1=\"262\" x2=\"456\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"266\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"64\" y1=\"201.5\" x2=\"456\" y2=\"201.5\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"205.5\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">100</text><line x1=\"64\" y1=\"141\" x2=\"456\" y2=\"141\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"145\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">200</text><line x1=\"64\" y1=\"80.5\" x2=\"456\" y2=\"80.5\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"84.5\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">300</text><line x1=\"64\" y1=\"20\" x2=\"456\" y2=\"20\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"24\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">400</text><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"262\" x2=\"64\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"64\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"162\" y1=\"20\" x2=\"162\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"262\" x2=\"162\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"162\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">1</text><line x1=\"260\" y1=\"20\" x2=\"260\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"260\" y1=\"262\" x2=\"260\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"260\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">2</text><line x1=\"358\" y1=\"20\" x2=\"358\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"358\" y1=\"262\" x2=\"358\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"358\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">3</text><line x1=\"456\" y1=\"20\" x2=\"456\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"456\" y1=\"262\" x2=\"456\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"456\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">4</text><line x1=\"64\" y1=\"262\" x2=\"456\" y2=\"262\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"262\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"260\" y=\"310\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">Volume (L)</text><text x=\"16\" y=\"141\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" transform=\"rotate(-90 16 141)\">Pressure (kPa)</text><path d=\"M162 201.5L358 80.5\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"162\" cy=\"201.5\" r=\"4.5\" fill=\"#2E332E\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><circle cx=\"358\" cy=\"80.5\" r=\"4.5\" fill=\"#2E332E\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><text x=\"142.4\" y=\"191.82\" text-anchor=\"start\" font-size=\"15\" font-weight=\"400\" fill=\"#2E332E\">A</text><text x=\"367.8\" y=\"69.61\" text-anchor=\"start\" font-size=\"15\" font-weight=\"400\" fill=\"#2E332E\">B</text></svg>",
     "alt": "A graph of pressure in kilopascals against volume in liters. A straight line goes from state A at 1 liter and 100 kilopascals up to state B at 3 liters and 300 kilopascals."
    }
   ],
   "choices": [
    "400 J",
    "800 J",
    "1200 J",
    "1600 J"
   ],
   "correct": 3,
   "explanation": "Correct: (D) 1600 J. The gas does work equal to the area under the path: (1/2)(100 kPa + 300 kPa)(2.0 L) = 400 J. For a monatomic gas ΔU = (3/2)Δ(PV) = (1.5)(900 J − 100 J) = 1200 J. The energy added by heating pays for both: 1200 J + 400 J = 1600 J.\n\n(A) is wrong because 400 J is the work the gas does, the area under the path, and it leaves out the change in internal energy.\n(B) is wrong because this subtracts the work done by the gas from ΔU instead of adding it.\n(C) is wrong because 1200 J is the change in internal energy only; the gas also does work."
  },
  {
   "id": "p2e6-30",
   "unit": 13,
   "stem": "A glass converging lens has focal length f in air. The lens is then placed in water, which has an index of refraction between those of air and glass. How does the focal length change, and why?",
   "choices": [
    "It increases, because light travels faster in water than it does in air.",
    "It decreases, because light bends more when it enters the glass from water.",
    "It increases, because light bends less when the two indices of refraction are closer in value.",
    "It stays the same, because the focal length depends only on the shape of the lens."
   ],
   "correct": 2,
   "explanation": "Correct: (C) It increases, because light bends less when the two indices of refraction are closer in value. A lens focuses light because light bends at its surfaces. By Snell's law, the bending is smaller when the two indices are closer together, as with water and glass. Rays that bend less come together farther from the lens, so the focal length is longer.\n\n(A) is wrong because light travels more slowly in water than in air, since water has the greater index.\n(B) is wrong because the indices of water and glass are closer together, so the light bends less, not more.\n(D) is wrong because the shape matters, but the focusing also depends on how much light bends at each surface."
  },
  {
   "id": "p2e6-31",
   "unit": 9,
   "stem": "A hot block and a cold block are placed in contact inside a perfectly insulated box. They reach the same final temperature. Which statement correctly describes the entropy of the two-block system and justifies the description?",
   "choices": [
    "It stays the same, because the total energy of the two blocks does not change.",
    "It increases, because the energy becomes more spread out in a process that does not reverse by itself.",
    "It decreases, because the two blocks end at one temperature, which is a more ordered state.",
    "It stays the same, because the entropy lost by the hot block equals the entropy gained by the cold block."
   ],
   "correct": 1,
   "explanation": "Correct: (B) It increases, because the energy becomes more spread out in a process that does not reverse by itself. The two blocks form an isolated system, so the total entropy cannot decrease, and it increases in any irreversible process. Energy flowing from hot to cold is irreversible: it spreads the energy out, and the blocks never return to different temperatures by themselves.\n\n(A) is wrong because energy is conserved here, but entropy is a different quantity, and it can grow while the energy stays constant.\n(C) is wrong because one shared temperature means the energy is more spread out, which is the less ordered state.\n(D) is wrong because the two blocks exchange equal energies, but the cold block gains more entropy than the hot block loses."
  },
  {
   "id": "p2e6-32",
   "unit": 11,
   "stem": "Every resistor in the three networks shown has the same resistance. Which of the following correctly ranks the equivalent resistances of the networks between the two open terminals?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 222\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><circle cx=\"90\" cy=\"24\" r=\"4\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><circle cx=\"90\" cy=\"180\" r=\"4\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><path d=\"M90 28L90 40\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 40L120 40\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 44L60 51.25L52 54.88L68 62.13L52 69.38L68 76.63L52 83.88L68 91.13L60 94.75L60 102\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 40L60 44\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 102L60 109.25L52 112.88L68 120.13L52 127.38L68 134.63L52 141.88L68 149.13L60 152.75L60 160\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 160L60 164\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 40L120 74\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 74L120 81.25L112 84.88L128 92.13L112 99.38L128 106.63L112 113.88L128 121.13L120 124.75L120 132\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 132L120 164\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60 164L120 164\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M90 164L90 176\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"90\" y=\"210\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#2E332E\">Network 1</text><circle cx=\"270\" cy=\"24\" r=\"4\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><circle cx=\"270\" cy=\"180\" r=\"4\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><path d=\"M270 28L270 35.25L262 38.88L278 46.13L262 53.38L278 60.63L262 67.88L278 75.13L270 78.75L270 86\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M240 90L300 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M270 86L270 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M240 90L240 98.75L232 103.13L248 111.88L232 120.63L248 129.38L232 138.13L248 146.88L240 151.25L240 160\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M300 90L300 98.75L292 103.13L308 111.88L292 120.63L308 129.38L292 138.13L308 146.88L300 151.25L300 160\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M240 160L300 160\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M270 160L270 176\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"270\" y=\"210\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#2E332E\">Network 2</text><circle cx=\"450\" cy=\"24\" r=\"4\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><circle cx=\"450\" cy=\"180\" r=\"4\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><path d=\"M450 28L450 66\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M405 60L495 60\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M405 60L405 66\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M405 66L405 74.75L397 79.13L413 87.88L397 96.63L413 105.38L397 114.13L413 122.88L405 127.25L405 136\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M405 136L405 144\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M450 60L450 66\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M450 66L450 74.75L442 79.13L458 87.88L442 96.63L458 105.38L442 114.13L458 122.88L450 127.25L450 136\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M450 136L450 144\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M495 60L495 66\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M495 66L495 74.75L487 79.13L503 87.88L487 96.63L503 105.38L487 114.13L503 122.88L495 127.25L495 136\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M495 136L495 144\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M405 144L495 144\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M450 144L450 176\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"450\" y=\"210\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#2E332E\">Network 3</text></svg>",
     "alt": "Three networks of three identical resistors. Network 1: two resistors in series, in parallel with a third. Network 2: one resistor in series with a parallel pair. Network 3: three resistors in parallel."
    }
   ],
   "choices": [
    "Network 2 > Network 1 > Network 3",
    "Network 1 > Network 2 > Network 3",
    "Network 3 > Network 2 > Network 1",
    "Network 1 = Network 2 = Network 3"
   ],
   "correct": 0,
   "explanation": "Correct: (A) Network 2 > Network 1 > Network 3. Let each resistor be R. In Network 1, 2R is in parallel with R, which gives (2/3)R. In Network 2, R is in series with two resistors in parallel, which gives R + R/2 = (3/2)R. In Network 3, three resistors are in parallel, which gives R/3. So Network 2 is greatest and Network 3 is least.\n\n(B) is wrong because Network 1 has two paths between its terminals, which lowers its resistance below that of a single resistor.\n(C) is wrong because it reverses the effect of parallel paths; three paths side by side have the lowest resistance.\n(D) is wrong because using the same three resistors does not give the same resistance; how they are connected matters."
  },
  {
   "id": "p2e6-33",
   "unit": 10,
   "stem": "The graph shows the electric potential V as a function of position x along a line. What is the electric force on a particle with charge +2.0 μC placed at x = 2.0 cm?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 310\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><line x1=\"64\" y1=\"252\" x2=\"476\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"256\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"64\" y1=\"213.33\" x2=\"476\" y2=\"213.33\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"217.33\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">20</text><line x1=\"64\" y1=\"174.67\" x2=\"476\" y2=\"174.67\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"178.67\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">40</text><line x1=\"64\" y1=\"136\" x2=\"476\" y2=\"136\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"140\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">60</text><line x1=\"64\" y1=\"97.33\" x2=\"476\" y2=\"97.33\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"101.33\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">80</text><line x1=\"64\" y1=\"58.67\" x2=\"476\" y2=\"58.67\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"62.67\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">100</text><line x1=\"64\" y1=\"20\" x2=\"476\" y2=\"20\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"24\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">120</text><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"252\" x2=\"64\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"64\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"146.4\" y1=\"20\" x2=\"146.4\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"146.4\" y1=\"252\" x2=\"146.4\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"146.4\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">2</text><line x1=\"228.8\" y1=\"20\" x2=\"228.8\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"228.8\" y1=\"252\" x2=\"228.8\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"228.8\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">4</text><line x1=\"311.2\" y1=\"20\" x2=\"311.2\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"311.2\" y1=\"252\" x2=\"311.2\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"311.2\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">6</text><line x1=\"393.6\" y1=\"20\" x2=\"393.6\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"393.6\" y1=\"252\" x2=\"393.6\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"393.6\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">8</text><line x1=\"476\" y1=\"20\" x2=\"476\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"476\" y1=\"252\" x2=\"476\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"476\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">10</text><line x1=\"64\" y1=\"252\" x2=\"476\" y2=\"252\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"252\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"270\" y=\"300\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">Position x (cm)</text><text x=\"16\" y=\"136\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" transform=\"rotate(-90 16 136)\">Electric potential V (V)</text><path d=\"M64 20L228.8 174.67L393.6 174.67L476 58.67\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
     "alt": "A graph of electric potential in volts against position in centimeters. The potential falls in a straight line from 120 volts at 0 to 40 volts at 4 centimeters, stays at 40 volts until 8 centimeters, then rises to 100 volts at 10 centimeters."
    }
   ],
   "choices": [
    "4.0 × 10⁻³ N in the +x-direction",
    "4.0 × 10⁻³ N in the −x-direction",
    "1.6 × 10⁻⁴ N in the +x-direction",
    "Zero"
   ],
   "correct": 0,
   "topic": "10.5 Electric Potential",
   "explanation": "Correct: (A) 4.0 × 10⁻³ N in the +x-direction. The electric field is E = −ΔV/Δx. Between 0 and 4.0 cm the potential falls by 80 V, so E = (80 V)/(0.040 m) = 2000 V/m in the +x-direction. The force is F = qE = (2.0 × 10⁻⁶ C)(2000 N/C) = 4.0 × 10⁻³ N, in the same direction because the charge is positive.\n\n(B) is wrong because the force on a positive charge points toward lower potential, and the potential falls as x increases.\n(C) is wrong because this multiplies the charge by the 80 V change instead of by the slope of the graph.\n(D) is wrong because the force is zero only where the graph is flat, between x = 4 cm and x = 8 cm."
  },
  {
   "id": "p2e6-34",
   "unit": 9,
   "stem": "A sample of ideal gas is sealed in a rigid container. The graph shows the pressure of the gas at several temperatures. At what temperature will the pressure be 150 kPa?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 310\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><line x1=\"64\" y1=\"252\" x2=\"456\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"256\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"64\" y1=\"194\" x2=\"456\" y2=\"194\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"198\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">40</text><line x1=\"64\" y1=\"136\" x2=\"456\" y2=\"136\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"140\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">80</text><line x1=\"64\" y1=\"78\" x2=\"456\" y2=\"78\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"82\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">120</text><line x1=\"64\" y1=\"20\" x2=\"456\" y2=\"20\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"24\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">160</text><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"252\" x2=\"64\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"64\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"142.4\" y1=\"20\" x2=\"142.4\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"142.4\" y1=\"252\" x2=\"142.4\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"142.4\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">20</text><line x1=\"220.8\" y1=\"20\" x2=\"220.8\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"220.8\" y1=\"252\" x2=\"220.8\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"220.8\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">40</text><line x1=\"299.2\" y1=\"20\" x2=\"299.2\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"299.2\" y1=\"252\" x2=\"299.2\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"299.2\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">60</text><line x1=\"377.6\" y1=\"20\" x2=\"377.6\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"377.6\" y1=\"252\" x2=\"377.6\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"377.6\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">80</text><line x1=\"456\" y1=\"20\" x2=\"456\" y2=\"252\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"456\" y1=\"252\" x2=\"456\" y2=\"257\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"456\" y=\"271\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">100</text><line x1=\"64\" y1=\"252\" x2=\"456\" y2=\"252\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"252\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"260\" y=\"300\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">Temperature (°C)</text><text x=\"16\" y=\"136\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" transform=\"rotate(-90 16 136)\">Pressure (kPa)</text><path d=\"M64 107L456 53.93\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"64\" cy=\"107\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/><circle cx=\"162\" cy=\"93.66\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/><circle cx=\"260\" cy=\"80.47\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/><circle cx=\"358\" cy=\"67.13\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/><circle cx=\"456\" cy=\"53.93\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/></svg>",
     "alt": "A graph of pressure in kilopascals against temperature in degrees Celsius. Data points lie on a straight line that rises from 100 kilopascals at 0 degrees to about 137 kilopascals at 100 degrees."
    }
   ],
   "choices": [
    "50 °C",
    "137 °C",
    "273 °C",
    "410 °C"
   ],
   "correct": 1,
   "explanation": "Correct: (B) 137 °C. At constant volume the pressure is proportional to the absolute temperature. The pressure is 100 kPa at 0 °C, which is 273 K. For 150 kPa the absolute temperature must be 1.5 times as great: (1.5)(273 K) = 410 K, which is 410 − 273 = 137 °C.\n\n(A) is wrong because it assumes that each extra kilopascal takes one extra degree, but the graph rises only about 37 kPa in 100 °C.\n(C) is wrong because this doubles the absolute temperature, which would double the pressure to 200 kPa.\n(D) is wrong because 410 is the correct temperature in kelvins, not in degrees Celsius."
  },
  {
   "id": "p2e6-35",
   "unit": 11,
   "stem": "An ideal 9.0 V battery, a bulb, and an open switch are connected in series. An ideal voltmeter is connected across the open switch, as shown. What does the voltmeter read?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 224\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><path d=\"M70 90L70 118\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"70\" y1=\"118\" x2=\"70\" y2=\"136\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"56\" y1=\"136\" x2=\"84\" y2=\"136\" stroke=\"#2E332E\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"144\" x2=\"78\" y2=\"144\" stroke=\"#2E332E\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"144\" x2=\"70\" y2=\"162\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M70 162L70 200L400 200L400 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"50\" y=\"146\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">9.0 V</text><path d=\"M70 90L145 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"160\" cy=\"90\" r=\"15\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><line x1=\"149.5\" y1=\"79.5\" x2=\"170.5\" y2=\"100.5\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><line x1=\"149.5\" y1=\"100.5\" x2=\"170.5\" y2=\"79.5\" stroke=\"#2E332E\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><text x=\"160\" y=\"126\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">bulb</text><path d=\"M175 90L290 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"290\" cy=\"90\" r=\"4\" fill=\"#2E332E\"/><line x1=\"290\" y1=\"90\" x2=\"326\" y2=\"70\" stroke=\"#2E332E\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"330\" cy=\"90\" r=\"4\" fill=\"#2E332E\"/><path d=\"M330 90L400 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"310\" y=\"116\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">open switch</text><circle cx=\"250\" cy=\"90\" r=\"3.6\" fill=\"#2E332E\"/><circle cx=\"372\" cy=\"90\" r=\"3.6\" fill=\"#2E332E\"/><path d=\"M250 90L250 36L298 36\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"311\" cy=\"36\" r=\"13\" fill=\"#fff\" stroke=\"#2E332E\" stroke-width=\"1.6\"/><text x=\"311\" y=\"41\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">V</text><path d=\"M324 36L372 36L372 90\" fill=\"none\" stroke=\"#2E332E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",
     "alt": "A 9.0 volt battery in series with a bulb and an open switch. A voltmeter is connected in parallel with the open switch."
    }
   ],
   "choices": [
    "0 V",
    "4.5 V",
    "9.0 V",
    "18 V"
   ],
   "correct": 2,
   "explanation": "Correct: (C) 9.0 V. The switch is open and an ideal voltmeter carries no current, so there is no current in the bulb and no potential difference across it (ΔV = IR = 0). By Kirchhoff's loop rule, the whole 9.0 V emf appears across the open switch.\n\n(A) is wrong because zero current means there is no potential difference across the bulb, not across the gap in the circuit.\n(B) is wrong because the bulb and the switch do not share the emf equally, because there is no current in the bulb.\n(D) is wrong because the reading cannot be greater than the emf of the only battery in the loop."
  },
  {
   "id": "p2e6-36",
   "unit": 13,
   "stem": "A student measures the object distance s<sub>o</sub> and image distance s<sub>i</sub> for several real images formed by a converging lens. The graph shows 1/s<sub>i</sub> as a function of 1/s<sub>o</sub>, with the best-fit line. What is the focal length of the lens?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480 320\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><line x1=\"64\" y1=\"262\" x2=\"456\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"266\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"64\" y1=\"221.67\" x2=\"456\" y2=\"221.67\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"225.67\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.02</text><line x1=\"64\" y1=\"181.33\" x2=\"456\" y2=\"181.33\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"185.33\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.04</text><line x1=\"64\" y1=\"141\" x2=\"456\" y2=\"141\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"145\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.06</text><line x1=\"64\" y1=\"100.67\" x2=\"456\" y2=\"100.67\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"104.67\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.08</text><line x1=\"64\" y1=\"60.33\" x2=\"456\" y2=\"60.33\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"64.33\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.1</text><line x1=\"64\" y1=\"20\" x2=\"456\" y2=\"20\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"24\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.12</text><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"262\" x2=\"64\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"64\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"129.33\" y1=\"20\" x2=\"129.33\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"129.33\" y1=\"262\" x2=\"129.33\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"129.33\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.02</text><line x1=\"194.67\" y1=\"20\" x2=\"194.67\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"194.67\" y1=\"262\" x2=\"194.67\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"194.67\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.04</text><line x1=\"260\" y1=\"20\" x2=\"260\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"260\" y1=\"262\" x2=\"260\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"260\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.06</text><line x1=\"325.33\" y1=\"20\" x2=\"325.33\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"325.33\" y1=\"262\" x2=\"325.33\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"325.33\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.08</text><line x1=\"390.67\" y1=\"20\" x2=\"390.67\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"390.67\" y1=\"262\" x2=\"390.67\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"390.67\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.1</text><line x1=\"456\" y1=\"20\" x2=\"456\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"456\" y1=\"262\" x2=\"456\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"456\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0.12</text><line x1=\"64\" y1=\"262\" x2=\"456\" y2=\"262\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"262\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"260\" y=\"310\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">1/(object distance) (cm⁻¹)</text><text x=\"16\" y=\"141\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" transform=\"rotate(-90 16 141)\">1/(image distance) (cm⁻¹)</text><path d=\"M64 60.33L390.67 262\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"129.33\" cy=\"100.67\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/><circle cx=\"178.33\" cy=\"130.92\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/><circle cx=\"227.33\" cy=\"161.17\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/><circle cx=\"276.33\" cy=\"191.42\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/><circle cx=\"325.33\" cy=\"221.67\" r=\"3.8\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.8\"/></svg>",
     "alt": "A graph of one over image distance against one over object distance, both in inverse centimeters. A straight line falls from 0.10 on the vertical axis to 0.10 on the horizontal axis, with data points along it."
    }
   ],
   "choices": [
    "10 cm",
    "5.0 cm",
    "1.0 cm",
    "0.10 cm"
   ],
   "correct": 0,
   "explanation": "Correct: (A) 10 cm. The thin-lens equation can be written 1/s<sub>i</sub> = −1/s<sub>o</sub> + 1/f. On this graph the slope is −1 and the vertical intercept is 1/f. The intercept is 0.10 cm⁻¹, so f = 1/(0.10 cm⁻¹) = 10 cm.\n\n(B) is wrong because this is the reciprocal of 0.20 cm⁻¹, twice the value of the intercept.\n(C) is wrong because 1.0 is the size of the slope, which is −1 for any thin lens and does not give f.\n(D) is wrong because this is the value of the intercept, 0.10 cm⁻¹; the focal length is its reciprocal."
  },
  {
   "id": "p2e6-37",
   "unit": 12,
   "stem": "A rectangular loop of resistance R is pulled at constant speed v out of a region of uniform magnetic field of magnitude B directed into the page, as shown. The loop has height h, measured perpendicular to v, and width w, measured parallel to v. What current is induced in the loop at the instant shown?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 246\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><rect x=\"30\" y=\"20\" width=\"230\" height=\"210\" fill=\"none\" stroke=\"#9AA096\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\"/><line x1=\"49\" y1=\"39\" x2=\"59\" y2=\"49\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"49\" x2=\"59\" y2=\"39\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"79\" x2=\"59\" y2=\"89\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"89\" x2=\"59\" y2=\"79\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"119\" x2=\"59\" y2=\"129\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"129\" x2=\"59\" y2=\"119\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"159\" x2=\"59\" y2=\"169\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"169\" x2=\"59\" y2=\"159\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"199\" x2=\"59\" y2=\"209\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"209\" x2=\"59\" y2=\"199\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"39\" x2=\"101\" y2=\"49\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"49\" x2=\"101\" y2=\"39\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"79\" x2=\"101\" y2=\"89\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"89\" x2=\"101\" y2=\"79\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"119\" x2=\"101\" y2=\"129\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"129\" x2=\"101\" y2=\"119\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"159\" x2=\"101\" y2=\"169\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"169\" x2=\"101\" y2=\"159\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"199\" x2=\"101\" y2=\"209\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"91\" y1=\"209\" x2=\"101\" y2=\"199\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"39\" x2=\"143\" y2=\"49\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"49\" x2=\"143\" y2=\"39\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"79\" x2=\"143\" y2=\"89\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"89\" x2=\"143\" y2=\"79\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"119\" x2=\"143\" y2=\"129\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"129\" x2=\"143\" y2=\"119\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"159\" x2=\"143\" y2=\"169\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"169\" x2=\"143\" y2=\"159\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"199\" x2=\"143\" y2=\"209\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"209\" x2=\"143\" y2=\"199\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"39\" x2=\"185\" y2=\"49\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"49\" x2=\"185\" y2=\"39\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"79\" x2=\"185\" y2=\"89\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"89\" x2=\"185\" y2=\"79\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"119\" x2=\"185\" y2=\"129\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"129\" x2=\"185\" y2=\"119\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"159\" x2=\"185\" y2=\"169\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"169\" x2=\"185\" y2=\"159\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"199\" x2=\"185\" y2=\"209\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"175\" y1=\"209\" x2=\"185\" y2=\"199\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"39\" x2=\"227\" y2=\"49\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"49\" x2=\"227\" y2=\"39\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"79\" x2=\"227\" y2=\"89\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"89\" x2=\"227\" y2=\"79\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"119\" x2=\"227\" y2=\"129\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"129\" x2=\"227\" y2=\"119\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"159\" x2=\"227\" y2=\"169\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"169\" x2=\"227\" y2=\"159\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"199\" x2=\"227\" y2=\"209\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"217\" y1=\"209\" x2=\"227\" y2=\"199\" stroke=\"#9AA096\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><rect x=\"180\" y=\"75\" width=\"150\" height=\"100\" fill=\"none\" stroke=\"#D2705A\" stroke-width=\"3\"/><line x1=\"334\" y1=\"125\" x2=\"404\" y2=\"125\" stroke=\"#2E332E\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><polygon points=\"404,125 394.21,129.37 394.21,120.63\" fill=\"#2E332E\"/><text x=\"372\" y=\"114\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#2E332E\" font-style=\"italic\">v</text><text x=\"370\" y=\"206\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#767F73\">no field here</text></svg>",
     "alt": "A region of magnetic field directed into the page. A rectangular loop is partly inside the region and moves to the right with speed v into a place with no field.",
     "maxWidth": 440
    }
   ],
   "choices": [
    "Bhv/R, counterclockwise",
    "Bwv/R, clockwise",
    "Bhv/R, clockwise",
    "Zero, because the magnetic field is constant"
   ],
   "correct": 2,
   "explanation": "Correct: (C) Bhv/R, clockwise. The area of the loop inside the field shrinks at the rate hv, so the emf is Bhv and the current is Bhv/R. The inward flux is decreasing. By Lenz's law the induced current makes its own inward field, so it is clockwise.\n\n(A) is wrong because the inward flux is decreasing, so the induced field must point into the page, which takes a clockwise current.\n(B) is wrong because only the left side, of length h, cuts across field lines; the sides of length w move along their own length.\n(D) is wrong because the flux through the loop changes because the area inside the field is shrinking."
  },
  {
   "id": "p2e6-38",
   "unit": 14,
   "stem": "A beam of white light passes through a diffraction grating and strikes a distant screen. Which of the following describes the pattern on the screen?",
   "choices": [
    "A white band in the center, with a spectrum on each side that has red nearest the center",
    "A single spectrum centered on the screen, with violet at one edge and red at the other",
    "Evenly spaced white bands, with dark bands between them",
    "A white band in the center, with a spectrum on each side that has violet nearest the center"
   ],
   "correct": 3,
   "explanation": "Correct: (D) A white band in the center, with a spectrum on each side that has violet nearest the center. Bright bands appear where d sin θ = mλ. For m = 0 the angle is zero for every wavelength, so the center is white. For m = 1 and higher, a longer wavelength needs a larger angle, so violet appears nearest the center and red farthest from it.\n\n(A) is wrong because red light has the longest visible wavelength, so its bright bands are farthest from the center.\n(B) is wrong because at the center every color has zero path length difference, so all the colors overlap there and make white.\n(C) is wrong because different wavelengths have their bright bands in different places, so the colors separate on both sides."
  },
  {
   "id": "p2e6-39",
   "unit": 15,
   "stem": "A star radiates like a blackbody. Late in its life its radius becomes 8 times as great and its absolute temperature falls to half of its original value. The total power it radiated was P₀. What is it afterward?",
   "choices": [
    "P₀/2",
    "4P₀",
    "32P₀",
    "64P₀"
   ],
   "correct": 1,
   "explanation": "Correct: (B) 4P₀. By the Stefan–Boltzmann law the power is AσT⁴. The surface area of a sphere is proportional to the radius squared, so it becomes 8² = 64 times as great. The factor from the temperature is (1/2)⁴ = 1/16. Together, 64/16 = 4.\n\n(A) is wrong because this uses the first power of the radius; the surface area depends on the radius squared.\n(C) is wrong because this uses the first power of the temperature; the power depends on T⁴.\n(D) is wrong because this accounts for the greater surface area but ignores the lower temperature."
  },
  {
   "id": "p2e6-40",
   "unit": 14,
   "stem": "The figure shows wave fronts of sound from a source that moves to the right at constant speed. Observers X and Y are at rest. How do the frequencies the observers hear and the speeds of the sound waves that reach them compare?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 250\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><circle cx=\"170\" cy=\"130\" r=\"104\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"1.8\"/><circle cx=\"184\" cy=\"130\" r=\"80\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"1.8\"/><circle cx=\"198\" cy=\"130\" r=\"56\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"1.8\"/><circle cx=\"212\" cy=\"130\" r=\"32\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"1.8\"/><circle cx=\"226\" cy=\"130\" r=\"5\" fill=\"#D2705A\"/><line x1=\"226\" y1=\"130\" x2=\"262\" y2=\"130\" stroke=\"#D2705A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><polygon points=\"262,130 252.21,134.37 252.21,125.63\" fill=\"#D2705A\"/><circle cx=\"36\" cy=\"130\" r=\"5\" fill=\"#2E332E\"/><text x=\"36\" y=\"116\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#2E332E\">X</text><circle cx=\"334\" cy=\"130\" r=\"5\" fill=\"#2E332E\"/><text x=\"334\" y=\"116\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#2E332E\">Y</text></svg>",
     "alt": "Circular wave fronts around a source moving to the right. The circles are close together on the right, near observer Y, and far apart on the left, near observer X.",
     "maxWidth": 420
    }
   ],
   "choices": [
    "X hears a higher frequency than Y, and the wave speeds are equal.",
    "Y hears a higher frequency than X, and the wave speeds are equal.",
    "Y hears a higher frequency than X, and the waves that reach Y are faster.",
    "Both hear the same frequency, and the waves that reach Y are faster."
   ],
   "correct": 1,
   "explanation": "Correct: (B) Y hears a higher frequency than X, and the wave speeds are equal. In front of the moving source the wave fronts are closer together, and behind it they are farther apart. All of them move through the air at the same speed, because the wave speed is set by the medium. More wave fronts per second reach Y, so Y hears the higher frequency.\n\n(A) is wrong because the wave fronts reach X farther apart, so fewer of them arrive there each second.\n(C) is wrong because the motion of the source changes the spacing of the wave fronts, not their speed through the air.\n(D) is wrong because the wave fronts are closer together on the Y side, so the frequencies are different."
  },
  {
   "id": "p2e6-41",
   "unit": 9,
   "stem": "A monatomic ideal gas is heated at constant pressure P, and its volume increases by ΔV. Which expression gives the energy transferred to the gas by heating?",
   "choices": [
    "(3/2)PΔV",
    "PΔV",
    "(5/2)PΔV",
    "(1/2)PΔV"
   ],
   "correct": 2,
   "explanation": "Correct: (C) (5/2)PΔV. The first law gives Q = ΔU + W<sub>by gas</sub>. For a monatomic ideal gas at constant pressure, ΔU = (3/2)nRΔT = (3/2)PΔV. The work done by the gas is PΔV. The sum is (5/2)PΔV.\n\n(A) is wrong because this is only the change in internal energy; the gas also does work as it expands.\n(B) is wrong because this is only the work done by the gas; its internal energy also increases.\n(D) is wrong because this subtracts the work from the change in internal energy instead of adding it."
  },
  {
   "id": "p2e6-42",
   "unit": 15,
   "stem": "The figure shows the energy levels of a certain atom. A cool gas of these atoms, all in the ground state, is exposed to light that contains photons of every energy from 1 eV to 11 eV. Which photon energies are absorbed by the gas?",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 300\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><text x=\"70\" y=\"16\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">Energy (eV)</text><line x1=\"110\" y1=\"264.94\" x2=\"230\" y2=\"264.94\" stroke=\"#2E332E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><text x=\"100\" y=\"268.94\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">n = 1</text><text x=\"240\" y=\"268.94\" text-anchor=\"start\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">−12 eV</text><line x1=\"110\" y1=\"170.82\" x2=\"230\" y2=\"170.82\" stroke=\"#2E332E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><text x=\"100\" y=\"174.82\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">n = 2</text><text x=\"240\" y=\"174.82\" text-anchor=\"start\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">−7 eV</text><line x1=\"110\" y1=\"114.35\" x2=\"230\" y2=\"114.35\" stroke=\"#2E332E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><text x=\"100\" y=\"118.35\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">n = 3</text><text x=\"240\" y=\"118.35\" text-anchor=\"start\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">−4 eV</text><line x1=\"110\" y1=\"76.71\" x2=\"230\" y2=\"76.71\" stroke=\"#2E332E\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><text x=\"100\" y=\"80.71\" text-anchor=\"end\" font-size=\"13\" font-weight=\"700\" fill=\"#2E332E\">n = 4</text><text x=\"240\" y=\"80.71\" text-anchor=\"start\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">−2 eV</text><line x1=\"110\" y1=\"39.06\" x2=\"230\" y2=\"39.06\" stroke=\"#9AA096\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><text x=\"240\" y=\"43.06\" text-anchor=\"start\" font-size=\"12\" font-weight=\"400\" fill=\"#767F73\">0 eV (ionized)</text></svg>",
     "alt": "An energy level diagram with horizontal lines for n equals 1 at minus 12 electron volts, n equals 2 at minus 7, n equals 3 at minus 4, and n equals 4 at minus 2, with a dashed line at 0 for ionization.",
     "maxWidth": 420
    }
   ],
   "choices": [
    "2 eV, 3 eV, 5 eV, 8 eV, and 10 eV only",
    "2 eV, 4 eV, and 7 eV only",
    "All energies from 5 eV to 11 eV",
    "5 eV, 8 eV, and 10 eV only"
   ],
   "correct": 3,
   "explanation": "Correct: (D) 5 eV, 8 eV, and 10 eV only. An atom absorbs a photon only if the photon's energy equals the difference between two energy levels. From the ground state at −12 eV the possible jumps are to −7 eV (5 eV), −4 eV (8 eV), and −2 eV (10 eV). Ionization would take 12 eV, which is more than any of the photons have.\n\n(A) is wrong because the 2 eV and 3 eV jumps start from excited states, but every atom here is in the ground state.\n(B) is wrong because these are the energies needed to remove an electron from the excited states, not to lift one from the ground state.\n(C) is wrong because a photon is absorbed only if its energy exactly matches the difference between two levels."
  }
 ],
 "sets": {
  "p2e6-set1": {
   "text": "A 10 V battery, a resistor, and an initially uncharged 100 μF capacitor are connected in series at time t = 0. The graph shows the potential difference across the capacitor as a function of time.",
   "figures": [
    {
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 320\" font-family=\"Nunito, Arial, sans-serif\" font-size=\"13\" fill=\"#2E332E\"><line x1=\"64\" y1=\"262\" x2=\"476\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"266\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"64\" y1=\"213.6\" x2=\"476\" y2=\"213.6\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"217.6\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">2</text><line x1=\"64\" y1=\"165.2\" x2=\"476\" y2=\"165.2\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"169.2\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">4</text><line x1=\"64\" y1=\"116.8\" x2=\"476\" y2=\"116.8\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"120.8\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">6</text><line x1=\"64\" y1=\"68.4\" x2=\"476\" y2=\"68.4\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"72.4\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">8</text><line x1=\"64\" y1=\"20\" x2=\"476\" y2=\"20\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"56\" y=\"24\" text-anchor=\"end\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">10</text><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"262\" x2=\"64\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"64\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">0</text><line x1=\"146.4\" y1=\"20\" x2=\"146.4\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"146.4\" y1=\"262\" x2=\"146.4\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"146.4\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">2</text><line x1=\"228.8\" y1=\"20\" x2=\"228.8\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"228.8\" y1=\"262\" x2=\"228.8\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"228.8\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">4</text><line x1=\"311.2\" y1=\"20\" x2=\"311.2\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"311.2\" y1=\"262\" x2=\"311.2\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"311.2\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">6</text><line x1=\"393.6\" y1=\"20\" x2=\"393.6\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"393.6\" y1=\"262\" x2=\"393.6\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"393.6\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">8</text><line x1=\"476\" y1=\"20\" x2=\"476\" y2=\"262\" stroke=\"#E6E4DC\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"476\" y1=\"262\" x2=\"476\" y2=\"267\" stroke=\"#2E332E\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"476\" y=\"281\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"400\" fill=\"#2E332E\">10</text><line x1=\"64\" y1=\"262\" x2=\"476\" y2=\"262\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"64\" y1=\"20\" x2=\"64\" y2=\"262\" stroke=\"#2E332E\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"270\" y=\"310\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">Time (s)</text><text x=\"16\" y=\"141\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\" transform=\"rotate(-90 16 141)\">Capacitor potential difference (V)</text><path d=\"M64 262L68.12 250.2L72.24 238.97L76.36 228.29L80.48 218.13L84.6 208.47L88.72 199.28L92.84 190.53L96.96 182.22L101.08 174.31L105.2 166.78L109.32 159.62L113.44 152.81L117.56 146.34L121.68 140.17L125.8 134.31L129.92 128.74L134.04 123.43L138.16 118.39L142.28 113.59L146.4 109.03L150.52 104.68L154.64 100.55L158.76 96.63L162.88 92.89L167 89.33L171.12 85.95L175.24 82.74L179.36 79.68L183.48 76.77L187.6 74L191.72 71.36L195.84 68.86L199.96 66.48L204.08 64.21L208.2 62.05L212.32 60L216.44 58.05L220.56 56.2L224.68 54.43L228.8 52.75L232.92 51.15L237.04 49.63L241.16 48.19L245.28 46.81L249.4 45.51L253.52 44.26L257.64 43.08L261.76 41.95L265.88 40.88L270 39.86L274.12 38.9L278.24 37.97L282.36 37.1L286.48 36.26L290.6 35.47L294.72 34.72L298.84 34L302.96 33.32L307.08 32.67L311.2 32.05L315.32 31.46L319.44 30.9L323.56 30.37L327.68 29.86L331.8 29.38L335.92 28.93L340.04 28.49L344.16 28.08L348.28 27.68L352.4 27.31L356.52 26.95L360.64 26.61L364.76 26.29L368.88 25.98L373 25.69L377.12 25.41L381.24 25.15L385.36 24.9L389.48 24.66L393.6 24.43L397.72 24.22L401.84 24.01L405.96 23.81L410.08 23.63L414.2 23.45L418.32 23.28L422.44 23.12L426.56 22.97L430.68 22.83L434.8 22.69L438.92 22.56L443.04 22.43L447.16 22.31L451.28 22.2L455.4 22.09L459.52 21.99L463.64 21.89L467.76 21.8L471.88 21.71L476 21.63\" fill=\"none\" stroke=\"#3F7A94\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"146.4\" cy=\"109.06\" r=\"4.5\" fill=\"#D2705A\" stroke=\"#D2705A\" stroke-width=\"1.6\"/><text x=\"158.76\" y=\"128.9\" text-anchor=\"start\" font-size=\"13\" font-weight=\"400\" fill=\"#2E332E\">(2.0 s, 6.3 V)</text></svg>",
     "alt": "A graph of the potential difference across a capacitor in volts against time in seconds. The curve starts at 0, passes through the marked point 2.0 seconds and 6.3 volts, and levels off at 10 volts."
    }
   ]
  }
 }
};

export default EXAM;
