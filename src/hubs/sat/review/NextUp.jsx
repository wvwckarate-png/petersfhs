// What comes next, everywhere in the course, so no page ever disagrees with the plan. A student with a plan is sent back to today's workout,
// which already knows; everyone else gets the next skill of the same kind in the teaching order (review/path.js).
import { Link } from "react-router-dom";
import { PATH, skill } from "./path";
import { useReview } from "./store";

const spot = (k, x) => { const i = PATH.indexOf(`${k}:${x.id}`); return i < 0 ? 999 : i; };
/** A list of math types, Desmos moves or reading types (k = "m", "d" or "r"), in the order the course teaches them. */
export const inOrder = (k, list) => [...list].sort((a, b) => spot(k, a) - spot(k, b));

export default function NextUp({ id, className = "sm-btn", word = "Next" }) {
  const s = useReview(), next = PATH.slice(PATH.indexOf(id) + 1).find((x) => x[0] === id[0]);
  if (s.plan) return <Link className={className} to="/sat/today">Back to today's workout</Link>;
  return next ? <Link className={className} to={skill(next).to}>{word}: {skill(next).name}</Link> : null;
}
