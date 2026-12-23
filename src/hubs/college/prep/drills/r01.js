export default [
  { t: "Spend your degrees of unsaturation",
    p: ["Think of degrees of unsaturation as **money you have to spend**. A benzene ring costs 4. A C=O costs 1. A ring costs 1. When your wallet hits zero, stop adding things. This one habit kills more wrong answers than anything else in spectroscopy."],
    moves: ["Work out the total from the formula.", "**4 or more, and H's near 7?** Pay 4 for a benzene ring.", "**A C=O in the IR?** Pay 1.", "**Anything left?** You need another ring or π bond. **Nothing left?** Everything else is plain chain.", "Now read the signals and attach the pieces."],
    ex: { q: "`C8H8O2`, IR 1720: 3.9 (singlet, 3H), 7.4 to 8.1 (5H).", s: [["Your budget", "5"], ["Five H's near 7.5", "A ring with one group: pay 4"], ["IR 1720", "A C=O: pay 1. Wallet empty."], ["Singlet at 3.9", "`OCH3`, on the O of an ester"], ["Snap together", "ring, C=O, `OCH3`"]], a: "{{COC(=O)c1ccccc1}}", chk: "Methyl benzoate. 8 C, 8 H, 2 O, and a wallet at exactly zero." },
    oops: "Forgetting the ring counts as **4**, not 3. Three C=C's plus the ring itself.",
    qs: [["`C8H8O`: 2.4 (singlet, 3H), 7.3 (doublet, 2H), 7.8 (doublet, 2H), 10.0 (singlet, 1H). What is it?", ["{{Cc1ccc(C=O)cc1}}", "{{CC(=O)c1ccccc1}}", "{{O=CCc1ccccc1}}", "{{Cc1cccc(C=O)c1}}"], "10.0 is an aldehyde, and two neat doublets mean para."],
      ["`C9H10O2`, IR 1720: 1.4 (triplet, 3H), 4.4 (quartet, 2H), 7.4 to 8.1 (5H). What is it?", ["{{CCOC(=O)c1ccccc1}}", "{{CCC(=O)Oc1ccccc1}}", "{{COC(=O)Cc1ccccc1}}", "{{CC(=O)OCc1ccccc1}}"], "The quartet is past 4, so the ethyl is on the ester's O. That puts the ring on the C=O."],
      ["M⁺ at 186 and 188, equal heights: 3.8 (singlet, 3H), 6.8 (doublet, 2H), 7.4 (doublet, 2H). What is it?", ["{{COc1ccc(Br)cc1}}", "{{COc1ccc(Cl)cc1}}", "{{COc1cccc(Br)c1}}", "{{BrCc1ccc(O)cc1}}"], "Twins mean Br, two doublets mean para, and 3.8 is an `OCH3`."],
      ["A compound has 5 degrees of unsaturation, a benzene ring and a C=O. What else is left to find?", ["No more rings or π bonds", "One more C=C", "One more ring", "A triple bond"], "4 + 1 = 5. The wallet's empty, so the rest is plain chain."]] },
];
