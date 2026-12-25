// The SAT Prep Plan: a calendar of new skills and reviews, every day until the test.   /sat/plan
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Shell from "../math/Shell";
import { getSession, onSession } from "../../../lib/cloud";
import { skill } from "./path";
import { dayDate, today } from "./schedule";
import { SPARE, build, dayOf, inPlan, weekday } from "./plan";
import { update, useReview } from "./store";

const WEEK = [[1, "Mon"], [2, "Tue"], [3, "Wed"], [4, "Thu"], [5, "Fri"], [6, "Sat"], [0, "Sun"]];
const fmt = (d, o = { weekday: "short", month: "short", day: "numeric" }) => dayDate(d).toLocaleDateString(undefined, o);
const iso = (d) => { const x = dayDate(d), p = (n) => String(n).padStart(2, "0"); return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}`; };
const css = `
.pl-stats{display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:12px; margin:18px 0 0;} .pl-stats div{background:#F6F5FC; border-radius:14px; padding:13px 16px; line-height:1.4; font-size:15px; color:#4E4B5E;} .pl-stats b{display:block; font:800 21px/1.3 'Manrope',sans-serif; color:#2A2350;}
.pl-ahead{background:#FFF1D6; color:#4A3000;} .pl-ok,.pl-bad,.pl-ahead{border-radius:14px; padding:13px 17px; margin:16px 0 0 !important; line-height:1.5;} .pl-ok{background:#EAF6ED; color:#1D4A2B;} .pl-bad{background:#FCE6DA; color:#6E2C0B;} .pl-bad ul{margin:6px 0 0; padding-left:20px;}
.pl-set{display:flex; flex-wrap:wrap; gap:16px 24px; align-items:end; margin:14px 0 0;} .pl-set>label,.pl-set fieldset{font-weight:800; font-size:15px; display:grid; gap:5px; border:0; padding:0; margin:0; min-width:0;} .pl-set legend{padding:0; margin:0 0 5px;} .pl-set input[type=date],.pl-set select{font:400 16px 'Nunito',sans-serif; border:1.5px solid #8D87A8; border-radius:10px; padding:9px 12px; background:#fff; color:#2A2350; min-height:44px;}
.pl-days{display:flex; flex-wrap:wrap; gap:6px;} .pl-days button{font:800 15px 'Nunito',sans-serif; min-width:50px; min-height:44px; border-radius:12px; border:1.5px solid #8D87A8; background:#fff; color:#3D3470; cursor:pointer;} .pl-days button[aria-pressed=true]{background:#3D3470; border-color:#3D3470; color:#fff;}
.pl-set .pl-tick{display:flex; align-items:center; gap:10px; min-height:44px; cursor:pointer;} .pl-tick input{width:21px; height:21px; accent-color:#3D3470;}
.pl-key{display:flex; flex-wrap:wrap; gap:8px 18px; font-size:15px; margin:0 0 14px;} .pl-key span{display:flex; align-items:center; gap:7px;} .pl-key i{width:15px; height:15px; border-radius:4px; border:1.5px solid;}
.pl-Math{background:#EFEDFA; border-color:#B9B0E2 !important;} .pl-Desmos{background:#E3F3E7; border-color:#9FD1AE !important;} .pl-Reading{background:#FFF1D6; border-color:#EBCB82 !important;}
.pl-old{margin:0 0 18px;} .pl-old>summary{cursor:pointer; font-weight:800; color:#3D3470; padding:8px 0;} .pl-week{margin:0 0 20px;} .pl-week h3{font-size:17px; margin:0 0 7px;} .pl-grid{display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:7px;}
.pl-day{background:#fff; border:1px solid #E5E2F0; border-radius:12px; padding:9px 9px 11px; min-width:0; font-size:14px; line-height:1.35;} .pl-day.past{background:#F5F4F0;} .pl-day.now{border:2.5px solid #E8A33D;} .pl-day.test{background:#3D3470; color:#fff;} .pl-day h4{margin:0 0 7px; font:800 14px 'Manrope',sans-serif; color:#2A2350;} .pl-day.test h4{color:#fff;} .pl-day p{margin:0; color:#5F5B73;} .pl-day.test p{color:#fff; font-weight:800; font-size:15px;}
.pl-new{display:block; border:1.5px solid; border-radius:9px; padding:6px 8px; margin:0 0 6px; color:#2A2350; font-weight:700; text-decoration:none; overflow-wrap:anywhere;} .pl-new:hover{text-decoration:underline;}
.pl-day summary{cursor:pointer; font-weight:800; color:#3D3470; padding:4px 0;} .pl-day ul{list-style:none; margin:4px 0 0; padding:0;} .pl-day li{margin:0 0 6px; overflow-wrap:anywhere;} .pl-day li small{display:block; color:#5F5B73; font-size:13px;}
@media (max-width:820px){ .pl-grid{grid-template-columns:1fr;} .pl-day{display:grid; grid-template-columns:92px minmax(0,1fr); gap:0 12px; font-size:15.5px;} .pl-day h4{grid-row:1/99; font-size:15px;} .pl-day>*:not(h4){grid-column:2;} .pl-day.empty{padding:7px 9px;} .pl-day.empty h4{margin:0;} .pl-day.past.empty{display:none;} .pl-stats{grid-template-columns:1fr 1fr;} .pl-stats b{font-size:18px;} }`;

const kindClass = (k) => `pl-${k.kind.split(" ")[0]}`;
function Day({ d, s, P, day }) {
  const past = d < day, on = P.test === d, made = past || d === day ? inPlan({ rw: true }).filter((id) => s.c[id]?.d0 === d) : [], fresh = P.learn[d] || [], rev = P.review[d] || [], done = past ? s.log[d]?.r || 0 : 0;
  const empty = !on && !made.length && !fresh.length && !rev.length && !done;
  return <div className={`pl-day${past ? " past" : ""}${d === day ? " now" : ""}${on ? " test" : ""}${empty ? " empty" : ""}`}><h4>{fmt(d)}{d === day ? " (today)" : ""}</h4>
    {on && <p>SAT day. You've got this.</p>}
    {made.map((id) => { const k = skill(id); return <Link key={id} className={`pl-new ${kindClass(k)}`} to={k.to}>✓ {k.name}</Link>; })}
    {fresh.map((id) => { const k = skill(id); return <Link key={id} className={`pl-new ${kindClass(k)}`} to={k.to}>{k.name}</Link>; })}
    {done > 0 && <p>✓ {done} {done === 1 ? "review" : "reviews"}</p>}
    {rev.length > 0 && <details><summary>{rev.length} {rev.length === 1 ? "review" : "reviews"}</summary><ul>{rev.map((r) => <li key={r.id}>{skill(r.id).name}<small>{r.stage}</small></li>)}</ul></details>}
    {empty && <p>{past ? "" : "Nothing planned"}</p>}</div>;
}

export default function PlanPage() {
  const s = useReview(), day = today(), [who, setWho] = useState(() => getSession()?.name), [draft, setDraft] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); return onSession((x) => setWho(x?.name)); }, []);
  const p = s.plan || draft?.plan || { days: [1, 2, 3, 4, 5], per: 0, rw: true, start: day, made: day }, test = s.plan ? s.test : draft?.test ?? s.test;
  const aimed = (np, t) => ({ ...np, goal: build({ ...s, plan: { ...np, goal: 0 }, test: t }, day)?.last || 0 }); // a changed plan gets a new finish date to be ahead of
  const set = (np, t = test) => (s.plan ? update((x) => { x.plan = aimed(np, t); x.test = t; }) : setDraft({ plan: np, test: t }));
  const P = build({ ...s, plan: p, test }, day), title = who ? `${who}'s SAT Prep Plan` : "My SAT Prep Plan";
  const flip = (w) => { const days = p.days.includes(w) ? p.days.filter((x) => x !== w) : [...p.days, w]; if (days.length) set({ ...p, days }); };
  const weeks = []; if (P) for (let m = Math.min(day, p.made) - ((weekday(Math.min(day, p.made)) + 6) % 7); m <= P.test; m += 7) weeks.push(m);
  const old = (m) => m + 6 < day, week = (m) => <section className="pl-week" key={m}><h3>Week of {fmt(m, { month: "long", day: "numeric" })}</h3><div className="pl-grid">{[0, 1, 2, 3, 4, 5, 6].map((i) => m + i).map((d) => (d <= P.test ? <Day key={d} {...{ d, s, P, day }} /> : null))}</div></section>;
  const settings = <><div className="pl-set">
    <label>Test date<input type="date" value={test} onChange={(e) => set(p, e.target.value)} /></label>
    <label>Start new skills on<input type="date" value={iso(p.start)} onChange={(e) => e.target.value && set({ ...p, start: dayOf(e.target.value) })} /></label>
    <label>New skills a day<select value={p.per} onChange={(e) => set({ ...p, per: Number(e.target.value) })}><option value={0}>{`Set it for me${P && !p.per ? ` (${P.per})` : ""}`}</option>{[1, 2, 3, 4].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>
    <fieldset><legend>Learn new skills on</legend><div className="pl-days">{WEEK.map(([w, n]) => <button key={w} type="button" aria-pressed={p.days.includes(w)} onClick={() => flip(w)}>{n}</button>)}</div></fieldset>
    <label className="pl-tick"><input type="checkbox" checked={p.rw} onChange={(e) => set({ ...p, rw: e.target.checked })} />Include Reading and Writing</label></div>
    <p style={{ margin: "14px 0 0", color: "#5F5B73" }}>Changing these never touches what you've already learned. It only moves what's left.</p></>;
  return <Shell title={title} css={css} backTo="/sat" backLabel="← SAT Hub">
    <section className="sm-card"><h2>{title}</h2>
      {!P ? <p className="sm-lead">{test ? "That test date has already come and gone. Pick your next one." : "Put in your test date and every skill gets a day, with its reviews on days 1, 3 and 7 already worked in."}</p> : <>
        <p className="sm-lead">{P.test - day} {P.test - day === 1 ? "day" : "days"} to the test. Do what today's square says, and stop there. Miss a day and the plan moves things over for you.</p>
        <div className="pl-stats"><div><b>{P.total - P.left.length} of {P.total}</b>skills learned</div>{P.last > 0 && <div><b>{fmt(P.last)}</b>last new skill</div>}{P.sure > 0 && <div><b>{fmt(P.sure)}</b>last Day 7 review</div>}<div><b>{fmt(P.test)}</b>the real thing</div></div>
        {s.plan && !P.late.length && P.ahead > 0 && <p className="pl-ahead" role="status"><b>{P.ahead} {P.ahead === 1 ? "day" : "days"} ahead of schedule.</b> {P.last ? `Now finishing ${fmt(P.end, { month: "long", day: "numeric" })}.` : `You finished ${fmt(P.end, { month: "long", day: "numeric" })}.`} Look at you.</p>}
        {s.plan && p.per > 0 && !P.late.length && P.ahead < 0 && <p className="pl-ahead" role="status"><b>Now finishing {fmt(P.end, { month: "long", day: "numeric" })}.</b> That's {-P.ahead} {P.ahead === -1 ? "day" : "days"} later than first planned, and there's still room. A bonus skill on a good day wins it back.</p>}
        {P.late.length ? <div className="pl-bad" role="status"><b>{P.late.length} {P.late.length === 1 ? "skill won't" : "skills won't"} get through the Day 7 review {SPARE} days before the test.</b> Add a day of the week or another skill a day.<ul>{P.late.slice(0, 8).map((id) => <li key={id}>{skill(id).name}</li>)}{P.late.length > 8 && <li>and {P.late.length - 8} more</li>}</ul></div>
          : <p className="pl-ok" role="status"><b>On track.</b> Every skill gets its Day 1, 3 and 7 reviews at least {SPARE} days before the test, as long as you pass them. A missed one goes back to Day 1, and this page will tell you if time gets tight.</p>}</>}
      {s.plan ? <><div className="sm-row" style={{ marginTop: 18 }}><Link className="sm-btn" to="/sat/today">Go to today's workout</Link></div>
        <details style={{ marginTop: 16 }} open={!P}><summary style={{ cursor: "pointer", fontWeight: 800, color: "#3D3470" }}>Change the plan</summary>{settings}<button type="button" className="sm-btn lite" style={{ marginTop: 14 }} onClick={() => { setDraft({ plan: s.plan, test: s.test }); update((x) => { delete x.plan; }); }}>Turn the plan off</button></details></>
        : <>{settings}<button type="button" className="sm-btn gold" style={{ marginTop: 16 }} disabled={!P} onClick={() => { update((x) => { x.plan = aimed({ ...p, made: day }, test); x.test = test; }); window.scrollTo(0, 0); }}>Use this plan</button></>}</section>
    {P && <><div className="pl-key"><span><i className="pl-Math" />Math</span><span><i className="pl-Desmos" />Desmos</span>{p.rw && <span><i className="pl-Reading" />Reading and Writing</span>}<span>Tap “reviews” to see which ones.</span></div>
      {weeks.some(old) && <details className="pl-old"><summary>Earlier weeks</summary>{weeks.filter(old).map(week)}</details>}{weeks.filter((m) => !old(m)).map(week)}</>}
  </Shell>;
}
