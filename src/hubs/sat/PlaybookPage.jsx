// The SAT Playbook: how the test itself works, and how to use that. Score targets are worked out from the same estimate the practice tests use.
import { useState } from "react";
import { Link } from "react-router-dom";
import Shell from "./math/Shell";
import Rich from "./math/Rich";
import { SEC, scaled } from "./tests/store";
import { useSaved } from "./usePlan";

const css = `
.pb-toc{columns:2; column-gap:30px; margin:16px 0 0; padding-left:22px;} .pb-toc li{break-inside:avoid; margin:0 0 7px;} .pb a.in,.pb-toc a{color:#3D3470; font-weight:800;}
.pb ul,.pb ol.n{margin:10px 0 0; padding-left:23px;} .pb li{margin:0 0 9px;} .pb h3{font-size:22px; margin:0 0 8px;} .pb h4{font:800 17px/1.35 'Manrope',sans-serif; color:#2A2350; margin:18px 0 4px;}
.pb-code{background:#FFF6E3; border-left:6px solid #E8A33D; border-radius:0 12px 12px 0; padding:12px 17px; margin:14px 0 0 !important;}
.pb-wrap{overflow-x:auto; margin:12px 0 0;} .pb table{border-collapse:collapse; width:100%;} .pb th,.pb td{text-align:left; padding:9px 14px 9px 0; border-top:1px solid #E5E2F0; vertical-align:top;} .pb thead th{border:0; font-size:14.5px; color:#5F5B73;}
.pb-pick{display:flex; flex-wrap:wrap; gap:8px; margin:14px 0;} .pb-pick button{font:800 15.5px 'Nunito',sans-serif; border:1.5px solid #CFC9E8; background:#fff; color:#3D3470; border-radius:100px; padding:9px 17px; min-height:44px; cursor:pointer;} .pb-pick button[aria-pressed=true]{background:#3D3470; color:#fff;}
.pb-goal{display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:12px;} .pb-goal div{background:#F6F5FC; border-radius:14px; padding:14px 18px;} .pb-goal b{display:block; font:800 25px/1.3 'Manrope',sans-serif; color:#2A2350;}
.pb-do{list-style:none; padding:0 !important;} .pb-do label{display:flex; gap:12px; align-items:flex-start; cursor:pointer; padding:7px 0;} .pb-do input{width:21px; height:21px; margin-top:3px; accent-color:#3D3470; flex-shrink:0;} .pb-do .did{color:#7A768C; text-decoration:line-through;}
@media (max-width:640px){ .pb-toc{columns:1;} }`;
const need = (sec, goal) => { const n = SEC[sec].n * 2; for (let r = SEC[sec].hard; r <= n; r++) if (scaled(sec, "hard", r) >= goal) return r; return n; };
const PARTS = [["works", "How the test really works"], ["goal", "What your score takes"], ["time", "The clock"], ["guess", "Points for free"], ["math", "Math cheat codes"], ["read", "Reading and Writing cheat codes"], ["know", "What to know by heart"], ["plan", "The 10-week plan"], ["day", "Test day"]];
const In = ({ to, children }) => <Link className="in" to={to}>{children}</Link>;
const Part = ({ id, children }) => <section className="sm-card" id={id} style={{ scrollMarginTop: 14 }}><h3>{PARTS.find((p) => p[0] === id)[1]}</h3>{children}</section>;
const PLAN = [
  ["w1", "Week 1", "Take Practice Test 1 for your starting score. Take the four math placement tests. Then open Today's workout, put in your test date, and do it every day from here on."],
  ["w2", "Week 2", "Desmos course units 1 and 2. Master the Algebra types that are not green."],
  ["w3", "Week 3", "Finish Algebra. Do both grammar types: Punctuation, and Verbs and pronouns."],
  ["w4", "Week 4", "Desmos course unit 3. Start Advanced Math. Take Practice Test 2."],
  ["w5", "Week 5", "Desmos course units 4 and 5. Finish Advanced Math. Transitions and Student notes."],
  ["w6", "Week 6", "Data and Geometry. Evidence, and Tables and graphs. Pass the Desmos final. Take Practice Test 3."],
  ["w7", "Week 7", "Words, Purpose, Main ideas and Reasoning. Redo every miss. Take Practice Test 4."],
  ["w8", "Week 8", "Today's workout and mixed review every day. Take an official test in the Bluebook app."],
  ["w9", "Week 9", "Fix whatever is not green. Take Practice Test 5, and another official test."],
  ["w10", "Week 10", "Practice Test 6 early in the week. Then short mixed reviews only. Rest the day before."],
];
const DAY = [
  ["d1", "Bluebook is installed and updated, and exam setup is done. It opens about 5 days before the test and gives you an admission ticket."],
  ["d2", "Laptop or tablet is fully charged, and the charger is packed. It should last at least 3 hours."],
  ["d3", "Photo ID, admission ticket, pencils or pens for scratch work. A backup calculator is allowed if you want one."],
  ["d4", "A snack and water for the break. Phones and smartwatches must be off and put away."],
  ["d5", "Two easy questions of each kind at breakfast, just to wake up."],
];

