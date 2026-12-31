// The big card at the top of the SAT Hub: the student's prep plan and what it says for today, or, without a plan, the questions that build one.
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getSession, onSession } from "../../../lib/cloud";
import { skill } from "./path";
import { dayDate, today } from "./schedule";
import { build, partsOf, starter } from "./plan";
import { game as named, testDays } from "./testDays";
import { useProgress as useMath } from "../math/store";
import { useTests } from "../tests/store";
import { when } from "./Memory";
import { update, useReview } from "./store";
import When from "./When";
import What from "./What";
import { START, mustStart, useStart } from "./started";

const css = `.pc{box-sizing:border-box; display:flex; flex-wrap:wrap; align-items:center; gap:18px 28px; background:#FFF6E0; border:3px solid #E8A33D; color:#2A2350; border-radius:22px; padding:26px 30px; text-decoration:none; box-shadow:0 14px 38px rgba(20,14,50,.42); min-height:150px; margin:0 0 14px;} a.pc:hover{background:#FFF1CF;} .pc:focus-visible{outline:4px solid #fff; outline-offset:3px;}
.pc>div{flex:1 1 340px; min-width:0;} .pc h2{font:800 31px/1.2 'Manrope',sans-serif; margin:0; color:#2A2350;} .pc p{font-size:17.5px; line-height:1.5; margin:7px 0 0; color:#4A3B12;} .pc-go{background:#3D3470; color:#fff; font-weight:800; font-size:18px; border-radius:100px; padding:15px 30px; border:0; font-family:'Nunito',sans-serif; line-height:1.3;} button.pc-go{cursor:pointer; margin-top:16px;} button.pc-go:hover{background:#2A2350;} .pc-look{background:#fff; border-radius:14px; padding:13px 17px; margin:16px 0 0 !important;} .pc small{display:block; font-size:14.5px; margin:12px 0 0; color:#5F4E1E;}
@media (max-width:620px){ .pc{padding:20px;} .pc h2{font-size:25px;} .pc-go{flex:1 1 100%; text-align:center;} }`;
function Start({ s, day, who }) {
  const [v, setV] = useState({ mode: "", test: "", frame: 0 }), [w, setW] = useState(() => { const o = s.left?.plan; return o ? { parts: partsOf(o), words: o.words !== false, tests: !!o.tests, games: !!o.games, en: !!o.en, days: o.days, per: o.per || 0, by: o.by || null } : { parts: "mdr", words: true, tests: false, games: true, en: false, days: null, per: 0, by: null }; }), go = useNavigate(), made = v.test ? starter(s, { ...v, ...w, days: w.days || undefined }, day) : null, P = made?.P, on = made?.plan.days || [];
  const every = on.length === 7, week = on.length === 5 && ![0, 6].some((x) => on.includes(x)), pace = every ? "every day" : week ? "each weekday" : `on each of your ${on.length === 1 ? "learning days" : `${on.length} days`}`;
  const played = useTests(), games = Object.keys((made && testDays({ ...s, plan: made.plan, test: v.test }, played, day)?.on) || {}).map(Number);
  const date = (d) => dayDate(d).toLocaleDateString(undefined, { month: "long", day: "numeric" });
  return <section className="pc"><style>{css}</style><div><h2>{who ? `${who}, let's build your SAT Prep Plan` : "Build your SAT Prep Plan"}</h2>
    <p style={{ marginBottom: 16 }}>{s.plan ? "Your last plan has run its course. Ready for the next one?" : s.left ? "Welcome back. Everything you've learned is still here. Pick a new finish line and carry on." : "Every player needs a training plan. Pick the parts you want and get your own calendar: what to learn each day, what to review, and a finish that lands before the test."}</p>
    <When value={v} onChange={setV} day={day} />
    {v.test && !P && <p className="pc-look" role="status">Pick a day after today.</p>}
    {P && <What value={{ ...w, days: on }} auto={P.per} onChange={(x) => setW({ ...x, days: x.days === on ? w.days : x.days })} />}
    {P && <p className="pc-look" role="status">{!P.left.length ? "You've already learned every skill, so this plan is all reviews." : <><b>{w.by ? `${P.week} new skills a week` : `${P.per} new ${P.per === 1 ? "skill" : "skills"} ${pace}`}</b>{P.rest ? "." : `, all of them learned by ${date(P.last)}.`}{every ? "" : week ? " Weekends are just for reviews." : " The other days are just for reviews."}</>}{games.length > 0 && ` ${games.length === 1 ? "One big practice day" : `${games.length} big practice days, starting`} ${games.length === 1 ? "on " : ""}${date(games[0])}.`}{(w.tests || w.games) && !games.length && " That's too short to fit a practice test in the plan, but you can take one any time."}{P.late.length > 0 && ` That's a tight squeeze: ${P.late.length} ${P.late.length === 1 ? "skill" : "skills"} won't get every review in time. You can still go for it, or add a day, a faster pace or more time.`}</p>}
    {P && <button type="button" className="pc-go" onClick={() => { update((x) => { x.plan = made.plan; x.test = v.test; delete x.left; }); go(mustStart() ? START : "/sat/plan"); }}>Build my plan</button>}
    <small>You can change the days, the pace and what's included any time.{!who && " Sign in first if you want your plan on every device."}</small></div></section>;
}
export default function PlanCard() {
  const s = useReview(), first = useStart().done, day = today(), P = build(s, day), [who, setWho] = useState(() => getSession()?.name);
  useEffect(() => onSession((x) => setWho(x?.name)), []);
  const names = (P?.learn[day] || []).map((id) => skill(id).name), due = (P?.review[day] || []).length, days = P ? P.test - day : 0, G = testDays(s, useTests(), day, useMath()), game = G?.on[day] && named(G.on[day], G.kind).name;
  if (!P) return <Start {...{ s, day, who }} />;
  if (!first) return <Link to={START} className="pc"><style>{css}</style><div><h2>{who ? `${who}, start here` : "Start here"}</h2><p><b>First on your plan today: how to beat this game.</b> Seven quick steps on how the SAT works, how you'll train, and how you earn your belts. You do it once, and then your lessons open up.</p></div><span className="pc-go">Let's go</span></Link>;
  return <Link to="/sat/plan" className="pc"><style>{css}</style><div><h2>{who ? `${who}'s` : "My"} SAT Prep Plan</h2>
    <p><b>{days} {days === 1 ? "day" : "days"} to {s.plan.frame ? "go" : "the test"}. {P.total - P.left.length} of {P.total} skills learned{P.ahead > 0 && !P.late.length ? `, ${P.ahead} ${P.ahead === 1 ? "day" : "days"} ahead` : ""}.</b></p>
        <p>{game && <><b>{game}</b> is on for today. </>}{names.length ? <>Learn today: <b>{names.join(", ")}</b>.</> : P.did.length ? "Today's new skills are done." : P.left.length ? `No new skills today. The next ones come ${when(P.nextNew, day)}.` : "Every skill is learned."}{due > 0 && ` ${due} ${due === 1 ? "review" : "reviews"} due.`}</p></div>
    <span className="pc-go">Open my plan</span></Link>;
}
