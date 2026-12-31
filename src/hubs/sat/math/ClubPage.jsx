// The 800 Club's home page: belt, the timed sets and whole modules, and the wall of patches.
import { Link } from "react-router-dom";
import Shell from "./Shell";
import Belt, { BeltCredit } from "./Belt";
import Patch from "./Patch";
import { MatClub } from "./Mat";
import { AREAS, TYPES } from "./types";
import { BELTS, clock, rank } from "./club";
import { statusOf, useProgress } from "./store";

const css = `
.cl-hero{background:radial-gradient(circle at 82% 20%,#4A3F86 0,#2A2350 46%,#1B1638 100%); color:#EDE9FF; border:0; display:grid; grid-template-columns:minmax(0,1fr) auto; gap:26px; align-items:center; padding:32px 32px 28px;} .cl-hero h2{color:#FFD978 !important; font-size:36px !important;} .cl-hero p{margin:8px 0 0; max-width:58ch; font-size:17.5px;}
.cl-hero>svg{filter:drop-shadow(0 6px 12px rgba(0,0,0,.45));} .cl-rank{grid-column:1/-1;} .cl-rank b{color:#FFD978;} .cl-bar{height:14px; border-radius:7px; background:#120E29; overflow:hidden; margin:10px 0 12px;} .cl-bar i{display:block; height:100%; border-radius:7px; background:linear-gradient(90deg,#D9A32B,#FFD978);}
.cl-now{display:flex; flex-wrap:wrap; align-items:center; gap:12px 22px;} .cl-now span{display:block;} .cl-label{font-family:'Manrope',sans-serif; font-size:23px;}
.cl-belts{list-style:none; display:flex; flex-wrap:wrap; gap:12px 24px; margin:16px 0 0; padding:0;} .cl-belts li{display:flex; flex-direction:column; align-items:center; gap:3px; font-weight:800; font-size:14px; color:#DDD8F5;}
.cl-two{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr)); gap:16px; margin:0 0 26px;} .cl-two .sm-card{margin:0; display:flex; flex-direction:column; align-items:flex-start;} .cl-two p{margin:7px 0 14px;} .cl-two .sm-row{margin-top:auto;} .cl-two .main{background:linear-gradient(160deg,#FFF7E2,#FFEFC8); border:2px solid #D9A32B;} .cl-best{font-weight:800; font-size:15px; color:#6B4E07;}
.cl-ready a{color:#3D3470; font-weight:800;} .cl-how{margin:0; padding-left:22px;} .cl-how li{margin:0 0 8px;}
.cl-area{margin:0 0 24px;} .cl-area h4{font-family:'Manrope',sans-serif; font-size:17px; color:#2A2350; margin:0 0 10px;} .cl-wall{display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:10px;}
.cl-p{display:flex; flex-direction:column; align-items:center; text-align:center; gap:7px; background:#fff; border:1.5px solid #E5E2F0; border-radius:16px; padding:14px 10px 12px; text-decoration:none; color:#2A2350; font-weight:700; font-size:14.5px; line-height:1.3;} .cl-p:hover{border-color:#8D83C4;} .cl-p.on{background:#FFF7E2; border-color:#E3BE63;} .cl-p.go{border-color:#3E9A5C;} .cl-p small{font-size:13px; font-weight:800; color:#6A6590;} .cl-p.go small{color:#1D6237;} .cl-p.on small{color:#7A5200;}
@media (max-width:620px){ .cl-hero{grid-template-columns:1fr; padding:24px 20px;} .cl-hero>svg{display:none;} .cl-hero h2{font-size:30px !important;} .cl-wall{grid-template-columns:1fr 1fr;} }`;

