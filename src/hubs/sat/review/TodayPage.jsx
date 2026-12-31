// The center of the SAT course: what to review today, what to learn today, and five words.
//   /sat/today   /sat/today/review   /sat/today/words
import LessonLink from "../LessonLink";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Shell, { openDesmos } from "../math/Shell";
import Rich from "../math/Rich";
import Fig from "../math/Fig";
import Answer from "../math/Answer";
import { QZ, answered, isRight } from "../math/quiz";
import { TYPE as M, at, make, newSeed } from "../math/types";
import { read as readMath, record as recordMath, statusOf, useProgress as useMath } from "../math/store";
import { MOVE, deal, nice } from "../math/desmosMoves";
import { dealHard } from "../math/desmosHard";
import Passage, { PCSS, Text } from "../rw/Passage";
import { pick as pickRw, read as readRw, record as recordRw, statusOf as rwStatus } from "../rw/store";
import NotFoundPage from "../../../NotFoundPage";
import { COACH, quip } from "./coach";
import { PATH, skill } from "./path";
import { LAST, STAGES, dayDate, forecast, result, stage, streak, today } from "./schedule";
import { bonus, build, canEase } from "./plan";
import { game as named, setDone, sharpen, testDays } from "./testDays";
import { useTests } from "../tests/store";
import { adopt, grade, read, update, useReview } from "./store";
import { when } from "./Memory";
import Words, { newWords } from "./Words";

const HOME = "/sat/today", ROUND = 8, isWord = (id) => id.startsWith("w:");
const css = QZ + PCSS + `
.td-row{display:grid; grid-template-columns:44px minmax(0,1fr) auto; gap:6px 16px; align-items:center; padding:18px 0; border-top:1px solid #E5E2F0;} .td-row:first-of-type{border:0; padding-top:6px;} .td-lead{margin:6px 0 20px !important;} .td-n{width:42px; height:42px; border-radius:50%; display:grid; place-items:center; font:800 19px 'Manrope',sans-serif; background:#EFEDFA; color:#3D3470;} .td-n.ok{background:#2F7D49; color:#fff;} .td-row h3{font-size:19px;} .td-row p{margin:2px 0 0; color:#4E4B5E;}
.td-new{grid-column:2/-1; display:grid; gap:9px; margin:8px 0 0;} .td-new a{display:flex; justify-content:space-between; align-items:center; gap:12px; background:#fff; border:1.5px solid #CFC9E8; border-radius:13px; padding:12px 16px; text-decoration:none; color:#2A2350; font-weight:800; line-height:1.35;} .td-new a:hover{border-color:#6F62B5;} .td-new a.ok{background:#DDF1E2; border-color:#9FD1AE;} .td-new small{display:block; font-weight:700; font-size:13.5px; color:#5F5B73;} .td-new em{font-style:normal; font-size:14.5px; white-space:nowrap; color:#3D3470;}
.td-tip a.sm-btn{display:inline-flex; border:0; border-radius:100px; padding:12px 22px; background:#E8A33D; color:#2A1C00;} .td-tip{background:#FFF8E8; border:1px solid #EBD9AE; border-radius:14px; padding:14px 17px;} .td-tip p{margin:0 0 11px !important; color:#4A3B12 !important;}
.td-bars{display:flex; align-items:flex-end; gap:5px; height:128px; margin:16px 0 0; padding:0; list-style:none;} .td-bars li{flex:1; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; font-size:12.5px; color:#5F5B73; min-width:0;} .td-bars b{font-size:13px; color:#2A2350;} .td-bars i{display:block; width:100%; max-width:38px; background:#8D83C4; border-radius:6px 6px 0 0;} .td-bars li:first-child i{background:#E8A33D;}
.td-lad{display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:12px; margin:16px 0 0;} .td-lad section{background:#F7F6FC; border-radius:14px; padding:13px 15px;} .td-lad h4{margin:0 0 7px; font:800 15.5px 'Manrope',sans-serif; color:#2A2350; display:flex; justify-content:space-between;} .td-lad ul{list-style:none; margin:0; padding:0; max-height:190px; overflow:auto;} .td-lad li{font-size:14.5px; line-height:1.35; margin:0 0 6px;} .td-lad a{color:#3D3470; font-weight:700; text-decoration:none;} .td-lad a:hover{text-decoration:underline;}
.td-why summary{cursor:pointer; font:800 18px 'Manrope',sans-serif; color:#2A2350;} .td-set{display:flex; flex-wrap:wrap; gap:14px 26px; align-items:end;} .td-set label{font-weight:800; font-size:15px; display:grid; gap:5px;} .td-set input,.td-set select{font:400 16px 'Nunito',sans-serif; border:1.5px solid #8D87A8; border-radius:10px; padding:9px 12px; background:#fff; color:#2A2350; min-height:44px;}
.td-say{font-size:20px; line-height:1.55;} .td-ans{background:#EAF6ED; border-radius:14px; padding:15px 19px; margin:0 0 16px;} .td-ans p:last-child{margin:0;} .td-res{list-style:none; margin:14px 0 0; padding:0;} .td-res li{display:flex; flex-wrap:wrap; justify-content:space-between; gap:3px 16px; border-top:1px solid #E5E2F0; padding:11px 0;} .td-res a{color:#3D3470; font-weight:800;}
@media (max-width:560px){ .td-row{grid-template-columns:44px minmax(0,1fr);} .td-row>.sm-btn{grid-column:1/-1;} .td-new{grid-column:1/-1;} .td-bars{gap:3px;} .td-bars li:nth-child(n+11){display:none;} }`;

