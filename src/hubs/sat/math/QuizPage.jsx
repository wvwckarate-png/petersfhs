// Every kind of quiz in the math course: practice, mastery check, placement test, mixed review, area test, redo misses.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Shell, { openDesmos } from "./Shell";
import Rich from "./Rich";
import Fig from "./Fig";
import { AREAS, TYPES, TYPE, make, newSeed } from "./types";
import { gridOk } from "./lib";
import { read, record, recordArea, recordCheck, recordDiag, statusOf } from "./store";

const L = "ABCD", PACE = 95; // the real test: 70 minutes for 44 questions, about 95 seconds each
const mix = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
const byLevel = (t, lv) => TYPE[t].T.map((x, k) => [x[0], k]).filter(([l]) => lv.includes(l)).map(([, k]) => k);
const one = (t, lv) => { const ks = byLevel(t, lv); const all = ks.length ? ks : TYPE[t].T.map((_, k) => k); return make(t, all[Math.floor(Math.random() * all.length)], newSeed()); };

function build(mode, id) {
  if (mode === "practice") { // easy to hard; every pattern comes up before any repeats
    const ks = TYPE[id].T.map((_, k) => k), extra = mix(ks).slice(0, 10 - ks.length), all = [...ks, ...extra];
    return all.sort((a, b) => TYPE[id].T[a][0] - TYPE[id].T[b][0]).map((k) => make(id, k, newSeed()));
  }
  if (mode === "check") { // 5 different patterns; when there are 6, an easy one is left out
    const ks = TYPE[id].T.map((_, k) => k), drop = ks.length > 5 ? mix(byLevel(id, [1]))[0] : -1;
    return mix(ks.filter((k) => k !== drop)).slice(0, 5).map((k) => make(id, k, newSeed()));
  }
  if (mode === "diagnostic") return AREAS.find((a) => a.id === id).types.map((t) => one(t.id, [2]));
  if (mode === "area") { const ts = AREAS.find((a) => a.id === id).types.map((t) => t.id); return mix([...ts, ...mix(ts), ...mix(ts)].slice(0, 15)).map((t) => one(t, [2, 3])); }
  if (mode === "misses") return read().miss.slice(0, 10).filter(([t, k]) => TYPE[t] && TYPE[t].T[k]).map(([t, k, seed]) => make(t, k, seed));
  // Mixed review: types already started, with the ones not seen for the longest time first.
  const s = read(), started = TYPES.filter((t) => statusOf(s, t.id) !== "new").sort((a, b) => (s.t[a.id].at || 0) - (s.t[b.id].at || 0)).map((t) => t.id);
  const pool = started.length >= 4 ? [...started.slice(0, 7), ...mix(started.slice(7))] : mix([...started, ...TYPES.map((t) => t.id)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 10));
  const ten = []; for (let i = 0; ten.length < 10; i++) ten.push(pool[i % pool.length]);
  return mix(ten).map((t) => one(t, [1, 2, 3]));
}

