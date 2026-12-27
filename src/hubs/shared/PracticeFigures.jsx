import { useState } from "react";
import { Figure, makeStyles } from "./ExamEngine";

// The pictures of a practice question, drawn the same way as in the practice exams. On a phone the whole picture is
// shown first, so nothing is hidden off to the side; a button makes it bigger, and then it slides sideways.
export default function PracticeFigures({ q, colors }) {
  const [bigFor, setBigFor] = useState(null);
  if (!q.figures?.length) return null;
  const S = makeStyles(colors), big = bigFor === q.id;
  return (
    <div className={big ? "pfig pfig-big" : "pfig"}>
      <style>{`.pfig .exam-fig svg{ width:100%; height:auto; display:block; min-width:0; } .pfig-size{ display:none; }
        @media (max-width:600px){ .pfig-big .exam-fig{ overflow-x:auto; } .pfig-big .exam-fig svg{ min-width:600px; }
          .pfig-size{ display:block; margin:-4px auto 14px; padding:8px 16px; min-height:40px; border:0; border-radius:999px; background:${colors.pale}; color:${colors.accentDeep}; font:700 13px Nunito,sans-serif; cursor:pointer; } }`}</style>
      {q.figures.map((f, i) => <Figure key={i} fig={f} S={S} />)}
      <button type="button" className="pfig-size" onClick={() => setBigFor(big ? null : q.id)}>{big ? "Fit picture to screen" : "Make picture bigger"}</button>
    </div>
  );
}
