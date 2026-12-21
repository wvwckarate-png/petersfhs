import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { examCall } from "../../../lib/cloud";
import { HS_DEEP, HS_PALE } from "../courses";
import ExamShell, { LoadError, SignInCard } from "./ExamShell";
import { Rich, average, dateText, examPath, gradebook, letter, percent, scoreText, useSession } from "./examUtil";

const CSS = `
  .gb-top{display:flex; flex-wrap:wrap; gap:18px 34px; align-items:center; margin-bottom:26px;}
  .gb-big{font-family:'Manrope',sans-serif; font-weight:800; font-size:30px; line-height:1.15; color:${HS_DEEP};}
  .gb-lab{font-size:14px; color:#4D564E;}
  .gb-dl{margin-left:auto; display:flex; flex-direction:column; gap:9px; align-items:flex-start;}
  .gb-dl label{font-size:14.5px; display:flex; gap:8px; align-items:center; cursor:pointer;} .gb-dl input{width:17px; height:17px; accent-color:${HS_DEEP};}
  .gb-book{margin-bottom:22px; padding:0; overflow:hidden; scroll-margin-top:16px;}
  .gb-head{display:flex; justify-content:space-between; gap:12px; align-items:baseline; padding:15px 22px; background:var(--book); color:#fff;}
  .gb-head h3{font-family:'Manrope',sans-serif; font-weight:800; font-size:18.5px; line-height:1.3; margin:0; color:#fff;} .gb-head span{font-size:14.5px; font-weight:700; white-space:nowrap;}
  .gb-row{display:grid; grid-template-columns:minmax(0,1fr) 150px 92px 92px 122px; gap:12px; align-items:center; padding:12px 22px; border-top:1px solid #ECEAE3; font-size:16px; line-height:1.4;}
  .gb-row.th{font-size:13.5px; font-weight:800; color:#4D564E; padding-top:9px; padding-bottom:9px; background:${HS_PALE};}
  .gb-name{font-weight:700;} .gb-sub{display:block; font-weight:400; font-size:14px; color:#4D564E;}
  .gb-row .hx-btn{padding:8px 10px; font-size:14.5px; width:100%;}
  .gb-act{text-align:center;} .gb-again{display:inline-block; padding:5px 10px 0; font-size:14.5px; font-weight:700; color:${HS_DEEP};}
  .gb-sub a{color:${HS_DEEP}; font-weight:700;}
  .gb-blank{color:#5F6B66;} .gb-grade{font-weight:800; color:${HS_DEEP};}
  @media (max-width:760px){ .gb-row{grid-template-columns:minmax(0,1fr) auto; padding:13px 16px;} .gb-row.th,.gb-blank{display:none;} .gb-name{grid-column:1/-1;} .gb-act{grid-column:1/-1;} .gb-row .hx-btn{padding:10px;} .gb-dl{margin-left:0;} .gb-head{padding:14px 16px;} }`;

export default function GradebookPage({ course }) {
  const session = useSession();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [copies, setCopies] = useState(false);
  const [busy, setBusy] = useState("");

  const load = useCallback(() => {
    setError(null);
    examCall("home").then(setData, (e) => { if (!e.notSignedIn) setError(e); });
  }, []);
  const who = session?.id;
  useEffect(() => { setData(null); if (who) load(); }, [who, load]);

  const books = useMemo(() => data && gradebook(course, data), [course, data]);
  useEffect(() => {
    if (books && window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [books]);

  const done = books ? books.flatMap((b) => b.done) : [];
  const total = books ? books.reduce((n, b) => n + b.rows.length, 0) : 0;
  const overall = average(done);

  async function download() {
    setBusy("Making the PDF…");
    try {
      const { gradeReport, savePdf } = await import("./examPdf");
      const every = books.flatMap((b) => b.rows).flatMap((r) => r.tries);
      const full = copies ? await Promise.all(every.map((r) => examCall("result", { p_id: r.id }))) : [];
      savePdf(await gradeReport({ student: session.name, course, books, copies: full }), `Grade report - ${course.name}`);
      setBusy("");
    } catch (e) { setBusy(`The PDF could not be made (${e.message}). Please try again.`); }
  }

  return (
    <ExamShell course={course} backTo={`/high-school/${course.id}/books`} backLabel="← All books" css={CSS}>
      {!session ? <SignInCard /> : error ? <LoadError error={error} retry={load} /> : !books ? <p className="hx-note">Loading the grade book…</p> : (
        <>
          <h2>{session.name}’s grade book</h2>
          <p className="hx-note">These are the real exams. Study first, then take one here. Grades save as soon as you turn it in, and you can retake any exam. Every attempt stays on the record; the highest is the final grade.</p>
          <div className="hx-card gb-top">
            <div><div className="gb-big">{overall === null ? "No grades yet" : `${overall}% · ${letter(overall)}`}</div><div className="gb-lab">Average so far</div></div>
            <div><div className="gb-big">{done.length} of {total}</div><div className="gb-lab">Exams taken</div></div>
            <div className="gb-dl">
              <button className="hx-btn" onClick={download} disabled={!done.length || busy === "Making the PDF…"}>Download grade report (PDF)</button>
              <label><input type="checkbox" checked={copies} onChange={(e) => setCopies(e.target.checked)} />Include a copy of every graded exam and attempt</label>
              {busy && <span className="gb-lab" role="status">{busy}</span>}
            </div>
          </div>
          {books.map(({ book, rows, done: d }) => (
            <section key={book.key} id={book.id} className="hx-card gb-book" style={{ "--book": book.color }}>
              <div className="gb-head"><h3>{book.name}</h3><span>{d.length ? `Average ${average(d)}%` : `${rows.length} exams`}</span></div>
              <div className="gb-row th"><span>Exam</span><span>Date taken</span><span>Score</span><span>Grade</span><span /></div>
              {rows.map((r) => {
                const l = r.best, p = l && percent(l);
                return (
                  <div className="gb-row" key={r.exam}>
                    <span className="gb-name"><Rich text={r.title} />
                      {l?.essay_grade != null && <span className="gb-sub">Essay: {l.essay_grade}%</span>}
                      {r.tries.length > 1 && r.tries.map((t) => <span className="gb-sub" key={t.id}><Link to={`${examPath(course, book, r.exam)}?view=${t.id}`}>Attempt {t.attempt}</Link>: {scoreText(t.score)} / {t.points}, {percent(t)}% · {letter(percent(t))}, {dateText(t.submitted_at)}{t === l ? " (final grade)" : ""}</span>)}
                    </span>
                    {l ? <><span>{dateText(l.submitted_at)}</span><span>{scoreText(l.score)} / {l.points}</span><span className="gb-grade">{p}% · {letter(p)}</span></>
                      : <><span className="gb-blank">Not taken</span><span className="gb-blank">— / {r.points}</span><span className="gb-blank">—</span></>}
                    <span className="gb-act">
                      <Link className={l ? "hx-btn lite" : "hx-btn"} to={examPath(course, book, r.exam) + (l ? `?view=${l.id}` : "")}>{l ? "See exam" : "Take exam"}</Link>
                      {l && <Link className="gb-again" to={`${examPath(course, book, r.exam)}?retake=1`}>Retake</Link>}
                    </span>
                  </div>
                );
              })}
            </section>
          ))}
          <p className="gb-lab">Letter grades: A 90-100, B 80-89, C 70-79, D 60-69, F below 60. The average counts every exam equally and uses the highest attempt. Essay grades are listed separately.</p>
        </>
      )}
    </ExamShell>
  );
}
