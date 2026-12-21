import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { examCall } from "../../../lib/cloud";
import { storage } from "../../../lib/storage";
import { HS_DEEP, HS_PALE } from "../courses";
import ExamShell, { LoadError, SignInCard } from "./ExamShell";
import { Rich, dateText, letter, percent, plain, scoreText, useSession } from "./examUtil";

const CSS = `
  .xp{background:#fff; border:1px solid #DEDDD5; border-radius:6px; box-shadow:0 6px 22px rgba(21,70,80,.08); padding:44px 52px 48px; font-family:Palatino,'Palatino Linotype','Book Antiqua',Georgia,serif; font-size:17.5px; line-height:1.5; color:#1E211E;}
  .xp-book{text-align:center; font-style:italic; margin-bottom:4px;}
  .xp h2{font-family:inherit; text-align:center; font-size:29px; color:#1E211E; margin:0 0 26px;}
  .xp-info{display:grid; grid-template-columns:minmax(0,2.2fr) minmax(0,1.5fr) minmax(0,1fr); gap:20px; margin-bottom:30px;}
  .xp-info div{border-bottom:1.5px solid #1E211E; padding-bottom:2px; overflow-wrap:anywhere;}
  .xp h3{font-family:inherit; font-size:19px; margin:34px 0 14px; color:#1E211E; line-height:1.35;}
  .xp-match{display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.05fr); gap:36px; align-items:start;}
  .xp-choices{position:sticky; top:12px; max-height:calc(100vh - 24px); overflow:auto; padding-right:6px;}
  .xp-choice{display:grid; grid-template-columns:34px minmax(0,1fr); margin-bottom:9px;} .xp-choice b{font-weight:700;} .xp-choice.used{color:#6A716B;} .xp-choice.used b,.xp-choice.used .xp-ct{text-decoration:line-through;} .xp-by{font-family:'Nunito',sans-serif; font-size:14px; font-weight:700; color:${HS_DEEP}; white-space:nowrap;}
  .xp-item{display:grid; grid-template-columns:62px 34px minmax(0,1fr); gap:6px; margin-bottom:15px; align-items:baseline;}
  .xp-num{font-weight:700; text-align:right; padding-right:6px;}
  .xp-blank{position:relative; display:block; height:34px; border-bottom:1.5px solid #1E211E; text-align:center; font-family:Helvetica,Arial,sans-serif; font-size:19px; font-weight:600; line-height:33px;}
  .xp-blank select{position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:pointer; font-size:16px;} .xp-blank span{display:block; height:33px; border-radius:6px 6px 0 0;}
  .xp-blank.open span{background:${HS_PALE};} .xp-blank.open:hover span{background:#CBE1E4;}
  .xp-mc{display:grid; grid-template-columns:34px minmax(0,1fr); margin-bottom:24px;}
  .xp-opt{display:grid; grid-template-columns:34px minmax(0,1fr); align-items:baseline; border-radius:8px; padding:4px 8px 4px 4px; margin-top:3px; position:relative;}
  label.xp-opt{cursor:pointer;} label.xp-opt:hover{background:${HS_PALE};}
  .xp-opt input{position:absolute; opacity:0;} .xp-opt i{font-style:normal; font-weight:700; width:27px; height:27px; line-height:27px; border-radius:50%; text-align:center;}
  .xp-opt.on i{background:#1E211E; color:#fff;} .xp-opt input:focus-visible + i{outline:3px solid #E9A04F; outline-offset:2px;}
  .xp textarea{display:block; width:100%; margin-top:10px; font:inherit; line-height:1.6; padding:10px 12px; border:1.5px solid #9AA39C; border-radius:8px; background:#FCFCFA; color:inherit; resize:vertical;}
  .xp-ok{color:#1E6B3A; font-weight:700;} .xp-no{color:#A3311A; font-weight:700;}
  .xp-fix{display:block; font-family:'Nunito',sans-serif; font-size:15px; line-height:1.45; margin-top:3px;}
  .xp-written{white-space:pre-wrap; border-left:3px solid #CBE1E4; padding:4px 0 4px 14px; margin:8px 0;}
  .xp-bar{position:sticky; bottom:0; z-index:5; display:flex; flex-wrap:wrap; gap:10px 18px; align-items:center; background:${HS_DEEP}; color:#fff; border-radius:16px; padding:12px 18px; margin-top:22px; font-size:15.5px;}
  .xp-bar .hx-btn{background:#fff; color:${HS_DEEP};}
  .xp-grade{display:flex; flex-wrap:wrap; gap:16px 30px; align-items:center; margin-bottom:20px;} .xp-grade strong{font-family:'Manrope',sans-serif; font-size:32px; line-height:1.15; color:${HS_DEEP};}
  .xp-parent{margin-top:22px; font-size:15.5px;} .xp-parent h3{font-family:'Manrope',sans-serif; font-size:18px; color:${HS_DEEP}; margin:0 0 6px;} .xp-parent form,.xp-line{display:flex; flex-wrap:wrap; gap:10px; align-items:center; margin-top:12px;}
  .xp-parent input{font:inherit; font-size:16px; padding:9px 12px; border:1.5px solid #9AA39C; border-radius:10px; width:160px;}
  .xp-dlg{border:0; border-radius:18px; padding:26px 28px; max-width:430px; width:calc(100vw - 40px); font-family:'Nunito',sans-serif; color:#2E332E;} .xp-dlg::backdrop{background:rgba(20,40,45,.5);}
  @media (max-width:760px){ .xp{padding:26px 16px 30px; font-size:17px;} .xp h2{font-size:23px;} .xp-info{grid-template-columns:1fr 1fr;} .xp-info div:first-child{grid-column:1/-1;} .xp-match{grid-template-columns:minmax(0,1fr); gap:18px;} .xp-choices{position:static; max-height:none; order:2; border-top:1px solid #DEDDD5; padding-top:14px;} .xp-item{grid-template-columns:54px 30px minmax(0,1fr);} }`;

