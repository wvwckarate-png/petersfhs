// The study timer that floats on every page: set it for anything from 1 minute to 12 hours, and it counts down.
// Three sizes: a card (to set it), a pill (time and pause), and a circle (the time left, or a faint little clock when nothing is set). It can be dragged to either side, up or down.
// It lives on this device only (key "petersfhs-timer"), and saves the moment it ends, not the seconds left, so reloads, other pages and sleeping tabs never slow it down.
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const KEY = "petersfhs-timer", MAX = 12 * 3600, GRACE = 700;
const START = { state: "idle", len: 5400, end: 0, left: 0, at: 0, view: "rest", small: window.innerWidth < 760, side: "right", y: null, sound: true }; // state: idle, run, pause, done. view: card or rest; small: rests as the circle, not the pill. len, left: seconds. end, at: clock times.
const load = () => { try { return { ...START, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return START; } };
const pad = (n) => String(n).padStart(2, "0");
const show = (s) => (s >= 3600 ? `${Math.floor(s / 3600)}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}` : `${Math.floor(s / 60)}:${pad(s % 60)}`);
const words = (s) => { const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return [h && `${h} ${h === 1 ? "hour" : "hours"}`, m && `${m} ${m === 1 ? "minute" : "minutes"}`].filter(Boolean).join(" ") || "0 minutes"; };
const leftOf = (t, now) => (t.state === "run" ? Math.max(0, Math.ceil((t.end - now) / 1000)) : t.state === "pause" ? t.left : t.state === "done" ? 0 : t.len);

// The bell. Browsers only allow sound after a press, so the first press on the page gets it ready.
let audio = null;
const wake = () => { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state !== "running") audio.resume(); } catch { /* no sound here */ } };
const ring = () => {
  if (!audio) return; const t0 = audio.currentTime + 0.05;
  [0, 1.5, 3].forEach((r) => [[659.25, 0], [783.99, 0.18], [1046.5, 0.36]].forEach(([f, d]) => { const o = audio.createOscillator(), g = audio.createGain(), t = t0 + r + d; o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 1.2); }));
};
/** A tick twice a second. A worker keeps ticking on time when the tab is in the background, where browsers slow regular timers to once a minute. */
function ticker(fn) {
  try { const url = URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),500)"], { type: "text/javascript" })), w = new Worker(url); w.onmessage = fn; return () => { w.terminate(); URL.revokeObjectURL(url); }; } catch { const h = setInterval(fn, 500); return () => clearInterval(h); }
}

