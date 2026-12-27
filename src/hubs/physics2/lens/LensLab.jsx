import { useEffect, useMemo, useRef, useState } from "react";
import { storage } from "../../../lib/storage";
import RayFig, { RAY, OBJ, IMG } from "./RayFig";
import { image, describe, work, num, zone, makeQuestion, KINDS } from "./optics";
import { LESSONS } from "./lessons";

const KEY = "physics2-lenslab-v1"; // saved progress: { lessons:{id:ts}, goals:{id:ts}, drill:{kind:{n,ok}}, best }. Never rename.
const TABS = [["lab", "Move it"], ["learn", "Step by step"], ["drill", "Practice"]];
const GOALS = [
  ["camera", "Be a camera: a real image exactly half as tall.", (s) => s.f > 0 && Math.abs(s.M + 0.5) < 0.004],
  ["same", "Make the image exactly the same size.", (s) => s.f > 0 && Math.abs(s.M + 1) < 0.004],
  ["projector", "Be a projector: upside down and 3 times as tall.", (s) => s.f > 0 && Math.abs(s.M + 3) < 0.004],
  ["gone", "Make the image vanish.", (s) => s.none],
  ["glass", "Be a magnifying glass: right side up and twice as tall.", (s) => s.f > 0 && Math.abs(s.M - 2) < 0.004],
  ["div", "With the diverging lens, make an image exactly half as tall.", (s) => s.f < 0 && Math.abs(s.M - 0.5) < 0.004],
];
const ZONES = { far: "Object beyond 2F: like a camera.", at2f: "Object at 2F: the balance point.", mid: "Object between F and 2F: like a projector.", atf: "Object at F: the rays leave parallel and never meet.", in: "Object inside F: like a magnifying glass.", div: "Diverging lens: the same kind of image wherever the object is." };
// sₒ and sᵢ are written with real subscripts, which are easier to read than the tiny characters
const T = (t) => String(t).split(/([ₒᵢ])/).map((x, i) => (x === "ₒ" ? <sub key={i}>o</sub> : x === "ᵢ" ? <sub key={i}>i</sub> : x));
const bold = (t) => t.split("**").map((x, i) => (i % 2 ? <strong key={i}>{T(x)}</strong> : <span key={i}>{T(x)}</span>));
const sg = (n) => String(n).replace("-", "−"), par = (n) => (n < 0 ? `(${sg(n)})` : n);
const Fr = ({ a, b }) => <span className="ll-fr"><span>{T(a)}</span><span>{T(b)}</span></span>;

/** The thin-lens equation worked line by line for whole-number so and f. */
function MathSteps({ so, f }) {
  const w = work(so, f), { L, a, b, top, si, M, none } = w, lead = 1;
  const exact = Math.abs(si * 10 - Math.round(si * 10)) < 1e-6, a1 = Math.abs(M);
  return (
    <ol className="ll-math">
      <li><b>{T("Get 1/sᵢ alone")}</b><p><Fr a={1} b="sᵢ" /> = <Fr a={1} b="f" /> − <Fr a={1} b="sₒ" /> = <Fr a={lead} b={par(f)} /> − <Fr a={1} b={so} /></p></li>
      <li><b>Common denominator</b><p><Fr a={1} b="sᵢ" /> = <Fr a={sg(a)} b={L} /> − <Fr a={b} b={L} /> = <Fr a={sg(top)} b={L} /></p></li>
      {none ? <li><b>Flip it</b><p>{T("1/sᵢ")} is 0, so there's nothing to flip. The rays are parallel, and <strong>no image forms</strong>.</p></li> : <>
        <li><b>Flip it</b><p>{T("sᵢ")} = <Fr a={L} b={sg(top)} /> {exact ? "=" : "≈"} <strong style={{ color: IMG }}>{num(si)} cm</strong></p></li>
        <li><b>Magnification</b><p>M = −<Fr a="sᵢ" b="sₒ" /> = −<Fr a={par(num(si).replace("−", "-"))} b={so} /> {Math.abs(M * 100 - Math.round(M * 100)) < 1e-6 && exact ? "=" : "≈"} <strong style={{ color: IMG }}>{num(M, 2)}</strong></p></li>
        <li><b>Read the signs</b><p className="ll-read"><span>{T("sᵢ")} is {si > 0 ? "plus: real, on the far side" : "minus: virtual, on the object's side"}</span><span>M is {M > 0 ? "plus: right side up" : "minus: upside down"}</span><span>{Math.abs(a1 - 1) < 0.005 ? "Size 1: same height" : a1 > 1 ? `Size ${num(a1, 2)}: larger` : `Size ${num(a1, 2)}: smaller`}</span></p></li></>}
    </ol>
  );
}

