// The first thing on every plan: a one-time walkthrough of the game, the training, the reviews and the belts.   /sat/start
// Every step has something to do before Next opens. Finishing it opens the rest of the course (see started.js).
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import Shell from "../math/Shell";
import Rich from "../math/Rich";
import Belt from "../math/Belt";
import Patch from "../math/Patch";
import { TYPES } from "../math/types";
import { MOVES } from "../math/desmosMoves";
import { BELTS, rank } from "../math/club";
import { saveStart, useStart } from "./started";
import { useReview } from "./store";

const css = `
.sp-bar{display:flex; gap:6px; margin:0 0 8px;} .sp-bar i{flex:1; height:8px; border-radius:5px; background:#E4E0F0;} .sp-bar i.on{background:#E8A33D;}
.sp h2{font-size:29px !important; outline:none;} .sp p{font-size:18px; margin:12px 0 0;} .sp-do{background:#F7F6FC; border-radius:16px; padding:18px 20px; margin:20px 0 0;} .sp-do>b:first-child{display:block; font:800 17.5px 'Manrope',sans-serif; color:#2A2350; margin-bottom:12px;}
.sp-cards{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr)); gap:10px;} .sp-c{font:400 16.5px/1.5 'Nunito',sans-serif; text-align:left; color:#2B2A33; background:#fff; border:2px solid #BDB6DC; border-radius:14px; padding:13px 16px; min-height:58px; cursor:pointer;} .sp-c b{display:block; font:800 17px/1.35 'Manrope',sans-serif; color:#2A2350;} .sp-c span{display:block; margin-top:4px;} .sp-c small{font-size:14px; font-weight:800; color:#5D5785;} .sp-cards.four{grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));} .sp-cards.four .sp-c{display:flex; flex-direction:column; justify-content:flex-start;} .sp-c.on{background:#FFF8E8; border-color:#E8A33D; cursor:default;} .sp-c:not(.on):hover{border-color:#3D3470;}
.sp-c.good{background:#EAF6ED; border-color:#3E9A5C;} .sp-c.bad{background:#FCE6DA; border-color:#D9704A;} .sp-say{border-radius:12px; padding:12px 16px; margin:12px 0 0 !important; background:#EAF6ED; color:#1D4A2B;} .sp-say.n{background:#FCE6DA; color:#6E2C0B;}
.sp-belt{display:flex; flex-wrap:wrap; align-items:center; gap:14px 26px;} .sp-belt>div{flex:1 1 230px;} .sp-belt strong{display:block; font:800 22px 'Manrope',sans-serif; color:#2A2350;} .sp-do input[type=range]{width:100%; height:44px; accent-color:#3D3470; margin:10px 0 0; cursor:pointer;}
.sp-days{display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin:18px 0 0; padding:0; list-style:none;} .sp-days li{background:#FFF6E3; border:1.5px solid #E8C27A; border-radius:12px; padding:10px 12px; font-size:15.5px; line-height:1.4;} .sp-days b{display:block; font:800 17px 'Manrope',sans-serif; color:#2A2350;}
.sp-nav{display:flex; justify-content:space-between; align-items:center; gap:12px; margin:24px 0 0;} .sp-nav small{font-size:15px; color:#5F5B73; text-align:right;} .sp ol.sp-list{margin:14px 0 0; padding-left:24px; font-size:18px;} .sp-list li{margin:0 0 9px;}
@media (max-width:620px){ .sp h2{font-size:24px !important;} .sp p,.sp ol.sp-list{font-size:17px;} .sp-days{grid-template-columns:1fr 1fr;} }`;

