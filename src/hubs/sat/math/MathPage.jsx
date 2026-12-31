// Routes of the SAT math course:
//   /sat/math                         the mastery map          /sat/math/desmos/:move    the Desmos course
//   /sat/math/:type                   a lesson                 /sat/math/mixed, /sat/math/misses
//   /sat/math/club                    the 800 Club             /sat/math/club/drill | bank
//   /sat/math/:type/practice | check | club (its 800 patch)                         /sat/math/placement/:area, /sat/math/test/:area
import { useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import MathHome from "./MathHome";
import ClubPage from "./ClubPage";
import TypePage from "./TypePage";
import DesmosPage from "./DesmosPage";
import { MOVE } from "./desmosMoves";
import QuizPage from "./QuizPage";
import NotFoundPage from "../../../NotFoundPage";
import { AREAS, TYPE } from "./types";

export default function MathPage() {
  const { a, b } = useParams(), { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  const area = AREAS.some((x) => x.id === b);
  if (!a) return <MathHome />;
  if (a === "desmos" && (!b || b === "sprint" || b === "choose" || Object.hasOwn(MOVE, b))) return <DesmosPage key={pathname} move={b} />;
  if (a === "club" && !b) return <ClubPage />;
  if (a === "club" && ["drill", "bank", "mod1", "mod2"].includes(b)) return <QuizPage key={pathname} mode={b} />;
  if ((a === "mixed" || a === "misses") && !b) return <QuizPage key={a} mode={a} />;
  if (a === "checkpoint" && !b) return <QuizPage key={a} mode="point" />;
  if (a === "placement" && area) return <QuizPage key={pathname} mode="diagnostic" id={b} />;
  if (a === "test" && area) return <QuizPage key={pathname} mode="area" id={b} />;
  if (Object.hasOwn(TYPE, a) && !b) return <TypePage key={a} id={a} />;
  if (Object.hasOwn(TYPE, a) && (b === "practice" || b === "check")) return <QuizPage key={pathname} mode={b} id={a} />;
  if (Object.hasOwn(TYPE, a) && b === "club") return <QuizPage key={pathname} mode="patch" id={a} />;
  return <NotFoundPage />;
}