const blankCount = (exam, answers) => exam.sections.reduce((n, s, i) => n + (s.type === "essay" ? 0 : s.items.filter((x) => !(answers[`${i}.${x.n}`] || "").trim()).length), 0);

// One section, laid out like the printed page. `graded` is the turned-in result, or null while taking the exam.
function Section({ s, i, answers, set, graded, children }) {
  const id = (x) => `${i}.${x.n}`;
  const right = (x) => graded && Number(graded.marks[id(x)]) >= 1;
  if (s.type === "match") {
    const usedBy = {}; // letter -> the questions it is on; a used letter is not offered for the others
    if (!graded) for (const x of s.items) { const a = answers[id(x)]; if (a) (usedBy[a] ||= []).push(x.n); }
    return (
      <section>
        <h3><Rich text={s.heading} /></h3>
        <div className="xp-match">
          <div>
            {s.items.map((x) => {
              const a = answers[id(x)] || "", key = graded?.key[id(x)];
              return (
                <div className="xp-item" key={x.n}>
                  {graded ? <span className={`xp-blank ${right(x) ? "xp-ok" : "xp-no"}`}>{a || "–"}</span> : (
                    <span className="xp-blank open">
                      <select aria-label={`Answer for ${x.n}. ${plain(x.text)}`} value={a} onChange={(e) => set(id(x), e.target.value)}>
                        <option value="">(blank)</option>
                        {s.choices.filter((c) => c.l === a || !usedBy[c.l]).map((c) => <option key={c.l} value={c.l}>{c.l}. {plain(c.text)}</option>)}
                      </select>
                      <span aria-hidden="true">{a || "\u00a0"}</span>
                    </span>
                  )}
                  <span className="xp-num">{x.n}.</span>
                  <span><Rich text={x.text} />
                    {graded && <span className={`xp-fix ${right(x) ? "xp-ok" : "xp-no"}`}>{right(x) ? "✓ Correct" : `✗ Correct answer: ${key}. ${plain(s.choices.find((c) => c.l === key).text)}`}</span>}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="xp-choices" tabIndex={0} role="group" aria-label="Answer choices">
            {s.choices.map((c) => <div className={`xp-choice${usedBy[c.l] ? " used" : ""}`} key={c.l}><b>{c.l}.</b><span><span className="xp-ct"><Rich text={c.text} /></span>{usedBy[c.l] && <span className="xp-by"> used on {usedBy[c.l].join(", ")}</span>}</span></div>)}
          </div>
        </div>
      </section>
    );
  }
  if (s.type === "essay") {
    const topic = answers[`${i}.topic`], text = answers[`${i}.essay`] || "";
    return (
      <section>
        <h3>{s.heading}</h3>
        {(s.notes || []).map((n, k) => <p key={k} style={{ margin: "0 0 12px" }}><Rich text={n} /></p>)}
        {s.items.map((x) => graded
          ? <div key={x.n} className={`xp-opt${topic === String(x.n) ? " on" : ""}`}><i>{x.n}.</i><span><Rich text={x.text} verse /></span></div>
          : <label key={x.n} className={`xp-opt${topic === String(x.n) ? " on" : ""}`} style={{ marginBottom: 8 }}><input type="radio" name={`e${i}`} checked={topic === String(x.n)} onChange={() => set(`${i}.topic`, String(x.n))} /><i>{x.n}.</i><span><Rich text={x.text} verse /></span></label>)}
        {graded ? <div className="xp-written">{text || "(No essay written)"}</div>
          : <textarea rows={14} aria-label="Essay" placeholder="Write your essay here, or on paper." value={text} onChange={(e) => set(`${i}.essay`, e.target.value)} />}
      </section>
    );
  }
  return (
    <section>
      <h3><Rich text={s.heading} /></h3>
      {s.items.map((x) => {
        const a = answers[id(x)] || "", key = graded?.key[id(x)], mark = graded && Number(graded.marks[id(x)]);
        return (
          <div className="xp-mc" key={x.n} role="group" aria-label={`Question ${x.n}`}>
            <b>{x.n}.</b>
            <div>
              <div><Rich text={x.text} verse /></div>
              {x.written ? (graded ? (
                <>
                  <div className="xp-written">{a || "(blank)"}</div>
                  <span className={`xp-fix ${mark >= 1 ? "xp-ok" : "xp-no"}`}>{mark >= 1 ? "✓ Full credit" : `✗ ${scoreText(mark)} of 1 point`}{graded.reviewed.includes(id(x)) ? " (marked by a parent)" : ""}. Answer key: {key.text}</span>
                  {children?.(id(x))}
                </>
              ) : <textarea rows={3} aria-label={`Answer for question ${x.n}`} value={a} onChange={(e) => set(id(x), e.target.value)} />)
                : x.choices.map((c) => graded
                  ? <div key={c.l} className={`xp-opt${a === c.l ? " on" : ""}`}><i>{c.l}.</i><span><Rich text={c.text} />{c.l === key ? <b className="xp-ok"> ✓ Correct answer</b> : a === c.l ? <b className="xp-no"> ✗</b> : null}</span></div>
                  : <label key={c.l} className={`xp-opt${a === c.l ? " on" : ""}`}><input type="radio" name={id(x)} checked={a === c.l} onChange={() => set(id(x), c.l)} /><i>{c.l}.</i><span><Rich text={c.text} /></span></label>)}
            </div>
          </div>
        );
      })}
    </section>
  );
}

function Paper({ exam, book, name, date, score, ...rest }) {
  return (
    <div className="xp">
      <div className="xp-book">{book.name}</div>
      <h2><Rich text={exam.title} /></h2>
      <div className="xp-info"><div>Name: {name}</div><div>Date: {date}</div><div>Score: {score}</div></div>
      {exam.sections.map((s, i) => <Section key={i} s={s} i={i} {...rest} />)}
    </div>
  );
}

function Taking({ exam, book, name, onDone }) {
  const draftKey = `highschool-${book.key}-exam-${exam.exam}-draft`;
  const [answers, setAnswers] = useState(() => {
    try { const d = JSON.parse(storage.getSync(draftKey)); return d?.attempt === exam.attempt ? d.answers : {}; } catch { return {}; }
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dlg = useRef(null);
  const set = (k, v) => setAnswers((cur) => {
    const next = { ...cur, [k]: v };
    storage.setSync(draftKey, JSON.stringify({ attempt: exam.attempt, answers: next })); // kept until it is turned in
    return next;
  });
  const blanks = blankCount(exam, answers);
  async function turnIn() {
    setBusy(true); setError("");
    try {
      const r = await examCall("submit", { p_book: exam.book, p_exam: exam.exam, p_attempt: exam.attempt, p_answers: answers });
      dlg.current?.close();
      storage.delete(draftKey);
      onDone(r.id);
    } catch (e) {
      setBusy(false);
      setError(e.offline ? "You appear to be offline. Your answers are saved here; try again when you are connected." : `It could not be turned in (${e.message}). Your answers are saved; please try again.`);
    }
  }
  return (
    <>
      <Paper exam={exam} book={book} name={name} date={dateText(Date.now())} score="" answers={answers} set={set} graded={null} />
      <div className="xp-bar">
        <button className="hx-btn" onClick={() => { setError(""); dlg.current?.showModal(); }}>Turn in exam</button>
        <span><b>{exam.points - blanks} of {exam.points}</b> answered. Your answers save as you go.</span>
      </div>
      <dialog ref={dlg} className="xp-dlg" aria-labelledby="turn-in">
        <h2 id="turn-in" style={{ fontSize: 22 }}>Turn in this exam?</h2>
        <p className="hx-note">{blanks ? <><b>{blanks} {blanks === 1 ? "question is" : "questions are"} still blank</b> and will be marked wrong. </> : "Every question is answered. "}You cannot change answers after you turn it in, but you can retake the exam.</p>
        {error && <p className="hx-err" role="alert">{error}</p>}
        <div className="xp-line" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <button className="hx-btn" disabled={busy} onClick={turnIn}>{busy ? "Grading…" : "Turn it in"}</button>
          <button className="hx-btn lite" disabled={busy} onClick={() => dlg.current?.close()}>Keep working</button>
        </div>
      </dialog>
    </>
  );
}

function ParentTools({ result, code, setCode, act, message }) {
  const [typed, setTyped] = useState("");
  const [essay, setEssay] = useState(result.essay_grade ?? "");
  const hasEssay = result.sections.some((s) => s.type === "essay"), hasWritten = result.sections.some((s) => s.items.some((x) => x.written));
  if (!hasEssay && !hasWritten) return null;
  if (!code) return (
    <div className="hx-card xp-parent">
      <h3>For parents</h3>
      Change the credit on a written answer, or grade an essay.
      <form onSubmit={async (e) => { e.preventDefault(); if (await act("check", {}, typed)) setCode(typed); }}>
        <input type="password" autoComplete="off" aria-label="Parent code" placeholder="Parent code" value={typed} onChange={(e) => setTyped(e.target.value)} />
        <button className="hx-btn lite" disabled={!typed}>Open</button>
        {message && <span role="alert">{message}</span>}
      </form>
    </div>
  );
  return (
    <div className="hx-card xp-parent">
      <h3>For parents</h3>
      {hasWritten && <p style={{ margin: "0 0 6px" }}>Written answers now have credit buttons beside them, above.</p>}
      {hasEssay && (
        <form onSubmit={(e) => { e.preventDefault(); act("essay", { p_value: essay === "" ? null : Number(essay) }); }}>
          <label htmlFor="eg">Essay grade (0 to 100)</label>
          <input id="eg" type="number" min="0" max="100" value={essay} onChange={(e) => setEssay(e.target.value)} />
          <button className="hx-btn lite">Save essay grade</button>
        </form>
      )}
      {message && <p role="alert" style={{ margin: "12px 0 0" }}>{message}</p>}
    </div>
  );
}

function Graded({ result, name, book, reload }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [pdf, setPdf] = useState("");
  const p = percent(result);
  async function act(action, args, withCode = code) {
    setMessage("");
    try {
      const r = await examCall("parent", { p_code: withCode, p_action: action, ...(action === "check" ? {} : { p_id: result.id }), ...args });
      if (!r.ok) { setMessage(r.message); return false; }
      if (action !== "check") { await reload(); setMessage("Saved."); }
      return true;
    } catch (e) { setMessage(`That did not work (${e.message}).`); return false; }
  }
  async function download() {
    setPdf("Making the PDF…");
    try {
      const { examCopy, savePdf } = await import("./examPdf");
      savePdf(await examCopy({ student: name, book, result }), `${book.name} - ${plain(result.title)} - graded`);
      setPdf("");
    } catch (e) { setPdf(`The PDF could not be made (${e.message}).`); }
  }
  return (
    <>
      <div className="hx-card xp-grade">
        <strong>{p}% · {letter(p)}</strong>
        <span>{scoreText(result.score)} of {result.points} points{result.attempt > 1 ? ` · attempt ${result.attempt}` : ""}<br />Turned in {dateText(result.submitted_at)}. Saved in the grade book.</span>
        <span style={{ marginLeft: "auto" }}><button className="hx-btn lite" onClick={download}>Download this exam (PDF)</button>{pdf && <span role="status"> {pdf}</span>}</span>
      </div>
      <Paper exam={result} book={book} name={name} date={dateText(result.submitted_at)} score={`${scoreText(result.score)} / ${result.points}`} answers={result.answers} graded={result}>
        {code ? (item) => (
          <span className="xp-line" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
            {[[0, "No credit"], [0.5, "Half credit"], [1, "Full credit"]].map(([v, t]) => <button key={v} className="hx-btn lite" style={{ padding: "7px 14px", fontSize: 14.5 }} onClick={() => act("mark", { p_item: item, p_value: v })}>{t}</button>)}
          </span>
        ) : null}
      </Paper>
      <ParentTools result={result} code={code} setCode={setCode} act={act} message={message} />
    </>
  );
}

export default function ExamPage({ course, book, exam }) {
  const session = useSession();
  const who = session?.id;
  const [state, setState] = useState({});
  const [params, setParams] = useSearchParams();
  const retake = params.has("retake"); // in the address, so reloading the page mid-retake keeps the retake open
  const view = Number(params.get("view")) || 0; // one particular attempt
  const show = useCallback((id) => examCall("result", { p_id: id }).then((result) => setState({ result })), []);
  const load = useCallback(() => {
    setState({});
    return (view ? show(view) : examCall("get", { p_book: book.key, p_exam: exam, p_retake: retake })
      .then((r) => (r.taken ? show(r.taken) : setState({ exam: r }))))
      .catch((error) => { if (!error.notSignedIn) setState({ error }); });
  }, [book.key, exam, retake, view, show]);
  useEffect(() => { if (who) load(); }, [who, load]);

  const back = `/high-school/${course.id}/gradebook#${book.id}`;
  return (
    <ExamShell course={course} backTo={back} backLabel="← Grade book" css={CSS}>
      {!session ? <SignInCard /> : state.error ? <LoadError error={state.error} retry={load} />
        : state.exam ? <Taking exam={state.exam} book={book} name={session.name} onDone={(id) => { window.scrollTo(0, 0); setState({}); if (retake) setParams({ view: String(id) }, { replace: true }); else show(id).catch((error) => setState({ error })); }} />
          : state.result ? <><Graded key={state.result.id} result={state.result} name={session.name} book={book} reload={() => show(state.result.id)} />
            <p style={{ marginTop: 18 }}><button className="hx-btn" onClick={() => { window.scrollTo(0, 0); setParams({ retake: "1" }); }}>Retake this exam</button> <Link className="hx-btn lite" to={back}>Back to the grade book</Link></p></>
            : <p className="hx-note">Loading the exam…</p>}
    </ExamShell>
  );
}
