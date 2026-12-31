// Practice tests: /sat/tests (the list), /sat/tests/:id (start or continue), /sat/tests/:id/:attempt (score report)
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import Shell from "../math/Shell";
import Run from "./Run";
import Report from "./Report";
import Official from "./Official";
import NotFoundPage from "../../../NotFoundPage";
import { KINDS, SEC, TESTS, TEST, best, fresh, read, total, update, useTests } from "./store";

const css = `.tl-wrap{overflow-x:auto;} .tl-done{width:100%; border-collapse:collapse; margin:14px 0 0;} .tl-done th{text-align:left; font-size:14px; color:#5F5B73;} .tl-done td,.tl-done th{padding:9px 12px 9px 0; border-top:1px solid #E5E2F0; white-space:nowrap;} .tl-done tr:first-child th{border:0;} .tl-done a{color:#3D3470; font-weight:800;} .tl ul{padding-left:22px; margin:12px 0 18px;} .tl li{margin:0 0 7px;}
.tl-kind{display:grid; gap:10px; margin:0 0 18px;} .tl-kind button{text-align:left; font:400 16px/1.45 'Nunito',sans-serif; color:#2B2A33; background:#fff; border:2px solid #D5D0E6; border-radius:14px; padding:13px 17px; cursor:pointer;} .tl-kind button[aria-pressed=true]{border-color:#3D3470; background:#F3F1FB;} .tl-kind b{display:block; font-size:17.5px; color:#2A2350;}`;
const date = (t) => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
const left = (c) => c.view === "break" ? "on the break, Math is next" : `${SEC[c.sec].name}, ${c.view === "between" ? "module 2 is next" : `module ${c.mod}, ${Math.ceil(c.left / 60)} min left`}`;
const KIND = [["full", "Full test", "About 2 hours 25 minutes with the break. Scored out of 1600."], ["rw", "Reading and Writing only", "64 minutes. Scored out of 800."], ["math", "Math only", "70 minutes. Scored out of 800."]];
const bestTotal = (done, id) => Math.max(0, ...done.filter((d) => d.test === id).map((d) => total(d) || 0));