function Bench({ saved, mark }) {
  const [conv, setConv] = useState(true), [len, setLen] = useState(15), [so, setSo] = useState(40), [show, setShow] = useState([1, 2, 3]), [play, setPlay] = useState(false);
  const f = conv ? len : -len, im = image(so, f), d = describe(so, f), done = saved.goals || {};
  const state = useMemo(() => ({ so, f, ...image(so, f) }), [so, f]);
  useEffect(() => { if (!play) GOALS.forEach(([id, , ok]) => { if (!done[id] && ok(state)) mark("goals", id); }); }, [state, play]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!play) return undefined;
    const t = setTimeout(() => (so <= 3 ? setPlay(false) : setSo(so - 1)), Math.abs(so - Math.abs(f)) <= 1 && conv ? 700 : 170);
    return () => clearTimeout(t);
  }, [play, so, f, conv]);
  const move = (n) => { setPlay(false); setSo(n); };
  return (
    <div className="ll-bench">
      <section className="ll-card">
        <p className="ll-lead"><b>Drag the blue candle.</b> Or grab the purple image and drag that. Watch for the moment it flips.</p>
        <RayFig so={so} f={f} show={show} onObject={move} />
        <div className="ll-say" aria-live="polite">{d.none ? <b>No image</b> : <><b>{d.real ? "Real" : "Virtual"}</b><b>{d.upright ? "Right side up" : "Upside down"}</b><b>{d.size === "same" ? "Same size" : d.size === "larger" ? "Larger" : "Smaller"}</b></>}<span>{ZONES[zone(so, f)]}</span></div>
        <div className="ll-ctl">
          <div className="ll-seg" role="group" aria-label="Kind of lens">{[[true, "Converging"], [false, "Diverging"]].map(([v, l]) => <button key={l} type="button" aria-pressed={conv === v} onClick={() => { setPlay(false); setConv(v); }}>{l}</button>)}</div>
          <label>Object distance <b>{so} cm</b><input type="range" min={2} max={60} value={so} onChange={(e) => move(+e.target.value)} style={{ accentColor: OBJ }} /></label>
          <label>Focal length <b>{sg(f)} cm</b><input type="range" min={8} max={25} value={len} onChange={(e) => { setPlay(false); setLen(+e.target.value); }} /></label>
        </div>
        <div className="ll-row">
          {[[1, "Parallel ray"], [2, "Center ray"], [3, "Focal ray"]].map(([id, l]) => <button key={id} type="button" className="ll-ray" aria-pressed={show.includes(id)} onClick={() => setShow(show.includes(id) ? show.filter((x) => x !== id) : [...show, id])} style={{ "--c": RAY[id] }}>{l}</button>)}
          <button type="button" className="ll-btn ll-soft" onClick={() => { if (play) return setPlay(false); setSo(58); return setPlay(true); }}>{play ? "Stop" : "Play: slide it in"}</button>
        </div>
      </section>
      <section className="ll-card"><h3>The math, live</h3><p className="ll-sub">{T("sₒ")} = {so} cm, f = {sg(f)} cm</p><MathSteps so={so} f={f} />{im.none && <p className="ll-sub">Move the candle one step either way and see which side the image comes back on.</p>}</section>
      <section className="ll-card ll-goals"><h3>Can you make it happen?</h3><p className="ll-sub">{GOALS.filter(([id]) => done[id]).length} of {GOALS.length} done. Try to work out where to put the candle first.</p>
        <ul>{GOALS.map(([id, t]) => <li key={id} data-done={!!done[id]}><i aria-hidden="true">{done[id] ? "✓" : ""}</i>{t}{done[id] && <span className="ll-sr"> Done.</span>}</li>)}</ul></section>
    </div>
  );
}