/** Cards that open one at a time. The step is done when they're all open. */
function Open({ say, list, ok }) {
  const [on, setOn] = useState([]);
  return <div className="sp-do"><b>{say}</b><div className="sp-cards four">{list.map(([a, b], i) => { const yes = on.includes(i); return <button key={a} type="button" className={`sp-c${yes ? " on" : ""}`} aria-expanded={yes} onClick={() => { if (yes) return; const n = [...on, i]; setOn(n); if (n.length === list.length) ok(); }}><b>{a}</b>{yes ? <span>{b}</span> : <small>Tap to open</small>}</button>; })}</div></div>;
}
/** One easy question. Wrong picks explain themselves, and you go again. list = [choice, what to say back]; right = the index of the answer. */
function Pick({ ask, list, right, ok }) {
  const [a, setA] = useState(-1);
  return <div className="sp-do"><b><Rich>{ask}</Rich></b><div className="sp-cards" role="group" aria-label="Choices">{list.map(([c], i) => <button key={c} type="button" className={`sp-c${a === i ? (i === right ? " good" : " bad") : ""}`} disabled={a === right} onClick={() => { setA(i); if (i === right) ok(); }}><b><Rich>{c}</Rich></b></button>)}</div>
    {a >= 0 && <p className={`sp-say${a === right ? "" : " n"}`} role="status"><Rich>{list[a][1]}</Rich></p>}</div>;
}
function Climb({ ok }) {
  const [n, setN] = useState(0), all = TYPES.length, r = rank(n, all);
  return <div className="sp-do"><b>Slide it all the way to black belt</b><div className="sp-belt"><Belt name={r.name} stripes={r.stripes} width={210} /><div aria-live="polite"><strong>{r.label}</strong>{n} of {all} patches</div></div>
    <input type="range" min="0" max={all} value={n} aria-label="Patches earned" aria-valuetext={`${n} patches, ${r.label}`} onChange={(e) => { const v = Number(e.target.value); setN(v); if (v === all) ok(); }} />
    {n === all && <p className="sp-say" role="status">It took you two seconds here. It'll take longer for real, and that's why it's worth something.</p>}</div>;
}

const STEPS = [
  { name: "This is a game, and it can be beaten", body: ({ ok }) => <>
    <p>The SAT calls it a math test. Look closer. It has rules, a clock, a scoreboard and another team. That's a game. Games can be learned, and people who train for them beat people who just show up.</p>
    <p>So this isn't one more math class. You're a player, and this is your training.</p>
    <Open ok={ok} say="Meet the game. Open all four." list={[["The field", "44 math questions, in two rounds of 35 minutes. Do well in round one and round two opens the door to the top scores."], ["The other team", `The people who write the test. They use the same ${TYPES.length} kinds of questions again and again and change the numbers. We call them plays, and you'll learn every one.`], ["Their tricks", "Most wrong answers come from a mistake somebody makes every year. You'll see the traps before they see you."], ["Your equipment", `A graphing calculator called Desmos, allowed on every math question. You'll learn ${MOVES.length} moves with it. Most students only use it to multiply.`]]} /></> },
  { name: "Same position, different grip", body: ({ ok }) => <>
    <p>In jiu-jitsu, you learn a move from one position. Then you try it for real, and your partner grabs you a little differently. You don't throw the move away. You adjust.</p>
    <p>Hard SAT questions work the same way. They're almost never new. They're a play you know with one thing changed. So when one looks strange, ask: <b>what position is this, and what did they change?</b></p>
    <Pick ok={ok} right={1} ask="You've learned to solve ~x + 3 = 10~. Now they ask: “If ~x + 3 = 10~, what is ~x + 5~?” What changed?" list={[["Everything. It's a new kind of question.", "It only looks that way, and that's what they're counting on. The equation is exactly the same one. Look at what they're asking for."], ["Only what they ask for", "That's it. Same position, new grip. ~x + 5~ is 2 more than ~x + 3~, so the answer is 12. You just did what the hard questions ask you to do."], ["The equation", "Look again: ~x + 3 = 10~ both times. The part that moved is at the end of the question."]]} /></> },
  { name: "How you make a play yours", body: ({ ok }) => <>
    <p>Nobody walks into a gym and starts with live sparring. You drill first, then somebody pushes back. Every play in this course goes in that order.</p>
    <Open ok={ok} say="Open them in order." list={[["1. Learn it", "The lesson shows you how to spot the play, how to beat it, and how they'll try to trick you."], ["2. Drill it", "10 practice questions with coaching after each one. Miss as many as you need to. That's what practice is for."], ["3. Prove it", "The mastery check: 5 new questions on a clock. Get all 5 and the play turns green on your map."], ["4. Beat the hard version", "4 questions at the 800 level, the kind most players skip. Get all 4 in one try and you earn a patch. No rush on this one. Go for it when the play feels easy."]]} /></> },
  { name: "Why things keep coming back", body: ({ ok }) => <>
    <p>Your brain throws out most of what it learns within days, unless you make it pull the memory back out. So everything you learn returns on a schedule.</p>
    <ol className="sp-days"><li><b>Day 0</b>You learn it</li><li><b>Day 1</b>Prove it wasn't luck</li><li><b>Day 3</b>Harder, on purpose</li><li><b>Day 7</b>With an 800-level question</li></ol>
    <p>Then it comes back at two weeks, a month and two months, so it's still there on test day. You don't have to keep track of any of it. Your plan does.</p>
    <Pick ok={ok} right={2} ask="You miss a review. What happens?" list={[["You lose your belt", "Never. A patch is yours for good once you earn it, and so is every stripe and belt."], ["Nothing. It goes away.", "It would be nice, but then you'd meet it again on test day. It comes back so you can fix it now."], ["You tap, reset and go again", "Exactly. In jiu-jitsu, tapping means “you got me, let's reset,” and every black belt has done it thousands of times. The skill goes back to Day 1 and you get it next time. If only the 800-level question got you, you just get a rematch."]]} /></> },
  { name: "Your belt", body: ({ ok }) => <>
    <p>You start as a white belt, like everybody. The hard questions are how you move up, and that's called <b>the 800 Club</b>, because 800 is a perfect math score.</p>
    <div className="sp-belt" style={{ margin: "16px 0 0" }}><Patch size={92} label="An 800 Club patch" /><div><b>A patch</b> means you beat one kind of question at the 800 level. There are {TYPES.length}. <b>Patches earn stripes, and stripes lead to the next belt.</b> Blue takes {BELTS[1][1]} patches. Black takes all of them.</div></div>
    <Climb ok={ok} />
    <p>Your belt shows up beside your lessons, so you'll always know where you stand. Nobody is born a black belt. A black belt is a white belt who never quit.</p></> },
  { name: "What to do each day", body: ({ ok, words }) => <>
    <p>Open <b>Today's workout</b>. That's the whole job. It already knows what's next, in an order where each play builds on the one before it.</p>
    <ol className="sp-list"><li><b>Review</b> whatever came back today. Answer from memory first.</li><li><b>Learn</b> what's new. It's usually one or two things.</li>{words && <li><b>Words.</b> About three minutes.</li>}</ol>
    <p>Then stop. A little every day beats a lot on Sunday. Your calendar shows the whole road, and each skill changes color as it gets stronger.</p>
    <Pick ok={ok} right={1} ask="You miss a day. What do you do?" list={[["Do double tomorrow", "Cramming is how people burn out. The plan already spread it out for you."], ["Just open the next workout", "Right. The plan moves things over by itself. If you have some extra time on another day, a bonus skill helps you catch back up."], ["Start the whole plan over", "No way. Everything you've learned stays learned."]]} /></> },
  { name: "Slap, bump, roll", last: true, body: ({ ok, done }) => <>
    <p>Before every roll in jiu-jitsu, partners slap hands and bump fists. It means: I'm here, I'm ready, let's work.</p>
    <p>Here's what you know now. It's a game. It has {TYPES.length} plays, and you'll learn them all. Hard questions are plays you know with a different grip. When you get caught, you tap and go again. And your belt keeps score.</p>
    <div className="sp-do"><b>{done ? "You're in. Let's train." : "Ready?"}</b>{!done && <button type="button" className="sm-btn gold" style={{ fontSize: 18, padding: "15px 30px" }} onClick={ok}>Slap, bump. I'm in.</button>}
      {done && <div className="sm-row"><Link className="sm-btn" to="/sat/today">Go to today's workout</Link><Link className="sm-btn lite" to="/sat/plan">See my calendar</Link></div>}</div></> },
];

export default function StartPage() {
  const s = useStart(), { state } = useLocation(), [was] = useState(s.done), [i, setI] = useState(() => (s.done ? 0 : Math.min(s.step, STEPS.length - 1))), [ok, setOk] = useState({}), [mine, setMine] = useState(false), head = useRef(null), words = useReview().plan?.words !== false;
  const step = STEPS[i], open = ok[i] || !!was || i < s.step, go = (n) => { setI(n); if (!s.done && n > s.step) saveStart({ step: n }); window.scrollTo(0, 0); setTimeout(() => head.current?.focus({ preventScroll: true }), 0); };
  useEffect(() => { window.scrollTo(0, 0); }, []);
  if (state?.from && s.done && !was && !mine) return <Navigate to={state.from} replace />; // finished on another device, and the news just arrived
  const Body = step.body, pass = () => { setOk((x) => ({ ...x, [i]: true })); if (step.last) { setMine(true); saveStart({ done: Date.now() }); } };
  return <Shell narrow free belt={false} title="Start here" css={css} backTo="/sat" backLabel="← SAT Hub">
    <section className="sm-card sp"><div className="sp-bar" role="img" aria-label={`Step ${i + 1} of ${STEPS.length}`}>{STEPS.map((x, k) => <i key={x.name} className={k <= i ? "on" : ""} />)}</div>
      <p className="sm-kick" style={{ fontSize: 14.5 }}>{i + 1} of {STEPS.length}{i === 0 && !was ? ". Do this once, and then you're off." : ""}</p><h2 ref={head} tabIndex={-1}>{step.name}</h2>
      <Body key={i} ok={pass} done={!!s.done} words={words} />
      <div className="sp-nav">{i > 0 ? <button type="button" className="sm-btn lite" onClick={() => go(i - 1)}>Back</button> : <span />}{!step.last && (open ? <button type="button" className="sm-btn" onClick={() => go(i + 1)}>Next</button> : <small>Finish the box above to keep going</small>)}</div></section></Shell>;
}
