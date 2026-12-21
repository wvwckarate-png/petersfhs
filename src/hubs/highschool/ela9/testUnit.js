// Turns one test's items into a course unit: flashcards, a cheat sheet and a matching quiz, using ONLY those items.
//   words / ideas: [term, match, notAWrongAnswerFor?]   (3rd: other terms too close in meaning to appear as wrong answers)
//   facts:         [question, answer, [wrong, wrong, wrong]]
// Saved progress is keyed by position, so once published never reorder: retire with null, and add later items as `more`
// rather than into words/ideas (that would change the wrong answers of published questions).
function seeded(str) {
  let h = 2166136261;
  for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
}

function matching(topic, items, key) {
  return items.map((it, i) => {
    const [term, match] = it;
    const rand = seeded(`${key}:${term}`);
    const close = (o) => o === it || (it[2] || []).includes(o[0]) || (o[2] || []).includes(term);
    const pool = items.filter((o) => !close(o)).map((o) => [rand(), o]).sort((a, b) => a[0] - b[0]).slice(0, 3).map((x) => x[1]);
    // Alternate directions, so both sides of each card get practiced.
    const byTerm = i % 2 === 0;
    return [topic, byTerm ? `Find the match for: <strong>${term}</strong>` : `What does this match? <strong>${match}</strong>`,
      byTerm ? [match, ...pool.map((o) => o[1])] : [term, ...pool.map((o) => o[0])],
      `Correct: ${term} = ${match}`];
  });
}

export function testUnit({ id, label = `Test ${id}`, name, words, ideas, facts = [] }) {
  const parts = [
    words && ["Words to Know", words, ["Word", "Meaning"], ["Word", "Meaning"]],
    ideas && ["People, Quotes and Ideas", ideas, ["Item", "What it matches"], ["What matches this?", "Match"]],
    facts.length && ["Questions to Know", facts, ["Question", "Answer"], ["Question", "Answer"]],
  ].filter(Boolean);
  return {
    id, label, name,
    intro: "Everything to memorize for this test. Read it through, learn it with the flashcards, then check yourself with the practice questions.",
    sections: parts.map(([title, items, headers], i) => ({
      id: `s${id}${i + 1}`, num: `${id}.${i + 1}`, title,
      blocks: [{ table: { headers, rows: items.map(([a, b]) => [a, b]) } }],
    })),
    practice: [],
    cards: parts.flatMap(([, items, , sides]) => items.map(([a, b]) => [a, b, "", "", sides])),
    questions: parts.flatMap(([title, items], i) => {
      const topic = `${id}.${i + 1} ${title}`;
      return items === facts
        ? facts.map(([q, a, wrong]) => [topic, q, [a, ...wrong], `Correct: ${a}`])
        : matching(topic, items, `${id}.${i}`);
    }),
  };
}
