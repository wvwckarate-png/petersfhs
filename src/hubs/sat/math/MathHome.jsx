import { Link } from "react-router-dom";
import Shell from "./Shell";
import Watch from "../Watch";
import { HOME_VIDEOS } from "../videos";
import { AREAS, TYPES } from "./types";
import { MOVES } from "./desmosMoves";
import { rank } from "./club";
import Patch from "./Patch";
import { STATUS, statusOf, useProgress } from "./store";
import { inOrder } from "../review/NextUp";
import { useReview } from "../review/store";

const css = `
.mm-note{margin:26px 0 0; color:#5F5B73; font-size:16px;}
.mm-how summary{cursor:pointer; font:800 21px 'Manrope',sans-serif; color:#2A2350;} .mm-how>p{margin:12px 0 0;} .mm-how dl{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr)); gap:12px; margin:18px 0 0;} .mm-how dl div{background:#F7F6FC; border-radius:14px; padding:14px 17px;} .mm-how dt{font:800 17px 'Manrope',sans-serif; color:#2A2350;} .mm-how dd{margin:4px 0 0; line-height:1.5;} .mm-how a{color:#3D3470; font-weight:800;} .mm-how .mm-end{font-weight:700; margin-top:18px;}
.mm-top{display:grid; grid-template-columns:minmax(0,1.25fr) minmax(0,1fr); gap:28px; align-items:center;}
.mm-bar{display:flex; height:18px; border-radius:9px; overflow:hidden; background:#EDEBF3; margin:4px 0 10px;}
.mm-bar span{display:block;}
.mm-legend{display:flex; flex-wrap:wrap; gap:6px 16px; font-size:14.5px; color:#4E4B5E;} .mm-legend i{display:inline-block; width:13px; height:13px; border-radius:4px; margin-right:6px; vertical-align:-1.5px; border:1px solid;}
.mm-count{font-family:'Manrope',sans-serif; font-weight:800; font-size:22px; color:#2A2350;}
.mm-pts{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr)); gap:12px; margin:16px 0 0;} .mm-pts a{display:block; background:#F7F6FC; border-radius:14px; padding:13px 16px; text-decoration:none; color:#4E4B5E; font-size:15px; line-height:1.45;} .mm-pts a:hover{background:#EFEDFA;} .mm-pts b{display:block; font:800 16.5px/1.3 'Manrope',sans-serif; color:#2A2350;} .mm-pts strong{font:800 25px/1.3 'Manrope',sans-serif; color:#3D3470;} .mm-pts i{display:block; height:9px; border-radius:9px; background:#E1DDF0; overflow:hidden; margin:8px 0 6px;} .mm-pts i span{display:block; height:100%; background:#3E9A5C;}
.mm-tools{display:grid; grid-template-columns:repeat(auto-fit,minmax(225px,1fr)); gap:12px; margin:0 0 30px;}
.mm-tool{background:#fff; border:1px solid #E5E2F0; border-radius:16px; padding:16px 18px; text-decoration:none; color:#4E4B5E; font-size:15px; line-height:1.45;} .mm-tool:hover{border-color:#8D83C4;} .mm-tool b{display:block; font-family:'Manrope',sans-serif; font-size:16.5px; color:#2A2350; margin-bottom:3px;}
.mm-tool.club{background:#2A2350; border-color:#2A2350; color:#DDD8F5; display:flex; gap:14px; align-items:center;} .mm-tool.club b{color:#FFD978;}
.mm-tool.gold{background:#FFF6E3; border-color:#E8C27A;}
.mm-area{margin:0 0 30px;} .mm-head{display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 18px; align-items:end; margin:0 0 12px;} .mm-head h3{font-size:21px;} .mm-head p{margin:2px 0 0; font-size:15px; color:#5F5B73;}
.mm-links{display:flex; flex-wrap:wrap; gap:8px;} .mm-links a{font-size:14.5px; font-weight:800; color:#3D3470; background:#EFEDFA; border-radius:100px; padding:9px 16px; text-decoration:none;} .mm-links a:hover{background:#E0DCF5;}
.mm-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(232px,1fr)); gap:10px;}
.mm-tile{display:flex; flex-direction:column; justify-content:space-between; gap:10px; min-height:96px; border:1.5px solid; border-radius:14px; padding:13px 15px; text-decoration:none; color:#2A2350; transition:transform .12s;} .mm-tile:hover{transform:translateY(-2px);} .mm-tile b{font-size:16px; line-height:1.3;} .mm-tile span{font-size:13.5px; font-weight:800;}
@media (max-width:760px){ .mm-top{grid-template-columns:1fr; gap:18px;} } @media (max-width:520px){ .mm-grid{grid-template-columns:1fr;} .mm-tile{min-height:0; flex-direction:row; align-items:center;} .mm-tile span{text-align:right; flex-shrink:0; max-width:44%;} }`;