const css = `
.qz-bar{display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px 16px; margin:0 0 14px;} .qz-bar h2{font-size:21px !important;}
.qz-time{font-family:'IBM Plex Mono',monospace; font-weight:500; font-size:19px; color:#2A2350; background:#fff; border:1px solid #D9D5EA; border-radius:10px; padding:6px 13px; min-width:78px; text-align:center;} .qz-time.low{background:#FCE6DA; border-color:#EDB797; color:#8A3B12;}
.qz-tool{font:800 14.5px 'Nunito',sans-serif; background:#fff; color:#3D3470; border:1px solid #CFC9E8; border-radius:100px; padding:9px 15px; cursor:pointer;} .qz-tool:hover,.qz-tool[aria-expanded=true]{background:#EFEDFA;}
.qz-num{display:inline-grid; place-items:center; min-width:34px; height:34px; border-radius:8px; background:#2A2350; color:#fff; font-weight:800; margin:0 0 14px;}
.qz-stem{font-size:18.5px; margin:0 0 18px !important; line-height:1.65;}
.qz-ch{display:flex; align-items:center; gap:14px; width:100%; text-align:left; font:400 17.5px/1.5 'Nunito',sans-serif; color:#2B2A33; background:#fff; border:1.5px solid #CFCADF; border-radius:12px; padding:12px 15px; min-height:54px; margin:0 0 10px; cursor:pointer;} .qz-ch:hover:not(:disabled){border-color:#6F62B5;} .qz-ch:disabled{cursor:default; color:#2B2A33;}
.qz-ch i{flex-shrink:0; width:30px; height:30px; border:1.5px solid #8D87A8; border-radius:50%; display:grid; place-items:center; font-style:normal; font-weight:800; font-size:15px;} .qz-ch.on{border-color:#3D3470; background:#F3F1FB;} .qz-ch.on i{background:#3D3470; border-color:#3D3470; color:#fff;}
.qz-ch.good{border-color:#3E9A5C; background:#EAF6ED;} .qz-ch.good i{background:#2F7D49; border-color:#2F7D49; color:#fff;} .qz-ch.bad{border-color:#C8603A; background:#FDF0E9;} .qz-ch.bad i{background:#B3431B; border-color:#B3431B; color:#fff;}
.qz-grid{font:500 21px 'IBM Plex Mono',monospace; width:190px; padding:11px 14px; border:1.5px solid #8D87A8; border-radius:10px; color:#2A2350; background:#fff;} .qz-hint{font-size:15px; color:#5F5B73; margin:8px 0 0 !important;}
.qz-fb{border-radius:14px; padding:16px 19px; margin:16px 0 0;} .qz-fb.y{background:#EAF6ED;} .qz-fb.n{background:#FDF0E9;} .qz-fb h3{margin:0 0 8px; font-size:18px;} .qz-fb ol{margin:0; padding-left:22px;} .qz-fb li{margin:0 0 7px;}
.qz-nav{display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; margin:22px 0 0;}
.qz-dots{display:flex; flex-wrap:wrap; gap:6px; margin:0 0 16px;} .qz-dots button{width:34px; height:34px; border-radius:8px; border:1.5px dashed #A9A3C4; background:#fff; font:800 14px 'Nunito',sans-serif; color:#3D3470; cursor:pointer;} .qz-dots button.did{border-style:solid; background:#E0DCF5;} .qz-dots button.now{border:2.5px solid #2A2350;} .qz-dots button.y{background:#CFEBD7; border:1.5px solid #3E9A5C;} .qz-dots button.n{background:#F9D9C8; border:1.5px solid #C8603A;}
.qz-ref{display:grid; grid-template-columns:repeat(auto-fit,minmax(215px,1fr)); gap:6px 24px; margin:0 0 16px; padding:16px 20px;} .qz-ref p{margin:0; font-size:16px;}
.qz-score{font-family:'Manrope',sans-serif; font-weight:800; font-size:40px; color:#2A2350; line-height:1.15;}
.qz-rev{padding:0;} .qz-rev summary{cursor:pointer; padding:15px 20px; display:flex; gap:12px; align-items:center; font-weight:700; list-style:none;} .qz-rev summary::-webkit-details-marker{display:none;} .qz-rev summary::after{content:"Show"; margin-left:auto; color:#3D3470; font-weight:800; font-size:15px;} .qz-rev[open] summary::after{content:"Hide";} .qz-rev .in{padding:0 20px 18px;} .qz-tag{flex-shrink:0; font-size:14px; font-weight:800; border-radius:100px; padding:3px 12px;}`;

const REF = [["Circle", R2`A = \pi r^2,\ \ C = 2\pi r`], ["Rectangle", "A = lw"], ["Triangle", R2`A = \frac{1}{2}bh`], ["Right triangle", "a^2 + b^2 = c^2"], ["30-60-90", R2`x,\ x\sqrt{3},\ 2x`], ["45-45-90", R2`s,\ s,\ s\sqrt{2}`], ["Box", "V = lwh"], ["Cylinder", R2`V = \pi r^2 h`], ["Sphere", R2`V = \frac{4}{3}\pi r^3`], ["Cone", R2`V = \frac{1}{3}\pi r^2 h`], ["Pyramid", R2`V = \frac{1}{3}lwh`], ["Circle in degrees", R2`360^\circ`], ["Circle in radians", R2`2\pi`], ["Triangle angles", R2`180^\circ`]];
function R2(s) { return String.raw(s); }

const isRight = (q, a) => (q.ch ? a === q.ans : a !== undefined && gridOk(a, q.grid));
const answered = (a) => a !== undefined && a !== "";

