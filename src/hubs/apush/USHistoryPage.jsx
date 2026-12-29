import React, { useState, useEffect, useMemo, useCallback, lazy, Suspense } from "react";
import { storage } from "../../lib/storage";
import { dropOutdatedAnswers } from "../../lib/answerFixes";
import { logAttempt } from "../../lib/cloud";
import { Link } from "react-router-dom";
import { STUDY_CONTENT, UNITS, QUESTIONS, FRQ_CONTENT } from "./content";
import RichText from "../shared/RichText";
import Explanation from "../shared/Explanation";
import ChoiceHotkeys from "../shared/ChoiceHotkeys";
import { StudyLink, StudyBackBar, useStudyReturn } from "../shared/studyLinks";
import { getEngineCSS } from "../shared/engineStyles";
import { useSectionProgress } from "../shared/useSectionProgress";
import { useMcqPosition } from "../shared/useMcqPosition";
import QuestionScrubber from "../shared/QuestionScrubber";
import NewMaterialCard from "../shared/NewMaterialCard";
import { newQuestions, isRecent, useNewFilter } from "../shared/newMaterial";
import plan from "./plan/hub"; // My Plan
import { RankTag } from "../shared/club5/Rank";
import Flag from "../shared/club5/Flag";
import BrandLogo from "../../components/BrandLogo";
import ProfileSlot from "../../components/ProfileSlot";

const USHISTORY_COLORS = {
  sage: "#A8434B", sageDeep: "#7A2E34", sagePale: "#F5E6E7", sagePill: "#EBC9CB",
};

const Plan = lazy(() => import("./plan/Plan")); // My Plan
const MCQ_STORAGE_KEY = "ushistory-hub-mcq-progress-v1";
const NAV_STORAGE_KEY = "ushistory-hub-last-nav-v1";

const MODES = [
  { id: "plan", label: "My Plan" },
  { id: "study", label: "Study Guides" },
  { id: "mcq", label: "MCQ Practice" },
  { id: "frq", label: "FRQ Practice" },
  { id: "dashboard", label: "Dashboard" },
];

