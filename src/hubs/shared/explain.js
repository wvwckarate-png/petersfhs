// Splits an explanation into its parts: the opening ("Correct: (B) ...") and one part for each wrong choice ("(A) is wrong because ...").
// Pure text only, so scripts/check-explanations.mjs can test it.

// A wrong-choice part starts a line or a sentence: "(A) ...", "Option (A) ...", "(A) and (C) both ...". "Correct: (B)" never matches.
const START = /(^|[.!?;:)\]"'”’>]\s+|\s—\s)((?:Options?|Choices?)\s+)?(\([A-E]\)(?:(?:,\s*(?:and\s+)?|\s+and\s+|\s+or\s+)\([A-E]\))*)(?=\s+\S)/g;

/** correct: position(s) of the right answer, so "Choice (C) gives direct evidence" stays inside the opening. Returns [{ text, letters: ["A"], gap: true when a blank line comes before it }] */
export function parts(explanation, correct = []) {
  const right = [correct].flat().map((i) => "ABCDE"[i]), out = []; let gap = false;
  for (const line of String(explanation ?? "").split("\n")) {
    if (!line.trim()) { gap = out.length > 0; continue; }
    const cuts = [{ at: 0, letters: [] }];
    for (const m of line.matchAll(START)) {
      const before = line.slice(0, m.index + m[1].length);
      if (/(^|\s)Correct:\s*$/.test(before)) continue;
      const cut = { at: before.length, letters: m[3].match(/[A-E]/g).filter((l) => !right.includes(l)) };
      if (!cut.letters.length) continue;
      if (cut.at === 0) cuts[0] = cut; else cuts.push(cut);
    }
    cuts.forEach((c, i) => { const text = line.slice(c.at, cuts[i + 1]?.at).trim(); if (text) out.push({ text, letters: c.letters, gap: gap && i === 0 }); });
    gap = false;
  }
  return out;
}

/** The letters of the wrong choices a student picked. picked and correct are positions, or lists of positions. */
export const wrongPicks = (picked, correct) => [picked].flat().filter((i) => Number.isInteger(i) && i >= 0 && ![correct].flat().includes(i)).map((i) => String.fromCharCode(65 + i));
