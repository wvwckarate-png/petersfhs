export default [
  { t: "Follow one stereocenter through a whole sequence", gym: "epoxr",
    p: ["Multi-step stereochemistry is just counting. At each step ask one thing: **did a bond to the chirality center break?** If not, nothing happened there. If it did, by SN2, flip."],
    moves: ["Put a star on the chirality center.", "For each step: does a bond **to the starred carbon** break?", "**No** (TsCl, NaH, oxidation somewhere else): keep it.", "**Yes, SN2** (`PBr3`, `SOCl2` with pyridine, cyanide, azide, opening an epoxide): flip it.", "Odd number of flips: inverted. Even: same as the start. (Then redo the R or S label from the drawing.)"],
    ex: { q: "An (R)-alcohol goes through 1. `PBr3` 2. `NaN3`. Is the azide on the same side as the OH was, or the opposite side?", s: [["`PBr3`", "The C–O bond breaks by SN2: flip 1"], ["`NaN3`", "The C–Br bond breaks by SN2: flip 2"], ["Two flips", "Back where it started"]], a: "The same side", chk: "With TsCl in place of `PBr3`, only one step breaks a bond at carbon, so you'd get the opposite side. That's how chemists choose." },
    oops: "NaH, then `CH3I`, makes an ether **without touching** the C–O bond. The O does the attacking. No flip.",
    qs: [["An (R)-alcohol is treated with 1. NaH 2. `CH3I`. At the chirality center there is…", ["no change", "one inversion", "two inversions", "a racemic mix"], "The oxygen attacked `CH3I`. Nothing broke at the starred carbon."],
      ["An alcohol is treated with 1. TsCl 2. NaBr. How many inversions?", ["1", "0", "2", "3"], "TsCl leaves the C–O bond alone. Bromide does the flipping."],
      ["Cyclohexene plus mCPBA, then `NaOCH3`. The `OCH3` and OH end up…", ["trans", "cis", "a mix of cis and trans", "on the same carbon"], "Methoxide comes in opposite the epoxide's O. The door is on the other side."],
      ["You want to swap OH for `N3` and keep the **same** side. Which plan?", ["1. `PBr3` 2. `NaN3`", "1. TsCl 2. `NaN3`", "`NaN3` alone", "1. NaH 2. `NaN3`"], "Two flips cancel. One flip doesn't, and OH won't leave without help."]] },
];