export default function ClubPage() {
  const s = useProgress(), n = TYPES.filter((t) => s.t[t.id]?.p).length, r = rank(n, TYPES.length), club = s.club || {}, drill = club.drill, bank = club.bank, best = (x) => x && <p className="cl-best">Best: {x.best} of 22 in {clock(x.secs)}. Tries: {x.tries}.</p>;
  const ready = TYPES.filter((t) => statusOf(s, t.id) === "master" && !s.t[t.id].p);
  return (
    <Shell css={css} belt={false}>
      <section className="sm-card cl-hero"><div><h2>The 800 Club</h2><p>You can't buy your way in. You earn it one patch at a time, by beating the questions most players skip. Nobody gets here by being born good at math. It works like jiu-jitsu: a black belt is a white belt who never quit. So pick one type, learn it cold, and come take the patch.</p></div><Patch size={164} on label="The 800 Club patch" />
        <div className="cl-rank"><div className="cl-now"><Belt name={r.name} stripes={r.stripes} width={200} /><div><b className="cl-label">{r.label}</b><span>{n} of {TYPES.length} patches. {r.next ? `${r.next.need} more for ${r.next.what}.` : "Every patch there is. Bow to yourself in the mirror."}</span></div></div><div className="cl-bar" aria-hidden="true"><i style={{ width: `${(n / TYPES.length) * 100}%` }} /></div>
          <ol className="cl-belts" aria-label="Belts">{BELTS.map(([name, k], i) => <li key={name}><Belt name={name} stripes={i < r.i ? 4 : i === r.i ? r.stripes : 0} width={112} dim={i > r.i} /><span>{name}{k > 0 && `, ${i === BELTS.length - 1 ? TYPES.length : k}`}</span></li>)}</ol></div></section>
      <div className="cl-two">
        <section className="sm-card main"><h3>The Hard Module</h3><p>22 questions in 35 minutes, built like the harder second math module on the real test. This is the closest thing to test day, and the questions are new every time.</p>{best(club.mod2)}<div className="sm-row"><Link className="sm-btn gold" to="/sat/math/club/mod2">Start the Hard Module</Link></div></section>
        <section className="sm-card"><h3>Module 1, no misses</h3><p>22 questions in 35 minutes, like the first math module. Do well here and the real test hands you the harder module, the only one that reaches 800. So the goal is zero misses.</p>{best(club.mod1)}<div className="sm-row"><Link className="sm-btn" to="/sat/math/club/mod1">Start Module 1</Link></div></section>
        <section className="sm-card main"><h3>The Hard Ten</h3><p>10 hard questions in 20 minutes, mixed like the real test. Afterward you see how long you spent on each one, because at this level the clock is half the test.</p>{drill && <p className="cl-best">Best: {drill.best} of 10 in {clock(drill.secs)}. Tries: {drill.tries}.</p>}<div className="sm-row"><Link className="sm-btn gold" to="/sat/math/club/drill">Start the Hard Ten</Link></div></section>
        <section className="sm-card"><h3>Bank Time</h3><p>10 easier questions in 9 minutes. Every one you finish in under a minute puts spare seconds in the bank, and the hard questions at the end are where you spend them.</p>{bank && <p className="cl-best">Best: {bank.best} of 10 in {clock(bank.secs)}. Tries: {bank.tries}.</p>}<div className="sm-row"><Link className="sm-btn" to="/sat/math/club/bank">Start Bank Time</Link></div></section>
      </div>
      <section className="sm-card"><h3>Patches, stripes and belts</h3><p style={{ margin: "4px 0 0" }}>A <b>patch</b> means you beat one question type at the 800 level. <b>Stripes and belts</b> are your rank, and patches are how you earn them.</p><ol className="cl-how" style={{ marginTop: 10 }}><li><b>Learn the type.</b> Do its lesson and practice.</li><li><b>Master it.</b> 5 out of 5 on the mastery check turns it green.</li><li><b>Earn the patch.</b> Get all 4 of its 800-level questions right in one try. Once a patch is yours, it stays yours.</li><li><b>Move up.</b> Patches earn stripes, and four stripes later comes the next belt. Black belt takes all {TYPES.length}.</li></ol>
        <p className="cl-ready" style={{ margin: "12px 0 0" }}>{ready.length ? <><b>Ready for you now:</b> {ready.slice(0, 3).map((t, i) => <span key={t.id}>{i > 0 && ", "}<Link to={`/sat/math/${t.id}/club`}>{t.name}</Link></span>)}{ready.length > 3 && `, and ${ready.length - 3} more below`}.</> : "Just starting out? Good. Do the regular lessons first. The Club will still be here, and it will make a lot more sense."}</p></section>
      <MatClub />
      <h3 style={{ fontSize: 23, margin: "28px 0 14px" }}>The patch wall</h3>
      {AREAS.map((a) => <section key={a.id} className="cl-area"><h4>{a.name}: {a.types.filter((t) => s.t[t.id]?.p).length} of {a.types.length}</h4><div className="cl-wall">{a.types.map((t) => { const on = !!s.t[t.id]?.p, go = !on && statusOf(s, t.id) === "master"; return <Link key={t.id} to={on || go ? `/sat/math/${t.id}/club` : `/sat/math/${t.id}`} className={`cl-p${on ? " on" : go ? " go" : ""}`}><Patch on={on} size={58} /><span>{t.name}</span><small>{on ? "Earned" : go ? "Ready to earn" : "Learn it first"}</small></Link>; })}</div></section>)}
      <BeltCredit />
    </Shell>
  );
}