function Answer({ q, value, onChange, locked, onEnter }) {
  if (q.ch) return <div role="group" aria-label="Answer choices">{q.ch.map((c, i) => {
    const cls = locked ? (i === q.ans ? " good" : i === value ? " bad" : "") : i === value ? " on" : "";
    return <button key={i} className={"qz-ch" + cls} disabled={locked} aria-pressed={i === value} onClick={() => onChange(i)}><i>{L[i]}</i><span><Rich>{c}</Rich></span></button>;
  })}</div>;
  return <div><label style={{ display: "block", fontWeight: 800, marginBottom: 6 }} htmlFor="qz-grid">Your answer</label>
    <input id="qz-grid" className="qz-grid" value={value ?? ""} disabled={locked} maxLength={7} autoComplete="off" autoCapitalize="off" spellCheck="false" onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && answered(value)) onEnter?.(); }} />
    <p className="qz-hint">Type a number, a decimal like 2.5, or a fraction like 7/3. No spaces, units or symbols.</p></div>;
}
function Explain({ q }) { return <ol>{q.ex.map((e, i) => <li key={i}><Rich>{e}</Rich></li>)}</ol>; }

const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const INFO = {
  practice: { live: true, title: (id) => `Practice: ${TYPE[id].name}` }, mixed: { live: true, title: () => "Mixed review" }, misses: { live: true, title: () => "Redo my misses" },
  check: { timed: true, title: (id) => `Mastery check: ${TYPE[id].name}`, intro: ["5 new questions.", "7 minutes 55 seconds, the same pace as the real test.", "You need all 5. If you miss one, you can try again as often as you like, and the questions change every time."] },
  area: { timed: true, title: (id) => `Area test: ${AREAS.find((a) => a.id === id).name}`, intro: ["15 questions from all over this area.", "23 minutes 45 seconds, the same pace as the real test.", "Nobody tells you which type each question is. Missing a type you mastered sends it back for a refresh."] },
  diagnostic: { unsure: true, title: (id) => `Placement test: ${AREAS.find((a) => a.id === id).name}`, intro: ["One question for each type in this area, with no time limit.", "Get one right and that type is marked “Ready for the check”, so you can skip its lesson.", "**Don't guess.** If you don't know how to do one, press “I don't know this yet”. A lucky guess would hide something you need to learn."] },
};