function Learn({ saved, mark, openDrill }) {
  const done = saved.lessons || {}, first = LESSONS.findIndex((l) => !done[l.id]);
  const [at, setAt] = useState(first < 0 ? 0 : first), [step, setStep] = useState(0), [seen, setSeen] = useState(false), L = LESSONS[at], last = step === L.steps.length, top = useRef(null);
  const go = (i, s = 0) => { setAt(i); setStep(s); setSeen(false); top.current?.scrollIntoView({ block: "start" }); };
  const S = L.steps[Math.min(step, L.steps.length - 1)];
  return (
    <div className="ll-learn" ref={top}>
      <nav className="ll-list" aria-label="Lessons">{LESSONS.map((l, i) => <button key={l.id} type="button" aria-current={i === at ? "step" : undefined} onClick={() => go(i)}><i aria-hidden="true">{done[l.id] ? "✓" : i + 1}</i><span>{l.title}<small>{l.time}</small></span></button>)}</nav>
      <section className="ll-card">
        <div className="ll-head"><h3>{at + 1}. {L.title}</h3><span>{last ? "Check yourself" : `Step ${step + 1} of ${L.steps.length}`}</span></div>
        <div className="ll-dots" aria-hidden="true">{[...L.steps, 0].map((_, i) => <i key={i} data-on={i <= step} />)}</div>
        {last ? <div className="ll-ask"><p><strong>{T(L.ask)}</strong></p>{seen ? <p className="ll-ans">{T(L.ans)}</p> : <button type="button" className="ll-btn ll-soft" onClick={() => setSeen(true)}>Show the answer</button>}</div>
          : <><p className="ll-step" aria-live="polite">{bold(S.t)}</p><RayFig {...S.fig} /></>}
        <div className="ll-nav">
          <button type="button" className="ll-btn ll-soft" disabled={step === 0} onClick={() => { setStep(step - 1); setSeen(false); }}>← Back</button>
          {!last ? <button type="button" className="ll-btn" onClick={() => setStep(step + 1)}>Next →</button>
            : at < LESSONS.length - 1 ? <button type="button" className="ll-btn" onClick={() => { mark("lessons", L.id); go(at + 1); }}>Got it. Next lesson →</button>
              : <button type="button" className="ll-btn" onClick={() => { mark("lessons", L.id); openDrill(); }}>Got it. Practice →</button>}
        </div>
      </section>
    </div>
  );
}