const css = `
.tm{position:fixed; z-index:90; bottom:max(var(--y),var(--tm-floor,8px)); font-family:'Nunito',sans-serif; color:#fff; line-height:1.3; touch-action:none; user-select:none; -webkit-user-select:none;} .tm.right{right:10px;} .tm.left{left:10px;} .tm.drag{opacity:.9; cursor:grabbing;} .tm *{box-sizing:border-box;} .tm button{font-family:inherit; color:inherit; cursor:pointer; border:0; background:none; padding:0;} .tm button:focus-visible,.tm input:focus-visible{outline:3px solid #F2C14E; outline-offset:2px;}
.tm-pill,.tm-card,.tm-dot{background:#656D68; border:1.5px solid rgba(255,255,255,.35); box-shadow:0 4px 14px rgba(40,48,43,.22);}
.tm-pill{display:flex; align-items:center; border-radius:999px; height:46px; padding:0 4px 0 14px; gap:2px;} .tm-pill .t{display:flex; align-items:center; gap:8px; height:44px; font-weight:800; font-size:17px; font-variant-numeric:tabular-nums; padding-right:6px;} .tm-ic{width:36px; height:36px; border-radius:50%; display:grid; place-items:center; flex:none;} .tm-ic:hover{background:rgba(255,255,255,.14) !important;}
.tm-dot{position:relative; display:grid !important; place-items:center; width:46px; height:46px; border-radius:50%; background:#656D68 !important; border:0 !important;} .tm-dot.off{width:30px; height:30px; background:rgba(255,255,255,.86) !important; color:#737A75 !important; box-shadow:0 0 0 1px rgba(90,98,93,.28);} .tm-dot.off::after{content:""; position:absolute; inset:-8px;} .tm-dot.off:hover{color:#3F4642 !important; box-shadow:0 0 0 1.5px rgba(90,98,93,.6);} .tm-dot>svg.r{position:absolute; inset:0;} .tm-dot b{position:relative; font-size:16px; font-weight:800; font-variant-numeric:tabular-nums;} .tm-dot b{line-height:1; text-align:center;} .tm-dot b.s{font-size:13px;} .tm-dot small{display:block; font-size:9.5px; font-weight:800; line-height:1; margin-top:1px;}
.tm.pause .tm-pill .t,.tm.pause .tm-dot b{color:#FFE9AE;} .tm.done .tm-pill{background:#F2C14E !important; color:#2A1C00; animation:tm-glow 1.2s ease-in-out 6;} @keyframes tm-glow{50%{box-shadow:0 0 0 9px rgba(242,193,78,.4);}}
.tm-card{width:286px; border-radius:20px; padding:12px 16px 16px; touch-action:auto;} .tm-head{display:flex; align-items:center; justify-content:space-between; margin:0 -8px 6px 0; cursor:grab; touch-action:none;} .tm-head b{font-size:15.5px;} .tm-big{font:800 46px/1.1 'Nunito',sans-serif; font-variant-numeric:tabular-nums; text-align:center; margin:2px 0 8px;} .tm-bar{height:7px; border-radius:4px; background:rgba(255,255,255,.24); overflow:hidden; margin:0 0 13px;} .tm-bar i{display:block; height:100%; background:#F2C14E; border-radius:4px;} .tm-say{margin:0 0 12px; text-align:center; font-size:15.5px; color:#fff;}
.tm-row{display:flex; gap:8px; flex-wrap:wrap;} .tm-row>button{flex:1 1 0; min-height:44px; border-radius:12px; font-weight:800; font-size:15px; background:rgba(255,255,255,.12) !important; padding:0 8px !important; white-space:nowrap;} .tm-row>button:hover{background:rgba(255,255,255,.22) !important;} .tm-row>button[aria-pressed=true]{background:#fff !important; color:#3F4642 !important;} .tm-row>button.go{background:#F2C14E !important; color:#2A1C00 !important; font-size:16.5px;} .tm-row>button.go:hover{background:#FFD36B !important;} .tm-row>button:disabled{opacity:.45; cursor:default;} .tm-row.four{flex-wrap:nowrap; gap:6px;} .tm-row.four>button{padding:0 !important; font-size:14.5px;} .tm-row+.tm-row{margin-top:8px;}
.tm-set{display:flex; align-items:flex-end; justify-content:center; gap:10px; margin:12px 0 13px;} .tm-set label{font-size:13.5px; font-weight:700; color:#fff; text-align:center;} .tm-set input{display:block; width:84px; height:54px; margin-top:3px; border-radius:12px; border:1.5px solid rgba(255,255,255,.35); background:#545C57; color:#fff; font:800 27px 'Nunito',sans-serif; text-align:center; user-select:text; -webkit-user-select:text;} .tm-snd{display:flex !important; align-items:center; gap:7px; margin:10px auto 0 !important; font-size:14px; font-weight:700; min-height:32px; color:#fff !important;}
@media print{ .tm{display:none;} } @media (prefers-reduced-motion:reduce){ .tm *{animation:none !important;} }`;
const I = { clock: <><circle cx="12" cy="13.5" r="7.5" /><path d="M12 9.5v4l2.6 1.6M9.5 2.8h5" /></>, pause: <path d="M8.5 6v12M15.5 6v12" />, play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />, small: <path d="M6 12h12" />, bell: <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5h4" />, mute: <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5h4M4 4l16 16" /> };
const Icon = ({ n, s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[n]}</svg>;

export default function FloatingTimer() {
  const { pathname } = useLocation(), [t, setT] = useState(load), [now, setNow] = useState(() => Date.now()), [move, setMove] = useState(null), box = useRef(null), grab = useRef(null);
  const save = useCallback((x) => { const n = { ...load(), ...x }; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private window: it still works until a reload */ } setNow(Date.now()); setT(n); }, []);
  useEffect(() => { const h = (e) => { if (e.key === KEY) { setNow(Date.now()); setT(load()); } }; window.addEventListener("storage", h); return () => window.removeEventListener("storage", h); }, []);
  const { state, end } = t, left = leftOf(t, now), on = state === "run" || state === "pause";
  useEffect(() => {
    if (state !== "run") return undefined;
    const tick = () => { const n = Date.now(); setNow(n); if (n < end + (audio?.state === "running" ? 0 : GRACE)) return; // with two tabs open, the one that can make a sound gets to ring first
      const s = load(); if (s.state !== "run") return setT(s); if (s.end > n) return setT(s); if (s.sound && n - s.end < 60000) ring(); save({ state: "done", at: s.end, view: "rest" }); };
    window.addEventListener("pointerdown", wake, { once: true }); // after a reload, the next press anywhere gets the bell ready again
    tick(); const stop = ticker(tick); document.addEventListener("visibilitychange", tick); return () => { stop(); window.removeEventListener("pointerdown", wake); document.removeEventListener("visibilitychange", tick); };
  }, [state, end, save]);
  useEffect(() => { const base = document.title.replace(/^(\d+:[\d:]+( paused)?|Time's up) · /, ""), want = on ? `${show(left)}${state === "pause" ? " paused" : ""} · ${base}` : state === "done" ? `Time's up · ${base}` : base; if (document.title !== want) document.title = want; }, [on, state, left, pathname]);

  const start = (sec) => { wake(); save({ state: "run", len: sec, end: Date.now() + sec * 1000, view: "rest" }); };
  const pause = () => save({ state: "pause", left: leftOf(load(), Date.now()) }), resume = () => { wake(); save({ state: "run", end: Date.now() + load().left * 1000 }); };
  const more = (sec) => { wake(); const s = load(); if (s.state === "run") save({ end: s.end + sec * 1000, len: s.len + sec }); else if (s.state === "pause") save({ left: s.left + sec, len: s.len + sec }); else start(sec); };
  // Dragging: it follows the finger, then sticks to the nearer side at that height.
  const down = (e) => { if (e.button || e.target.closest("input,.tm-row,.tm-snd")) return; const b = box.current.getBoundingClientRect(); grab.current = { x: e.clientX, y: e.clientY, l: b.left, b: window.innerHeight - b.bottom, w: b.width, h: b.height, on: false }; };
  useEffect(() => {
    const go = (e) => { const g = grab.current; if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.on && Math.hypot(dx, dy) < 7) return; g.on = true; g.at = { l: Math.min(window.innerWidth - g.w - 4, Math.max(4, g.l + dx)), b: Math.min(window.innerHeight - g.h - 4, Math.max(4, g.b - dy)) }; setMove(g.at); };
    const up = () => { const g = grab.current; grab.current = null; if (!g?.on) return; setMove(null); save({ side: g.at.l + g.w / 2 < window.innerWidth / 2 ? "left" : "right", y: Math.round(g.at.b) }); const stop = (e) => { e.stopPropagation(); e.preventDefault(); }; window.addEventListener("click", stop, { capture: true, once: true }); setTimeout(() => window.removeEventListener("click", stop, { capture: true }), 0); };
    window.addEventListener("pointermove", go); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); return () => { window.removeEventListener("pointermove", go); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
  }, [save]);

  if (pathname === "/demo") return null;
  const h = t.view === "card" ? 360 : 50, y = `min(${t.y === null ? "var(--tm-rest)" : `${t.y}px`}, calc(100dvh - ${h}px))`, say = state === "done" ? "Time's up" : on ? `${words(Math.max(60, left))} left${state === "pause" ? ", paused" : ""}` : "Timer";
  const toggle = state === "run" ? <button type="button" className="tm-ic" onClick={pause} aria-label="Pause the timer" title="Pause"><Icon n="pause" /></button> : <button type="button" className="tm-ic" onClick={resume} aria-label="Resume the timer" title="Resume"><Icon n="play" /></button>;
  const mins = left >= 6000 ? `${Math.floor(left / 3600)}:${pad(Math.floor((left % 3600) / 60))}` : left > 60 ? Math.ceil(left / 60) : left, unit = left >= 6000 ? "hr" : left > 60 ? "min" : "sec";
  return <aside ref={box} className={`tm ${t.side} ${state}${move ? " drag" : ""}`} aria-label="Study timer" style={{ "--y": y, ...(move ? { left: move.l, right: "auto", bottom: move.b } : {}) }} onPointerDown={down}><style>{css}{":root{--tm-rest:38px;} @media (max-width:760px){ :root{--tm-rest:84px;} }"}</style>
    {t.view === "card" ? <Card {...{ t, state, on, left, start, pause, resume, more, save }} />
      : t.small && state !== "done" ? <button type="button" className={on ? "tm-dot" : "tm-dot off"} onClick={() => save(on ? { small: false } : { view: "card" })} aria-label={`${say}. Open the timer`} title={say}>{on ? <><svg className="r" viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="21" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="3" /><circle cx="23" cy="23" r="21" fill="none" stroke="#F2C14E" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray={`${Math.max(0.5, (left / t.len) * 100)} 100`} transform="rotate(-90 23 23)" /></svg><b className={String(mins).length > 3 ? "s" : ""}>{mins}<small>{unit}</small></b></> : <Icon n="clock" s={18} />}</button>
        : <div className="tm-pill"><button type="button" className="t" onClick={() => save({ view: "card" })} aria-label={`${say}. Open the timer`}><Icon n="clock" /><span role={on ? "timer" : state === "done" ? "alert" : undefined}>{on ? show(left) : say}</span></button>{on && toggle}<button type="button" className="tm-ic" onClick={() => save(state === "done" ? { state: "idle" } : { small: true })} aria-label={state === "done" ? "Dismiss" : "Make the timer smaller"} title={state === "done" ? "Dismiss" : "Make it smaller"}><Icon n="small" /></button></div>}
  </aside>;
}

function Card({ t, state, on, left, start, pause, resume, more, save }) {
  const [set, setSet] = useState(() => ({ h: String(Math.floor(t.len / 3600)), m: String(Math.round((t.len % 3600) / 60)) })), num = (v) => Math.max(0, parseInt(v, 10) || 0), sec = Math.min(MAX, num(set.h) * 3600 + num(set.m) * 60);
  const pick = (m) => setSet({ h: String(Math.floor(m / 60)), m: String(m % 60) }), field = (k, name) => <label>{name}<input inputMode="numeric" maxLength={3} value={set[k]} onFocus={(e) => e.target.select()} onChange={(e) => setSet({ ...set, [k]: e.target.value.replace(/\D/g, "") })} onKeyDown={(e) => { e.stopPropagation(); if (e.key === "Enter" && sec) start(sec); }} /></label>;
  return <div className="tm-card"><div className="tm-head"><b>{state === "done" ? "Time's up" : state === "pause" ? "Paused" : state === "run" ? "Time left" : "Set a timer"}</b><button type="button" className="tm-ic" onClick={() => save({ view: "rest", ...(state === "done" ? { state: "idle" } : {}) })} aria-label="Close the timer card" title="Close"><Icon n="small" /></button></div>
    {on ? <><div className="tm-big" role="timer">{show(left)}</div><div className="tm-bar" aria-hidden="true"><i style={{ width: `${(left / t.len) * 100}%` }} /></div>
      <div className="tm-row"><button type="button" className="go" onClick={state === "run" ? pause : resume}>{state === "run" ? "Pause" : "Resume"}</button></div><div className="tm-row"><button type="button" onClick={() => more(300)}>+5 min</button><button type="button" onClick={() => start(t.len)}>Start over</button><button type="button" onClick={() => save({ state: "idle" })}>End</button></div></>
      : state === "done" ? <><p className="tm-say">{words(t.len)}, start to finish. You finished at {new Date(t.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}. Good work. Stand up, stretch, get some water.</p><div className="tm-row"><button type="button" className="go" onClick={() => save({ state: "idle", view: "rest" })}>Done</button></div><div className="tm-row"><button type="button" onClick={() => more(300)}>5 more min</button><button type="button" onClick={() => save({ state: "idle" })}>New timer</button></div></>
        : <><div className="tm-row four">{[25, 45, 60, 90].map((m) => <button key={m} type="button" aria-pressed={sec === m * 60} onClick={() => pick(m)}>{m} min</button>)}</div><div className="tm-set">{field("h", "Hours")}{field("m", "Minutes")}</div><div className="tm-row"><button type="button" className="go" disabled={!sec} onClick={() => start(sec)}>{sec ? `Start ${words(sec)}` : "Pick a time"}</button></div></>}
    <button type="button" className="tm-snd" aria-pressed={t.sound} onClick={() => { wake(); save({ sound: !t.sound }); }}><Icon n={t.sound ? "bell" : "mute"} s={18} />{t.sound ? "Bell on" : "Bell off"}</button></div>;
}