export default function TodayPage() {
  const { part } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, [part]);
  // skills learned before the schedule existed join it now
  useEffect(() => {
    const m = readMath(), r = readRw();
    adopt([...Object.entries(m.t).filter(([, t]) => t.s === "master" || t.s === "refresh" || t.n >= 10).map(([id, t]) => ["m:" + id, t.mastered || t.at]),
      ...Object.entries(r.t).filter(([, t]) => t.s === "master" || t.s === "refresh").map(([id, t]) => ["r:" + id, t.at]),
      ...Object.entries(m.dz || {}).filter(([id, d]) => d.ok && id !== "sprint").map(([id, d]) => ["d:" + id, d.at])].filter(([id]) => PATH.includes(id)));
  }, []);
  if (!part) return <Home />;
  if (part === "review") return <Review />;
  if (part === "words") return <Shell narrow title="Today's words" css={css} backTo={HOME} backLabel="← Today"><Words /></Shell>;
  return <NotFoundPage />;
}

/** New skills a day: the student's choice, or enough to finish two weeks before the test. */
function pace(s, left, day) {
  if (s.pace) return s.pace;
  const t = s.test ? today(new Date(s.test + "T12:00")) - day - 14 : 0;
  return t > 0 ? Math.min(4, Math.max(1, Math.ceil(left / t))) : 2;
}
const dueSkills = (s, day) => Object.entries(s.c).filter(([id, c]) => !isWord(id) && c.due <= day && skill(id)).sort((a, b) => a[1].due - b[1].due || a[1].step - b[1].step).map(([id]) => id);

