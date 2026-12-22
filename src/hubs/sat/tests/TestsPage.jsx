// Practice tests: /sat/tests (the list), /sat/tests/:id (start or continue), /sat/tests/:id/:attempt (score report)
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Shell, { openDesmos } from "../math/Shell";
import Run from "./Run";
import Report from "./Report";
import NotFoundPage from "../../../NotFoundPage";
import { TESTS, TEST, fresh, read, update, useTests } from "./store";

const css = `.tl-done{width:100%; border-collapse:collapse; margin:14px 0 0;} .tl-done th{text-align:left; font-size:14px; color:#5F5B73;} .tl-done td,.tl-done th{padding:9px 12px 9px 0; border-top:1px solid #E5E2F0;} .tl-done tr:first-child th{border:0;} .tl-done a{color:#3D3470; font-weight:800;} .tl ul{padding-left:22px; margin:12px 0 18px;} .tl li{margin:0 0 7px;}`;
const date = (t) => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
const left = (c) => (c.view === "between" ? "module 2 is next" : `module ${c.mod}, ${Math.ceil(c.left / 60)} min left`);

export default function TestsPage() {
  const { id, attempt } = useParams(), s = useTests(), nav = useNavigate(), [run, setRun] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, [id, attempt]);
  const done = useCallback((at) => { setRun(null); nav(`/sat/tests/${id}/${at}`, { replace: true }); }, [nav, id]);
  const leave = useCallback(() => { setRun(null); }, []);
  if (!id) return <List s={s} />;
  if (!Object.hasOwn(TEST, id)) return <NotFoundPage />;
  if (attempt) { const r = s.done.find((d) => d.test === id && String(d.at) === attempt); return r ? <Report r={r} first={s.done.find((d) => d.test === id) === r} /> : <NotFoundPage />; }
  if (run) return <Run key={run.start} start={run} onDone={done} onLeave={leave} />;
  const cur = s.cur && TEST[s.cur.test] ? s.cur : null, mine = cur && cur.test === id;
  const begin = () => { const c = fresh(id); update((x) => { x.cur = c; }); setRun(c); };
  return (
    <Shell narrow title="Practice test" css={css} backTo="/sat/tests" backLabel="← Practice tests"><section className="sm-card tl"><h2>{TEST[id].name}: Math</h2>
      {mine ? <><p className="sm-lead">You are partway through: {left(cur)}.</p><div className="sm-row" style={{ marginTop: 18 }}><button className="sm-btn" onClick={() => setRun(read().cur)}>Keep going</button><button className="sm-btn lite" onClick={() => { if (window.confirm("Erase the answers from the test you started, and start over?")) begin(); }}>Start over</button></div></>
        : <><ul><li><b>Two modules, 22 questions and 35 minutes each.</b> When the clock hits zero, the module is turned in.</li><li>Inside a module you can skip around, mark questions and change answers. You can't go back to a module after you finish it.</li><li>How you do on module 1 decides whether module 2 is the harder or the easier version, like the real test.</li><li>Wrong answers cost nothing, so never leave one blank.</li><li>Answers and your score come at the end.</li></ul>
          <p><b>Get ready:</b> scratch paper, pencil, a quiet room and about 75 minutes. Use a computer or tablet, and open the calculator now so you can place it beside the test.</p>
          {cur && <p><b>Starting this erases the unfinished {TEST[cur.test].name}.</b></p>}
          <div className="sm-row"><button className="sm-btn" onClick={begin}>Start module 1</button><button className="sm-btn lite" onClick={openDesmos}>Open the calculator</button></div></>}
    </section><Attempts list={s.done.filter((d) => d.test === id)} /></Shell>
  );
}
function Attempts({ list }) {
  if (!list.length) return null;
  return <section className="sm-card"><h3>Scores</h3><table className="tl-done"><thead><tr><th>Date</th><th>Math</th><th>Right</th><th></th></tr></thead><tbody>{[...list].reverse().map((d) => <tr key={d.at}><td>{date(d.at)}</td><td><b>{d.score}</b></td><td>{d.m1 + d.m2} of 44</td><td><Link to={`/sat/tests/${d.test}/${d.at}`}>Report</Link></td></tr>)}</tbody></table></section>;
}
function List({ s }) {
  return (
    <Shell narrow title="Practice tests" css={css} backTo="/sat" backLabel="← SAT Hub"><section className="sm-card"><h2>Practice like it's test day</h2><p className="sm-lead">Real timing, a module 2 that adjusts to you, and an estimated score at the end. The Math section is ready now. Reading and Writing will be added next.</p></section>
      {TESTS.map((t) => { const d = s.done.filter((x) => x.test === t.id), cur = s.cur && s.cur.test === t.id ? s.cur : null, best = d.length ? Math.max(...d.map((x) => x.score)) : 0; return (
        <section key={t.id} className="sm-card"><div className="sm-row" style={{ justifyContent: "space-between" }}><div><h3>{t.name}</h3><p style={{ margin: "4px 0 0" }}>{cur ? `In progress: ${left(cur)}` : best ? `Best Math score: ${best}` : "Math: 44 questions, 70 minutes"}</p></div><Link className="sm-btn" to={`/sat/tests/${t.id}`}>{cur ? "Continue" : best ? "Scores and retake" : "Take the test"}</Link></div></section>); })}
    </Shell>
  );
}
