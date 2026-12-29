// The Wall of Fame: a student's belts, crests, patches and medals from every course, in one place. Opened from the profile panel and the home page.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import ProfileSlot from "../components/ProfileSlot";
import Moment from "../components/Moment";
import { getSession, onSession } from "../lib/cloud";
import { openProfilePanel } from "../lib/profileSlot";
import Belt, { BeltCredit } from "../hubs/sat/math/Belt";
import Patch from "../hubs/sat/math/Patch";
import Club5Crest from "../hubs/shared/club5/Crest";
import ShoeCrest from "../hubs/highschool/wvhistory/Crest";
import Medal, { METAL_NAME } from "./Medal";
import { celebrated, loadWall } from "./awards";

const css = `
.wf{min-height:100svh; background:#FAFAF7; font-family:'Nunito',sans-serif; color:#2E332E; font-size:17px; line-height:1.5;} .wf *{box-sizing:border-box;}
.wf h1,.wf h2,.wf h3{font-family:'Manrope',sans-serif; font-weight:800; margin:0; line-height:1.2;} .wf p{margin:0;} .wf .btn-ghost{text-decoration:none;}
.wf-wall{background:radial-gradient(ellipse 46% 62% at 25% 0,rgba(255,240,200,.3),transparent 72%),radial-gradient(ellipse 46% 62% at 75% 0,rgba(255,240,200,.3),transparent 72%),linear-gradient(#5B7258,#3F5540); color:#fff; padding:30px 24px 44px; border-bottom:12px solid #6B4A2E; box-shadow:inset 0 -5px 0 #4F3520;}
.wf-in{max-width:1180px; margin:0 auto;} .wf-top{text-align:center; margin-bottom:26px;} .wf-top h1{font-size:clamp(29px,4vw,42px);} .wf-top p{font-size:18px; color:#F1F3E6; margin-top:5px;}
.wf-frames{display:flex; flex-wrap:wrap; justify-content:center; gap:26px;}
.wf-frame{flex:0 1 270px; min-width:0; text-decoration:none; color:#2E332E; padding:11px; border-radius:5px; background:linear-gradient(135deg,#A97B4C,#6F4A2A 45%,#8C6239 70%,#563719); box-shadow:0 2px 0 rgba(255,255,255,.25) inset,0 16px 26px rgba(20,32,20,.42); transition:transform .15s;} a.wf-frame:hover{transform:translateY(-4px);} .wf a:focus-visible,.wf button:focus-visible{outline:3px solid #E8A33D; outline-offset:3px;}
.wf-mat{height:100%; background:#FBF7EA; border:1px solid #4A2F16; box-shadow:inset 0 2px 9px rgba(60,40,15,.3); padding:20px 16px 16px; display:flex; flex-direction:column; align-items:center; text-align:center;} .wf-mat>svg:first-child{filter:drop-shadow(0 6px 8px rgba(40,30,10,.32));}
.wf-mat h2{font-size:20px; margin-top:12px;} .wf-mat small{font-size:14.5px; color:#5F6459;} .wf-belt{margin:12px 0 5px;} .wf-mat b{font-size:16px;} .wf-mat span{font-size:14.5px; line-height:1.4; color:#555B50;}
.wf-mat em{font-style:normal; font-weight:800; font-size:14.5px; color:#7A5200;}
.wf-body{max-width:1228px; margin:0 auto; padding:34px 24px 96px;} .wf-body section{margin-bottom:38px;} .wf-body h2{font-size:25px;} .wf-lead{color:#5C645A; margin:3px 0 18px !important;}
.wf-medals{list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(auto-fill,minmax(186px,1fr)); gap:16px;} .wf-medals button,.wf-off div{width:100%; height:100%; font:inherit; color:inherit; background:#fff; border:1.5px solid #E8E5DA; border-radius:18px; padding:0 14px 16px; display:flex; flex-direction:column; align-items:center; text-align:center; overflow:hidden; transition:box-shadow .15s,border-color .15s;} .wf-medals button{cursor:pointer;} .wf-off svg{filter:grayscale(1) opacity(.5) !important;} .wf-medals button:hover{border-color:#D9A32B; box-shadow:0 10px 24px rgba(80,60,10,.14);}
.wf-medals svg{filter:drop-shadow(0 5px 6px rgba(40,30,10,.25));} .wf-medals b{font:800 16px/1.3 'Manrope',sans-serif; margin-top:10px;} .wf-medals span{font-size:14px; line-height:1.4; color:#61675C; margin-top:3px;}
.wf-next{list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr)); gap:12px;} .wf-next li{background:#fff; border:1.5px solid #E8E5DA; border-radius:16px; padding:13px 16px 15px;} .wf-next div{display:flex; justify-content:space-between; gap:12px; font-size:15px;} .wf-next b{font-family:'Manrope',sans-serif;} .wf-next div span{white-space:nowrap; color:#555B50; font-weight:700;} .wf-bar{display:block; height:9px; border-radius:6px; background:#ECEAE0; overflow:hidden; margin-top:9px;} .wf-bar i{display:block; height:100%; border-radius:6px; background:linear-gradient(90deg,#D9A32B,#F2C14E);}
.wf-more{display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr)); gap:12px;} .wf-more a{display:flex; gap:14px; align-items:center; background:#fff; border:1.5px solid #E8E5DA; border-radius:16px; padding:12px 16px; text-decoration:none; color:inherit;} .wf-more a:hover{border-color:#B9B5A6;} .wf-more b{display:block; font:800 16px/1.3 'Manrope',sans-serif;} .wf-more span span{font-size:14.5px; line-height:1.4; color:#5C645A; display:block;}
.wf-empty{max-width:620px; margin:0 auto; text-align:center; background:rgba(255,255,255,.13); border:1.5px dashed rgba(255,255,255,.55); border-radius:18px; padding:26px 24px;} .wf-empty p{font-size:18px;}
@media (max-width:620px){ .wf-wall{padding:22px 14px 34px;} .wf-frames{gap:14px;} .wf-frame{flex:1 1 100%; max-width:420px;} .wf-body{padding:26px 16px 90px;} .wf-medals{grid-template-columns:1fr 1fr; gap:10px;} .wf-medals button,.wf-off div{padding:0 9px 13px;} .wf-mat{display:grid; grid-template-columns:104px minmax(0,1fr); gap:0 14px; text-align:left; align-content:center; justify-items:start; padding:14px 12px;} .wf-mat>*{grid-column:2;} .wf-mat>svg:first-child{grid-column:1; grid-row:1/8; width:104px; align-self:center;} .wf-mat h2{margin-top:0;} .wf-belt{margin:6px 0 3px;} .wf-belt svg{width:92px;} }`;