function Home() {
  const s = useReview(), day = today(), due = dueSkills(s, day), log = s.log[day] || { r: 0, n: 0, w: 0 };
  const P = build(s, day); // the day-by-day plan (/sat/plan), if there is one
  const did = PATH.filter((id) => s.c[id]?.d0 === day), left = P ? P.left : PATH.filter((id) => !s.c[id]), n = P ? P.now + did.length : pace(s, left.length + did.length, day), more = P ? P.learn[day] || [] : left.slice(0, Math.max(0, n - did.length)), off = P && left.length > 0 && !n, extra = bonus(s, P, day, due.length), ease = canEase(s, P, day);
  const noWords = s.plan?.words === false; // the student left vocabulary out of the plan
  const wDue = noWords ? 0 : Object.entries(s.c).filter(([id, c]) => isWord(id) && c.due <= day).length, wNew = noWords ? 0 : newWords(s, day).length, run = streak(s.log, day), known = PATH.filter((id) => s.c[id]).length;
  const ms = useMath(), G = testDays(s, useTests(), day, ms), game = G?.on[day] && named(G.on[day], G.kind), played = !game && G?.took[day]?.at(-1);
  const timed = sharpen(s, P, G, day)[day], set = timed && named(timed), did2 = timed && setDone(ms, timed, day), things = ["", "", "Two", "Three", "Four"][2 + (noWords ? 0 : 1) + (game || set ? 1 : 0)]; // a practice test, on plans that have them
  const step = due.length ? 1 : more.length ? 2 : wDue + wNew ? 3 : game || (set && !did2) ? 4 : 0, rs = readRw();
  const go = (id) => { const k = skill(id), x = id.slice(2), ready = (id[0] === "m" && statusOf(ms, x) === "ready") || (id[0] === "r" && rwStatus(rs, x) === "ready"); return { ...k, to: ready ? `${k.to}/check` : k.to, word: ready ? "Take the check" : "Learn it" }; };
  const cards = Object.entries(s.c).filter(([id]) => !isWord(id) && skill(id)), bars = forecast(cards.map(([, c]) => c), day, 14), top = Math.max(4, ...bars), days = s.test ? today(new Date(s.test + "T12:00")) - day : 0;
  return (
    <Shell title="Today's workout" css={css} backTo="/sat" backLabel="← SAT Hub">
      <section className="sm-card"><p className="sm-kick">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}{days > 0 ? `, ${days} ${days === 1 ? "day" : "days"} to ${s.plan?.frame ? "go" : "the test"}` : ""}{run > 1 ? `, ${run} days in a row` : ""}</p>
        <h2>{step ? `${things} things today. Then go outside.` : extra ? "You're done for today. Nice work." : "You're done for today. Seriously, stop."}</h2>
        <p className="sm-lead td-lead">{step ? `This is how players train. Pull the old stuff back out of your head, ${noWords ? "then put something new in." : "put something new in, and learn a few words."} In that order.` : extra ? "That was the whole plan. Stop here with a clear conscience, or take the bonus below." : "Cramming more tonight buys you nothing. Sleep is when the filing gets done. Come back tomorrow."}</p>
        <div className="td-row"><span className={`td-n${!due.length ? " ok" : ""}`}>{due.length ? 1 : "✓"}</span><div><h3>Review</h3><p>{due.length ? `${due.length} ${due.length === 1 ? "skill is" : "skills are"} due. Answer from memory first, then prove it.${due.length > ROUND ? ` We'll do ${ROUND} at a time.` : ""}` : log.r ? `Done. ${log.r} ${log.r === 1 ? "skill" : "skills"} pulled back out and put away again.` : known ? "Nothing is due today." : "Nothing yet. You have to learn something before you can forget it."}</p></div>{due.length > 0 && <Link className="sm-btn" to={`${HOME}/review`}>Start reviewing</Link>}</div>
        <div className="td-row"><span className={`td-n${!more.length ? " ok" : ""}`}>{more.length ? 2 : "✓"}</span><div><h3>Learn something new</h3><p>{off ? <>Nothing new today{P.nextNew ? `. The plan picks up again ${when(P.nextNew, day)}` : ""}.</> : left.length + did.length ? `Today is Day 0 for ${n === 1 ? "this one" : "these"}. Do the lesson and its practice, and it goes on your schedule.` : P ? "You've learned every skill on your plan. Now it's all about keeping them." : "You've learned every skill in the course. Now it's all about keeping them."}</p></div>
          <div className="td-new">{[...did, ...more].map((id) => { const k = go(id), ok = !!s.c[id]; return <Link key={id} className={ok ? "ok" : ""} to={k.to}><span><small>{k.kind}</small>{k.name}</span><em>{ok ? "Day 0 done" : k.word}</em></Link>; })}
            {extra && <div className="td-tip"><p><b>{P.ahead < 0 ? "A good day to catch up. Want one more?" : log.r ? "You're on a roll. Want one more?" : "Got some gas left in the tank?"}</b> A bonus skill moves your whole plan up. Skipping it is fine too.</p><Link className="sm-btn gold" to={go(extra).to}>Bonus: {skill(extra).name}</Link></div>}
            {ease && <div className="td-tip"><p><b>The reviews have been putting up a fight lately.</b> That happens. Learn one new skill today instead of {n}, and you'll still finish in time.</p><button className="sm-btn" onClick={() => update((x) => { x.ease = day; })}>Make it one today</button></div>}
            {s.ease === day && P && left.length > 0 && <div className="td-tip"><p>Taking it lighter today: one new skill.</p><button className="sm-btn lite" onClick={() => update((x) => { delete x.ease; })}>Go back to {P.usual}</button></div>}</div></div>
        {!noWords && <div className="td-row"><span className={`td-n${!(wDue + wNew) ? " ok" : ""}`}>{wDue + wNew ? 3 : "✓"}</span><div><h3>Words</h3><p>{wDue + wNew ? [wNew && `${wNew} new`, wDue && `${wDue} to remember`].filter(Boolean).join(", ") + ". About three minutes." : "Done for today."}</p></div>{wDue + wNew > 0 && <Link className={step === 3 ? "sm-btn" : "sm-btn lite"} to={`${HOME}/words`}>Do the words</Link>}</div>}
        {(game || played) && <div className="td-row"><span className={`td-n${game ? "" : " ok"}`}>{game ? (noWords ? 3 : 4) : "✓"}</span><div><h3>{(game || played).name}</h3><p>{game ? `${game.text} If today won't work, it waits two more days.` : `Done. You scored ${played.score}. Go over the ones you missed while they still sting.`}</p></div>{game ? <Link className={step === 4 ? "sm-btn" : "sm-btn lite"} to={game.to}>{game.go}</Link> : /^\d/.test(played.id) && <Link className="sm-btn lite" to={played.to}>See the report</Link>}</div>}
        {set && <div className="td-row"><span className={`td-n${did2 ? " ok" : ""}`}>{did2 ? "✓" : noWords ? 3 : 4}</span><div><h3>{set.name}</h3><p>{did2 ? "Done for today. That's one more round before the real thing." : `${set.text} Every skill is learned, so now you sharpen: mixed questions, on the clock.`}</p></div>{!did2 && <Link className={step === 4 ? "sm-btn" : "sm-btn lite"} to={set.to}>{set.go}</Link>}</div>}
      </section>
      <details className="sm-card td-why" open={known < 3}><summary>Why the course keeps asking you again</summary><Curve />
        <p>Your brain throws out most of what it hears within days. It isn't broken; it's tidying. The one thing that tells it “keep this” is having to <b>pull the memory back out</b>, just as it's starting to fade. So every skill you learn comes back on this schedule:</p>
        <p><b>Day 0</b> you learn it. <b>Day 1</b> you prove it wasn't a fluke. <b>Day 3</b> it feels harder, which means it's working. <b>Day 7</b> it's becoming yours, so math skills and Desmos moves get an 800-level question that day. After that it comes back at two weeks, a month and two months, so it's still there on test day.</p>
        <p style={{ margin: 0 }}><b>The rule:</b> answer from memory before you look. Rereading feels great and does almost nothing. Struggling for ten seconds feels terrible and does almost everything. Miss one and it drops back to Day 1. That's not a punishment. In jiu-jitsu you'd tap, reset and go again, and nobody takes your belt.</p></details>
      {cards.length > 0 && <section className="sm-card"><h3>The next two weeks</h3><p style={{ margin: "3px 0 0", color: "#5F5B73" }}>Skills coming back each day, if you keep getting them right.</p>
        <ul className="td-bars">{bars.map((b, i) => <li key={i} aria-label={`${when(day + i)}: ${b}`}><b>{b || ""}</b><i style={{ height: b ? Math.max(5, (b / top) * 82) : 2 }} />{i ? dayDate(day + i).toLocaleDateString(undefined, { weekday: "narrow" }) : "Now"}<span>{dayDate(day + i).getDate()}</span></li>)}</ul></section>}
      {cards.length > 0 && <section className="sm-card"><h3>Your memory ladder</h3><p style={{ margin: "3px 0 0", color: "#5F5B73" }}>{known} of {PATH.length} skills are on it. Each one climbs a step when you pass its review.</p>
        <div className="td-lad">{[...STAGES, "Locked in"].map((name, i) => { const xs = cards.filter(([, c]) => Math.min(c.step, LAST) === i); return xs.length > 0 && <section key={name}><h4><span>{i === LAST ? name : `Waiting for ${name}`}</span><span>{xs.length}</span></h4><ul>{xs.sort((a, b) => a[1].due - b[1].due).map(([id, c]) => <li key={id}><Link to={skill(id).to}>{skill(id).name}</Link>, {when(c.due)}</li>)}</ul></section>; })}</div></section>}
      {P ? <section className="sm-card"><h3>Your plan</h3><p style={{ margin: "6px 0 14px", color: "#5F5B73" }}>{left.length ? `${left.length} skills to go. Last new one: ${when(P.last, day)}.${P.ahead > 0 ? ` That's ${P.ahead} ${P.ahead === 1 ? "day" : "days"} ahead of schedule.` : ""}` : "Every skill is learned."}{P.late.length > 0 && " Time is getting tight, so have a look at the plan."}</p><Link className="sm-btn lite" to="/sat/plan">See the whole calendar</Link></section>
      : <section className="sm-card"><h3 style={{ marginBottom: 12 }}>Your pace</h3><div className="td-set"><label>Test date<input type="date" value={s.test} onChange={(e) => update((x) => { x.test = e.target.value; })} /></label>
        <label>New skills a day<select value={s.pace} onChange={(e) => update((x) => { x.pace = Number(e.target.value); })}><option value={0}>{`Set it for me (${pace({ ...s, pace: 0 }, left.length + did.length, day)})`}</option>{[1, 2, 3, 4].map((x) => <option key={x} value={x}>{x}</option>)}</select></label></div>
        <p style={{ margin: "12px 0 0", color: "#5F5B73" }}>{left.length ? `${left.length} skills to go. At ${n} a day, you'll have seen everything by ${dayDate(day + Math.ceil(left.length / n)).toLocaleDateString(undefined, { month: "long", day: "numeric" })}.` : "Every skill is learned."}{!s.test && " Put in your test date and the pace sets itself, with the last two weeks kept free for review and practice tests."}</p><p style={{ margin: "12px 0 0" }}><Link className="sm-btn lite" to="/sat/plan">See it on a calendar</Link></p></section>}
    </Shell>
  );
}
function Curve() { // an illustration, not measured data
  const days = [[0, 0], [1, 1], [3, 2], [7, 3]], X = (d) => 46 + d * 46, Y = (m) => 150 - m * 120, soft = [0.75, 0.42, 0.17, 0.07], base = [0.1, 0.18, 0.18, 0.18];
  const leg = (i) => { const a = days[i][0], b = i < 3 ? days[i + 1][0] : 10.6; return Array.from({ length: 21 }, (_, k) => { const t = ((b - a) * k) / 20; return `${k ? "L" : "M"}${X(a + t).toFixed(1)},${Y(base[i] + (1 - base[i]) * Math.exp(-soft[i] * t)).toFixed(1)}`; }).join(""); };
  return <svg viewBox="0 0 560 190" role="img" aria-label="A sketch of memory over ten days. Without review it drops fast. With a review on days 1, 3 and 7 it goes back up each time and then fades more slowly." style={{ display: "block", width: "100%", maxWidth: 620, height: "auto", margin: "12px 0" }}>
    <path d={Array.from({ length: 40 }, (_, k) => { const t = (10.6 * k) / 39; return `${k ? "L" : "M"}${X(t).toFixed(1)},${Y(0.1 + 0.9 * Math.exp(-0.75 * t)).toFixed(1)}`; }).join("")} fill="none" stroke="#C8603A" strokeWidth="2.5" strokeDasharray="6 5" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={leg(i)} fill="none" stroke="#2F7D49" strokeWidth="3.5" />)}{[1, 2, 3].map((i) => <path key={i} d={`M${X(days[i][0])},${Y(base[i - 1] + (1 - base[i - 1]) * Math.exp(-soft[i - 1] * (days[i][0] - days[i - 1][0])))}V${Y(1)}`} stroke="#2F7D49" strokeWidth="2" strokeDasharray="3 3" />)}
    <path d="M46,20V150H542" fill="none" stroke="#8D87A8" strokeWidth="1.5" />{days.map(([d]) => <g key={d}><circle cx={X(d)} cy={Y(1)} r="6" fill="#E8A33D" /><text x={X(d)} y="172" textAnchor="middle" fontSize="14" fontWeight="800" fill="#2A2350">Day {d}</text></g>)}
    <text x="430" y="78" fontSize="14" fontWeight="800" fill="#1D6237">with reviews</text><text x="430" y="128" fontSize="14" fontWeight="800" fill="#9A3F18">without</text><text x="16" y="92" fontSize="13" fill="#5F5B73" transform="rotate(-90 16 92)" textAnchor="middle">what you remember</text></svg>;
}

