// The big moments: a gold mark on the Club 5 crest, an 800 Club patch, a new stripe or belt. A short full-screen celebration, one item at a time.
// items = [{ art, kick, title, text }]. The art animates itself through the mo- classes (Crest.jsx, Patch.jsx, Belt.jsx); this file holds the motion.
// Every animation runs "from" something to the normal look, so with reduced motion (or none at all) the finished picture simply shows.
import { useEffect, useRef, useState } from "react";

const css = `
.mo{border:0; padding:0; margin:0; width:100vw; height:100dvh; max-width:none; max-height:none; overflow:hidden auto; color:#F3F1E6; font-family:'Nunito',sans-serif; background:radial-gradient(circle at 50% 38%,#47693D 0,#23371D 45%,#0D160A 100%);} .mo.navy{background:radial-gradient(circle at 50% 38%,#54479A 0,#2A2350 45%,#110D26 100%);} .mo.black{background:radial-gradient(circle at 50% 38%,#5B4D26 0,#221E15 48%,#080807 100%);} .mo::backdrop{background:#0B0F09;}
.mo-in{position:relative; overflow:hidden; min-height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:26px 20px; box-sizing:border-box;}
.mo-stage{position:relative; pointer-events:none; width:320px; height:290px; display:grid; place-items:center;} .mo-stage>svg{position:relative; z-index:2; filter:drop-shadow(0 14px 22px rgba(0,0,0,.45));}
.mo-rays{position:absolute; left:50%; top:50%; width:760px; height:760px; margin:-380px 0 0 -380px; background:repeating-conic-gradient(rgba(255,217,120,.17) 0 9deg,transparent 9deg 24deg); -webkit-mask:radial-gradient(circle,#000 12%,transparent 62%); mask:radial-gradient(circle,#000 12%,transparent 62%); animation:mo-turn 60s linear infinite,mo-fade .9s calc(var(--hit) - .1s) backwards;}
.mo-ring{position:absolute; left:50%; top:50%; width:300px; height:300px; margin:-150px 0 0 -150px; border-radius:50%; border:5px solid #FFE9A8; opacity:0; animation:mo-ring .9s var(--hit) ease-out;}
.mo-bit{position:absolute; left:50%; top:50%; width:11px; height:11px; margin:-5px; background:#FFD978; opacity:0; z-index:1; animation:mo-bit 1.25s var(--hit) cubic-bezier(.12,.7,.3,1);}
/* the rays reach far past the badge: without these two rules they sit on top of the words and catch the clicks */ .mo-kick,.mo h2,.mo-say,.mo-go{position:relative; z-index:3;}
.mo .mo-in .mo-kick{margin:16px 0 0; font-weight:800; font-size:16px; color:#FFD978;} .mo .mo-in h2{margin:3px 0 0; font:800 38px/1.18 'Manrope',sans-serif; color:#fff;} .mo .mo-in .mo-say{text-wrap:balance; margin:10px 0 0; font-size:19px; line-height:1.5; max-width:44ch;} .mo-kick,.mo h2,.mo-say,.mo-go{animation:mo-up .55s calc(var(--hit) + .25s) ease-out backwards;} .mo-say{animation-delay:calc(var(--hit) + .4s);} .mo-go{animation-delay:calc(var(--hit) + .55s); margin-top:22px; display:flex; flex-direction:column; align-items:center; gap:6px;}
.mo-go button{font-family:inherit; cursor:pointer; border:0; font-weight:800;} .mo-main{background:#E8A33D; color:#2A1C00; font-size:18px; border-radius:100px; padding:13px 34px; min-height:50px;} .mo-main:hover{background:#F2B55A;} .mo-re{background:none; color:#E9E3D2; font-size:15px; padding:9px 12px; min-height:44px; text-decoration:underline; text-underline-offset:3px;} .mo button:focus-visible{outline:3px solid #fff; outline-offset:3px;}
.mo .mo-crest{animation:mo-in .5s ease-out backwards,mo-hit .4s var(--hit) ease-out;} .mo .mo-mark{transform-box:fill-box; transform-origin:center; animation:mo-fly var(--hit) cubic-bezier(.55,0,.75,.35) backwards;} .mo .mo-flare{transform-box:fill-box; transform-origin:center; opacity:0; animation:mo-flare .8s var(--hit) ease-out;}
.mo .mo-patch{animation:mo-stamp var(--hit) cubic-bezier(.6,0,.9,.4) backwards,mo-hit .4s var(--hit) ease-out;} .mo .mo-sew{animation:mo-sew 1.2s calc(var(--hit) + .15s) linear backwards;} .mo .mo-star{transform-box:fill-box; transform-origin:center; animation:mo-star .6s calc(var(--hit) + 1.2s) cubic-bezier(.3,1.7,.5,1) backwards;}
.mo .mo-belt{animation:mo-drop var(--hit) cubic-bezier(.6,0,.9,.4) backwards,mo-hit .4s var(--hit) ease-out;} .mo .mo-still{animation:mo-in .5s ease-out backwards,mo-hit .4s var(--hit) ease-out;} .mo .mo-stripe{animation:mo-stripe var(--hit) cubic-bezier(.6,0,.9,.4) backwards;}
.mo .mo-shine{transform-box:view-box; transform:translateX(150%); animation:mo-shine 1s calc(var(--hit) + var(--sh,.35s)) ease-in-out backwards;}
@keyframes mo-turn{to{transform:rotate(360deg);}} @keyframes mo-fade{from{opacity:0;}} @keyframes mo-in{from{opacity:0; transform:scale(.8);}} @keyframes mo-up{from{opacity:0; transform:translateY(16px);}}
@keyframes mo-hit{0%{transform:scale(1);} 30%{transform:scale(1.07) rotate(-1.2deg);} 65%{transform:scale(.985) rotate(.7deg);} 100%{transform:scale(1);}} @keyframes mo-ring{from{opacity:.95; transform:scale(.35);} to{opacity:0; transform:scale(1.9);}}
@keyframes mo-bit{0%{opacity:0; transform:rotate(var(--a)) translateX(60px) rotate(45deg) scale(1.3);} 12%{opacity:1;} 100%{opacity:0; transform:rotate(var(--a)) translateX(var(--d)) rotate(225deg) scale(.4);}}
@keyframes mo-fly{0%{opacity:0; transform:translate(var(--dx),var(--dy)) scale(1);} 28%{opacity:1; transform:translate(var(--dx),var(--dy)) scale(6.5);} 58%{opacity:1; transform:translate(var(--dx),var(--dy)) scale(5.8);} 100%{transform:translate(0,0) scale(1);}} @keyframes mo-flare{from{opacity:1; transform:scale(.2);} to{opacity:0; transform:scale(2.4);}}
@keyframes mo-stamp{0%{opacity:0; transform:translateY(-30px) scale(2.5) rotate(-24deg);} 45%{opacity:1; transform:translateY(-24px) scale(2.2) rotate(-18deg);} 100%{transform:scale(1) rotate(0);}} @keyframes mo-sew{from{stroke-dashoffset:100;}} @keyframes mo-star{from{opacity:0; transform:scale(0) rotate(-140deg);}}
@keyframes mo-drop{0%{opacity:0; transform:translateY(-210px) rotate(-9deg);} 40%{opacity:1; transform:translateY(-150px) rotate(-6deg);} 100%{transform:translateY(0) rotate(0);}} @keyframes mo-stripe{0%,30%{opacity:0; transform:translate(-90px,-150px);} 60%{opacity:1; transform:translate(-60px,-100px);} 100%{transform:translate(0,0);}} @keyframes mo-shine{from{transform:translateX(-150%);}}
@media (max-width:620px){ .mo .mo-in h2{font-size:29px;} .mo .mo-in .mo-say{font-size:17.5px;} .mo-stage{height:260px;} } @media (max-height:640px){ .mo-stage{height:235px;} .mo-stage>svg{max-height:225px;} }
@media (prefers-reduced-motion:reduce){ .mo *{animation:none !important;} }`;
const BITS = Array.from({ length: 18 }, (_, i) => ({ "--a": `${i * 20 + (i % 3) * 5}deg`, "--d": `${190 + (i % 4) * 42}px`, ...(i % 3 === 1 ? { background: "#FFF3CF", width: 7, height: 7 } : {}) }));

