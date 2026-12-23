export default [
  { t: "Every IR peak has three clues", gym: "ir",
    p: ["Beginners only ask **where** a peak is. But a peak also has a **size** and a **shape**, and those two settle most arguments."],
    moves: ["**Where?** Lighter atoms and stiffer bonds go higher. Bonds to H: 2800 to 3600. Triple: 2100 to 2260. Double: 1600 to 1800.", "**How strong?** A bond with a big charge difference absorbs hard. That's why C=O is a monster and C=C is a mumble. A perfectly **symmetrical** bond doesn't show up at all.", "**How wide?** Hydrogen bonding smears a peak out. O–H is a wide tongue. C–H is a narrow one.", "**The 3000 line**: C–H of a plain carbon falls just below it. C–H on a C=C or a ring falls just above."],
    ex: { q: "Two unknowns each have one peak between 1600 and 1800. A's is huge, at 1715. B's is weak, at 1650, and B also has a small peak at 3080. What are they?", s: [["A: strong", "Big charge difference: C=O"], ["B: weak, and lower", "C=C"], ["B at 3080, above the 3000 line", "An H on a C=C. It agrees."]], a: "A has a C=O. B is an alkene.", chk: "Position alone was close. Size closed the case." },
    oops: "N–H shows up near O–H, but it's thinner. **`NH2` gives two little spikes, NH gives one.** Count the fangs.",
    qs: [["Where does {{CC#CC}} show its C≡C stretch?", ["It doesn't: the bond is symmetrical", "A strong peak at 1715", "A wide one near 3300", "A strong peak at 1000"], "Both ends match, so stretching doesn't change the charge balance. IR can't see it."],
      ["Two thin spikes between 3300 and 3500. What's there?", ["An `NH2` group", "An O–H group", "A carboxylic acid", "A terminal alkyne"], "Two H's on N stretch together and against each other: two spikes."],
      ["A peak at 3080 and a weak one at 1645. What's there?", ["A C=C with an H on it", "A C=O", "An O–H", "Only plain C–H bonds"], "Just above the 3000 line means H on a double-bonded or ring carbon."],
      ["Why is a C=O peak so much stronger than a C=C peak?", ["The bond has a bigger charge difference", "The bond is longer", "Oxygen is heavier than carbon", "There are more of them"], "IR light grabs hold of a changing charge separation. C=O has plenty of it."]] },
];