// ---------- one review round
const mix = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
function ask(id, step) { // Day 1, 3 and 7 get two questions; later reviews get one. They get harder as the skill climbs, and Day 7 always has the hardest regular kind plus an 800-level one.
  const x = id.slice(2), n = step < 3 ? 2 : 1;
  if (id[0] === "d") return step < 2 ? [deal(x), deal(x)] : step === 2 ? [deal(x), dealHard(x)] : [Math.random() < 0.5 ? deal(x) : dealHard(x)];
  if (id[0] === "r") return pickRw(x, n);
  const some = (k, ...lv) => { const ks = mix(at(M[x], ...lv)); return (ks.length >= k ? ks : mix(at(M[x], 1, 2, 3))).slice(0, k); };
  return (step === 0 ? some(2, 1, 2) : step === 1 ? some(2, 2, 3) : step === 2 ? [...some(1, 3), ...some(1, 4)] : some(1, 3, 4)).map((k) => make(x, k, newSeed()));
}
function plan() {
  const s = read(), ids = dueSkills(s, today()).slice(0, ROUND);
  const sets = mix(ids).map((id) => ask(id, s.c[id].step).map((q) => ({ id, q })));
  return { ids, was: Object.fromEntries(ids.map((id) => [id, stage(s.c[id])])), qs: [...sets.map((x) => x[0]), ...sets.map((x) => x[1]).filter(Boolean)] }; // the two questions on one skill are never back to back
}
function Review() {
  const [round, setRound] = useState(0);
  return <Shell narrow title="Review" css={css} backTo={HOME} backLabel="← Today"><Round key={round} again={() => { setRound(round + 1); window.scrollTo(0, 0); }} /></Shell>;
}
function MoveHow({ id }) {
  return <><p><b>You type:</b> {MOVE[id].type.map((c) => <code key={c} style={{ margin: "0 6px 6px 0" }}>{nice(c)}</code>)}</p><p><Rich>{MOVE[id].tip}</Rich></p></>;
}
function Round({ again }) {
  const p = useMemo(plan, []), [i, setI] = useState(0), [open, setOpen] = useState(false), [peek, setPeek] = useState({}), [j, setJ] = useState(-1), [a, setA] = useState(undefined), [locked, setLocked] = useState(false), [res, setRes] = useState([]), [out, setOut] = useState({});
  if (!p.ids.length) return <section className="sm-card"><h2>Nothing is due</h2><p className="sm-lead">Your memory is holding up on its own today. Go learn something new, so we have something to test you on.</p><p style={{ marginTop: 16 }}><Link className="sm-btn" to={HOME}>Back to today</Link></p></section>;
  if (i < p.ids.length) { // part 1: say it
    const id = p.ids[i], c = COACH[id], k = skill(id), next = (blank) => { setPeek({ ...peek, [id]: blank }); setOpen(false); setI(i + 1); };
    return <section className="sm-card"><p className="sm-kick">Part 1: Say it. {i + 1} of {p.ids.length}, {p.was[id]} review</p><h2>{k.name}</h2><p className="td-say" style={{ margin: "14px 0 18px" }}><Rich>{c.ask || "What on the page tells you to use this move, and what do you type?"}</Rich></p>
      {!open ? <><p style={{ color: "#5F5B73" }}>Out loud or on paper. No peeking at the lesson. If nothing comes, sit there for ten seconds and be annoyed. That part is doing the work.</p><button className="sm-btn" onClick={() => setOpen(true)}>Show me</button></>
        : <><div className="td-ans">{c.ans ? c.ans.map((x, n) => <p key={n}><Rich>{x}</Rich></p>) : <><p><b>You see:</b> <Rich>{c.cue}</Rich></p><MoveHow id={id.slice(2)} /></>}{c.stick && <p><b><Rich>{c.stick}</Rich></b></p>}</div><p style={{ fontWeight: 800 }}>Be honest. How did it go?</p><div className="sm-row"><button className="sm-btn" onClick={() => next(false)}>I had it</button><button className="sm-btn lite" onClick={() => next(false)}>Part of it</button><button className="sm-btn lite" onClick={() => next(true)}>Blank</button></div></>}</section>;
  }
  if (j < 0) return <section className="sm-card"><h2>Now prove it</h2><p className="sm-lead">{p.qs.length} questions, all mixed up. Nobody tells you which skill each one is, because the test won't either.</p><p style={{ marginTop: 14 }}>Get a pencil. {p.ids.some((id) => id[0] !== "r") && "Use the calculator whenever it's faster."}</p><button className="sm-btn gold" onClick={() => setJ(0)}>Start</button></section>;
  if (j >= p.qs.length) {
    const good = p.ids.filter((id) => out[id] === "pass").length, rest = dueSkills(read(), today()).length, s = read();
    return <section className="sm-card" role="status"><div className="qz-score">{good} of {p.ids.length}</div><p className="sm-lead">{good === p.ids.length ? "Every one of them moved up a step. This is what learning looks like, by the way. It's quieter than people expect." : p.ids.some((id) => out[id] === "miss") ? "The ones you missed go back to Day 1. That's the system working, not you failing. Now we know where the leak is." : "Nothing went back to Day 1. A couple just want one more look tomorrow."}</p>
      <ul className="td-res">{p.ids.map((id) => <li key={id}><Link to={skill(id).to}>{skill(id).name}</Link><span>{out[id] === "pass" ? "Moved up" : out[id] === "hold" ? "Right, but you drew a blank first. One more look" : out[id] === "top" ? "The regular question was right, and the 800-level one got away. One rematch" : "Back to Day 1. Reread the lesson"}, {when(s.c[id].due)}</span></li>)}</ul>
      <div className="sm-row" style={{ marginTop: 18 }}>{rest > 0 && <button className="sm-btn" onClick={again}>Next round ({rest} left)</button>}<Link className={rest ? "sm-btn lite" : "sm-btn"} to={HOME}>Back to today</Link></div></section>;
  }
  const { id, q } = p.qs[j], rw = id[0] === "r", right = locked && isRight(q, a), T = rw ? Text : Rich;
  const check = () => {
    if (locked || !answered(a)) return;
    const ok = isRight(q, a), all = [...res, { id, ok, top: q.level === 4 }]; setLocked(true); setRes(all);
    if (id[0] === "m") recordMath(q, ok, "mixed"); else if (rw) recordRw(q, ok, "mixed");
    const mine = all.filter((x) => x.id === id);
    if (mine.length === p.qs.filter((x) => x.id === id).length) { // saved as soon as a skill is finished, so leaving early loses nothing
      const r = result(mine, peek[id], read().c[id] || {}); grade(id, r); setOut({ ...out, [id]: r });
    }
  };
  return <section className="sm-card"><div className="qz-bar"><p className="sm-kick">Part 2: Prove it. Question {j + 1} of {p.qs.length}</p>{!rw && <button className="qz-tool" onClick={openDesmos}>Calculator</button>}</div>
    {rw ? <><Passage q={q} /><p style={{ fontWeight: 700 }}>{q.q}</p></> : <><Fig fig={q.fig} /><p className="qz-stem"><Rich>{q.q}</Rich></p></>}
    <Answer key={j} q={q} value={a} locked={locked} onChange={setA} onEnter={check} T={T} />
    {locked && <div className={`qz-fb ${right ? "y" : "n"}`} role="status"><h3>{quip(right, j)}{!right && <> The answer is {q.ch ? "ABCD"[q.ans] : <Rich>{q.show}</Rich>}.</>}</h3><ol>{q.ex.map((e, n) => <li key={n}><T>{e}</T></li>)}</ol>{q.level === 4 && !right && <p><b>That was an 800-level question.</b> Missing it doesn't send the skill back to Day 1.</p>}<LessonLink to={skill(id).to} name={skill(id).name} /></div>}
    <div className="qz-nav"><span />{locked ? <button className="sm-btn" onClick={() => { setJ(j + 1); setA(undefined); setLocked(false); }}>{j < p.qs.length - 1 ? "Next question" : "See how you did"}</button> : <button className="sm-btn" disabled={!answered(a)} onClick={check}>Check answer</button>}</div></section>;
}