export default function QuizPage({ mode, id }) {
  const info = INFO[mode], [round, setRound] = useState(0);
  const [begun, setBegun] = useState(!info.intro);
  const qs = useMemo(() => build(mode, id), [mode, id, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const back = mode === "practice" || mode === "check" ? { backTo: `/sat/math/${id}`, backLabel: "← Lesson" } : {};
  if (!qs.length) return <Shell narrow css={css}><section className="sm-card"><h2>Nothing to redo</h2><p className="sm-lead">Questions you get wrong are saved here, and they leave when you get them right.</p><p style={{ marginTop: 16 }}><Link className="sm-btn" to="/sat/math">Back to the math map</Link></p></section></Shell>;
  return (
    <Shell narrow css={css} {...back}>
      {!begun ? <section className="sm-card"><h2>{info.title(id)}</h2><ul style={{ margin: "14px 0 20px", paddingLeft: 24 }}>{info.intro.map((x, i) => <li key={i} style={{ marginBottom: 7 }}><Rich>{mode === "diagnostic" && i === 0 ? `${qs.length} questions: one for each type in this area, with no time limit.` : x}</Rich></li>)}</ul>
        <p>Have scratch paper and Desmos ready.</p><div className="sm-row"><button className="sm-btn" onClick={() => setBegun(true)}>Start</button><button className="sm-btn lite" onClick={openDesmos}>Open Desmos</button></div></section>
        : <Run key={round} mode={mode} id={id} qs={qs} info={info} again={() => { setRound(round + 1); setBegun(!info.intro); window.scrollTo(0, 0); }} />}
    </Shell>
  );
}

function Run({ mode, id, qs, info, again }) {
  const [i, setI] = useState(0), [ans, setAns] = useState({}), [locked, setLocked] = useState({}), [done, setDone] = useState(false), [ref, setRef] = useState(false), [ask, setAsk] = useState(false);
  const total = info.timed ? qs.length * PACE : 0, [end] = useState(() => Date.now() + total * 1000), [left, setLeft] = useState(total), [late, setLate] = useState(false);
  const q = qs[i], saved = useRef(false), top = useRef(null), a = ans[i];

  const finish = useCallback(() => {
    if (saved.current) return; saved.current = true;
    const score = qs.filter((x, j) => isRight(x, ans[j])).length;
    if (!info.live) qs.forEach((x, j) => record(x, isRight(x, ans[j]), mode));
    if (mode === "check") recordCheck(id, score, qs.length);
    if (mode === "area") recordArea(id, score, qs.length);
    if (mode === "diagnostic") recordDiag(id, score, qs.length);
    setDone(true); window.scrollTo(0, 0);
  }, [ans, qs, info, mode, id]);

  useEffect(() => {
    if (!info.timed || done) return undefined;
    const tick = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(s); if (!s) { setLate(true); finish(); } };
    const h = setInterval(tick, 500); return () => clearInterval(h);
  }, [info, end, done, finish]);

  const go = (j) => { setI(j); setAsk(false); if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView(); };
  const lock = () => { if (locked[i]) return; record(q, isRight(q, a), mode); setLocked({ ...locked, [i]: true }); };
  const last = i === qs.length - 1, open = qs.filter((_, j) => !answered(ans[j])).length;
  const turnIn = () => { if (open && !ask) setAsk(true); else finish(); };

  if (done) return <Results {...{ mode, id, qs, ans, late, again }} />;
  const right = locked[i] && isRight(q, a);
  return (
    <div ref={top}>
      <div className="qz-bar"><h2>{info.title(id)}</h2><div className="sm-row">{info.timed && <span className={left <= 60 ? "qz-time low" : "qz-time"} role="timer" aria-label={`${mmss(left)} left`}>{mmss(left)}</span>}
        <button className="qz-tool" onClick={openDesmos}>Desmos</button><button className="qz-tool" aria-expanded={ref} onClick={() => setRef(!ref)}>Reference sheet</button></div></div>
      {ref && <div className="sm-card qz-ref">{REF.map(([n, f]) => <p key={n}><b>{n}:</b> <Rich>{`~${f}~`}</Rich></p>)}</div>}
      <div className="qz-dots">{qs.map((x, j) => { const l = locked[j], c = l ? (isRight(x, ans[j]) ? "y" : "n") : answered(ans[j]) ? "did" : ""; const free = !info.live || j <= Object.keys(locked).length; return <button key={j} className={`${c}${j === i ? " now" : ""}`} disabled={!free} aria-label={`Question ${j + 1}${l ? (c === "y" ? ", right" : ", missed") : c ? ", answered" : ""}`} aria-current={j === i} onClick={() => go(j)}>{j + 1}</button>; })}</div>
      <section className="sm-card"><span className="qz-num">{i + 1}</span><Fig fig={q.fig} /><p className="qz-stem"><Rich>{q.q}</Rich></p>
        <Answer key={i} q={q} value={a} locked={!!locked[i]} onChange={(v) => setAns({ ...ans, [i]: v })} onEnter={info.live ? lock : () => !last && go(i + 1)} />
        {info.unsure && <button className="qz-tool" style={{ marginTop: 6 }} onClick={() => { const n = { ...ans }; delete n[i]; setAns(n); if (!last) go(i + 1); else setAsk(true); }}>I don't know this yet</button>}
        {locked[i] && <div className={`qz-fb ${right ? "y" : "n"}`} role="status"><h3>{right ? "Right" : <>Not this time. The answer is <Rich>{q.ch ? `${L[q.ans]}` : q.show}</Rich>.</>}</h3><Explain q={q} />{mode !== "practice" && <p style={{ margin: "10px 0 0" }}>This type: <Link to={`/sat/math/${q.type}`} style={{ color: "#3D3470", fontWeight: 800 }}>{TYPE[q.type].name}</Link></p>}</div>}
        {ask && <div className="qz-fb n" role="alert"><b>{open === 1 ? "1 question is" : `${open} questions are`} still blank.</b> {info.unsure ? "Blank ones count as “I don't know this yet”." : "Blank ones count as wrong. On the real test there is no penalty for guessing, so put something down."}</div>}
        <div className="qz-nav">{i > 0 ? <button className="sm-btn lite" onClick={() => go(i - 1)}>Back</button> : <span />}
          {info.live ? !locked[i] ? <button className="sm-btn" disabled={!answered(a)} onClick={lock}>Check answer</button> : last ? <button className="sm-btn" onClick={finish}>See results</button> : <button className="sm-btn" onClick={() => go(i + 1)}>Next question</button>
            : <div className="sm-row">{!last && <button className="sm-btn" onClick={() => go(i + 1)}>Next</button>}{(last || !open || ask) && <button className="sm-btn gold" onClick={turnIn}>{ask && open ? "Finish anyway" : "Finish"}</button>}</div>}</div>
      </section>
    </div>
  );
}

function Results({ mode, id, qs, ans, late, again }) {
  const score = qs.filter((x, j) => isRight(x, ans[j])).length, all = score === qs.length;
  const head = { practice: all ? "All 10. Take the mastery check." : score >= 8 ? "Close. Read the ones you missed, then try the mastery check." : "Read through the ones you missed, then practice again.",
    check: all ? "Mastered. This type is green on your map." : late ? "Time ran out. You need all 5 inside the time." : `${score} of 5. You need all 5, so look at what went wrong and try again.`,
    diagnostic: `${score} ${score === 1 ? "type is" : "types are"} ready for the mastery check. ${qs.length - score ? `${qs.length - score} to learn.` : ""}`, area: all ? "Perfect." : "The types you missed are listed below.", mixed: all ? "All 10 right." : "Look at the ones you missed. They are also saved in “Redo my misses”.", misses: all ? "All cleared." : "The ones you missed again stay on the list." }[mode];
  const nextArea = AREAS[AREAS.findIndex((a) => a.id === id) + 1], i = TYPES.findIndex((t) => t.id === id), next = TYPES[i + 1];
  return (
    <div>
      <section className="sm-card" role="status"><div className="qz-score">{score} of {qs.length}</div><p className="sm-lead" style={{ marginBottom: "18px !important" }}>{head}</p>
        <div className="sm-row" style={{ marginTop: 16 }}>
          {mode === "practice" && <Link className={score >= 8 ? "sm-btn" : "sm-btn lite"} to={`/sat/math/${id}/check`}>Mastery check</Link>}
          {mode === "check" && all && next && <Link className="sm-btn" to={`/sat/math/${next.id}`}>Next type: {next.name}</Link>}
          {mode === "diagnostic" && nextArea && <Link className="sm-btn" to={`/sat/math/placement/${nextArea.id}`}>Next part: {nextArea.name}</Link>}
          {(mode !== "diagnostic" && !(mode === "misses" && !read().miss.length) && !(mode === "check" && all)) && <button className={mode === "practice" && score >= 8 ? "sm-btn lite" : "sm-btn"} onClick={again}>{mode === "check" ? "Try again with new questions" : mode === "misses" ? "Keep going" : "Do another set"}</button>}
          <Link className="sm-btn lite" to="/sat/math">Math map</Link></div></section>
      <h3 style={{ margin: "26px 0 12px" }}>Your answers</h3>
      {qs.map((q, j) => { const r = isRight(q, ans[j]), a = ans[j]; return (
        <details key={j} className="sm-card qz-rev" open={!r && qs.length <= 5}><summary><span className="qz-tag" style={r ? { background: "#DDF1E2", color: "#1D6237" } : { background: "#FCE6DA", color: "#8A3B12" }}>{r ? "Right" : "Missed"}</span><span>{j + 1}. {TYPE[q.type].name}</span></summary>
          <div className="in"><Fig fig={q.fig} /><p className="qz-stem"><Rich>{q.q}</Rich></p>
            {q.ch ? <Answer q={q} value={a} locked /> : <p>You typed <b>{answered(a) ? a : "nothing"}</b>. The answer is <b><Rich>{q.show}</Rich></b>.</p>}{q.ch && !answered(a) && <p>You left this one blank.</p>}
            <div className={`qz-fb ${r ? "y" : "n"}`}><Explain q={q} /></div>{mode !== "practice" && mode !== "check" && <p style={{ margin: "12px 0 0" }}><Link to={`/sat/math/${q.type}`} style={{ color: "#3D3470", fontWeight: 800 }}>Open the lesson: {TYPE[q.type].name}</Link></p>}</div></details>); })}
    </div>
  );
}
