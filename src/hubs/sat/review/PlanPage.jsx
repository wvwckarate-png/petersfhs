// The SAT Prep Plan: a calendar of new skills and reviews, every day until the test.   /sat/plan
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Shell from "../math/Shell";
import { getSession, onSession } from "../../../lib/cloud";
import { skill } from "./path";
import { dayDate, today } from "./schedule";
import { game as named, season, setDone, sharpen, testDays } from "./testDays";
import { useProgress as useMath } from "../math/store";
import { useTests } from "../tests/store";
import { LEVELS, SPARE, build, coreCount, dayOf, enDays, inPlan, level, partsOf, weekday } from "./plan";
import { update, useReview } from "./store";
import LEVEL_CSS from "./levelCss";
import What from "./What";
import When, { iso } from "./When";
import { START, START_NAME, useStart } from "./started";

const fmt = (d, o = { weekday: "short", month: "short", day: "numeric" }) => dayDate(d).toLocaleDateString(undefined, o);
/** Which days are open for catching up: the ones without new skills. */
function catchUp(days) {
  const off = [[6, "Saturday"], [0, "Sunday"], [1, "Monday"], [2, "Tuesday"], [3, "Wednesday"], [4, "Thursday"], [5, "Friday"]].filter(([w]) => !days.includes(w)).map(([, n]) => n);
  return !off.length ? "Any day can be a catch-up day." : off.length === 1 ? `${off[0]} is your catch-up day.` : off.length === 2 ? `${off[0]} and ${off[1]} are your catch-up days.` : "Your days without new skills are for catching up.";
}
const css = `${LEVEL_CSS}
.pl-stats{display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:12px; margin:18px 0 0;} .pl-stats div{background:#F6F5FC; border-radius:14px; padding:13px 16px; line-height:1.4; font-size:15px; color:#4E4B5E;} .pl-stats b{display:block; font:800 21px/1.3 'Manrope',sans-serif; color:#2A2350;}
.pl-ahead{background:#FFF1D6; color:#4A3000;} .pl-ok,.pl-bad,.pl-ahead{border-radius:14px; padding:13px 17px; margin:16px 0 0 !important; line-height:1.5;} .pl-ok{background:#EAF6ED; color:#1D4A2B;} .pl-bad{background:#FCE6DA; color:#6E2C0B;} .pl-bad ul{margin:6px 0 0; padding-left:20px;}
.pl-set{display:flex; flex-wrap:wrap; gap:16px 24px; align-items:end; margin:14px 0 0;} .pl-set>label,.pl-set fieldset{font-weight:800; font-size:15px; display:grid; gap:5px; border:0; padding:0; margin:0; min-width:0;} .pl-set legend{padding:0; margin:0 0 5px;} .pl-set input[type=date],.pl-set select{font:400 16px 'Nunito',sans-serif; border:1.5px solid #8D87A8; border-radius:10px; padding:9px 12px; background:#fff; color:#2A2350; min-height:44px;}
.pl-key{display:flex; flex-wrap:wrap; gap:8px; list-style:none; margin:14px 0 0; padding:0;} .pl-key li{flex:1 1 125px; border:1.5px solid; border-radius:11px; padding:8px 11px; font-weight:800; font-size:14.5px; line-height:1.3;} .pl-key b{display:block; font:800 20px/1.2 'Manrope',sans-serif;}
.pl-tip{background:#FFF8E8; border:1.5px solid #E8A33D; border-radius:14px; padding:14px 18px; margin:0 0 18px !important; line-height:1.5; color:#4A3B12;} .pl-weak{margin:16px 0 0;} .pl-weak>div{display:flex; flex-wrap:wrap; gap:8px; margin:8px 0 0;} .pl-weak .pl-new{margin:0;}
.pl-old{margin:0 0 18px;} .pl-old>summary{cursor:pointer; font-weight:800; color:#3D3470; padding:8px 0;} .pl-week{margin:0 0 20px;} .pl-week h3{font-size:17px; margin:0 0 7px;} .pl-grid{display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:7px;}
.pl-day{background:#fff; border:1px solid #E5E2F0; border-radius:12px; padding:9px 9px 11px; min-width:0; font-size:14px; line-height:1.35;} .pl-day.past{background:#F5F4F0;} .pl-day.now{border:2.5px solid #E8A33D;} .pl-day.test{background:#3D3470; color:#fff;} .pl-day h4{margin:0 0 7px; font:800 14px 'Manrope',sans-serif; color:#2A2350;} .pl-day.test h4{color:#fff;} .pl-day p{margin:0; color:#5F5B73;} .pl-day.test p{color:#fff; font-weight:800; font-size:15px;}
.pl-new{display:block; border:1.5px solid; border-radius:9px; padding:6px 8px; margin:0 0 6px; font-weight:700; text-decoration:none; overflow-wrap:anywhere;} .pl-new small{display:block; font-size:12px; font-weight:700; line-height:1.4; opacity:.9;} .pl-first{background:#E8A33D; border-color:#A86A0C !important; color:#2A1C00;} .pl-game{background:#3D3470; border-color:#3D3470; color:#fff;} .pl-set-day{background:#EFEDFA; border-color:#8D83C4; color:#2A2350;} .pl-new:hover{text-decoration:underline;}
.pl-day summary{cursor:pointer; font-weight:800; color:#3D3470; padding:4px 0;} .pl-day ul{list-style:none; margin:4px 0 0; padding:0;} .pl-day li{margin:0;}
@media (max-width:820px){ .pl-grid{grid-template-columns:1fr;} .pl-day{display:grid; grid-template-columns:92px minmax(0,1fr); gap:0 12px; font-size:15.5px;} .pl-day h4{grid-row:1/99; font-size:15px;} .pl-day>*:not(h4){grid-column:2;} .pl-day.empty{padding:7px 9px;} .pl-day.empty h4{margin:0;} .pl-day.past.empty{display:none;} .pl-stats{grid-template-columns:1fr 1fr;} .pl-stats b{font-size:18px;} }`;