/** The bright band that sweeps across a badge. Goes last inside its svg, clipped to its outline. */
export function Shine({ clip, x = 0, y = 0, w, h }) { return <g clipPath={clip} aria-hidden="true"><g className="mo-shine"><path d={`M${x + w * 0.36} ${y}h${w * 0.2}l${-w * 0.18} ${h}h${-w * 0.2}z`} fill="#fff" opacity=".55" /></g></g>; }

/** glow: another subject's background, in place of the green one. */
export default function Moment({ items, tone = "", glow, onDone }) {
  const box = useRef(null), opened = useRef(0), [at, setAt] = useState(0), [n, setN] = useState(0), it = items[at];
  useEffect(() => { const d = box.current; if (!d.open) d.showModal(); return () => d.close(); }, []);
  useEffect(() => { opened.current = Date.now(); }, [at]);
  const go = () => { if (Date.now() - opened.current < 700) return; if (at + 1 < items.length) setAt(at + 1); else onDone(); }; // a key still held down from the last question can't skip it
  return <dialog ref={box} className={`mo ${it.tone || tone}`} aria-labelledby="mo-t" style={glow && !(it.tone || tone) ? { background: glow } : undefined} onCancel={(e) => { e.preventDefault(); go(); }}><style>{css}</style>
    <div className="mo-in" key={`${at}-${n}`} style={{ "--hit": it.hit || "1.35s" }}><div className="mo-stage" aria-hidden="true"><i className="mo-rays" /><i className="mo-ring" />{BITS.map((b, i) => <i key={i} className="mo-bit" style={b} />)}{it.art}</div>
      <p className="mo-kick">{it.kick}</p><h2 id="mo-t">{it.title}</h2><p className="mo-say">{it.text}</p>
      <div className="mo-go"><button type="button" className="mo-main" autoFocus onClick={go}>{at + 1 < items.length ? "There's more" : "Keep going"}</button><button type="button" className="mo-re" onClick={() => setN(n + 1)}>Watch it again</button></div></div></dialog>;
}
