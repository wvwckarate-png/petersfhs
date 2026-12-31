// The test itself, laid out like the real testing app: full screen, one question at a time, no answers shown until the end.
import { useCallback, useEffect, useRef, useState } from "react";
import { CSS as COURSE } from "../math/Shell";
import CalcDock, { openDesmos } from "../math/CalcDock";
import Rich from "../math/Rich";
import Fig from "../math/Fig";
import Reference from "../math/Reference";
import Passage, { PCSS, Text } from "../rw/Passage";
import { TEST, SEC, KINDS, moduleQs, answered, count, isRight, scaled, update, read } from "./store";
import { recordTest } from "../math/store";
import { recordTest as recordReading } from "../rw/store";
import { pull } from "../review/store";

const L = "ABCD";
export const STEM = `
.tq p{margin:0 0 14px; font-size:18.5px; line-height:1.65;} .tq p.eq{text-align:center;}
`;
/** Question text: each line is a paragraph; a line that is only math is centered. */
export const Stem = ({ q }) => <div className="tq"><Fig fig={q.fig} />{q.q.split("\n").map((l, i) => <p key={i} className={/^~[^~]+~$/.test(l) ? "eq" : ""}><Rich>{l}</Rich></p>)}</div>;

const css = PCSS + `
.tr-in.split.read .tr-side{font-size:18px;}
.tr{container-type:normal; position:fixed; inset:0; z-index:900; display:flex; flex-direction:column; min-height:0; padding:0; background:#fff;}
.tr-top,.tr-foot{display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 22px; background:#EEF0F8; flex-shrink:0;} .tr-top{border-bottom:2px dashed #2A2350;} .tr-foot{border-top:2px dashed #2A2350; padding-bottom:max(10px,env(safe-area-inset-bottom));}
.tr-top>*,.tr-foot>*{flex:1 1 0;} .tr-top>.mid,.tr-foot>.mid{flex:0 0 auto; text-align:center;} .tr-end{display:flex; justify-content:flex-end; gap:8px;}
.tr h1{font-size:17px;} .tr-time{font:700 23px 'IBM Plex Mono',monospace; color:#2A2350; line-height:1.2;} .tr-time.low{color:#A32A10;}
.tr-link{font:700 14px 'Nunito',sans-serif; color:#2A2350; background:none; border:0; cursor:pointer; padding:8px; min-height:40px; border-radius:8px;} .tr-link:hover{background:#DFE2F1;} .tr-link.box{border:1px solid #2A2350; border-radius:100px; padding:4px 13px; min-height:30px;}
.tr-body{flex:1; overflow-y:auto; -webkit-overflow-scrolling:touch;} .tr-in{max-width:760px; margin:0 auto; padding:26px 22px 40px;} .tr-in.split{max-width:1180px; display:grid; grid-template-columns:1fr 1fr; gap:44px;}
.tr-side{border-right:3px solid #DDDDE8; padding-right:40px; font-size:16px;} .tr-side li{margin:0 0 8px;} .tr-side table{border-collapse:collapse; margin:12px 0;} .tr-side td,.tr-side th{border:1px solid #9A97AE; padding:6px 12px; text-align:left; font-size:15px;}
.tr-qbar{display:flex; align-items:center; gap:14px; background:#EFEFF5; border-bottom:2px dashed #8D8AA3; margin:0 0 18px; padding-right:10px;} .tr-n{background:#1E1A33; color:#fff; font-weight:800; min-width:36px; height:38px; display:grid; place-items:center;}
.tr-mark{font:600 15px 'Nunito',sans-serif; background:none; border:0; color:#2B2A33; cursor:pointer; display:flex; align-items:center; gap:7px; min-height:38px;} .tr-abc{margin-left:auto; font:800 13px 'Nunito',sans-serif; border:1.5px solid #3D3470; color:#3D3470; background:#fff; border-radius:6px; padding:4px 8px; min-height:30px; cursor:pointer; text-decoration:line-through;} .tr-abc[aria-pressed=true]{background:#3D3470; color:#fff;}
.tr-row{display:flex; align-items:center; gap:10px; margin:0 0 12px;} .tr-ch{position:relative; flex:1; min-width:0; display:flex; align-items:center; gap:14px; text-align:left; font:400 17.5px/1.5 'Nunito',sans-serif; color:#2B2A33; background:#fff; border:1.5px solid #6D6987; border-radius:10px; padding:10px 14px; min-height:54px; cursor:pointer;} .tr-ch i{flex-shrink:0; width:28px; height:28px; border:1.5px solid #4B4763; border-radius:50%; display:grid; place-items:center; font-style:normal; font-weight:800; font-size:14.5px;}
.tr-ch.on{border:3px solid #3450C4; padding:8.5px 12.5px;} .tr-ch.on i{background:#3450C4; border-color:#3450C4; color:#fff;} .tr-ch.out>*{opacity:.42;} .tr-ch.out::after{content:""; position:absolute; left:-6px; right:-6px; top:50%; border-top:2px solid #2B2A33;}
.tr-x{flex-shrink:0; width:44px; height:44px; font:800 14px 'Nunito',sans-serif; background:none; border:0; color:#2B2A33; cursor:pointer; text-decoration:line-through;} .tr-x.undo{text-decoration:underline;}
.tr-grid{font:500 21px 'IBM Plex Mono',monospace; width:150px; padding:11px 14px; border:1.5px solid #4B4763; border-radius:8px; color:#1E1A33; background:#fff;}
.tr-pop{position:absolute; bottom:70px; left:50%; transform:translateX(-50%); width:min(500px,calc(100vw - 24px)); max-height:calc(100dvh - 160px); overflow-y:auto; background:#fff; border-radius:12px; box-shadow:0 8px 40px rgba(20,16,50,.32); padding:18px 20px; z-index:3;}
.tr-map{display:grid; grid-template-columns:repeat(auto-fill,minmax(40px,1fr)); gap:16px 10px; margin:16px 0 14px;} .tr-map button{position:relative; height:38px; border:1.5px dashed #4B4763; background:#fff; color:#3450C4; font:800 16px 'Nunito',sans-serif; cursor:pointer;} .tr-map .did{background:#3450C4; border-style:solid; border-color:#3450C4; color:#fff;} .tr-map .now{outline:3px solid #1E1A33; outline-offset:2px;} .tr-map .flag::after{content:""; position:absolute; top:-7px; right:-5px; width:12px; height:17px; background:#C2280C; clip-path:polygon(0 0,100% 0,100% 100%,50% 70%,0 100%);}
.tr-key{display:flex; flex-wrap:wrap; gap:6px 18px; font-size:14.5px; border-top:1px solid #CFCCDD; padding-top:10px;}
.tr-pill{font:800 15px 'Nunito',sans-serif; background:#1E1A33; color:#fff; border:0; border-radius:8px; padding:10px 15px; min-height:44px; cursor:pointer;}
.tr-go{font:800 15.5px 'Nunito',sans-serif; background:#3450C4; color:#fff; border:0; border-radius:100px; padding:11px 24px; min-height:44px; cursor:pointer;} .tr-go:hover{background:#263EA0;}
.tr-ref{position:absolute; top:78px; right:16px; width:min(560px,calc(100vw - 24px)); max-height:calc(100dvh - 170px); overflow:auto; background:#fff; border:1px solid #8D8AA3; border-radius:12px; box-shadow:0 8px 40px rgba(20,16,50,.28); z-index:3; padding:14px 18px;}
.tr-note{position:absolute; top:84px; left:50%; transform:translateX(-50%); background:#1E1A33; color:#fff; font-weight:700; border-radius:10px; padding:10px 18px; z-index:4;}
.tr-shade{position:absolute; inset:0; background:rgba(20,16,50,.45); display:grid; place-items:center; z-index:5; padding:16px;} .tr-shade>div{background:#fff; border-radius:16px; padding:24px 26px; max-width:460px;}
@media (max-width:760px){ .tr-top,.tr-foot{padding-left:12px; padding-right:12px;} .tr h1{font-size:14px !important;} .tr-link{font-size:13px; padding:6px;} .tr-in{padding:18px 14px 30px;} .tr-in.split{display:flex; flex-direction:column-reverse; gap:26px;} .tr-side{border:0; border-top:3px solid #DDDDE8; padding:18px 0 0;} .tr-in.split.read{flex-direction:column; gap:4px;} .tr-in.split.read .tr-side{border:0; padding:0;} .tr-foot .who{display:none;} .tr-foot>.mid{flex:1 1 auto; text-align:left;} .tr-go{padding:11px 18px;} .tr-time{font-size:20px;} }
`;
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const Flag = ({ on }) => <svg width="15" height="19" viewBox="0 0 15 19" aria-hidden="true"><path d="M1.5 1.5h12v15.5l-6-4.6-6 4.6z" fill={on ? "#C2280C" : "none"} stroke={on ? "#C2280C" : "#2B2A33"} strokeWidth="1.6" strokeLinejoin="round" /></svg>;