function ModeIcon({ id, size = 16 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none" };
  if (id === "plan") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M3.5 10H20.5M8 3V6.5M16 3V6.5M8.5 15L11 17.3L15.5 12.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  if (id === "study") {
    return (
      <svg {...common}>
        <path d="M12 6.5C12 6.5 9.2 4.5 4 4.5V17.5C9.2 17.5 12 19.5 12 19.5C12 19.5 14.8 17.5 20 17.5V4.5C14.8 4.5 12 6.5 12 6.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 6.5V19.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    );
  }
  if (id === "mcq") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="7.7" stroke="currentColor" strokeWidth="1.7"/>
        <path d="M8.6 12.3L10.6 14.3L15.4 9.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }
  if (id === "frq") {
    return (
      <svg {...common}>
        <path d="M4.5 19.5L5.2 16.1L15.8 5.5C16.4 4.9 17.3 4.9 17.9 5.5L18.5 6.1C19.1 6.7 19.1 7.6 18.5 8.2L7.9 18.8L4.5 19.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.3 6.9L17.1 9.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    );
  }
  if (id === "dashboard") {
    return (
      <svg {...common}>
        <path d="M5.5 18.5V13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
        <path d="M12 18.5V7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
        <path d="M18.5 18.5V10.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
        <path d="M3.5 18.5H20.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    );
  }
  return null;
}

export default function UsHistoryPage() {
  const [mode, setMode] = useState("study");
  const [unitId, setUnitId] = useState(1);
  const [activeQ, setActiveQ] = useState(null);
  const [answered, setAnswered] = useState({});
  const [resetTarget, setResetTarget] = useState(null);
  const [navLoaded, setNavLoaded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState("all"); // "all" | "missed" | "new"
  const [qIndex, setQIndex] = useState(0);
  const [globalReview, setGlobalReview] = useState(false);
  const [frqSteps, setFrqSteps] = useState({});

  // Load persisted MCQ progress + last nav position on mount
  useEffect(() => {
    (async () => {
      try {
        const result = await storage.get(MCQ_STORAGE_KEY, false);
        if (result && result.value) {
          // questions whose answer key was corrected: drop answers saved under the old key so they can be answered again
          const { next, changed } = dropOutdatedAnswers(JSON.parse(result.value), MCQ_STORAGE_KEY);
          setAnswered(next);
          if (changed) storage.set(MCQ_STORAGE_KEY, JSON.stringify(next), false).catch(() => {});
        }
      } catch { /* storage unavailable or unreadable — ignore */ }
      try {
        const navResult = await storage.get(NAV_STORAGE_KEY, false);
        if (navResult && navResult.value) {
          const nav = JSON.parse(navResult.value);
          if (nav.mode) setMode(nav.mode);
          if (nav.unitId && UNITS.some((u) => u.id === nav.unitId)) setUnitId(nav.unitId);
        }
      } catch { /* storage unavailable or unreadable — ignore */ }
      setNavLoaded(true);
    })();
  }, []);

  // Persist nav position whenever it changes (after initial load)
  useEffect(() => {
    if (!navLoaded) return;
    storage.set(NAV_STORAGE_KEY, JSON.stringify({ mode, unitId }), false).catch(() => {});
  }, [mode, unitId, navLoaded]);

  // Section check-offs for the study guide ("Jump to a section" list + end-of-section buttons)
  const sectionProgress = useSectionProgress({ hubKey: "ushistory-hub", content: STUDY_CONTENT, unitId, active: mode === "study" });

  // Fix "Jump to" links inside study guide content — the injected HTML's <a href="#s91">
  // anchors don't reliably trigger native browser scrolling inside this app's scroll
  // container, so intercept clicks and scroll manually instead.
  useEffect(() => {
    function handleAnchorClick(e) {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Escape key closes the mobile sidebar drawer — standard desktop expectation
  useEffect(() => {
    function handleEscape(e) {
      if (e.key === 'Escape') {
        setSidebarOpen(false);
      }
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Start each unit / mode / question at the top of the scrolling area
  useEffect(() => {
    document.querySelector(".app-body")?.scrollTo({ top: 0 });
  }, [unitId, mode, globalReview, qIndex, reviewFilter]);

  const persistAnswers = useCallback(async (next) => {
    try {
      await storage.set(MCQ_STORAGE_KEY, JSON.stringify(next), false);
    } catch (e) {
      console.error("Could not save progress", e);
    }
  }, []);

  function selectChoice(q, idx) {
    if (answered[q.id] && answered[q.id].correct) return; // locked only once correct
    record({ q, bank: true, unit: unitId }, idx);
    plan.store.outside(q.id, idx === q.correct, plan.skillOf(q)); // misses come back in My Plan
  }
  // An answer from MCQ Practice or from My Plan. Practice exam questions that come back in the plan aren't part of the practice bank's totals.
  function record({ q, bank, unit: u }, idx) {
    if (bank) {
      const next = { ...answered, [q.id]: { selected: idx, correct: idx === q.correct, ts: Date.now() } };
      setAnswered(next);
      persistAnswers(next);
    }
    logAttempt({ hub: "apush", kind: "mcq", item: q.id, unit: String(u), chosen: idx, correct: idx === q.correct });
  }

  async function resetProgress(scopeUnitId) {
    mcqPos.clear(scopeUnitId);
    if (scopeUnitId) {
      const qs = QUESTIONS[scopeUnitId] || [];
      const idsToClear = new Set(qs.map((q) => q.id));
      const next = {};
      Object.keys(answered).forEach((k) => { if (!idsToClear.has(k)) next[k] = answered[k]; });
      setAnswered(next);
      setResetTarget(null);
      await persistAnswers(next);
    } else {
      setAnswered({});
      setResetTarget(null);
      try { await storage.delete(MCQ_STORAGE_KEY, false); } catch { /* storage unavailable or unreadable — ignore */ }
    }
  }

  const unit = UNITS.find((u) => u.id === unitId);
  const questions = QUESTIONS[unitId] || [];

  // MCQ Practice opens each unit on the question the student was last on (or the next unanswered one)
  const mcqPos = useMcqPosition({
    storageKey: MCQ_STORAGE_KEY.replace("-mcq-progress-v1", "-mcq-pos-v1"),
    unitId, questions, answered, ready: navLoaded, filter: reviewFilter, qIndex, setQIndex,
  });
  useNewFilter({ filter: reviewFilter, setFilter: setReviewFilter, unitId, mode, questions, answered, setQIndex });
  const unitFrqs = FRQ_CONTENT[unitId] || {};
  const [frqType, setFrqType] = useState("saq");
  const currentFrq = unitFrqs[frqType] || null;

  const statsFor = useCallback((id) => {
    const qs = QUESTIONS[id] || [];
    const ids = qs.map((q) => q.id);
    const done = ids.filter((qid) => answered[qid]);
    const correct = done.filter((qid) => answered[qid].correct);
    return { total: ids.length, done: done.length, correct: correct.length };
  }, [answered]);

  const stats = statsFor(unitId);

  const overall = useMemo(() => {
    let total = 0, done = 0, correct = 0;
    UNITS.forEach((u) => { const s = statsFor(u.id); total += s.total; done += s.done; correct += s.correct; });
    return { total, done, correct };
  }, [statsFor]);

  const allMissed = useMemo(() => {
    const list = [];
    UNITS.forEach((u) => {
      const qs = QUESTIONS[u.id] || [];
      qs.forEach((q) => {
        const a = answered[q.id];
        if (a && !a.correct) list.push({ q, unitId: u.id, unitName: u.name, ts: a.ts || 0 });
      });
    });
    list.sort((x, y) => y.ts - x.ts); // most recently missed first
    return list;
  }, [answered]);

  function switchUnit(id) {
    setUnitId(id);
    setActiveQ(null);
    setQIndex(0);
  }

  // "Study this" links: from a question to the study-guide section that teaches it, and back again
  const studyReturn = useStudyReturn(mode);
  function openStudy(uid, sid, label) {
    studyReturn.leave({ mode, globalReview, unitId, qIndex, activeQ }, label);
    const u = UNITS.find((x) => String(x.id) === String(uid));
    sectionProgress.jumpTo(sid);
    setGlobalReview(false);
    setMode("study");
    setUnitId(u ? u.id : uid);
  }
  function returnFromStudy(saved) {
    setMode(saved.mode);
    setGlobalReview(saved.globalReview);
    setUnitId(saved.unitId);
    setQIndex(saved.qIndex);
    setActiveQ(saved.activeQ);
  }

  return (
    <div style={S.page} className={mode === "plan" ? "on-plan" : undefined}>
      <style>{getEngineCSS(USHISTORY_COLORS)}</style>
      {/* TOP BAR */}
      <div style={S.topbar}>
        <div style={S.topbarInner} className="app-container">
          <div style={S.logoRow} className="topbar-logo-row">
            <BrandLogo height={42} divider />
            <div style={S.logoMark}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 3V21" stroke="#7A2E34" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M6 4H18L15.5 7.5L18 11H6" stroke="#7A2E34" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <path d="M6 5.5H12.5M6 7.5H12.5M6 9.5H12.5" stroke="#7A2E34" strokeWidth="1" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div style={S.logoText}>AP US History Hub</div>
              <div style={S.logoTag} className="topbar-tag">Peters Family Homeschool</div>
            </div>
          </div>
          <div className="topbar-actions">
            <Link to="/" style={S.backToHubPill} className="mode-pill-hover topbar-back">← Home</Link>
            <RankTag c={plan.course} store={plan.store} where="top" onOpen={() => setMode("plan")} />
            <ProfileSlot />
          </div>
        </div>
      </div>

      {/* MODE PILLS */}
      <div style={S.modeBar}>
        <div style={S.modeBarInner} className="app-container mode-bar-inner">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => { setMode(m.id); setGlobalReview(false); }}
              style={{ ...S.modePill, ...(mode === m.id ? S.modePillActive : {}) }}
              className={mode === m.id ? "mode-pill-hover active-pill" : "mode-pill-hover"}
            >
              <span style={S.modePillIcon}><ModeIcon id={m.id} /></span>{m.label}
            </button>
          ))}
          <RankTag c={plan.course} store={plan.store} where="cell" onOpen={() => setMode("plan")} />
        </div>
      </div>

      <div style={S.body} className="app-body" data-no-sidebar={mode === "dashboard" || mode === "plan" || mode === "exams" || globalReview ? "true" : undefined}>
        {mode !== "dashboard" && mode !== "plan" && mode !== "exams" && !globalReview && (
          <button style={S.unitSwitcher} className="mobile-only-switcher" onClick={() => setSidebarOpen(true)} aria-haspopup="dialog" aria-expanded={sidebarOpen}>
            <span style={S.unitSwitcherLeft}>
              <span style={S.unitSwitcherNum}>Unit {unit.id}</span>
              <span style={S.unitSwitcherName}>{unit.name}</span>
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 6L12 14L20 6" stroke="#7A2E34" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}

        {mode !== "dashboard" && mode !== "plan" && mode !== "exams" && !globalReview && (
          <div
            style={S.drawerBackdrop}
            className={sidebarOpen ? "app-sidebar-backdrop open" : "app-sidebar-backdrop"}
            onClick={() => setSidebarOpen(false)}
          >
            <aside style={S.drawer} className="app-sidebar" onClick={(e) => e.stopPropagation()}>
              <div style={S.drawerHeader} className="mobile-only-flex">
                <div style={S.sidebarLabel}>Units</div>
                <button style={S.drawerClose} onClick={() => setSidebarOpen(false)} aria-label="Close units menu">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M6 6L18 18M6 18L18 6" stroke="#767F73" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
              <div style={S.sidebarLabel} className="desktop-only-label">Units</div>
              {UNITS.map((u) => {
                const isActive = u.id === unitId;
                const uStats = statsFor(u.id);
                const pct = uStats.total ? Math.round((uStats.done / uStats.total) * 100) : 0;
                return (
                  <button
                    key={u.id}
                    onClick={() => { switchUnit(u.id); setSidebarOpen(false); }}
                    style={{ ...S.unitBtn, ...(isActive ? S.unitBtnActive : {}) }}
                  >
                    <div style={S.unitBtnTop}>
                      <span style={S.unitNum}>Unit {u.id}</span>
                      <span style={S.unitWeight}>{u.weight}</span>
                    </div>
                    <div style={S.unitName}>{u.name}</div>
                    {mode === "mcq" && (
                      <div style={S.miniTrack}><div style={{ ...S.miniFill, width: `${pct}%` }} /></div>
                    )}
                    {mode === "study" && sectionProgress.progress(u.id).done > 0 && (
                      <>
                        <div style={S.miniTrack}><div style={{ ...S.miniFill, width: `${sectionProgress.progress(u.id).pct}%` }} /></div>
                        <div style={{ fontSize: 11.5, color: "#767F73", marginTop: 5 }}>{sectionProgress.progress(u.id).done}/{sectionProgress.progress(u.id).total} sections done</div>
                      </>
                    )}
                  </button>
                );
              })}
            </aside>
          </div>
        )}

        <main style={S.main}>
          <StudyBackBar jump={studyReturn} onBack={returnFromStudy} />
          {mode === "study" && (
            <div
              data-study-pane
              style={S.studyPane}
              dangerouslySetInnerHTML={{ __html: STUDY_CONTENT[unitId] || "<p>Content not found.</p>" }}
            />
          )}

          {mode === "mcq" && globalReview && (
            <>
              <div style={S.globalHeader}>
                <div>
                  <div style={S.globalHeaderTitle}>Missed Across All Units</div>
                  <div style={S.globalHeaderSub}>
                    {allMissed.length} question{allMissed.length === 1 ? "" : "s"} currently marked incorrect, from every unit combined
                  </div>
                </div>
                <button style={S.exitGlobalBtn} onClick={() => setGlobalReview(false)}>Exit</button>
              </div>

              {allMissed.length === 0 ? (
                <div style={S.emptyState}>
                  <div style={S.emptyIconBadge}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path d="M8.5 12.5L10.5 14.5L15.5 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8"/>
                    </svg>
                  </div>
                  <div style={S.emptyTitle}>Nothing missed anywhere right now</div>
                  <p style={S.emptyText}>Every question you've attempted across all seven units is currently marked correct.</p>
                </div>
              ) : (
                <div style={S.qList}>
                  {allMissed.map(({ q, unitId: qUnitId, unitName }) => {
                    const a = answered[q.id];
                    const isOpen = activeQ === q.id;
                    return (
                      <div key={q.id} style={S.qCard} className="qbank-hover">
                        <button style={S.qHeader} onClick={() => setActiveQ(isOpen ? null : q.id)} aria-expanded={isOpen}>
                          <div style={S.qHeaderLeft}>
                            <span style={S.unitBadge}>Unit {qUnitId}</span>
                            <span style={S.qTopic}>{q.topic}</span>
{isRecent(q.added) && <span className="q-new-badge">New</span>}
                            {q.stretch && <span style={S.stretchBadge}>Stretch</span>}
                          </div>
                          <span style={{ ...S.qStatus, ...S.qStatusWrong }}>↻ retry</span>
                        </button>
                        {isOpen && (
                          <div style={S.qBody}>
                            {q.stretch && (
                              <div style={S.stretchNote}>
                                <strong>Stretch question</strong> — this one goes a bit beyond what's typically tested on the real AP exam. It's here to deepen your understanding, not because you're likely to see something exactly like it on test day.
                              </div>
                            )}
                            <div style={S.retryNote}>
                              You missed this one (Unit {qUnitId}: {unitName}). Read the discussion below, then pick the right answer to clear it.
                            </div>
                            <p style={S.qStem}><RichText text={q.stem} /></p>
                            <ChoiceHotkeys q={q} onPick={selectChoice} />
                            <div style={S.choices}>
                              {q.choices.map((c, idx) => {
                                const chosen = a && a.selected === idx;
                                const isCorrectChoice = a && idx === q.correct;
                                let variant = S.choice;
                                if (a) {
                                  if (isCorrectChoice) variant = { ...S.choice, ...S.choiceCorrect };
                                  else if (chosen) variant = { ...S.choice, ...S.choiceWrong };
                                  else variant = { ...S.choice, ...S.choiceDisabled };
                                }
                                return (
                                  <button key={idx} onClick={() => selectChoice(q, idx)} disabled={a && a.correct} style={variant} className="choice-hover">
                                    <span style={S.choiceLetter}>{String.fromCharCode(65 + idx)}</span>
                                    <span><RichText text={c} /></span>
                                  </button>
                                );
                              })}
                            </div>
                            {a && (
                              <div style={S.explanation}>
                                <div style={S.explanationLabel}>Discussion</div>
                                <p style={S.explanationText}><Explanation text={q.explanation} picked={a.selected} correct={q.correct} /></p>
                                <Flag q={q} answer={a} plan={plan} />
                                <StudyLink content={STUDY_CONTENT} questions={QUESTIONS} q={q} unitId={qUnitId} onStudy={(u, sid) => openStudy(u, sid, "your missed questions")} />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {mode === "mcq" && !globalReview && (
            <>
              <div style={S.progressBar}>
                <div style={S.progressBarTop}>
                  <div style={S.progressText}>
                    Unit {unit.id}: {unit.name} — {stats.done}/{stats.total} answered
                    {stats.done > 0 ? ` · ${stats.correct}/${stats.done} correct` : ""}
                  </div>
                  {stats.done > 0 && (
                    <button style={S.unitResetBtn} onClick={() => setResetTarget(unitId)}>Reset this unit</button>
                  )}
                </div>
                <QuestionScrubber
                  questions={reviewFilter === "missed" ? questions.filter((q) => answered[q.id] && !answered[q.id].correct) : reviewFilter === "new" ? newQuestions(questions) : questions}
                  answered={answered} index={qIndex} onJump={setQIndex} accent={S.progressFill.background}
                />
              </div>

              {(() => {
                const missedCount = questions.filter((q) => answered[q.id] && !answered[q.id].correct).length;
                return (
                  <div style={S.filterRow}>
                    <button
                      style={{ ...S.filterPill, ...(reviewFilter === "all" ? S.filterPillActive : {}) }}
                      onClick={() => { setReviewFilter("all"); mcqPos.restore(); }}
                    >
                      All Questions ({questions.length})
                    </button>
                    <button
                      style={{ ...S.filterPill, ...(reviewFilter === "missed" ? S.filterPillMissedActive : {}) }}
                      onClick={() => { setReviewFilter("missed"); setQIndex(0); }}
                    >
                      Missed Only ({missedCount})
                    </button>
                    {newQuestions(questions).length > 0 && (
                      <button
                        style={{ ...S.filterPill, ...(reviewFilter === "new" ? S.filterPillActive : {}) }}
                        onClick={() => setReviewFilter("new")}
                      >
                        New ({newQuestions(questions).filter((q) => !answered[q.id]).length} left)
                      </button>
                    )}
                  </div>
                );
              })()}

              {(() => {
                const displayed = reviewFilter === "missed"
                  ? questions.filter((q) => answered[q.id] && !answered[q.id].correct)
                  : reviewFilter === "new" ? newQuestions(questions) : questions;

                if (displayed.length === 0) {
                  return (
                    <div style={S.emptyState}>
                      <div style={S.emptyIconBadge}>
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                          <path d="M8.5 12.5L10.5 14.5L15.5 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8"/>
                        </svg>
                      </div>
                      <div style={S.emptyTitle}>
                        {stats.done === 0 ? "Nothing to review yet" : "Nothing missed right now"}
                      </div>
                      <p style={S.emptyText}>
                        {stats.done === 0
                          ? "Answer some questions in this unit, and anything you miss will show up here for focused re-practice."
                          : "Every question you've attempted in this unit is currently marked correct. Great spot to be in."}
                      </p>
                    </div>
                  );
                }

                const safeIndex = Math.min(qIndex, displayed.length - 1);
                const q = displayed[safeIndex];
                const i = questions.indexOf(q);
                const a = answered[q.id];
                const isRetriable = a && !a.correct;

                return (
                  <>
                    <div style={S.qNavRow}>
                      <button
                        style={{ ...S.qNavBtn, ...(safeIndex === 0 ? S.qNavBtnDisabled : {}) }}
                        disabled={safeIndex === 0}
                        onClick={() => setQIndex(safeIndex - 1)}
                      >
                        ← Previous
                      </button>
                      <span style={S.qNavCounter}>Question {safeIndex + 1} of {displayed.length}</span>
                      <button
                        style={{ ...S.qNavBtn, ...(safeIndex === displayed.length - 1 ? S.qNavBtnDisabled : {}) }}
                        disabled={safeIndex === displayed.length - 1}
                        onClick={() => setQIndex(safeIndex + 1)}
                      >
                        Next →
                      </button>
                    </div>

                    <div style={S.qCard}>
                      <div style={S.qHeader}>
                        <div style={S.qHeaderLeft}>
                          <span style={S.qNumBadge}>{String(i + 1).padStart(2, "0")}</span>
                          <span style={S.qTopic}>{q.topic}</span>
{isRecent(q.added) && <span className="q-new-badge">New</span>}
                          {q.stretch && <span style={S.stretchBadge}>Stretch</span>}
                        </div>
                        <span style={{ ...S.qStatus, ...(a ? (a.correct ? S.qStatusCorrect : S.qStatusWrong) : S.qStatusUnanswered) }}>
                          {a ? (a.correct ? "✓ correct" : "↻ retry") : "unanswered"}
                        </span>
                      </div>
                      <div style={S.qBody}>
                        {q.stretch && (
                          <div style={S.stretchNote}>
                            <strong>Stretch question</strong> — this one goes a bit beyond what's typically tested on the real AP exam. It's here to deepen your understanding, not because you're likely to see something exactly like it on test day.
                          </div>
                        )}
                        {isRetriable && (
                          <div style={S.retryNote}>
                            You missed this one. Read the discussion below, then pick the right answer to clear it.
                          </div>
                        )}
                        <p style={S.qStem}><RichText text={q.stem} /></p>
                        <ChoiceHotkeys q={q} onPick={selectChoice} />
                        <div style={S.choices}>
                          {q.choices.map((c, idx) => {
                            const chosen = a && a.selected === idx;
                            const isCorrectChoice = a && idx === q.correct;
                            let variant = S.choice;
                            if (a) {
                              if (isCorrectChoice) variant = { ...S.choice, ...S.choiceCorrect };
                              else if (chosen) variant = { ...S.choice, ...S.choiceWrong };
                              else variant = { ...S.choice, ...S.choiceDisabled };
                            }
                            return (
                              <button key={idx} onClick={() => selectChoice(q, idx)} disabled={a && a.correct} style={variant} className="choice-hover">
                                <span style={S.choiceLetter}>{String.fromCharCode(65 + idx)}</span>
                                <span><RichText text={c} /></span>
                              </button>
                            );
                          })}
                        </div>
                        {a && (
                          <div style={S.explanation}>
                            <div style={S.explanationLabel}>Discussion</div>
                            <p style={S.explanationText}><Explanation text={q.explanation} picked={a.selected} correct={q.correct} /></p>
                            <Flag q={q} answer={a} plan={plan} />
                            <StudyLink content={STUDY_CONTENT} questions={QUESTIONS} q={q} unitId={unitId} onStudy={(u, sid) => openStudy(u, sid, "the question")} />
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={S.qNavRowBottom}>
                      <button
                        style={{ ...S.qNavBtn, ...(safeIndex === 0 ? S.qNavBtnDisabled : {}) }}
                        disabled={safeIndex === 0}
                        onClick={() => setQIndex(safeIndex - 1)}
                      >
                        ← Previous
                      </button>
                      <button
                        style={{ ...S.qNavBtn, ...(safeIndex === displayed.length - 1 ? S.qNavBtnDisabled : {}) }}
                        disabled={safeIndex === displayed.length - 1}
                        onClick={() => setQIndex(safeIndex + 1)}
                      >
                        Next →
                      </button>
                    </div>
                  </>
                );
              })()}
            </>
          )}

          {mode === "frq" && (
            <div style={S.frqWrap}>
              {!currentFrq && Object.keys(unitFrqs).length === 0 ? (
                <div style={S.emptyState}>
                  <div style={S.emptyIconBadge}><ModeIcon id="frq" size={26} /></div>
                  <div style={S.emptyTitle}>FRQ practice for Unit {unit.id} is coming soon</div>
                  <p style={S.emptyText}>
                    This section will hold free-response questions — official released AP problems plus
                    original ones — each with a full, high-scoring model solution you reveal after
                    working the problem yourself.
                  </p>
                </div>
              ) : (
                <>
                  <div style={S.frqTypeRow}>
                    {[
                      { key: "saq", label: "Short Answer" },
                      { key: "dbq", label: "Document-Based Essay" },
                      { key: "leq", label: "Long Essay" },
                    ].map((t) => (
                      <button
                        key={t.key}
                        style={{ ...S.frqTypeBtn, ...(frqType === t.key ? S.frqTypeBtnActive : {}) }}
                        onClick={() => setFrqType(t.key)}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                <div style={S.frqList}>
                  {currentFrq && currentFrq.parts && (
                    <div style={S.frqCard}>
                      <div style={S.frqHeader}>
                        <div>
                          <div style={S.frqSource}>{currentFrq.type}</div>
                          <div style={S.frqTitle}>{currentFrq.source}</div>
                        </div>
                      </div>
                      <div style={S.frqBody}>
                        <div style={S.frqPrompt} dangerouslySetInnerHTML={{ __html: currentFrq.prompt }} />
                        {currentFrq.parts.map((part, pIdx) => {
                          const key = `${currentFrq.id}::${pIdx}`;
                          const revealed = frqSteps[key];
                          return (
                            <div key={pIdx} style={S.frqPart}>
                              <div style={S.frqPartLabel}>{part.label} {part.points ? `(${part.points} pt)` : ""}</div>
                              <p style={S.frqPartAsk}><RichText text={part.ask} /></p>
                              {!revealed ? (
                                <button style={S.frqRevealBtn} onClick={() => setFrqSteps({ ...frqSteps, [key]: true })}>
                                  Reveal Model Answer
                                </button>
                              ) : (
                                <div style={S.frqSteps}>
                                  <div style={S.frqStep}>
                                    <span style={S.frqStepText}>{part.guidance}</span>
                                  </div>
                                  <button style={S.frqCollapseBtn} onClick={() => setFrqSteps({ ...frqSteps, [key]: false })}>
                                    Hide Response
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {currentFrq && currentFrq.documents && (
                    <div style={S.frqCard}>
                      <div style={S.frqHeader}>
                        <div>
                          <div style={S.frqSource}>{currentFrq.type}</div>
                          <div style={S.frqTitle}>{currentFrq.source}</div>
                        </div>
                      </div>
                      <div style={S.frqBody}>
                        {currentFrq.note && <p style={S.frqNote}>{currentFrq.note}</p>}
                        <p style={S.frqPrompt}>{currentFrq.prompt}</p>
                        <div style={S.docList}>
                          {currentFrq.documents.map((doc) => (
                            <div key={doc.num} style={S.docCard}>
                              <div style={S.docLabel}>{doc.label}</div>
                              <p style={S.docDesc}>{doc.desc}</p>
                            </div>
                          ))}
                        </div>
                        {!frqSteps[currentFrq.id] ? (
                          <button style={S.frqRevealBtn} onClick={() => setFrqSteps({ ...frqSteps, [currentFrq.id]: true })}>
                            Reveal Model Outline
                          </button>
                        ) : (
                          <div style={S.outlineBox}>
                            <div style={S.outlineLabel}>Model Thesis</div>
                            <p style={S.outlineThesis}>{currentFrq.modelOutline.thesis}</p>
                            <div style={S.outlineLabel}>Body Paragraph Points</div>
                            {currentFrq.modelOutline.bodyPoints.map((pt, i) => (
                              <div key={i} style={S.frqStep}>
                                <span style={S.frqStepNum}>{i + 1}</span>
                                <span style={S.frqStepText}>{pt}</span>
                              </div>
                            ))}
                            <button style={S.frqCollapseBtn} onClick={() => setFrqSteps({ ...frqSteps, [currentFrq.id]: false })}>
                              Hide Outline
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {currentFrq && !currentFrq.parts && !currentFrq.documents && currentFrq.modelOutline && (
                    <div style={S.frqCard}>
                      <div style={S.frqHeader}>
                        <div>
                          <div style={S.frqSource}>{currentFrq.type}</div>
                          <div style={S.frqTitle}>{currentFrq.source}</div>
                        </div>
                      </div>
                      <div style={S.frqBody}>
                        <p style={S.frqPrompt}>{currentFrq.prompt}</p>
                        {!frqSteps[currentFrq.id] ? (
                          <button style={S.frqRevealBtn} onClick={() => setFrqSteps({ ...frqSteps, [currentFrq.id]: true })}>
                            Reveal Model Outline
                          </button>
                        ) : (
                          <div style={S.outlineBox}>
                            <div style={S.outlineLabel}>Model Thesis</div>
                            <p style={S.outlineThesis}>{currentFrq.modelOutline.thesis}</p>
                            <div style={S.outlineLabel}>Body Paragraph Points</div>
                            {currentFrq.modelOutline.bodyPoints.map((pt, i) => (
                              <div key={i} style={S.frqStep}>
                                <span style={S.frqStepNum}>{i + 1}</span>
                                <span style={S.frqStepText}>{pt}</span>
                              </div>
                            ))}
                            {currentFrq.modelOutline.reasoningSkill && (
                              <>
                                <div style={S.outlineLabel}>Reasoning Skill</div>
                                <p style={S.frqStepText}>{currentFrq.modelOutline.reasoningSkill}</p>
                              </>
                            )}
                            <button style={S.frqCollapseBtn} onClick={() => setFrqSteps({ ...frqSteps, [currentFrq.id]: false })}>
                              Hide Outline
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
                </>
              )}
            </div>
          )}

          {mode === "plan" && (
            <Suspense fallback={<div style={{ color: "#767F73", padding: 20 }}>Loading your plan…</div>}>
              <Plan onRecord={record} onStudy={(u, sid) => openStudy(u, sid, "your plan")}
                onFrq={(u) => { switchUnit(u); setMode("frq"); }} />
            </Suspense>
          )}

          {mode === "dashboard" && (
            <div style={S.dashWrap}>
              <div style={S.dashCards} className="dash-stats">
                <div style={S.dashCard}>
                  <div style={S.dashCardLabel}>MCQs Answered</div>
                  <div style={S.dashCardValue}>{overall.done} <span style={S.dashCardOf}>/ {overall.total}</span></div>
                </div>
                <div style={S.dashCard}>
                  <div style={S.dashCardLabel}>Overall Accuracy</div>
                  <div style={S.dashCardValue}>{overall.done ? `${Math.round((overall.correct / overall.done) * 100)}%` : "—"}</div>
                </div>
                <div style={S.dashCard}>
                  <div style={S.dashCardLabel}>Coverage</div>
                  <div style={S.dashCardValue}>{overall.total ? `${Math.round((overall.done / overall.total) * 100)}%` : "0%"}</div>
                </div>
              </div>

              <div style={{ ...S.reviewAllCard, ...(allMissed.length === 0 ? S.reviewAllCardClear : {}) }}>
                <div style={S.reviewAllLeft}>
                  <div style={{ ...S.reviewAllIcon, ...(allMissed.length === 0 ? S.reviewAllIconClear : {}) }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M8.5 12.5L10.5 14.5L15.5 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8"/>
                    </svg>
                  </div>
                  <div>
                    <div style={S.reviewAllTitle}>
                      {allMissed.length > 0
                        ? `${allMissed.length} question${allMissed.length === 1 ? "" : "s"} missed across all units`
                        : "Nothing missed anywhere right now"}
                    </div>
                    <div style={S.reviewAllSub}>
                      {allMissed.length > 0
                        ? "Drill every weak spot in one pass, regardless of which unit it's from."
                        : "Once you miss a question in any unit, it'll collect here for focused review."}
                    </div>
                  </div>
                </div>
                {allMissed.length > 0 && (
                  <button
                    style={S.reviewAllBtn}
                    onClick={() => { setMode("mcq"); setGlobalReview(true); setActiveQ(null); }}
                  >
                    Review All Missed
                  </button>
                )}
              </div>

              <NewMaterialCard
                units={UNITS} questions={QUESTIONS} answered={answered} sections={sectionProgress}
                onStudy={(uid, sid) => { sectionProgress.jumpTo(sid); setMode("study"); switchUnit(uid); }}
                onPractice={(uid) => { setMode("mcq"); setGlobalReview(false); switchUnit(uid); setReviewFilter("new"); }}
              />

              <div style={S.dashUnitList} className="dash-grid">
                {UNITS.map((u) => {
                  const s = statsFor(u.id);
                  const uPct = s.total ? Math.round((s.done / s.total) * 100) : 0;
                  const uAcc = s.done ? Math.round((s.correct / s.done) * 100) : null;
                  return (
                    <div key={u.id} style={S.dashUnitRow}>
                      <div style={S.dashUnitInfo}>
                        <div style={S.dashUnitName}>Unit {u.id} — {u.name}</div>
                        <div style={S.dashUnitMeta}>
                          {s.total ? `${s.done}/${s.total} answered` : "not built yet"}
                          {uAcc !== null ? ` · ${uAcc}% accuracy` : ""}
                        </div>
                      </div>
                      <div style={S.dashUnitTrack}><div style={{ ...S.dashUnitFill, width: `${uPct}%` }} /></div>
                      <div style={S.dashUnitActions}>
                        <button style={S.dashJumpBtn} onClick={() => { setMode("study"); switchUnit(u.id); }}>Study</button>
                        <button style={S.dashJumpBtn} onClick={() => { setMode("mcq"); switchUnit(u.id); }}>Practice</button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button style={S.resetLink} onClick={() => setResetTarget("all")}>Reset all MCQ progress</button>
            </div>
          )}
        </main>
      </div>

      {resetTarget !== null && (
        <div style={S.modalBackdrop} onClick={() => setResetTarget(null)}>
          <div style={S.modal} onClick={(e) => e.stopPropagation()}>
            <div style={S.modalTitle}>{resetTarget === "all" ? "Reset all MCQ progress?" : `Reset Unit ${resetTarget} progress?`}</div>
            <p style={S.modalText}>
              {resetTarget === "all"
                ? "This clears every answered MCQ across all units. It can't be undone."
                : `This clears your MCQ answers for Unit ${resetTarget}: ${UNITS.find((u) => u.id === resetTarget)?.name}. Other units are untouched. It can't be undone.`}
            </p>
            <div style={S.modalActions}>
              <button style={S.modalCancel} onClick={() => setResetTarget(null)}>Cancel</button>
              <button style={S.modalConfirm} onClick={() => resetProgress(resetTarget === "all" ? null : resetTarget)}>
                {resetTarget === "all" ? "Reset Everything" : "Reset This Unit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Styles ----------

const S = {
  page: { height: "100dvh", background: "#FAFAF7", color: "#2E332E", fontFamily: "'Nunito', sans-serif", fontSize: 16.5, lineHeight: 1.6, display: "flex", flexDirection: "column", overflow: "hidden" },

  topbar: { background: "#FFFFFF", borderBottom: "1px solid #ECEAE3", padding: "14px 24px" },
  topbarInner: { maxWidth: 1040, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" },
  logoRow: { display: "flex", alignItems: "center", gap: 12 },
  logoMark: { width: 36, height: 36, borderRadius: 11, background: "#F5E6E7", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  logoText: { fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 17, color: "#2E332E" },
  logoTag: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, letterSpacing: "0.1em", color: "#767F73", textTransform: "uppercase" },

  modeBar: { background: "#FFFFFF", borderBottom: "1px solid #ECEAE3", padding: "10px 24px", position: "sticky", top: 0, zIndex: 5 },
  modeBarInner: { maxWidth: 1040, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap" },
  modePill: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13.5, background: "#F0EFE9", color: "#5A4E3F", border: "none", padding: "8px 16px", borderRadius: 100, cursor: "pointer", display: "inline-flex", alignItems: "center" },
  modePillActive: { background: "#A8434B", color: "white" },
  modePillIcon: { display: "inline-flex", marginRight: 7, position: "relative", top: 1 },
  backToHubPill: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13.5, background: "#EDE8F2", color: "#6B5A80", border: "none", padding: "8px 16px", borderRadius: 100, cursor: "pointer", display: "inline-flex", alignItems: "center", textDecoration: "none" },

  body: { maxWidth: 1040, margin: "0 auto", padding: "18px 24px 24px", position: "relative", flex: 1, overflowY: "auto", width: "100%" },

  unitSwitcher: { width: "100%", textAlign: "left", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FFFFFF", border: "1px solid #ECEAE3", borderRadius: 14, padding: "12px 16px", marginBottom: 18, cursor: "pointer", boxShadow: "0 2px 8px rgba(70,90,60,0.05)" },
  unitSwitcherLeft: { display: "flex", alignItems: "baseline", gap: 9 },
  unitSwitcherNum: { whiteSpace: "nowrap", flexShrink: 0, fontFamily: "'IBM Plex Mono',monospace", fontSize: 11.5, color: "#7A2E34", fontWeight: 700 },
  unitSwitcherName: { fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 15.5, color: "#2E332E" },

  drawerBackdrop: { position: "fixed", inset: 0, background: "rgba(46,51,46,0.35)", zIndex: 20, display: "flex" },
  drawer: { width: 290, maxWidth: "85vw", height: "100%", background: "#FAFAF7", padding: "18px 16px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 8, boxShadow: "4px 0 24px rgba(0,0,0,0.12)" },
  drawerHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 },
  drawerClose: { background: "#F0EFE9", border: "none", borderRadius: 100, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" },
  sidebarLabel: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, letterSpacing: "0.1em", color: "#767F73", marginBottom: 2, textTransform: "uppercase" },
  unitBtn: { textAlign: "left", background: "#FFFFFF", border: "1px solid #ECEAE3", borderRadius: 14, padding: "11px 13px", fontFamily: "inherit", boxShadow: "0 2px 8px rgba(70,90,60,0.04)", cursor: "pointer" },
  unitBtnActive: { background: "#F5E6E7", border: "1px solid #B8D1AE" },
  unitBtnTop: { display: "flex", justifyContent: "space-between", marginBottom: 3 },
  unitNum: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 10.5, color: "#7A2E34", fontWeight: 700 },
  unitWeight: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 9.5, color: "#767F73" },
  unitName: { fontSize: 13, fontWeight: 700, lineHeight: 1.3, color: "#2E332E" },
  miniTrack: { height: 5, background: "#E6E9E3", borderRadius: 3, overflow: "hidden", marginTop: 7 },
  miniFill: { height: "100%", background: "#A8434B" },

  main: { flex: 1, minWidth: 0 },
  studyPane: { background: "transparent" },

  progressBar: { marginBottom: 18, background: "#FFFFFF", borderRadius: 16, padding: "14px 18px", boxShadow: "0 2px 8px rgba(70,90,60,0.05)" },
  progressBarTop: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 8 },
  unitResetBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 12, background: "#FBEAE5", color: "#B14D3A", border: "none", borderRadius: 100, padding: "5px 12px", cursor: "pointer", whiteSpace: "nowrap" },
  progressText: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13.5, color: "#7A2E34" },
  progressTrack: { height: 7, background: "#E6E9E3", borderRadius: 4, overflow: "hidden" },
  progressFill: { height: "100%", background: "#A8434B", transition: "width 0.3s ease" },

  qList: { display: "flex", flexDirection: "column", gap: 10 },
  qNavRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  qNavRowBottom: { display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16 },
  qNavBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13.5, background: "#FFFFFF", color: "#7A2E34", border: "1px solid #ECEAE3", padding: "10px 18px", borderRadius: 100, cursor: "pointer", boxShadow: "0 2px 8px rgba(70,90,60,0.05)" },
  qNavBtnDisabled: { opacity: 0.35, cursor: "default", boxShadow: "none" },
  qNavCounter: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 12.5, fontWeight: 600, color: "#767F73" },
  filterRow: { display: "flex", gap: 8, marginBottom: 14 },
  globalHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 14, background: "#FFFFFF", borderRadius: 16, padding: "16px 18px", marginBottom: 18, boxShadow: "0 2px 8px rgba(70,90,60,0.05)" },
  globalHeaderTitle: { fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 17, color: "#2E332E", marginBottom: 3 },
  globalHeaderSub: { fontSize: 13, color: "#767F73" },
  exitGlobalBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 12.5, background: "#F0EFE9", color: "#5A4E3F", border: "none", borderRadius: 100, padding: "7px 15px", cursor: "pointer", flexShrink: 0, whiteSpace: "nowrap" },
  unitBadge: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 10.5, fontWeight: 700, color: "#7A2E34", background: "#EBC9CB", borderRadius: 8, padding: "4px 8px", whiteSpace: "nowrap" },
  reviewAllCard: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, background: "#FBEAE5", borderRadius: 18, padding: "18px 22px", marginBottom: 26, flexWrap: "wrap" },
  reviewAllLeft: { display: "flex", alignItems: "center", gap: 14 },
  reviewAllIcon: { width: 44, height: 44, borderRadius: 14, background: "#FFFFFF", color: "#B14D3A", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  reviewAllTitle: { fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 15.5, color: "#2E332E", marginBottom: 2 },
  reviewAllSub: { fontSize: 13, color: "#8A6D3B" },
  reviewAllBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13.5, background: "#B14D3A", color: "white", border: "none", borderRadius: 100, padding: "10px 20px", cursor: "pointer", whiteSpace: "nowrap" },
  reviewAllCardClear: { background: "#F5E6E7" },
  reviewAllIconClear: { color: "#7A2E34" },
  filterPill: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 12.5, background: "#F0EFE9", color: "#5A4E3F", border: "none", padding: "7px 14px", borderRadius: 100, cursor: "pointer" },
  filterPillActive: { background: "#A8434B", color: "white" },
  filterPillMissedActive: { background: "#D98B7B", color: "white" },
  retryNote: { fontSize: 13.5, lineHeight: 1.5, color: "#8A4A38", background: "#FBEAE5", borderRadius: 10, padding: "10px 14px", margin: "16px 0 12px" },
  qCard: { background: "#FFFFFF", border: "1px solid #ECEAE3", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 8px rgba(70,90,60,0.04)" },
  qHeader: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "transparent", border: "none", cursor: "pointer" },
  qHeaderLeft: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" },
  qNumBadge: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 11.5, fontWeight: 700, color: "#7A2E34", background: "#EBC9CB", borderRadius: 8, padding: "4px 8px" },
  qTopic: { fontSize: 14.5, fontWeight: 700, color: "#2E332E", textAlign: "left" },
  stretchBadge: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", background: "#FBF0DD", color: "#B08D57", borderRadius: 100, padding: "3px 9px" },
  qStatus: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 11, padding: "4px 10px", borderRadius: 100 },
  qStatusUnanswered: { background: "#F0EFE9", color: "#767F73" },
  qStatusCorrect: { background: "#E1EEDD", color: "#3D6B34" },
  qStatusWrong: { background: "#FBEAE5", color: "#B14D3A" },

  qBody: { padding: "0 18px 18px", borderTop: "1px solid #F0EFE9" },
  stretchNote: { fontSize: 13.5, lineHeight: 1.5, color: "#8A6D3B", background: "#FBF0DD", borderRadius: 10, padding: "10px 14px", margin: "16px 0 12px" },
  qStem: { fontSize: 15.5, lineHeight: 1.55, margin: "16px 0 14px" },
  choices: { display: "flex", flexDirection: "column", gap: 8 },
  choice: { display: "flex", gap: 10, alignItems: "flex-start", textAlign: "left", color: "inherit", padding: "11px 14px", border: "1px solid #ECEAE3", borderRadius: 12, background: "#FCFBF8", fontFamily: "inherit", fontSize: 14.5, lineHeight: 1.45, cursor: "pointer" },
  choiceLetter: { fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, color: "#767F73", flexShrink: 0 },
  choiceCorrect: { background: "#E1EEDD", border: "1px solid #A8434B" },
  choiceWrong: { background: "#FBEAE5", border: "1px solid #D98B7B" },
  choiceDisabled: { opacity: 0.7, color: "inherit", cursor: "default" },

  explanation: { marginTop: 14, padding: "13px 16px", background: "#F5E6E7", borderRadius: 12 },
  explanationLabel: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "#7A2E34", marginBottom: 6 },
  explanationText: { fontSize: 14.5, lineHeight: 1.55, margin: 0, color: "#3B4038", whiteSpace: "pre-line" },

  frqWrap: { minHeight: 300 },
  frqList: { display: "flex", flexDirection: "column", gap: 12 },
  frqCard: { background: "#FFFFFF", border: "1px solid #ECEAE3", borderRadius: 18, overflow: "hidden", boxShadow: "0 2px 8px rgba(70,90,60,0.05)" },
  frqTypeRow: { display: "flex", gap: 8, marginBottom: 16 },
  frqTypeBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13.5, background: "#FFFFFF", color: "#767F73", border: "1px solid #ECEAE3", padding: "9px 18px", borderRadius: 100, cursor: "pointer" },
  frqTypeBtnActive: { background: "#A8434B", color: "#FFFFFF", border: "1px solid #A8434B" },
  frqNote: { fontSize: 13, color: "#9AA096", fontStyle: "italic", marginBottom: 14, padding: "10px 14px", background: "#F7F6F2", borderRadius: 10 },
  docList: { display: "flex", flexDirection: "column", gap: 10, margin: "16px 0" },
  docCard: { background: "#F7F6F2", border: "1px solid #ECEAE3", borderRadius: 12, padding: "12px 16px" },
  docLabel: { fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, fontSize: 12.5, color: "#A8434B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" },
  docDesc: { fontSize: 14, lineHeight: 1.6, color: "#2E332E" },
  outlineBox: { marginTop: 14, padding: "16px 18px", background: "#F5E6E7", borderRadius: 14 },
  outlineLabel: { fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, fontSize: 12, color: "#7A2E34", textTransform: "uppercase", letterSpacing: "0.04em", marginTop: 12, marginBottom: 8 },
  outlineThesis: { fontSize: 14.5, lineHeight: 1.7, color: "#2E332E", fontStyle: "italic" },
  frqHeader: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 18px", background: "transparent", border: "none", cursor: "pointer", textAlign: "left", gap: 12 },
  frqSource: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "#7BA3B8", marginBottom: 4 },
  frqTitle: { fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 16, color: "#2E332E" },
  frqBody: { padding: "0 20px 22px", borderTop: "1px solid #F0EFE9" },
  frqPrompt: { fontSize: 15, lineHeight: 1.65, color: "#3B4038", margin: "18px 0 20px", background: "#FAFAF7", borderRadius: 12, padding: "14px 16px" },
  frqPart: { marginBottom: 20, paddingBottom: 4 },
  frqPartLabel: { fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, fontSize: 12.5, color: "#7A2E34", background: "#F5E6E7", display: "inline-block", padding: "3px 10px", borderRadius: 100, marginBottom: 8 },
  frqPartAsk: { fontSize: 14.5, lineHeight: 1.55, color: "#2E332E", fontWeight: 600, margin: "0 0 10px" },
  frqRevealBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13, background: "#7BA3B8", color: "white", border: "none", borderRadius: 100, padding: "9px 18px", cursor: "pointer" },
  frqSteps: { display: "flex", flexDirection: "column", gap: 8 },
  frqStep: { display: "flex", gap: 10, alignItems: "flex-start", background: "#E9F2F5", borderRadius: 12, padding: "12px 14px" },
  frqStepNum: { fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, fontSize: 11.5, color: "white", background: "#7BA3B8", width: 20, height: 20, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 },
  frqStepText: { fontSize: 14.5, lineHeight: 1.55, color: "#2E332E" },
  frqNextBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 12.5, background: "white", color: "#7BA3B8", border: "1px solid #C7DCE4", borderRadius: 100, padding: "8px 16px", cursor: "pointer", alignSelf: "flex-start", marginTop: 2 },
  frqCollapseBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 12, background: "transparent", color: "#767F73", border: "none", padding: "6px 0", cursor: "pointer", alignSelf: "flex-start" },
  emptyState: { background: "#FFFFFF", borderRadius: 20, padding: "50px 30px", textAlign: "center", boxShadow: "0 4px 14px rgba(70,90,60,0.06)" },
  emptyIconBadge: { width: 56, height: 56, borderRadius: 18, background: "#F5E6E7", color: "#7A2E34", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" },
  emptyTitle: { fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 19, color: "#2E332E", marginBottom: 10 },
  emptyText: { fontSize: 14.5, color: "#767F73", maxWidth: 400, margin: "0 auto", lineHeight: 1.6 },

  dashWrap: { maxWidth: 1100 },
  dashCards: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 14, marginBottom: 26 },
  dashCard: { background: "#FFFFFF", borderRadius: 18, padding: "26px 22px", boxShadow: "0 4px 14px rgba(70,90,60,0.06)", display: "flex", flexDirection: "column", justifyContent: "center", aspectRatio: "1.15" },
  dashCardLabel: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "#767F73", marginBottom: 8 },
  dashCardValue: { fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 28, color: "#7A2E34" },
  dashCardOf: { fontSize: 15, color: "#B4BBAF", fontWeight: 600 },

  dashUnitList: {},
  dashUnitRow: { background: "#FFFFFF", borderRadius: 16, padding: "18px 18px", boxShadow: "0 2px 8px rgba(70,90,60,0.04)", display: "flex", flexDirection: "column" },
  dashUnitInfo: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 10 },
  dashUnitName: { fontWeight: 700, fontSize: 15, color: "#2E332E" },
  dashUnitMeta: { fontFamily: "'IBM Plex Mono',monospace", fontSize: 11.5, color: "#767F73" },
  dashUnitTrack: { height: 6, background: "#E6E9E3", borderRadius: 4, overflow: "hidden", marginBottom: 10 },
  dashUnitFill: { height: "100%", background: "#A8434B" },
  dashUnitActions: { display: "flex", gap: 8, marginTop: "auto" },
  dashJumpBtn: { fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 12, background: "#F5E6E7", color: "#7A2E34", border: "none", borderRadius: 100, padding: "6px 14px", cursor: "pointer" },

  resetLink: { marginTop: 26, background: "transparent", border: "none", color: "#D98B7B", fontFamily: "'Nunito',sans-serif", fontWeight: 700, fontSize: 13.5, cursor: "pointer", padding: "10px 0" },

  modalBackdrop: { position: "fixed", inset: 0, background: "rgba(46,51,46,0.35)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, zIndex: 10 },
  modal: { background: "white", borderRadius: 20, padding: "26px 26px 22px", maxWidth: 360, boxShadow: "0 20px 50px rgba(0,0,0,0.2)" },
  modalTitle: { fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 18, marginBottom: 8, color: "#2E332E" },
  modalText: { fontSize: 14.5, color: "#767F73", marginBottom: 20 },
  modalActions: { display: "flex", gap: 10, justifyContent: "flex-end" },
  modalCancel: { background: "#F0EFE9", border: "none", borderRadius: 100, padding: "9px 18px", fontWeight: 700, fontSize: 13.5, cursor: "pointer", color: "#2E332E" },
  modalConfirm: { background: "#D98B7B", border: "none", borderRadius: 100, padding: "9px 18px", fontWeight: 700, fontSize: 13.5, cursor: "pointer", color: "white" },
};