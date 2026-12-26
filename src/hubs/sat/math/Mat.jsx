// Jiu-jitsu and the SAT: the same way of getting good at something. Used on the 800 Club and Desmos Course pages.
// Written so it makes sense to a student who has never trained: every mat word is explained where it's used.
import { Link } from "react-router-dom";
import Belt from "./Belt";
import Rich from "./Rich";

const css = `
.mt-steps{list-style:none; margin:16px 0 0; padding:0; counter-reset:m;} .mt-steps li{counter-increment:m; position:relative; padding:0 0 18px 54px; min-height:44px;} .mt-steps li::before{content:counter(m); position:absolute; left:0; top:0; width:36px; height:36px; border-radius:50%; display:grid; place-items:center; background:#2A2350; color:#FFD978; font:800 17px 'Manrope',sans-serif;} .mt-steps li:not(:last-child)::after{content:""; position:absolute; left:17px; top:40px; bottom:4px; width:2px; background:#DDD8F0;} .mt-steps li:last-child{padding-bottom:0;}
.mt-steps b{display:block; font:800 17.5px/1.3 'Manrope',sans-serif; color:#2A2350; padding-top:6px;} .mt-steps span{display:block; margin-top:3px;} .mt-steps a{color:#3D3470; font-weight:800;}
.mt-grips{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr)); gap:12px; margin:16px 0 14px;} .mt-grips>div{background:#F7F6FC; border-radius:14px; padding:14px 17px;} .mt-grips p{margin:4px 0 0;} .mt-grips .sm-kick{margin:0 !important;} .mt-grips .fix{color:#1D6237; font-weight:700;}
.mt-belts{list-style:none; margin:16px 0 0; padding:0; display:grid; gap:12px;} .mt-belts li{display:grid; grid-template-columns:104px minmax(0,1fr); gap:16px; align-items:center;} .mt-belts b{color:#2A2350;}`;

const Steps = ({ list }) => <ol className="mt-steps">{list.map(([a, b, to, link]) => <li key={a}><b>{a}</b><span>{b}{to && <> <Link to={to}>{link}</Link></>}</span></li>)}</ol>;

const LADDER = [
  ["Drill the technique", "A partner lets you do the move slowly until your body knows it. Here, that's the lesson and its 10 practice questions. Nobody is fighting back yet, and that's the point."],
  ["Add some resistance", "Now your partner pushes back a little. That's the mastery check: new numbers, a clock, and 5 for 5."],
  ["Same position, different grip", "Your partner changes one small thing, and the move you know needs an adjustment. That's an 800-level question. Beat all 4 and the patch is yours."],
  ["Roll", "Rolling is live sparring: nobody tells you what's coming. Mixed review is a friendly roll. The Hard Ten is a roll with someone better than you.", "/sat/math/club/drill", "Roll the Hard Ten"],
  ["Compete", "Six practice tests, with real timing. By test day, it's one more match in a room you already know.", "/sat/tests", "Practice tests"],
];
const GRIPS = [
  ["The position you drilled", "Solve ~x^2 - 6x + 8 = 0~.", "Factor it, or click the dots: 2 and 4."],
  ["They switch grips", "What is the **sum** of the solutions of ~x^2 - 6x + 8 = 0~?", String.raw`Don't solve it. The sum is ~-\frac{b}{a} = 6~.`],
  ["They switch again", "~x^2 - 6x + c = 0~ has exactly one solution. What is ~c~?", "Now you want ~b^2 - 4ac = 0~. So ~36 - 4c = 0~, and ~c = 9~."],
];
const MEANING = [
  ["White", "Know where you are. Read a question and name its type. Most of the battle is not panicking."],
  ["Blue", "Have an answer for every common position. Nothing ordinary surprises you."],
  ["Purple", "Connect the moves. One step sets up the next, and hard questions turn into two easy ones."],
  ["Brown", "Waste nothing. Fewer steps, fewer slips, and time left over."],
  ["Black", "The basics, done so well they look like magic. That was the secret the whole time."],
];

/** The 800 Club: how training turns into rank, what an 800-level question really is, and what each belt means. */
export function MatClub() {
  return <><style>{css}</style>
    <section className="sm-card"><h3>Train it like jiu-jitsu</h3><p style={{ margin: "4px 0 0" }}>Nobody walks in on the first day and wins a match. There's an order to it, and this course follows the same one.</p><Steps list={LADDER} /></section>
    <section className="sm-card"><h3>Same position, different grip</h3><p style={{ margin: "4px 0 0" }}>Hard questions are rarely new. They're a position you know with one thing changed. When it feels strange, don't throw out the technique. Ask two things: <b>what position is this, and what did they change?</b></p>
      <div className="mt-grips">{GRIPS.map(([a, q, fix]) => <div key={a}><p className="sm-kick">{a}</p><p><Rich>{q}</Rich></p><p className="fix"><Rich>{fix}</Rich></p></div>)}</div><p style={{ margin: 0 }}>It was a quadratic all three times. The person who sees that only has to adjust. Everyone else starts over from nothing.</p></section>
    <section className="sm-card"><h3>What each belt means</h3><ol className="mt-belts">{MEANING.map(([name, say]) => <li key={name}><Belt name={name} width={104} label="" /><span><b>{name}.</b> {say}</span></li>)}</ol>
      <p style={{ margin: "18px 0 0" }}><b>And when you get caught, tap.</b> Tapping just means “you got me, let's reset.” Every black belt has done it thousands of times. A missed question is a tap. See how they got you, and go again.</p></section></>;
}

/** The Desmos Course: learning the calculator goes in the same order as learning to roll. */
export function MatDesmos({ home }) {
  return <details className="sm-card"><style>{css}</style><summary style={{ cursor: "pointer", font: "800 20px 'Manrope',sans-serif", color: "#2A2350" }}>How you'll get good at it</summary>
    <p style={{ margin: "12px 0 0" }}>Learning Desmos is a lot like learning to roll in jiu-jitsu. (Rolling is live sparring.) You don't start there. You build up to it.</p>
    <Steps list={[["Learn one move", "Slowly, with every step shown. One move done right beats ten you sort of remember."], ["Drill it", "3 in a row, no help. You're teaching your hands, so your head is free for the question."], ["Know when to use it", "Anyone can do a move when they're told to. The skill is seeing the opening.", `${home}/choose`, "Which tool?"], ["Roll", "Ten questions, any move, on the clock. Nobody tells you what's coming.", `${home}/sprint`, "The final exam"]]} /></details>;
}
