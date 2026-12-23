export default [
  { t: "The carbocation routine, start to finish", gym: "markov",
    p: ["Acid meets alkene. It's the same dance every time: **proton on, look around, attack, tidy up**. The only step anyone forgets is \"look around,\" and it's the one worth the most points."],
    moves: ["**Proton on.** The π bond grabs H⁺. Put the H where it leaves the better cation.", "**Look around.** Is a better cation one hop away? If yes, an H or `CH3` hops. If no, don't.", "**Attack.** The nucleophile fills the hole.", "**Tidy up.** If the nucleophile was water or an alcohol, it's wearing an extra H⁺. Another water takes it."],
    ex: { q: "What's the main product of {{CC(C)(C)C=C}} with water and `H2SO4`?", s: [["Proton on the end carbon", "{{CC(C)(C)[CH+]C}} Secondary."], ["Look around", "Next door is a crowded carbon with no H. A `CH3` hops."], ["After the hop", "{{C[C+](C)C(C)C}} Tertiary. Better."], ["Water attacks, then loses H⁺", "{{CC(C)C(C)(C)O}}"]], a: "{{CC(C)C(C)(C)O}}", chk: "Count carbons: 6 in, 6 out. Nothing vanished. It just changed seats." },
    oops: "In **acid**, don't draw `HO^-` floating around. There isn't any. Water does the attacking *and* the tidying.",
    qs: [["{{CC(C)C=C}} with HCl gives mainly…", ["{{CCC(C)(C)Cl}}", "{{CC(C)C(C)Cl}}", "{{CC(C)CCCl}}", "{{CC(CCl)CC}}"], "The secondary cation has a better seat next door, so an H hops first."],
      ["{{CC(C)=C}} with methanol and a little `H2SO4` gives…", ["{{COC(C)(C)C}}", "{{COCC(C)C}}", "{{CC(C)CO}}", "{{CC(C)(C)O}}"], "Same routine, different nucleophile. Methanol attacks the tertiary cation, then loses its extra H⁺."],
      ["With no rearrangement, how many steps does acid hydration of an alkene take?", ["3", "1", "2", "5"], "Proton on, water attacks, proton off. The tidying step is the one that gets left out."],
      ["In that last step, what takes the extra H⁺ off oxygen?", ["A water molecule", "A hydroxide ion", "The alkene", "Nothing: it falls off alone"], "It's an acid solution. Water is everywhere, and hydroxide isn't."]] },
];