function Drill({ saved, record }) {
  const [kind, setKind] = useState("mix"), [streak, setStreak] = useState(0), [picked, setPicked] = useState(null);
  const fresh = (k) => makeQuestion(k === "mix" ? KINDS[Math.floor(Math.random() * KINDS.length)][0] : k);
  const [q, setQ] = useState(() => fresh("mix")), d = saved.drill || {}, ok = picked === q.correct, card = useRef(null);
  const total = Object.values(d).reduce((a, x) => ({ n: a.n + x.n, ok: a.ok + x.ok }), { n: 0, ok: 0 });
  const next = (k = kind) => { setQ(fresh(k)); setPicked(null); if (card.current && card.current.getBoundingClientRect().top < 0) card.current.scrollIntoView({ block: "start" }); };
  const choose = (i) => { if (picked !== null) return; const right = i === q.correct, s = right ? streak + 1 : 0; setPicked(i); setStreak(s); record(q.kind, right, s); };
  return (
    <div>
      <div className="ll-row ll-kinds">{[["mix", "Mix them up"], ...KINDS].map(([id, l]) => <button key={id} type="button" className="ll-chip" aria-pressed={kind === id} onClick={() => { setKind(id); next(id); }}>{l}{d[id]?.n > 0 && <small>{d[id].ok}/{d[id].n}</small>}</button>)}</div>
      <section className="ll-card" ref={card}>
        <div className="ll-head"><h3>{KINDS.find(([k]) => k === q.kind)[1]}</h3><span>{streak > 1 ? `${streak} in a row` : total.n ? `${total.ok} of ${total.n} right so far` : "New numbers every time"}{saved.best > 1 && ` · best streak ${saved.best}`}</span></div>
        <p className="ll-stem">{T(q.stem)}</p>
        {(q.picture !== "none" || picked !== null) && <RayFig so={q.so} f={q.f} show={picked !== null ? [1, 2, 3] : []} img={picked !== null} height={250} label={picked !== null ? "The finished ray diagram" : `The object in front of a ${q.f > 0 ? "converging" : "diverging"} lens, with F and 2F marked`} />}
        <div className="ll-choices">{q.choices.map((c, i) => <button key={i} type="button" disabled={picked !== null} data-state={picked === null ? undefined : i === q.correct ? "right" : i === picked ? "wrong" : "off"} onClick={() => choose(i)}><b>{"ABCD"[i]}</b><span>{T(c.t)}</span></button>)}</div>
        <div aria-live="polite">{picked !== null && <div className="ll-fb" data-ok={ok}>
          <p><strong>{ok ? "Right." : "Not this one."}</strong> {!ok && <>{T(q.choices[picked].t)}: {T(q.choices[picked].why)}.</>}</p>
          {q.w ? <MathSteps so={q.so} f={q.f} /> : <ul>{q.steps.map((s) => <li key={s}>{T(s)}</li>)}</ul>}
        </div>}</div>
        {picked !== null && <button type="button" className="ll-btn" onClick={() => next()}>Next question →</button>}
      </section>
    </div>
  );
}

export default function LensLab({ onPractice, onStudy }) {
  const [tab, setTab] = useState("lab"), [saved, setSaved] = useState(null), ref = useRef({});
  useEffect(() => { let live = true; storage.get(KEY).then((r) => JSON.parse(r.value) || {}).catch(() => ({})).then((v) => { if (live) { ref.current = v; setSaved(v); } }); return () => { live = false; }; }, []);
  const save = (v) => { ref.current = v; setSaved(v); storage.set(KEY, JSON.stringify(v)).catch(() => {}); };
  const mark = (group, id) => { const v = ref.current; if (!v[group]?.[id]) save({ ...v, [group]: { ...v[group], [id]: Date.now() } }); };
  const record = (kind, ok, streak) => { const v = ref.current, k = v.drill?.[kind] || { n: 0, ok: 0 }; save({ ...v, drill: { ...v.drill, [kind]: { n: k.n + 1, ok: k.ok + (ok ? 1 : 0) } }, best: Math.max(v.best || 0, streak) }); };
  if (!saved) return null;
  return (
    <div className="ll">
      <style>{CSS}</style>
      <header className="ll-top"><h2>Lens Lab</h2><p>Lenses feel hard because so much changes at once. Here you can move one thing at a time and see why.</p>
        <div className="ll-seg ll-tabs" role="tablist">{TABS.map(([id, l]) => <button key={id} type="button" role="tab" aria-selected={tab === id} aria-pressed={tab === id} onClick={() => setTab(id)}>{l}</button>)}</div></header>
      {tab === "lab" ? <Bench saved={saved} mark={mark} /> : tab === "learn" ? <Learn saved={saved} mark={mark} openDrill={() => setTab("drill")} /> : <Drill saved={saved} record={record} />}
      <p className="ll-foot">Ready for test-style questions? <button type="button" onClick={onPractice}>Unit 13 practice</button> or <button type="button" onClick={onStudy}>the lens section of the study guide</button>.</p>
    </div>
  );
}

