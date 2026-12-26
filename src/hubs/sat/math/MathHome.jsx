import { Link } from "react-router-dom";
import Shell from "./Shell";
import Watch from "../Watch";
import { HOME_VIDEOS } from "../videos";
import { AREAS, TYPES } from "./types";
import { MOVES } from "./desmosMoves";
import { rank } from "./club";
import Patch from "./Patch";
import { STATUS, statusOf, useProgress } from "./store";

const css = `
.mm-top{display:grid; grid-template-columns:minmax(0,1.25fr) minmax(0,1fr); gap:28px; align-items:center;}
.mm-bar{display:flex; height:18px; border-radius:9px; overflow:hidden; background:#EDEBF3; margin:4px 0 10px;}
.mm-bar span{display:block;}
.mm-legend{display:flex; flex-wrap:wrap; gap:6px 16px; font-size:14.5px; color:#4E4B5E;} .mm-legend i{display:inline-block; width:13px; height:13px; border-radius:4px; margin-right:6px; vertical-align:-1.5px; border:1px solid;}
.mm-count{font-family:'Manrope',sans-serif; font-weight:800; font-size:22px; color:#2A2350;}
.mm-tools{display:grid; grid-template-columns:repeat(auto-fit,minmax(225px,1fr)); gap:12px; margin:0 0 30px;}
.mm-tool{background:#fff; border:1px solid #E5E2F0; border-radius:16px; padding:16px 18px; text-decoration:none; color:#4E4B5E; font-size:15px; line-height:1.45;} .mm-tool:hover{border-color:#8D83C4;} .mm-tool b{display:block; font-family:'Manrope',sans-serif; font-size:16.5px; color:#2A2350; margin-bottom:3px;}
.mm-tool.club{background:#2A2350; border-color:#2A2350; color:#DDD8F5; display:flex; gap:14px; align-items:center;} .mm-tool.club b{color:#FFD978;}
.mm-tool.gold{background:#FFF6E3; border-color:#E8C27A;}
.mm-area{margin:0 0 30px;} .mm-head{display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 18px; align-items:end; margin:0 0 12px;} .mm-head h3{font-size:21px;} .mm-head p{margin:2px 0 0; font-size:15px; color:#5F5B73;}
.mm-links{display:flex; flex-wrap:wrap; gap:8px;} .mm-links a{font-size:14.5px; font-weight:800; color:#3D3470; background:#EFEDFA; border-radius:100px; padding:9px 16px; text-decoration:none;} .mm-links a:hover{background:#E0DCF5;}
.mm-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(232px,1fr)); gap:10px;}
.mm-tile{display:flex; flex-direction:column; justify-content:space-between; gap:10px; min-height:96px; border:1.5px solid; border-radius:14px; padding:13px 15px; text-decoration:none; color:#2A2350; transition:transform .12s;} .mm-tile:hover{transform:translateY(-2px);} .mm-tile b{font-size:16px; line-height:1.3;} .mm-tile span{font-size:13.5px; font-weight:800;}
@media (max-width:760px){ .mm-top{grid-template-columns:1fr; gap:18px;} } @media (max-width:520px){ .mm-grid{grid-template-columns:1fr;} .mm-tile{min-height:0; flex-direction:row; align-items:center;} .mm-tile span{text-align:right; flex-shrink:0; max-width:44%;} }`;

export default function MathHome() {
  const s = useProgress();
  const by = (k) => TYPES.filter((t) => statusOf(s, t.id) === k);
  const mastered = by("master").length, placed = AREAS.filter((a) => s.diag[a.id]).length;
  const next = by("refresh")[0] || by("learn")[0] || by("ready")[0] || by("new")[0];
  const started = by("new").length < TYPES.length;
  const patches = TYPES.filter((t) => s.t[t.id]?.p).length;
  const nextArea = AREAS.find((a) => !s.diag[a.id]);
  return (
    <Shell backTo="/sat" backLabel="← SAT Hub" css={css}>
      <section className="sm-card mm-top">
        <div>
          <h2>{started ? mastered === TYPES.length ? "Every question type mastered." : "Turn the whole map green" : `SAT math, sorted into ${TYPES.length} question types`}</h2>
          <p className="sm-lead">{started ? "Learn a type, practice it, then get 5 out of 5 on its mastery check. After green comes gold: beat its 800-level questions and earn the patch." : "Learn each one, practice it, and prove it with 5 out of 5. The placement test finds the ones you already know, so you can go straight to the ones you don't."}</p>
          <div className="sm-row" style={{ marginTop: 18 }}>
            {!started && <Link className="sm-btn" to="/sat/math/placement/algebra">Start the placement test</Link>}
            {started && next && <Link className="sm-btn" to={`/sat/math/${next.id}`}>{statusOf(s, next.id) === "refresh" ? "Refresh" : statusOf(s, next.id) === "ready" ? "Check" : "Work on"}: {next.name}</Link>}
            {started && nextArea && <Link className="sm-btn lite" to={`/sat/math/placement/${nextArea.id}`}>{placed ? "Next placement part" : "Placement test"}: {nextArea.name}</Link>}
          </div>
        </div>
        <div>
          <div className="mm-count">{mastered} of {TYPES.length} mastered</div>
          <div className="mm-bar" aria-hidden="true">{["master", "ready", "learn", "refresh"].map((k) => <span key={k} style={{ width: `${(by(k).length / TYPES.length) * 100}%`, background: k === "master" ? "#3E9A5C" : STATUS[k].edge }} />)}</div>
          <div className="mm-legend">{["new", "learn", "ready", "master", "refresh"].map((k) => <span key={k}><i style={{ background: STATUS[k].bg, borderColor: STATUS[k].edge }} />{STATUS[k].label} ({by(k).length})</span>)}</div>
        </div>
      </section>
      <nav className="mm-tools" aria-label="More ways to study">
        <Link className="mm-tool club" to="/sat/math/club"><Patch size={62} /><span><b>The 800 Club</b>{patches ? `${rank(patches, TYPES.length).name}: ${patches} of ${TYPES.length} patches. Go earn another` : "The hardest questions on the test, a patch for every type, and ranks to climb"}</span></Link>
        <Link className="mm-tool gold" to="/sat/math/desmos"><b>The Desmos Course</b>{`${MOVES.filter((m) => s.dz?.[m.id]?.ok).length} of ${MOVES.length} calculator moves down. Each one solves whole question types in seconds`}</Link>
        <Link className="mm-tool" to="/sat/math/mixed"><b>Mixed review</b>10 questions of different types, like the real test, where nobody tells you the type</Link>
        <Link className="mm-tool" to="/sat/math/misses"><b>Redo my misses{s.miss.length ? ` (${s.miss.length})` : ""}</b>{s.miss.length ? "Every question you got wrong, until you get it right" : "Questions you get wrong are saved here to try again"}</Link>
      </nav>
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