const TO_DO = { "q-100": "Answer 100 questions, anywhere on the site.", "days-5": "Study on 5 different days.", "ace-1": "Score 90% or better on a Language Arts exam." };
const some = (n, one, many = one + "s") => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;
const dateOf = (d) => new Date(d * 864e5).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });
function Badge({ x, size, label }) {
  if (x.kind === "patch") return <Patch on={x.started} size={size} label={label ?? (x.member ? "The 800 Club patch" : "800 Club patch")} />;
  return x.kind === "shoe" ? <ShoeCrest stars={x.marks} member={x.member} size={size} label={label} /> : <Club5Crest c={x.c} marks={x.marks} member={x.member} size={size} label={label} />;
}
const join = (x) => (x.kind === "patch" ? "Learn a math type and beat its hardest questions to earn a patch." : x.c?.credit ? "Start the plan to join. Work you've already done counts toward your first belt." : x.kind === "shoe" ? "Start the plan to join. Every unit you win lights a star." : "Start the plan to join. Every unit you win earns a gold mark.");
const moment = (m) => ({ art: <Medal m={m} size={196} moment />, kick: m.area, title: m.title, text: m.text });

export default function WallPage() {
  const [who, setWho] = useState(getSession), [w, setW] = useState(null), [show, setShow] = useState(null), name = who && !who.expired ? who.name : "";
  useEffect(() => onSession(setWho), []);
  useEffect(() => {
    let live = true;
    loadWall(true).then((x) => {
      if (!live) return; setW(x);
      if (x.first && x.count) setShow([{ ...moment(x.medals[0]), kick: "Your wall is up", title: x.count === 1 ? "One medal was already yours" : `${x.count} medals were already yours`, text: "You earned them before there was a wall to hang them on. New ones go up by themselves." }]);
      else if (x.fresh.length) setShow([...x.fresh.slice(0, 3).map(moment)]);
      celebrated();
    }).catch(() => { if (live) setW({ clubs: [], medals: [], next: [], start: [], count: 0 }); });
    return () => { live = false; };
  }, [who && who.id]);
  const mine = w ? w.clubs.filter((x) => x.started) : [], others = w ? w.clubs.filter((x) => !x.started && !x.college) : [], campus = w ? w.clubs.filter((x) => !x.started && x.college) : [];
  return (
    <div className="wf"><style>{css}</style>
      <header className="site-header"><div className="site-header-inner"><BrandLogo height={46} /><div className="topbar-actions"><Link className="btn-ghost" to="/">← Home</Link><ProfileSlot /></div></div></header>
      <main>
        <div className="wf-wall"><div className="wf-in">
          <div className="wf-top"><h1>{name ? `${name}'s Wall of Fame` : "Wall of Fame"}</h1>{w && <p>{w.count || mine.length ? [w.count && some(w.count, "medal"), mine.length && some(mine.length, "club")].filter(Boolean).join(" and ") + ". Every bit of it earned." : "Everything you earn goes up here."}</p>}</div>
          {!w ? <p style={{ textAlign: "center" }}>Hanging the frames…</p> : mine.length ? <div className="wf-frames">{mine.map((x) => <Link key={x.id} to={x.to} className="wf-frame"><div className="wf-mat">
            <Badge x={x} size={x.kind === "patch" ? 148 : 126} /><h2>{x.name}</h2><small>{x.area}</small><div className="wf-belt"><Belt name={x.rank.name} stripes={x.rank.stripes} width={132} label="" /></div>
            <b>{x.member ? "Member. Black belt." : x.rank.label}</b><span>{x.n} of {x.of} {x.units}</span>{x.waiting ? <em>Press Start my plan to keep going</em> : !x.member && x.rank.next && <span>{x.rank.next.need} more for {x.rank.next.what}</span>}</div></Link>)}</div>
            : <div className="wf-empty"><p><b>This wall is ready for your first belt.</b> Join any club below and its crest gets framed right here.</p></div>}
        </div></div>
        {w && <div className="wf-body">
          <section><h2>Medals</h2>{w.medals.length ? <><p className="wf-lead">Pick one to see it land again.</p><ul className="wf-medals">{w.medals.map((m) => <li key={m.id}><button type="button" onClick={() => setShow([moment(m)])}><Medal m={m} size={98} /><b>{m.title}</b><span>{m.area} · {METAL_NAME[m.metal]}</span>{m.below > 0 && <span>and {m.below} earlier {m.below === 1 ? "one" : "ones"}</span>}{m.day > 0 && <span>{dateOf(m.day)}</span>}</button></li>)}</ul></>
            : <><p className="wf-lead">These three are the easiest to reach. They turn to color when you earn them.</p><ul className="wf-medals wf-off">{w.start.map((m) => <li key={m.id}><div><Medal m={m} size={98} /><b>{m.title}</b><span>{TO_DO[m.id]}</span></div></li>)}</ul></>}</section>
          {w.next.length > 0 && <section><h2>Next up</h2><p className="wf-lead">The closest ones first.</p><ul className="wf-next">{w.next.slice(0, 9).map((m) => <li key={m.id}><div><b>{m.title}</b><span>{m.n.toLocaleString("en-US")} of {m.need.toLocaleString("en-US")}{m.family.startsWith("five") && "%"}</span></div><span className="wf-bar" aria-hidden="true"><i style={{ width: `${Math.max(3, m.share * 100)}%` }} /></span></li>)}</ul></section>}
          {others.length + campus.length > 0 && <section><h2>{mine.length ? "More clubs to join" : "Clubs to join"}</h2><p className="wf-lead">Each one has its own belts, white to black.</p><div className="wf-more">{others.map((x) => <Link key={x.id} to={x.to}><Badge x={x} size={56} label="" /><span><b>{x.name}: {x.area}</b><span>{join(x)}</span></span></Link>)}{campus.length > 0 && <Link to="/college"><Badge x={campus[0]} size={56} label="" /><span><b>The 4.0 Club: College</b><span>{campus.length} courses to pick from</span></span></Link>}</div></section>}
          {!who && <section><p>These awards are saved on this device only. <button type="button" className="btn-dark" onClick={openProfilePanel}>Sign in</button></p></section>}
          {mine.length > 0 && <BeltCredit />}
        </div>}
      </main>
      {show && <Moment items={show} glow="radial-gradient(circle at 50% 38%,#6B8566 0,#3F5540 45%,#1F2C20 100%)" onDone={() => setShow(null)} />}
    </div>
  );
}
