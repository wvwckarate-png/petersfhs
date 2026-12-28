import RichText from "./RichText";
import { parts, wrongPicks } from "./explain";

/*
  An answer explanation. After a miss, the line about the choice the student picked is bold, because that is the part they most need to read.
  picked and correct are choice positions (or lists of them, for questions with two answers). Goes inside a <p>.
*/
export default function Explanation({ text, picked, correct }) {
  const mine = wrongPicks(picked, correct);
  // a span, not <strong>: the hubs tint <strong> in their own color, and green would look like "correct"
  return parts(text, correct).map((p, i) => {
    const hit = p.letters.some((l) => mine.includes(l)), style = { display: "block", marginTop: i === 0 ? 0 : p.gap ? 14 : 5 };
    return hit ? <span key={i} data-picked="" style={{ ...style, fontWeight: 800, color: "#1F241D" }}><RichText text={p.text} /></span> : <span key={i} style={style}><RichText text={p.text} /></span>;
  });
}