export default function TestsPage() {
  const { id, attempt } = useParams(), s = useTests(), nav = useNavigate(), [run, setRun] = useState(null), [ask] = useSearchParams(), [kind, setKind] = useState(() => (Object.hasOwn(KINDS, ask.get("kind")) ? ask.get("kind") : "full"));
  useEffect(() => { window.scrollTo(0, 0); }, [id, attempt]);
  const done = useCallback((at) => { setRun(null); nav(`/sat/tests/${id}/${at}`, { replace: true }); }, [nav, id]);
  const leave = useCallback(() => { setRun(null); }, []);
  if (!id) return <List s={s} />;
  if (id === "official") return <Official s={s} />;
  if (!Object.hasOwn(TEST, id)) return <NotFoundPage />;
  if (attempt) { const r = s.done.find((d) => d.test === id && String(d.at) === attempt); return r ? <Report key={attempt} r={r} first={!s.done.some((d) => d.test === id && d.at < r.at && ((d.rw && r.rw) || (d.math && r.math)))} /> : <NotFoundPage />; }
  if (run) return <Run key={run.start} start={run} onDone={done} onLeave={leave} />;
  const cur = s.cur && TEST[s.cur.test] ? s.cur : null, mine = cur && cur.test === id;
  const begin = (k) => { const c = fresh(id, k); update((x) => { x.cur = c; }); setRun(c); };
  return (
    <Shell narrow free belt={false} title="Practice test" css={css} backTo="/sat/tests" backLabel="← Practice tests"><section className="sm-card tl"><h2>{TEST[id].name}</h2>
      {mine ? <><p className="sm-lead">You are partway through: {left(cur)}.</p><div className="sm-row" style={{ marginTop: 18 }}><button className="sm-btn" onClick={() => setRun(read().cur)}>Keep going</button><button className="sm-btn lite" onClick={() => { if (window.confirm("Erase the answers from the test you started, and start over?")) begin(cur.kind); }}>Start over</button></div></>
        : <><p className="sm-lead" style={{ marginBottom: "14px !important" }}>What do you want to take?</p><div className="tl-kind" style={{ marginTop: 14 }}>{KIND.map(([k, n, x]) => <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}><b>{n}</b>{x}</button>)}</div>
          <ul><li>Each section has two timed modules. When the clock hits zero, the module is turned in.</li><li>Inside a module you can skip around, mark questions and change answers. You can't go back to a finished module.</li><li>How you do on module 1 decides whether module 2 is the harder or the easier version, like the real test.</li><li>Wrong answers cost nothing, so never leave one blank.</li><li>Answers and your score come at the end.</li></ul>
          <p><b>Get ready:</b> a quiet room, scratch paper and a pencil. Use a computer or tablet.{kind !== "rw" && " The calculator from the real test is built into the Math section."}</p>
          {cur && <p><b>Starting this erases the unfinished {TEST[cur.test].name}.</b></p>}
          <div className="sm-row"><button className="sm-btn" onClick={() => begin(kind)}>Start</button></div></>}
    </section><Attempts done={s.done} id={id} /></Shell>
  );
}
function Attempts({ done, id }) {
  const list = done.filter((d) => d.test === id); if (!list.length) return null;
  const r = best(done, id, "rw"), m = best(done, id, "math");
  return <section className="sm-card"><h3>Scores</h3>{r > 0 && m > 0 && <p style={{ margin: "6px 0 0" }}>Best sections put together: <b>{r + m}</b></p>}<div className="tl-wrap"><table className="tl-done"><thead><tr><th>Date</th><th>Total</th><th>Reading</th><th>Math</th><th></th></tr></thead><tbody>{[...list].reverse().map((d) => <tr key={d.at}><td>{date(d.at)}</td><td><b>{total(d) || ""}</b></td><td>{d.rw?.score}</td><td>{d.math?.score}</td><td><Link to={`/sat/tests/${d.test}/${d.at}`}>Report</Link></td></tr>)}</tbody></table></div></section>;
}
function List({ s }) {
  return (
    <Shell narrow free belt={false} title="Practice tests" css={css} backTo="/sat" backLabel="← SAT Hub"><section className="sm-card"><h2>Play a full game</h2><p className="sm-lead">Real timing, a break in the middle, a module 2 that adjusts to you, and an estimated score out of 1600. Play one, watch the film (that's every question you missed), then play the next. By the real thing, you'll have been here before.</p></section>
      <section className="sm-card" style={{ background: "#FFF6E0", border: "1.5px solid #E8C27A" }}><div className="sm-row" style={{ justifyContent: "space-between", flexWrap: "nowrap" }}><div><h3>Official Bluebook tests</h3><p style={{ margin: "4px 0 0" }}>{s.off?.length ? `Latest score: ${s.off.at(-1).rw + s.off.at(-1).math}` : "Made by the College Board, free, and the best measure there is."}</p></div><Link className="sm-btn" style={{ flexShrink: 0 }} to="/sat/tests/official">{s.off?.length ? "Scores" : "How to take one"}</Link></div></section>
      {TESTS.map((t) => { const cur = s.cur && s.cur.test === t.id ? s.cur : null, b = bestTotal(s.done, t.id), r = best(s.done, t.id, "rw"), m = best(s.done, t.id, "math"), any = r || m; return (
        <section key={t.id} className="sm-card"><div className="sm-row" style={{ justifyContent: "space-between", flexWrap: "nowrap" }}><div><h3>{t.name}</h3><p style={{ margin: "4px 0 0" }}>{cur ? `In progress: ${left(cur)}` : b ? `Best score: ${b}` : any ? [r && `Reading ${r}`, m && `Math ${m}`].filter(Boolean).join(", ") : "98 questions, 1600 points"}</p></div><Link className={any && !cur ? "sm-btn lite" : "sm-btn"} style={{ flexShrink: 0 }} to={`/sat/tests/${t.id}`}>{cur ? "Continue" : any ? "Scores and retake" : "Take the test"}</Link></div></section>); })}
    </Shell>
  );
}
