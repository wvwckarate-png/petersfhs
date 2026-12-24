// "Review the lesson" button shown after a question is answered. It opens in a new tab so the quiz stays exactly where it was.
import { Link } from "react-router-dom";
const st = { display: "inline-flex", alignItems: "center", gap: 9, marginTop: 14, background: "#fff", color: "#3D3470", border: "1.5px solid #3D3470", borderRadius: 12, padding: "10px 15px", minHeight: 44, boxSizing: "border-box", font: "800 15.5px/1.3 'Nunito',sans-serif", textDecoration: "none" };
export default function LessonLink({ to, name }) {
  return <div><Link to={to} target="_blank" rel="noopener" style={st} aria-label={`Review the lesson: ${name} (opens in a new tab)`}><span aria-hidden="true">📖</span><span>Review the lesson: {name}</span><span aria-hidden="true">↗</span></Link></div>;
}