export default function PlaybookPage() {
  const [goal, setGoal] = useState(700), [done, toggle] = useSaved();
  const Check = ({ id, children }) => <li><label className={done[id] ? "did" : ""}><input type="checkbox" checked={!!done[id]} onChange={() => toggle(id)} /><span>{children}</span></label></li>;
  return (
    <Shell narrow title="SAT Playbook" css={css} backTo="/sat" backLabel="← SAT Hub"><div className="pb">
      <section className="sm-card"><h2>The SAT is a game with rules. Learn the rules.</h2><p className="sm-lead">The test asks the same kinds of questions, in the same order, every single time. Knowing how it is built is worth points before you learn anything new.</p>
        <ol className="pb-toc">{PARTS.map(([id, n]) => <li key={id}><a href={`#${id}`}>{n}</a></li>)}</ol></section>

      <Part id="works"><div className="pb-wrap"><table><thead><tr><th>Section</th><th>Module 1</th><th>Module 2</th><th>Per question</th></tr></thead><tbody><tr><td><b>Reading and Writing</b></td><td>27 questions, 32 min</td><td>27 questions, 32 min</td><td>71 seconds</td></tr><tr><td>Break</td><td colSpan="3">10 minutes</td></tr><tr><td><b>Math</b></td><td>22 questions, 35 min</td><td>22 questions, 35 min</td><td>95 seconds</td></tr></tbody></table></div>
        <ul><li><b>Module 1 matters most.</b> Do well and module 2 is the harder one, which can reach 800. Do poorly and you get the easier one, which has a ceiling. So slow down on module 1 and protect the easy points.</li>
          <li><b>If module 2 feels hard, that is good news.</b> It means you are on the path to the high scores. Don't panic.</li>
          <li><b>Two questions in every module don't count.</b> The College Board is trying them out for later tests. If one looks bizarre, guess and move on. It may be worth nothing.</li>
          <li><b>Math runs from easy to hard</b> in each module. Question 3 is not a trick. Question 21 probably is.</li>
          <li><b>Reading and Writing comes in blocks,</b> always in the same order. Each kind of question starts easy again.</li>
          <li><b>Wrong answers cost nothing.</b> A blank and a wrong answer are the same. Never leave a blank.</li></ul></Part>

      <Part id="goal"><p>Pick a section score. This is about how many you need right, on the harder path.</p><div className="pb-pick" role="group" aria-label="Section score goal">{[600, 650, 700, 750, 800].map((g) => <button key={g} aria-pressed={g === goal} onClick={() => setGoal(g)}>{g}</button>)}</div>
        <div className="pb-goal">{["math", "rw"].map((s) => { const n = SEC[s].n * 2, r = need(s, goal); return <div key={s}>{SEC[s].name}<b>{r} of {n}</b>{r === n ? "Every one, or very close" : `You can miss about ${n - r}`}</div>; })}</div>
        <p style={{ margin: "14px 0 0", color: "#5F5B73", fontSize: 15.5 }}>These are estimates. The College Board doesn't publish its scoring, and harder questions count differently from easy ones.</p>
        <p className="pb-code"><b>Use it:</b> you don't need the three hardest questions to get a great score. You need to miss <b>none</b> of the easy ones.</p></Part>

      <Part id="time"><h4>Math: go around twice</h4><ol className="n"><li><b>First trip:</b> do every question you can see how to do. If you are stuck for 30 seconds, put down a guess, mark it, and move on.</li><li><b>Second trip:</b> go back to the marked ones, easiest first.</li><li><b>Last 3 minutes:</b> open the review page. Fill every blank. Reread what the last five questions asked for.</li></ol>
        <div className="pb-wrap"><table><thead><tr><th>Clock says</th><th>Math: you should be on</th><th>Reading and Writing: you should be on</th></tr></thead><tbody><tr><td>25:00 left</td><td>Question 9</td><td>Question 8</td></tr><tr><td>15:00 left</td><td>Question 16</td><td>Question 17</td></tr><tr><td>5:00 left</td><td>Done once, fixing marked ones</td><td>Question 25</td></tr></tbody></table></div>
        <h4>Practice being fast on purpose</h4><p>Two short sets in <In to="/sat/math/club">The 800 Club</In> train the clock. <b>Bank Time</b> is ten easy and medium questions in nine minutes. That is how you save minutes on the first half of a module. <b>The Hard Ten</b> is ten 800-level questions in twenty minutes. That is where you spend what you saved.</p>
        <h4>Reading and Writing: do it out of order</h4><p>The blocks always come in this order. Grammar is the fastest, so many top scorers do it first, while they are fresh.</p>
        <div className="pb-wrap"><table><thead><tr><th>Questions (about)</th><th>What they are</th><th>Try doing them</th></tr></thead><tbody><tr><td>1 to 7</td><td>Words, purpose, two texts</td><td>Second</td></tr><tr><td>8 to 14</td><td>Main ideas, evidence, graphs, reasoning</td><td>Last (they take longest)</td></tr><tr><td>15 to 21</td><td>Punctuation and grammar</td><td><b>First</b> (30 to 40 seconds each)</td></tr><tr><td>22 to 27</td><td>Transitions, student notes</td><td>Right after grammar</td></tr></tbody></table></div>
        <p className="pb-code"><b>Try it</b> on one practice test. If skipping around makes you nervous, go straight through. Both work.</p></Part>

      <Part id="guess"><ul><li><b>Never blank.</b> With 60 seconds left, fill every empty one with the same letter.</li><li><b>Cross out first.</b> Killing two bad choices turns a 25% guess into a 50% guess. Use the crossed-out <s>ABC</s> button.</li><li><b>Typed answers:</b> there are no choices to guess from, so spend your time there last. But still put a number in. Negative answers and fractions are allowed.</li><li><b>Answer the question they asked.</b> The most common wrong choice is a right number for a different question: <em>x</em> when they want <em>x</em> + 3, the radius when they want the diameter. Reread the last line before you click.</li></ul></Part>

      <Part id="math"><h4>1. Let the calculator do it</h4><p>Every math question allows Desmos. Learn the moves in the <In to="/sat/math/desmos">Desmos course</In> until your fingers know them.</p>
        <h4>2. Work backward from the choices</h4><p>If the choices are plain numbers, one of them is right. Try a middle one first. If it is too big, you have crossed out two at once.</p>
        <h4>3. Make up a number</h4><p>Letters in the choices? Pick an easy number for the letter, like 2 or 5, work it out, and see which choice matches. For percents with no starting number, start with <b>100</b>.</p>
        <h4>4. Read the letters like labels</h4><p><Rich>{"In ~y = 45 + 30x~, the number alone (45) is the **start**, and the number touching ~x~ (30) is the **change for each one**. In ~y = 500(1.06)^x~, 500 is the start and 1.06 means up 6% each time."}</Rich></p>
        <h4>5. Know when you are done</h4><p><Rich>{"If ~3x + 6 = 21~ and they want ~x + 2~, divide everything by 3: ~7~. Always look at what they want before you solve. Practice this with "}</Rich><In to="/sat/math/lin-expr">Find the value of an expression</In>.</p>
        <h4>6. Pictures are drawn to scale unless they say so</h4><p>If a figure doesn't say “not drawn to scale,” use your eyes to throw out silly answers.</p></Part>

      <Part id="read"><h4>1. Twins are both wrong</h4><p>A period and a semicolon do the same job. If two choices are the same except that one has a period and the other a semicolon, <b>neither</b> can be the answer. The same goes for transitions: if “However” and “Nevertheless” would both work, look again, because there is only one right answer.</p>
        <h4>2. The right answer is boring</h4><p>It says what the text says and no more. Be suspicious of <b>always, never, only, proves, all, impossible</b>. Words like <b>some, may, suggests</b> are safer.</p>
        <h4>3. One wrong word kills a choice</h4><p>Wrong choices are often 90% right. Read all the way to the end of each one.</p>
        <h4>4. The four kinds of wrong answer</h4><ul><li><b>True, but not the point.</b> It doesn't answer the question they asked.</li><li><b>Too strong.</b> The text said “some,” the choice says “all.”</li><li><b>Backward.</b> The right words, the wrong way around.</li><li><b>Never mentioned.</b> It sounds smart, but it isn't in the text.</li></ul>
        <h4>5. Read the question before the text</h4><p>It is short, and it tells you what to hunt for. For <In to="/sat/reading/synth">Student notes</In>, the goal in the question is all you need.</p>
        <h4>6. Say your own answer first</h4><p>On <In to="/sat/reading/words">words</In> and <In to="/sat/reading/trans">transitions</In>, cover the choices and fill the blank yourself. Then find the match.</p>
        <h4>7. Shorter is often right in grammar</h4><p>If there is no reason for a comma, there is no comma. Practice with <In to="/sat/reading/bound">Punctuation</In>.</p></Part>

      <Part id="know"><p>The reference sheet gives you areas, volumes, the Pythagorean theorem and the special right triangles. It does <b>not</b> give you these:</p>
        <div className="pb-wrap"><table><tbody>{[["Slope", "\\frac{y_2 - y_1}{x_2 - x_1}"], ["Line", "y = mx + b"], ["Quadratic formula", "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"], ["Number of solutions", "b^2 - 4ac: \\text{ positive 2, zero 1, negative 0}"], ["Vertex", "x = -\\frac{b}{2a}, \\quad y = a(x - h)^2 + k"], ["Sum of the solutions", "-\\frac{b}{a}"], ["Circle", "(x - h)^2 + (y - k)^2 = r^2"], ["Growth and decay", "y = a(1 \\pm r)^t"], ["Percent change", "\\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100"], ["Average", "\\text{total} = \\text{average} \\times \\text{how many}"], ["Trig", "\\sin = \\frac{\\text{opp}}{\\text{hyp}}, \\; \\cos = \\frac{\\text{adj}}{\\text{hyp}}, \\; \\tan = \\frac{\\text{opp}}{\\text{adj}}"], ["Trig partners", "\\sin x^\\circ = \\cos (90 - x)^\\circ"], ["Slice of a circle", "\\frac{\\text{angle}}{360} \\times \\text{whole circle}"], ["Radians", "180^\\circ = \\pi"]].map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td><Rich>{`~${b}~`}</Rich></td></tr>)}</tbody></table></div></Part>

      <Part id="plan"><p>Aim for 30 to 45 minutes most days, plus one long sitting for each full test. <b>The engine is <In to="/sat/today">Today's workout</In>.</b> It brings back everything you learn after 1, 3 and 7 days, so week 2 is still in your head in week 10. Check things off as you go.</p><ul className="pb-do">{PLAN.map(([id, w, x]) => <Check key={id} id={id}><b>{w}.</b> {x}</Check>)}</ul>
        <p style={{ margin: "14px 0 0" }}><b>Going for the top?</b> Learn the regular lessons first. Once a skill feels easy, its 800-level questions are waiting in <In to="/sat/math/club">The 800 Club</In>. Beat them to earn that skill's patch, and the patches move you from white belt to black. A missed one there never sends a skill back to Day 1, so go ahead and swing.</p>
        <p className="pb-code"><b>The rule that matters most:</b> after every test, spend as long on the ones you missed as you spent taking it. That is where the points come from.</p>
        <div className="sm-row" style={{ marginTop: 16 }}><Link className="sm-btn" to="/sat/tests">Practice tests</Link><Link className="sm-btn lite" to="/sat/math">Math map</Link><Link className="sm-btn lite" to="/sat/reading">Reading map</Link></div></Part>

      <Part id="day"><ul className="pb-do">{DAY.map(([id, x]) => <Check key={id} id={id}>{x}</Check>)}</ul><h4>In the room</h4><ul><li>When Math starts, open the calculator and set it to <b>Degrees</b> first.</li><li>Write on your scratch paper. Don't do steps in your head.</li><li>If you blank, skip two questions and come back. It nearly always returns.</li></ul></Part>
    </div></Shell>
  );
}