/** One skill, colored by how strong it is right now. The bars say the same thing without color. */
function Chip({ id, s, note, tick }) {
  const k = skill(id), l = level(s.c[id]);
  return <Link className={`pl-new pl-l${l}`} to={k.to} title={LEVELS[l]}><small>{k.kind === "Reading and Writing" ? "English" : k.kind}{note ? `, ${note}` : ""}{l > 0 && <span className="pl-bars" role="img" aria-label={LEVELS[l]}>{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= l ? "on" : ""} />)}</span>}</small>{tick && "✓ "}{k.name}</Link>;
}
function Day({ d, s, P, G, H, math, day, first }) {
  const begin = s.plan && (first ? today(new Date(first)) : day) === d; // the one-time walkthrough: today until it's done, then the day it was done
  const past = d < day, on = P.test === d, made = past || d === day ? inPlan({ parts: "mdr" }).filter((id) => s.c[id]?.d0 === d) : [], fresh = P.learn[d] || [], rev = P.review[d] || [], done = past ? s.log[d]?.r || 0 : 0;
  const go = G?.on[d] && named(G.on[d], G.kind), set = H?.[d] && named(H[d]), empty = !set && !on && !made.length && !fresh.length && !rev.length && !done && !begin && !G?.on[d] && !G?.took[d];
  return <div className={`pl-day${past ? " past" : ""}${d === day ? " now" : ""}${on ? " test" : ""}${empty ? " empty" : ""}`}><h4>{fmt(d)}{d === day ? " (today)" : ""}</h4>
    {on && <p>{s.plan?.frame ? "The finish line. Look how far you came." : "SAT day. You've got this."}</p>}
    {begin && <Link className={first ? "pl-new pl-l4" : "pl-new pl-first"} to={START}><small>{first ? "Once and done" : "Do this first"}</small>{first ? "✓ How to beat this game" : START_NAME}</Link>}
    {G?.took[d]?.map((x) => <Link key={x.at} className="pl-new pl-l4" to={x.to}><small>{x.id === "cp" ? "Math" : "Practice test"}</small>✓ {x.name}: {x.score}</Link>)}
    {go && <Link className="pl-new pl-game" to={go.to}><small>{go.small}</small>{go.name}</Link>}
    {set && <Link className="pl-new pl-set-day" to={set.to}><small>{set.small}</small>{d === day && setDone(math, set.id, day) && "✓ "}{set.name}</Link>}
    {made.map((id) => <Chip key={id} {...{ id, s }} tick />)}
    {fresh.map((id) => <Chip key={id} {...{ id, s }} />)}
    {done > 0 && <p>✓ {done} {done === 1 ? "review" : "reviews"}</p>}
    {rev.length > 0 && <details open={d === day}><summary>{rev.length} {rev.length === 1 ? "review" : "reviews"}</summary><ul>{rev.map((r) => <li key={r.id}><Chip id={r.id} s={s} note={r.stage} /></li>)}</ul></details>}
    {empty && <p>{past ? "" : "Nothing planned"}</p>}</div>;
}