function Break({ end, onGo, onLeave }) {
  const [now, setNow] = useState(Date.now); useEffect(() => { const h = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(h); }, []);
  const s = Math.max(0, Math.round((end - now) / 1000));
  return <><h2 style={{ fontSize: 27 }}>Break time</h2><p className="sm-lead" style={{ margin: "8px auto 12px !important" }}>Reading and Writing is done and saved. Get up, have some water and a snack. Math is next: 44 questions in two modules.</p>
    <div className="tr-time" style={{ fontSize: 50, margin: "0 0 14px" }}>{mmss(s)}</div><p>{s ? "On the real test the break is 10 minutes." : "The 10 minutes are up."} Have scratch paper ready.</p>
    <div className="sm-row" style={{ justifyContent: "center" }}><button className="tr-go" onClick={onGo}>Start Math</button><button className="sm-btn lite" onClick={onLeave}>Save and leave</button></div></>;
}

export default function Run({ start, onDone, onLeave }) {
  const [c, setC] = useState(start);
  const [between, setBetween] = useState(start.view === "between" || start.view === "break"), [paused, setPaused] = useState(false);
  const [end, setEnd] = useState(() => Date.now() + start.left * 1000), [left, setLeft] = useState(start.left);
  const [hide, setHide] = useState(false), [pop, setPop] = useState(false), [ref, setRef] = useState(false), [strike, setStrike] = useState(false), [note, setNote] = useState(false);
  const test = TEST[c.test], S = SEC[c.sec], qs = moduleQs(c.test, c.sec, c.mod, c.path), q = qs[c.i], review = c.view === "review";
  const live = useRef(c), leftRef = useRef(start.left), endRef = useRef(end), body = useRef(null), stopped = useRef(false);
  const running = !between && !paused;

  const save = useCallback((next) => { live.current = next; setC(next); update((s) => { s.cur = { ...next, left: leftRef.current, at: Date.now() }; }); }, []);
  const patch = (p) => save({ ...live.current, ...p });
  const by = (key, val) => patch({ [key]: { ...live.current[key], [q.id]: val } });

  const submit = useCallback(() => {
    const s = live.current, sec = SEC[s.sec], list = moduleQs(s.test, s.sec, s.mod, s.path), used = [...(s.used || []), sec.min * 60 - leftRef.current];
    setPop(false); setRef(false); setNote(false); setHide(false);
    const wait = (next, min) => { leftRef.current = min * 60; setLeft(min * 60); setBetween(true); save({ ...s, i: 0, ...next }); };
    if (s.mod === 1) { wait({ mod: 2, path: count(list, s.ans) >= sec.hard ? "hard" : "easy", view: "between", used }, sec.min); return; }
    const first = TEST[s.test][s.sec].m1, m1 = count(first, s.ans), m2 = count(list, s.ans);
    const res = { ...s.res, [s.sec]: { path: s.path, m1, m2, score: scaled(s.sec, s.path, m1 + m2), used } };
    if (!stopped.current) { const all = [...first, ...list]; (s.sec === "math" ? recordTest : recordReading)(all, s.ans); pull(all.filter((q) => !isRight(q, s.ans[q.id])).map((q) => (s.sec === "math" ? "m:" : "r:") + q.type)); }
    const next = KINDS[s.kind][KINDS[s.kind].indexOf(s.sec) + 1];
    if (next) { wait({ sec: next, mod: 1, path: null, view: "break", used: [], res, breakEnd: Date.now() + 600000 }, SEC[next].min); return; }
    if (stopped.current) return; stopped.current = true;
    const at = Date.now();
    update((d) => { d.cur = null; d.done = [...d.done, { test: s.test, kind: s.kind, ...res, ans: s.ans, start: s.start, at }]; });
    onDone(at);
  }, [save, onDone]);

  useEffect(() => { endRef.current = end; }, [end]);
  useEffect(() => {
    if (!running) return undefined;
    let last = leftRef.current;
    const keep = () => { if (!stopped.current && read().cur) update((s) => { s.cur = { ...live.current, left: leftRef.current, at: Date.now() }; }); };
    const h = setInterval(() => {
      const s = Math.max(0, Math.round((endRef.current - Date.now()) / 1000)); leftRef.current = s; setLeft(s);
      if (s <= 300 && last > 300) { setHide(false); setNote(true); setTimeout(() => setNote(false), 6000); }
      if (last - s >= 0 && s % 15 === 0 && s !== last) keep(); // the clock is saved as it runs, so a closed laptop doesn't lose the test
      last = s; if (!s) submit();
    }, 250);
    window.addEventListener("pagehide", keep);
    return () => { clearInterval(h); window.removeEventListener("pagehide", keep); };
  }, [running, submit]);
  useEffect(() => { body.current?.scrollTo(0, 0); }, [c.i, c.view]);
  useEffect(() => { const o = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = o; }; }, []);

  const go = (i) => { setPop(false); patch({ i, view: "q" }); };
  const resume = () => { setEnd(Date.now() + leftRef.current * 1000); endRef.current = Date.now() + leftRef.current * 1000; setPaused(false); };
  const pause = () => { setPop(false); setPaused(true); patch({}); };
  const crossed = c.x[q.id] || [], a = c.ans[q.id];
  const cross = (k) => { const on = crossed.includes(k); if (!on && a === k) { const n = { ...live.current.ans }; delete n[q.id]; patch({ ans: n, x: { ...live.current.x, [q.id]: [...crossed, k] } }); } else by("x", on ? crossed.filter((y) => y !== k) : [...crossed, k]); };
  const pick = (k) => patch({ ans: { ...live.current.ans, [q.id]: k }, x: { ...live.current.x, [q.id]: crossed.filter((y) => y !== k) } });
  const type = (v) => { const t = v.replace(/−/g, "-"); if (/^-?[\d./]*$/.test(t) && t.replace("-", "").length <= 5) by("ans", t); };

  const begin = () => { patch({ view: "q" }); resume(); setBetween(false); };
  if (between) return (
    <div className="sm tr"><style>{COURSE + css}</style><div className="tr-body"><div className="tr-in" style={{ paddingTop: "10vh", textAlign: "center" }}>
      {c.view === "break" ? <Break end={c.breakEnd} onGo={begin} onLeave={onLeave} /> : <>
        <h2 style={{ fontSize: 27 }}>{S.name}: Module 1 is finished</h2><p className="sm-lead" style={{ margin: "10px auto 6px !important" }}>Your answers are saved. You can't go back to module 1.</p>
        <p>Module 2 has {S.n} questions and a new {S.min}-minute clock. It starts when you press the button.</p>
        <button className="tr-go" onClick={begin}>Start module 2</button></>}</div></div></div>
  );

  const Map = () => <div className="tr-map">{qs.map((x, j) => { const did = answered(c.ans[x.id]), flag = c.mark[x.id]; return <button key={x.id} className={`${did ? "did" : ""}${flag ? " flag" : ""}${j === c.i && !review ? " now" : ""}`} aria-label={`Question ${j + 1}, ${did ? "answered" : "not answered"}${flag ? ", marked for review" : ""}`} onClick={() => go(j)}>{j + 1}</button>; })}</div>;
  const Key = () => <div className="tr-key"><span>Dashed box: not answered</span><span>Solid box: answered</span><span style={{ display: "flex", gap: 6, alignItems: "center" }}><Flag on /> Marked for review</span></div>;
  const open = qs.filter((x) => !answered(c.ans[x.id])).length;
  const ask = <div style={{ minWidth: 0 }}>
    <div className="tr-qbar"><span className="tr-n">{c.i + 1}</span><button className="tr-mark" aria-pressed={!!c.mark[q.id]} onClick={() => by("mark", c.mark[q.id] ? 0 : 1)}><Flag on={!!c.mark[q.id]} /> {c.mark[q.id] ? "Marked for review" : "Mark for review"}</button>
      {q.ch && <button className="tr-abc" aria-pressed={strike} aria-label="Cross out answer choices" title="Cross out answer choices" onClick={() => setStrike(!strike)}>ABC</button>}</div>
    {c.sec === "math" ? <Stem q={q} /> : <p style={{ fontSize: 18, margin: "0 0 18px" }}>{q.q}</p>}
    {q.ch ? <div role="group" aria-label="Answer choices">{q.ch.map((t, k) => { const out = crossed.includes(k); return <div key={k} className="tr-row"><button className={`tr-ch${a === k ? " on" : ""}${out ? " out" : ""}`} aria-pressed={a === k} onClick={() => pick(k)}><i>{L[k]}</i><span>{c.sec === "math" ? <Rich>{t}</Rich> : <Text>{t}</Text>}</span></button>{strike && <button className={out ? "tr-x undo" : "tr-x"} aria-label={`${out ? "Bring back" : "Cross out"} choice ${L[k]}`} onClick={() => cross(k)}>{out ? "Undo" : L[k]}</button>}</div>; })}</div>
      : <div><label htmlFor="tr-grid" style={{ display: "block", fontWeight: 800, marginBottom: 6 }}>Your answer</label><input id="tr-grid" className="tr-grid" value={a ?? ""} autoComplete="off" autoCapitalize="off" spellCheck="false" onChange={(e) => type(e.target.value)} /><p style={{ margin: "14px 0 0" }}><b>Answer preview:</b> {a && /^(-?)(\d+)\/(\d+)$/.test(a) ? <Rich>{a.replace(/^(-?)(\d+)\/(\d+)$/, "~$1\\frac{$2}{$3}~")}</Rich> : a}</p></div>}
  </div>;

  return (
    <div className="sm tr">
      <style>{COURSE + STEM + css}</style>
      <header className="tr-top"><h1>{S.name}: Module {c.mod}</h1>
        <div className="mid">{hide ? <div className="tr-time" aria-label="Time hidden">⏱</div> : <div className={left <= 300 ? "tr-time low" : "tr-time"} role="timer">{mmss(left)}</div>}<button className="tr-link box" onClick={() => setHide(!hide)}>{hide ? "Show" : "Hide"}</button></div>
        <div className="tr-end">{c.sec === "math" && <><button className="tr-link" onClick={openDesmos}>Calculator</button><button className="tr-link" aria-expanded={ref} onClick={() => setRef(!ref)}>Reference</button></>}<button className="tr-link" onClick={pause}>Pause</button></div></header>
      {c.sec === "math" && <CalcDock test />}
      <div className="tr-body" ref={body}>
        {review ? <div className="tr-in"><h2 style={{ textAlign: "center" }}>Check your work</h2><p style={{ textAlign: "center", marginTop: 8 }}>{open ? `${open} ${open === 1 ? "question is" : "questions are"} still blank. A wrong answer costs nothing, so put something down for every one.` : "Every question has an answer."} When you go on, you can't come back to this module.</p><div className="sm-card"><b>{S.name}: Module {c.mod}</b><Map /><Key /></div></div>
          : <div className={q.p ? "tr-in split read" : q.ch ? "tr-in" : "tr-in split"}>{q.p && <div className="tr-side"><Passage q={q} /></div>}{!q.ch && <aside className="tr-side"><p><b>Typed answers</b></p><ul style={{ paddingLeft: 22 }}><li>If there is <b>more than one</b> right answer, type only one.</li><li>Up to 5 characters for a positive answer, and 6 for a negative one (the minus sign counts).</li><li>If a fraction doesn't fit, type its decimal.</li><li>If a decimal doesn't fit, cut it off or round it at the last space. Fill the box.</li><li>A mixed number like <Rich>{"~3\\frac{1}{2}~"}</Rich> must be 7/2 or 3.5.</li><li>No symbols: no percent sign, comma or dollar sign.</li></ul>
            <table><thead><tr><th>Answer</th><th>OK</th><th>Not OK</th></tr></thead><tbody><tr><td>3.5</td><td>3.5, 7/2</td><td>31/2, 3 1/2</td></tr><tr><td><Rich>{"~\\frac{2}{3}~"}</Rich></td><td>2/3, .6666, .6667, 0.667</td><td>0.66, .67</td></tr></tbody></table></aside>}{ask}</div>}
      </div>
      {ref && <div className="tr-ref"><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><b>Reference sheet</b><button className="tr-link" onClick={() => setRef(false)}>Close</button></div><Reference /></div>}
      {note && <div className="tr-note" role="status">5 minutes left in this module</div>}
      {pop && <div className="tr-pop"><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><b>{S.name}: Module {c.mod}</b><button className="tr-link" onClick={() => setPop(false)}>Close</button></div><Map /><Key /><p style={{ textAlign: "center", margin: "16px 0 0" }}><button className="sm-btn lite" onClick={() => { setPop(false); patch({ view: "review" }); }}>Go to the review page</button></p></div>}
      <footer className="tr-foot"><span className="who" style={{ fontWeight: 800 }}>{test.name}</span>
        <div className="mid">{!review && <button className="tr-pill" aria-expanded={pop} onClick={() => setPop(!pop)}>Question {c.i + 1} of {qs.length} {pop ? "▾" : "▴"}</button>}</div>
        <div className="tr-end">{(c.i > 0 || review) && <button className="tr-go" onClick={() => (review ? go(qs.length - 1) : go(c.i - 1))}>Back</button>}
          <button className="tr-go" onClick={() => (review ? submit() : c.i === qs.length - 1 ? patch({ view: "review" }) : go(c.i + 1))}>{review ? (c.mod === 1 ? "Finish module 1" : KINDS[c.kind].at(-1) === c.sec ? "Finish test" : "Finish Reading and Writing") : "Next"}</button></div></footer>
      {paused && <div className="tr-shade" role="dialog" aria-modal="true" aria-label="Test paused"><div><h2>Paused</h2><p style={{ marginTop: 8 }}>The clock is stopped at {mmss(left)}. There is no pause button on the real test, so use this only when you have to.</p><div className="sm-row"><button className="sm-btn" onClick={resume}>Keep going</button><button className="sm-btn lite" onClick={onLeave}>Save and leave</button></div></div></div>}
    </div>
  );
}