const CSS = `
.ll{ max-width:1080px; margin:0 auto; color:#2E332E; font-family:Nunito,sans-serif; text-align:left; scroll-margin-top:10px; }
.ll button{ font-family:inherit; cursor:pointer; } .ll button:focus-visible,.ll input:focus-visible,.ll-fig:focus-visible{ outline:3px solid #7A55B0; outline-offset:2px; }
.ll h2{ font-size:27px; margin:0 0 4px; } .ll h3{ font-size:19px; margin:0; } .ll-top>p{ margin:0 0 14px; color:#5C655A; font-size:16px; }
.ll-card{ background:#fff; border:1px solid #E8E6DD; border-radius:18px; padding:18px 20px; min-width:0; }
.ll-fig{ display:block; width:100%; height:auto; background:#FCFCF9; border-radius:12px; user-select:none; }
.ll-seg{ display:inline-flex; gap:4px; background:#EEEDE5; border-radius:999px; padding:4px; } .ll-seg button{ border:0; background:none; border-radius:999px; padding:9px 18px; min-height:42px; font-weight:800; font-size:15px; color:#5C655A; } .ll-seg button[aria-pressed=true]{ background:#5E7A55; color:#fff; }
.ll-tabs{ margin-bottom:16px; }
.ll-bench{ display:grid; grid-template-columns:minmax(0,1.75fr) minmax(0,1fr); gap:16px; align-items:start; } .ll-goals{ grid-column:1/-1; }
.ll-lead{ margin:0 0 10px; font-size:16px; } .ll-sub{ margin:3px 0 8px; color:#5C655A; font-size:14.5px; }
.ll-say{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin:12px 0; min-height:36px; } .ll-say b{ background:#EFE8F7; color:#5B3A8E; border-radius:999px; padding:6px 13px; font-size:14.5px; } .ll-say span{ color:#5C655A; font-size:14.5px; }
.ll-ctl{ display:grid; grid-template-columns:auto 1fr 1fr; gap:10px 20px; align-items:center; } .ll-ctl label{ font-size:14.5px; font-weight:700; } .ll-ctl label b{ float:right; } .ll-ctl input{ width:100%; height:30px; accent-color:#5E7A55; display:block; }
.ll-row{ display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; } .ll-kinds{ margin:0 0 14px; }
.ll-ray,.ll-chip{ border:2px solid #DAD8CE; background:#fff; border-radius:999px; padding:7px 14px; min-height:42px; font-weight:800; font-size:14.5px; color:#5C655A; } .ll-ray[aria-pressed=true]{ border-color:var(--c); color:#2E332E; } .ll-ray::before{ content:""; display:inline-block; width:18px; height:4px; border-radius:2px; background:var(--c); margin-right:8px; vertical-align:middle; opacity:.35; } .ll-ray[aria-pressed=true]::before{ opacity:1; }
.ll-chip[aria-pressed=true]{ background:#5E7A55; border-color:#5E7A55; color:#fff; } .ll-chip small{ margin-left:7px; opacity:.8; font-weight:700; }
.ll-btn{ border:0; background:#5E7A55; color:#fff; border-radius:999px; padding:10px 20px; min-height:44px; font-weight:800; font-size:15.5px; } .ll-soft{ background:#EAF1E6; color:#47603F; } .ll-btn:disabled{ opacity:.4; cursor:default; }
.ll-math{ margin:0; padding:0; list-style:none; } .ll-math li{ border-left:3px solid #DCEAD5; padding:0 0 11px 12px; } .ll-math li>b{ font-size:13.5px; color:#47603F; } .ll-math p{ margin:3px 0 0; font-size:17px; line-height:2; }
.ll-fr{ display:inline-flex; flex-direction:column; vertical-align:middle; text-align:center; line-height:1.2; font-size:.92em; margin:0 2px; } .ll-fr span:first-child{ border-bottom:1.6px solid currentColor; padding:0 4px 1px; } .ll-fr span:last-child{ padding:1px 4px 0; }
.ll .ll-read{ display:grid; gap:2px; font-size:15px; line-height:1.45; }
.ll-goals ul{ list-style:none; margin:8px 0 0; padding:0; display:grid; grid-template-columns:1fr 1fr; gap:8px 22px; } .ll-goals li{ display:flex; gap:10px; font-size:15.5px; line-height:1.4; } .ll-goals i{ flex:none; width:22px; height:22px; border:2px solid #B9C4B2; border-radius:50%; font-style:normal; font-weight:900; font-size:13px; line-height:18px; text-align:center; } .ll-goals li[data-done=true] i{ background:#5E7A55; border-color:#5E7A55; color:#fff; }
.ll-learn{ display:grid; grid-template-columns:250px minmax(0,1fr); gap:16px; align-items:start; scroll-margin-top:10px; }
.ll-list{ display:grid; gap:6px; } .ll-list button{ display:flex; gap:11px; align-items:center; text-align:left; border:1px solid transparent; background:none; border-radius:13px; padding:9px 11px; font-size:15.5px; font-weight:800; color:#2E332E; } .ll-list small{ display:block; font-weight:600; font-size:13px; color:#5C655A; } .ll-list i{ flex:none; width:27px; height:27px; border-radius:50%; background:#E6EEE1; color:#47603F; font-style:normal; font-size:14px; line-height:27px; text-align:center; } .ll-list button[aria-current]{ background:#fff; border-color:#C9D8C1; }
.ll-head{ display:flex; justify-content:space-between; align-items:baseline; gap:12px; flex-wrap:wrap; } .ll-head span{ color:#5C655A; font-size:14.5px; font-weight:700; }
.ll-dots{ display:flex; gap:5px; margin:10px 0 12px; } .ll-dots i{ flex:1; height:5px; border-radius:3px; background:#E8E6DD; } .ll-dots i[data-on=true]{ background:#7C9B72; }
.ll-step{ font-size:17.5px; line-height:1.55; margin:0 0 12px; min-height:81px; } .ll-nav{ display:flex; justify-content:space-between; gap:10px; margin-top:14px; }
.ll-ask{ min-height:200px; font-size:18px; line-height:1.5; } .ll-ans{ background:#EAF1E6; border-radius:13px; padding:13px 16px; }
.ll-stem{ font-size:18px; line-height:1.5; margin:10px 0 12px; } .ll-choices{ display:grid; grid-template-columns:1fr 1fr; gap:9px; margin:14px 0; } .ll-choices button{ display:flex; gap:12px; text-align:left; border:2px solid #E1DFD5; background:#FBFAF6; border-radius:13px; padding:12px 14px; min-height:50px; font-size:16.5px; color:#2E332E; } .ll-choices b{ color:#5C655A; } .ll-choices button:disabled{ cursor:default; } .ll-choices [data-state=right]{ border-color:#5E7A55; background:#EAF1E6; } .ll-choices [data-state=wrong]{ border-color:#C9543B; background:#FBEAE6; } .ll-choices [data-state=off]{ opacity:.55; }
.ll-fb{ border-radius:13px; background:#F6F5EE; padding:13px 16px; margin-bottom:14px; font-size:16.5px; line-height:1.5; } .ll-fb p{ margin:0 0 6px; } .ll-fb ul{ margin:0; padding-left:20px; }
.ll-foot{ color:#5C655A; font-size:15px; margin:18px 0 0; } .ll-foot button{ border:0; background:none; padding:4px 0; color:#47603F; font-weight:800; text-decoration:underline; font-size:inherit; }
.ll sub{ font-size:.72em; line-height:0; vertical-align:baseline; position:relative; top:.28em; }
.ll-sr{ position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
@media (max-width:860px){ .ll-bench,.ll-learn{ grid-template-columns:minmax(0,1fr); } .ll-list{ display:flex; overflow-x:auto; padding-bottom:4px; } .ll-list button{ flex:none; background:#fff; border-color:#E8E6DD; } .ll-list small{ display:none; } .ll-ctl{ grid-template-columns:1fr; } .ll-goals ul,.ll-choices{ grid-template-columns:1fr; } }
@media (max-width:640px){ .ll-card{ padding:14px 13px; } .ll-tabs{ display:flex; } .ll-tabs button{ flex:1; padding:9px 6px; } .ll-step{ font-size:16.5px; } }
`;
