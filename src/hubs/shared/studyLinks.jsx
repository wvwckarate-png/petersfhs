import React, { useCallback, useEffect, useRef, useState } from "react";
import { studySectionsFor } from "./studyMatch";

/*
  "Study this" links: from a question (practice, missed review, or an exam report) to the study-guide section that
  teaches it, and a bar that brings the student back to the question afterwards. studyMatch.js picks the section.
*/
export { studySectionsFor };

/** The "Review this in the study guide" buttons under a question's explanation, for right and wrong answers alike. */
export function StudyLink({ content, questions, q, unitId, onStudy, accent = "#5B4A7A" }) {
  const secs = studySectionsFor(content, questions, q, unitId);
  if (!secs.length || !onStudy) return null;
  return (
    <div style={L.row}>
      <div style={L.label}>Want the full picture? Review this in the study guide:</div>
      <div style={L.btns}>
        {secs.map((s) => (
          <button key={s.id} type="button" className="study-link-btn" style={{ ...L.btn, color: accent, borderColor: accent }} onClick={() => onStudy(s.unitId, s.id, q)}>
            <span aria-hidden="true">📖</span><span>{s.title}</span><span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Remembers where the student was when they followed a study link, and brings them back.
 *   const jump = useStudyReturn(mode);
 *   jump.leave({ ...anything the page needs to restore }, "your missed questions");
 *   jump.back((saved) => { ...restore page state from saved });
 * Scroll position of the page's scroll area (.app-body) is saved and restored automatically.
 */
export function useStudyReturn(mode) {
  const [ret, setRet] = useState(null); // { saved, label, scroll }
  const restoring = useRef(false);
  const leave = useCallback((saved, label) => {
    const body = document.querySelector(".app-body");
    setRet({ saved, label, scroll: body ? body.scrollTop : 0 });
  }, []);
  const back = useCallback((restore) => {
    if (!ret) return;
    restoring.current = true;
    restore(ret.saved);
    const top = ret.scroll;
    setRet(null);
    // the restored view renders over the next frames; keep putting the scroll back until it sticks
    let tries = 0;
    const put = () => {
      const body = document.querySelector(".app-body");
      if (body) body.scrollTop = top;
      if (++tries < 8 && (!body || Math.abs(body.scrollTop - top) > 2)) setTimeout(put, 60);
      else restoring.current = false;
    };
    setTimeout(put, 30);
  }, [ret]);
  // Leaving the study guide some other way (a tab, the dashboard) drops the return trip.
  useEffect(() => {
    if (ret && mode !== "study" && !restoring.current) setRet(null);
  }, [mode, ret]);
  return { pending: !!ret, label: ret ? ret.label : "", from: ret && ret.saved ? ret.saved.mode : null, leave, back };
}

/** Floating "Back to your questions" bar shown in the study guide after a study link. */
export function StudyBackBar({ jump, onBack }) {
  if (!jump.pending) return null;
  return (
    <div style={L.barWrap}>
      <button type="button" style={L.bar} className="study-back-bar" onClick={() => jump.back(onBack)}>
        ← Back to {jump.label}
      </button>
    </div>
  );
}

const L = {
  row: { marginTop: 14, paddingTop: 12, borderTop: "1px dashed rgba(0,0,0,.18)" },
  label: { fontWeight: 700, fontSize: 14.5, color: "#4A4F47", marginBottom: 8 },
  btns: { display: "flex", flexWrap: "wrap", gap: 8 },
  btn: { display: "inline-flex", alignItems: "center", gap: 9, background: "#fff", border: "1.5px solid", borderRadius: 12, padding: "10px 15px", minHeight: 44, font: "inherit", fontSize: 15.5, fontWeight: 800, lineHeight: 1.3, cursor: "pointer", textAlign: "left" },
  barWrap: { position: "fixed", left: 0, right: 0, bottom: 22, display: "flex", justifyContent: "center", zIndex: 60, pointerEvents: "none" },
  bar: { pointerEvents: "auto", fontFamily: "'Nunito',sans-serif", fontWeight: 800, fontSize: 15, color: "#fff", background: "#2E332E", border: "none", borderRadius: 100, padding: "12px 22px", boxShadow: "0 6px 22px rgba(0,0,0,.25)", cursor: "pointer" },
};