const SHARE = { algebra: "13 to 15", advanced: "13 to 15", data: "5 to 7", geometry: "5 to 7" }; // the College Board's published numbers
const GAME = (types, moves) => [
  ["The field", "44 questions in two rounds of 35 minutes. Each round starts easy and gets harder. Play the first one well and the second one opens the door to the top scores."],
  ["The other team", `The people who write the test. They run the same ${types} plays every time and change the numbers. Once you've seen a play enough, you know what's coming.`],
  ["Their tricks", "Most wrong answers are built from a mistake somebody makes every year. Each lesson shows you the traps, so you can spot them and smile."],
  ["Your equipment", `A graphing calculator, allowed on every question. ${moves} moves turn hard questions into typing.`, "/sat/math/desmos", "Learn the moves"],
  ["The clock", "About 95 seconds a question. Win the easy ones fast and you bank time for the hard ones.", "/sat/playbook", "Clock strategy"],
  ["Your rank", `White belt to black belt, one patch at a time, by beating the hardest version of each play.`, "/sat/math/club", "See the belts"],
];

export default function MathHome() {
  const s = useProgress(), plan = useReview().plan, order = inOrder("m", TYPES);
  const by = (k) => order.filter((t) => statusOf(s, t.id) === k);
  const mastered = by("master").length, placed = AREAS.filter((a) => s.diag[a.id]).length;
  const next = by("refresh")[0] || by("learn")[0] || by("ready")[0] || by("new")[0];
  const started = by("new").length < TYPES.length;
  const patches = TYPES.filter((t) => s.t[t.id]?.p).length;
  const nextArea = AREAS.find((a) => !s.diag[a.id]);
  return (
    <Shell backTo="/sat" backLabel="← SAT Hub" css={css}>
      <section className="sm-card mm-top">
        <div>
          <h2>{started ? mastered === TYPES.length ? "You know every play in the book." : "You're in training. Turn the whole map green" : "This is a game, and it can be beaten"}</h2>
          <p className="sm-lead">{started ? "Learn a play, practice it, then go 5 for 5 on its mastery check. After green comes gold: beat its 800-level questions and earn the patch." : `The SAT calls it a math test. Look closer. It has rules, a clock, a scoreboard, and only ${TYPES.length} kinds of questions, which it uses over and over. That's a game, and games can be learned. Here you're a player in training. Start with the placement test, and we'll see which plays you already own.`}</p>
          <div className="sm-row" style={{ marginTop: 18 }}>
            {!started && <Link className="sm-btn" to="/sat/math/placement/algebra">Start the placement test</Link>}
            {started && plan && <Link className="sm-btn" to="/sat/today">Today's workout</Link>}
            {started && !plan && next && <Link className="sm-btn" to={`/sat/math/${next.id}`}>{statusOf(s, next.id) === "refresh" ? "Refresh" : statusOf(s, next.id) === "ready" ? "Check" : "Work on"}: {next.name}</Link>}
            {started && nextArea && <Link className="sm-btn lite" to={`/sat/math/placement/${nextArea.id}`}>{placed ? "Next placement part" : "Placement test"}: {nextArea.name}</Link>}
          </div>
        </div>
        <div>
          <div className="mm-count">{mastered} of {TYPES.length} mastered</div>
          <div className="mm-bar" aria-hidden="true">{["master", "ready", "learn", "refresh"].map((k) => <span key={k} style={{ width: `${(by(k).length / TYPES.length) * 100}%`, background: k === "master" ? "#3E9A5C" : STATUS[k].edge }} />)}</div>
          <div className="mm-legend">{["new", "learn", "ready", "master", "refresh"].map((k) => <span key={k}><i style={{ background: STATUS[k].bg, borderColor: STATUS[k].edge }} />{STATUS[k].label} ({by(k).length})</span>)}</div>
        </div>
      </section>
      {started && <section className="sm-card"><h3>Where the points are</h3><p style={{ margin: "5px 0 0" }}>The College Board publishes its recipe. Seven of every ten math questions come from the first two areas. And a hard question you get right does more for your score than an easy one, so green is good and gold is better.</p>
        <div className="mm-pts">{AREAS.map((a) => { const g = a.types.filter((t) => statusOf(s, t.id) === "master").length, p = a.types.filter((t) => s.t[t.id]?.p).length; return <a key={a.id} href={`#a-${a.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(`a-${a.id}`)?.scrollIntoView({ behavior: "smooth" }); }}><b>{a.name}</b><strong>{SHARE[a.id]}</strong> of 44 questions<i aria-hidden="true"><span style={{ width: `${(g / a.types.length) * 100}%` }} /></i>{g} of {a.types.length} mastered, {p} {p === 1 ? "patch" : "patches"}</a>; })}</div></section>}
      <details className="sm-card mm-how" open={!started}><summary>How the game works</summary>
        <p>The math is real, and you'll learn it for real. Think of it as how the pieces move. Knowing how the pieces move doesn't make you a chess player, though. Reading the board does, and so does knowing your openings and keeping an eye on the clock. We train all of it.</p>
        <dl>{GAME(TYPES.length, MOVES.length).map(([a, b, to, link]) => <div key={a}><dt>{a}</dt><dd>{b}{to && <> <Link to={to}>{link}</Link></>}</dd></div>)}</dl>
        <p className="mm-end">Nobody is born good at this. Players get good because they show up, learn the plays, and look hard at the ones they lost. That's the whole secret. Now go train.</p></details>
      <nav className="mm-tools" aria-label="More ways to study">
        <Link className="mm-tool club" to="/sat/math/club"><Patch size={62} /><span><b>The 800 Club</b>{patches ? `${rank(patches, TYPES.length).label}. ${patches} of ${TYPES.length} patches` : "The hardest questions on the test, a patch for every type, and belts to earn, white to black"}</span></Link>
        <Link className="mm-tool gold" to="/sat/math/desmos"><b>The Desmos Course</b>{`${MOVES.filter((m) => s.dz?.[m.id]?.ok).length} of ${MOVES.length} calculator moves down. The best equipment in the game, and it's legal`}</Link>
        <Link className="mm-tool" to="/sat/math/mixed"><b>Mixed review</b>A scrimmage: 10 questions of different types. Like the real game, nobody tells you which play is coming</Link>
        <Link className="mm-tool" to="/sat/math/misses"><b>Redo my misses{s.miss.length ? ` (${s.miss.length})` : ""}</b>{s.miss.length ? "Your game film. Every question that beat you, until you beat it" : "Your game film. Questions that beat you are saved here for a rematch"}</Link>
      </nav>
      <p className="mm-note">{plan ? "The map sorts the plays by kind. Your plan picks the order, so each one builds on the last." : "The map sorts the plays by kind. The button at the top picks the best one to learn next."}</p>
      {AREAS.map((a) => {
        const done = a.types.filter((t) => statusOf(s, t.id) === "master").length, best = s.area[a.id];
        return (
          <section key={a.id} className="mm-area" aria-labelledby={`a-${a.id}`}>
            <div className="mm-head"><div><h3 id={`a-${a.id}`}>{a.name}</h3><p>{a.about} · {done} of {a.types.length} mastered</p></div>
              <div className="mm-links"><Link to={`/sat/math/placement/${a.id}`}>{s.diag[a.id] ? "Retake placement" : "Placement test"}</Link><Link to={`/sat/math/test/${a.id}`}>Area test{best ? ` · best ${best.score}/${best.total}` : ""}</Link></div></div>
            <div className="mm-grid">{a.types.map((t) => { const st = STATUS[statusOf(s, t.id)]; return <Link key={t.id} to={`/sat/math/${t.id}`} className="mm-tile" style={{ background: st.bg, borderColor: s.t[t.id]?.p ? "#D9A32B" : st.edge }}><b>{t.name}</b><span style={{ color: st.ink, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>{st.label}{s.t[t.id]?.p && <Patch size={32} />}</span></Link>; })}</div>
          </section>
        );
      })}
      <Watch ids={HOME_VIDEOS.math} title="Watch the big picture">Longer reviews that cover many question types at once. Good for the week before a practice test.</Watch>
    </Shell>
  );
}