export default function PlanPage() {
  const s = useReview(), first = useStart().done, day = today(), played = useTests(), [ask, setAsk] = useState(false), [who, setWho] = useState(() => getSession()?.name), [draft, setDraft] = useState(null), [pick, setPick] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); return onSession((x) => setWho(x?.name)); }, []);
  const p = s.plan || draft?.plan || { days: [1, 2, 3, 4, 5], per: 0, parts: "mdr", start: day, made: day }, test = s.plan ? s.test : draft?.test ?? s.test;
  const aimed = (np, t) => ({ ...np, n: coreCount(np), goal: build({ ...s, plan: { ...np, goal: 0 }, test: t }, day)?.mathLast || 0, ...(np.en ? { en: { ...np.en, by: enDays(np) } } : {}), ...(np.games ? { games: [...np.games.filter(([d]) => d <= day), ...season(np, dayOf(t), day)] } : {}) }); // a changed plan gets a new finish date to be ahead of
  const set = (np, t = test) => (s.plan ? update((x) => { x.plan = aimed(np, t); x.test = t; }) : setDraft({ plan: np, test: t }));
  const P = build({ ...s, plan: p, test }, day), math = useMath(), G = testDays({ ...s, plan: p, test }, played, day, math), H = sharpen({ ...s, plan: p, test }, P, G, day), game = G && Object.keys(G.on).map(Number)[0], first2 = game && named(G.on[game], G.kind), title = who ? `${who}'s SAT Prep Plan` : "My SAT Prep Plan";
  const weeks = []; if (P) for (let m = Math.min(day, p.made) - ((weekday(Math.min(day, p.made)) + 6) % 7); m <= P.test; m += 7) weeks.push(m);
  const old = (m) => m + 6 < day, week = (m) => <section className="pl-week" key={m}><h3>Week of {fmt(m, { month: "long", day: "numeric" })}</h3><div className="pl-grid">{[0, 1, 2, 3, 4, 5, 6].map((i) => m + i).map((d) => (d <= P.test ? <Day key={d} {...{ d, s, P, G, H, math, day, first }} /> : null))}</div></section>;
  const mine = inPlan({ parts: "mdr" }).filter((id) => s.c[id] || inPlan(p).includes(id)), weak = mine.filter((id) => level(s.c[id]) === 1);
  const [mode, setMode] = [pick ?? (p.frame ? "frame" : test ? "date" : ""), setPick];
  const settings = <><div style={{ margin: "16px 0 0" }}><When day={day} value={{ mode, test: mode === "date" && p.frame ? "" : test, frame: p.frame || 0 }} onChange={(v) => { setMode(v.mode); if (v.test) { const { frame: _, ...rest } = p; set(v.frame ? { ...rest, frame: v.frame } : rest, v.test); } }} /></div><div className="pl-set">
    <label>Start new skills on<input type="date" value={iso(p.start)} onChange={(e) => e.target.value && set({ ...p, start: dayOf(e.target.value) })} /></label></div>
    <What value={{ parts: partsOf(p), words: p.words !== false, tests: !!p.tests, games: !!p.games, en: !!p.en, days: p.days, per: p.per, by: p.by || null }} auto={P?.per} onChange={(x) => { const { rw: _, by: __, tests: ___, games: g0, en: e0, ...rest } = p, { by, en, ...other } = x, m = x.parts.includes("m"), games = x.games && m, tests = x.tests || (x.games && !m); delete other.tests; delete other.games; set({ ...rest, ...other, ...(tests && !games ? { tests } : {}), ...(games ? { games: g0 || [] } : {}), ...(en && !x.parts.includes("r") ? { en: e0 || { start: day } } : {}), ...(by ? { by } : {}) }); }} />
    <p style={{ margin: "14px 0 0", color: "#5F5B73" }}>Changing these never touches what you've already learned. It only moves what's left.</p></>;
  return <Shell free title={title} css={css} backTo="/sat" backLabel="← SAT Hub">
    {s.plan && !first && <section className="sm-card" style={{ background: "#FFF6E0", border: "3px solid #E8A33D" }}><h2>Before anything else: how to beat this game</h2><p className="sm-lead">Seven quick steps on how the SAT works, how you'll train for it, and how you earn your belts. You do it once. Your lessons and reviews open up as soon as you finish.</p><Link className="sm-btn gold" style={{ marginTop: 16 }} to={START}>Start here</Link></section>}
    <section className="sm-card"><h2>{title}</h2>
      {!P ? <p className="sm-lead">{test ? "That date has already come and gone. Pick your next one." : "Tell it when your test is, or how long you want to take, and every skill gets a day, with its reviews on days 1, 3 and 7 already worked in."}</p> : <>
        <p className="sm-lead">{P.test - day} {P.test - day === 1 ? "day" : "days"} to {p.frame ? "go" : "the test"}. Do what today's square says, and stop there. Miss a day and the plan moves things over for you.</p>
        <div className="pl-stats"><div><b>{P.total - P.left.length} of {P.total}</b>skills learned</div>{P.last > 0 && <div><b>{fmt(P.last)}</b>last new skill</div>}{P.sure > 0 && <div><b>{fmt(P.sure)}</b>last Day 7 review</div>}<div><b>{fmt(P.test)}</b>{p.frame ? "finish line" : "the real thing"}</div>{game > 0 && <div><b>{game === day ? "Today" : fmt(game)}</b>next big day: {first2.name}</div>}</div>
        {s.plan && !P.late.length && P.ahead > 0 && <p className="pl-ahead" role="status"><b>{P.ahead} {P.ahead === 1 ? "day" : "days"} ahead of schedule.</b> {P.last ? `Now finishing ${fmt(P.end, { month: "long", day: "numeric" })}.` : `You finished ${fmt(P.end, { month: "long", day: "numeric" })}.`} Look at you.</p>}
        {s.plan && p.per > 0 && !P.late.length && P.ahead < 0 && <p className="pl-ahead" role="status"><b>Now finishing {fmt(P.end, { month: "long", day: "numeric" })}.</b> That's {-P.ahead} {P.ahead === -1 ? "day" : "days"} later than first planned, and there's still room. A bonus skill on a good day wins it back.</p>}
        {P.late.length ? <div className="pl-bad" role="status"><b>{P.late.length} {P.late.length === 1 ? "skill won't" : "skills won't"} get through the Day 7 review {SPARE} days before the {p.frame ? "finish line" : "test"}.</b> Add a day of the week or another skill a day.<ul>{P.late.slice(0, 8).map((id) => <li key={id}>{skill(id).name}</li>)}{P.late.length > 8 && <li>and {P.late.length - 8} more</li>}</ul></div>
          : <p className="pl-ok" role="status"><b>On track.</b> Every skill gets its Day 1, 3 and 7 reviews at least {SPARE} days before the {p.frame ? "finish line" : "test"}, as long as you pass them. A missed one goes back to Day 1, and this page will tell you if time gets tight.</p>}</>}
      {s.plan ? <><div className="sm-row" style={{ marginTop: 18 }}><Link className="sm-btn" to="/sat/today">Go to today's workout</Link>{first > 0 && <Link className="sm-btn lite" to={START}>How this game works</Link>}</div>
        <details style={{ marginTop: 16 }} open={!P}><summary style={{ cursor: "pointer", fontWeight: 800, color: "#3D3470" }}>Change the plan</summary>{settings}{!ask ? <button type="button" className="sm-btn lite" style={{ marginTop: 14 }} onClick={() => setAsk(true)}>Leave this course</button> : <div className="pl-tip" style={{ marginTop: "14px" }}><b>Leave the SAT course?</b> The calendar goes away. Your skills, belts, patches and scores all stay, and you can enroll again any time.<div className="sm-row" style={{ marginTop: 12 }}><button type="button" className="sm-btn" onClick={() => setAsk(false)}>Stay enrolled</button><button type="button" className="sm-btn lite" onClick={() => { setAsk(false); setDraft({ plan: s.plan, test: s.test }); update((x) => { x.left = { plan: x.plan, day }; delete x.plan; }); window.scrollTo(0, 0); }}>Leave the course</button></div></div>}</details></>
        : <>{settings}<button type="button" className="sm-btn gold" style={{ marginTop: 16 }} disabled={!P} onClick={() => { update((x) => { x.plan = aimed({ ...p, made: day }, test); x.test = test; delete x.left; }); window.scrollTo(0, 0); }}>Use this plan</button></>}</section>
    {s.plan && P && !p.noup && !p.games && P.test - day >= 21 && partsOf(p).includes("m") && <section className="sm-card" style={{ background: "#FFF6E0", border: "3px solid #E8A33D" }}><h3>Two upgrades for your plan</h3><ul style={{ margin: "10px 0 0", paddingLeft: 22, lineHeight: 1.55 }}><li><b>One big day a week.</b> Official Bluebook tests, checkpoints and practice tests, on the day you don't learn anything new. After your last new math skill, a short timed set each day.</li>{!partsOf(p).includes("r") && <li><b>A little English.</b> Only the 12 skills that raise a score fastest, two a week.</li>}</ul><p style={{ margin: "10px 0 14px" }}>Your math days stay exactly where they are.</p><div className="sm-row"><button type="button" className="sm-btn" onClick={() => update((x) => { const { tests: _, ...q } = x.plan; x.plan = { ...q, games: season(q, P.test, day), ...(partsOf(q).includes("r") ? {} : { en: { by: enDays(q), start: day } }) }; })}>Add {partsOf(p).includes("r") ? "it" : "both"}</button><button type="button" className="sm-btn lite" onClick={() => update((x) => { x.plan.noup = 1; })}>No thanks</button></div></section>}
    {P && <><section className="sm-card"><h3>Strong spots and weak spots</h3><p style={{ margin: "4px 0 0", color: "#5F5B73" }}>A skill changes color as you pass its reviews. Miss one and it drops back. More bars means stronger.</p>
        <ul className="pl-key">{[1, 2, 3, 4, 5, 0].map((l) => <li key={l} className={`pl-l${l}`}><b>{mine.filter((id) => level(s.c[id]) === l).length}</b>{LEVELS[l]}</li>)}</ul>
        {weak.length > 0 && <div className="pl-weak"><b>Work on these first</b><div>{weak.map((id) => <Chip key={id} {...{ id, s }} />)}</div></div>}</section>
      {P.left.length > 0 && <p className="pl-tip"><b>Tip: fell behind? {catchUp(p.days)}</b> Finish your reviews, then learn a bonus skill. Each one you do pulls the plan back toward its schedule. Just click the next skill on the calendar.</p>}
      {weeks.some(old) && <details className="pl-old"><summary>Earlier weeks</summary>{weeks.filter(old).map(week)}</details>}{weeks.filter((m) => !old(m)).map(week)}</>}
  </Shell>;
}
