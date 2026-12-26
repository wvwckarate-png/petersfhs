// The parent page, /parent: how each student is doing, read-only, behind the parent code (supabase/008_parent_page.sql).
// Student names come from the server after the code is accepted. They are never written here, because the site is public.
import { useCallback, useEffect, useRef, useState } from "react";
import HubTopBar from "./components/HubTopBar";
import { CSS } from "./hubs/sat/math/Shell";
import Rich from "./hubs/sat/math/Rich";
import Belt from "./hubs/sat/math/Belt";
import { dayDate, today } from "./hubs/sat/review/schedule";
import { parentClose, parentData, parentOpen, parentPass } from "./lib/cloud";
import { gradeList, lastSeen, reader, satReport, weekOf } from "./lib/parent";
import { loadApProgress, loadOtherProgress, pct, timeAgo } from "./lib/progress";
import { COURSES, PREP_COURSES } from "./hubs/college/courses";
import { HS_COURSES } from "./hubs/highschool/courses";

const css = `
.pp h2{font-size:27px;} .pp-who{display:flex; flex-wrap:wrap; gap:10px; margin:0 0 18px;} .pp-who button{font:800 16px/1.3 'Nunito',sans-serif; color:#2A2350; background:#fff; border:2px solid #CFC9E6; border-radius:14px; padding:10px 18px; min-height:48px; cursor:pointer; text-align:left;} .pp-who button[aria-pressed=true]{background:#2A2350; border-color:#2A2350; color:#fff;} .pp-who small{display:block; font-size:13.5px; font-weight:700; opacity:.85;}
.pp-now{border-width:3px;} .pp-now.done,.pp-now.off{background:#EFF8F1; border-color:#3E9A5C;} .pp-now.part,.pp-now.waiting,.pp-now.start{background:#FFF8E8; border-color:#E8A33D;} .pp-now p{margin:8px 0 0; font-size:17.5px;}
.pp-stats{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr)); gap:12px; margin:0 0 18px;} .pp-stats>div{background:#fff; border:1px solid #E5E2F0; border-radius:16px; padding:16px 18px; line-height:1.45; font-size:15.5px; color:#4E4B5E;} .pp-stats b{display:block; font:800 21px/1.3 'Manrope',sans-serif; color:#2A2350;} .pp-stats svg{margin:0 0 8px;}
.pp-days{display:grid; grid-template-columns:repeat(14,minmax(0,1fr)); gap:6px; list-style:none; margin:14px 0 0; padding:0;} .pp-days li{border:1.5px solid #DAD6E8; border-radius:10px; padding:7px 2px 8px; text-align:center; font-size:13px; line-height:1.3; background:#F7F6FC; color:#5F5B73;} .pp-days b{display:block; font:800 16px 'Manrope',sans-serif; color:#2A2350;} .pp-days i{display:block; font-style:normal; font-weight:800; font-size:15px;} .pp-days .did{background:#DDF1E2; border-color:#3E9A5C; color:#1D6237;} .pp-days .missed{background:#FCE6DA; border-color:#D9704A; color:#7A2F0C;} .pp-days .today{border:2.5px solid #E8A33D;} .pp-days .today:not(.did){background:#fff;}
.pp-list{list-style:none; margin:10px 0 0; padding:0;} .pp-list li{display:flex; flex-wrap:wrap; justify-content:space-between; gap:2px 18px; padding:11px 0; border-top:1px solid #E9E6F2;} .pp-list li:first-child{border:0;} .pp-list span{color:#5F5B73;} .pp-note{color:#5F5B73; font-size:15.5px;}
.pp-ask{background:#2A2350; color:#EDE9FF; border:0;} .pp-ask h3{color:#FFD978 !important;} .pp-ask p{font-size:18px;} .pp-ask summary{cursor:pointer; font-weight:800; color:#FFD978; padding:6px 0;}
.pp-lock{max-width:460px; margin:20px auto;} .pp-lock label{display:block; font-weight:800; margin:16px 0 6px;} .pp-lock input[type=password]{width:100%; font:400 18px 'Nunito',sans-serif; border:1.5px solid #8D87A8; border-radius:12px; padding:12px 14px; min-height:48px; color:#2A2350; background:#fff;} .pp-lock .ck{display:flex; align-items:center; gap:10px; font-weight:700; min-height:44px;} .pp-lock .ck input{width:20px; height:20px; accent-color:#3D3470;} .pp-err{background:#FCE6DA; color:#6E2C0B; border-radius:12px; padding:11px 15px; margin:14px 0 0 !important;}
.pp-foot{display:flex; flex-wrap:wrap; gap:10px 16px; align-items:center; margin:22px 0 0;}
@media (max-width:760px){ .pp-days{grid-template-columns:repeat(7,minmax(0,1fr));} .pp h2{font-size:23px !important;} }`;
const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const fmt = (d, o = { month: "long", day: "numeric" }) => dayDate(d).toLocaleDateString(undefined, o), date = (ms) => new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" });

function Lock({ onOpen, note }) {
  const [code, setCode] = useState(""), [keep, setKeep] = useState(false), [err, setErr] = useState(note || ""), [busy, setBusy] = useState(false);
  const send = async (e) => { e.preventDefault(); if (busy || !code.trim()) return; setBusy(true); setErr(""); try { const r = await parentOpen(code, keep); if (r?.ok) { onOpen(); return; } setErr(r?.message || "That didn't work. Try again."); } catch (x) { setErr(x.message); } setBusy(false); };
  return <form className="sm-card pp-lock" onSubmit={send}><h2>For parents</h2><p style={{ margin: "8px 0 0" }}>See how each student is doing. This page only looks. It can't change anything they've done.</p>
    <label htmlFor="pp-code">Parent code</label><input id="pp-code" type="password" autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} /><p className="pp-note" style={{ margin: "6px 0 0" }}>It's the same code you use to change grades in the grade book.</p>
    <label className="ck"><input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} />Keep this device unlocked for 30 days</label>
    {err && <p className="pp-err" role="alert">{err}</p>}<button className="sm-btn" style={{ marginTop: 14 }} disabled={busy || !code.trim()}>{busy ? "Checking…" : "Open"}</button></form>;
}

function Sat({ r, name }) {
  const { plan: p } = r, now = {
    done: ["Today's workout is done", `${name} finished ${r.did}.`], part: ["Partway through today's workout", `Done so far: ${r.did}. Still to go: ${r.todo}.`], waiting: ["Today's workout hasn't been started", `On the list: ${r.todo}.`],
    off: ["Nothing due today", p?.next ? `The next new skill comes ${fmt(p.next, { weekday: "long", month: "long", day: "numeric" })}.` : "Everything is caught up."],
    start: ["The walkthrough comes first", `${name} hasn't finished the one-time introduction yet. Lessons open up as soon as it's done.`], none: ["No SAT plan yet", `${name} can build one on the SAT Hub. It takes about a minute.`] }[r.state];
  const [w2, w3, w4, w5] = r.levels.slice(1), missed = r.days.filter((d) => d.state === "missed").length;
  return <>
    <section className={`sm-card pp-now ${r.state}`}><p className="sm-kick">SAT, today</p><h2>{now[0]}</h2><p>{now[1]}</p>{r.names.due.length > 0 && <p className="pp-note"><b>Review:</b> {r.names.due.join(", ")}</p>}{r.names.fresh.length > 0 && <p className="pp-note"><b>New:</b> {r.names.fresh.join(", ")}</p>}</section>
    <div className="pp-stats">
      {p && <div><b>{p.late ? "Time is tight" : p.ahead > 0 ? `${some(p.ahead, "day")} ahead` : p.ahead < 0 ? `${some(-p.ahead, "day")} behind` : "On schedule"}</b>{p.late ? `${some(p.late, "skill")} won't get every review before ${p.frame ? "the finish line" : "the test"}. Adding a day a week or picking up the pace usually fixes that.` : p.last ? `Last new skill: ${fmt(p.last)}.${p.ahead < 0 ? " There's still room, so no need to worry." : ""}` : "Every skill is learned."}<br />{some(p.days, "day")} {p.frame ? "to go" : "to the test"}.</div>}
      <div><b>{r.count ? `${p ? p.learned : r.levels.reduce((a, b) => a + b, 0)} of ${p ? p.total : r.count}` : 0} skills learned</b>{[[w5, "locked in"], [w4, "strong"], [w3, "getting there"], [w2, "just learned"], [r.levels[0], r.levels[0] === 1 ? "needs work" : "need work"]].filter(([n]) => n).map(([n, x]) => `${n} ${x}`).join(", ") || "The first one is still ahead"}.</div>
      <div><Belt name={r.rank.name} stripes={r.rank.stripes} width={120} label="" /><b>{r.rank.label}</b>{r.patches} of {r.types} patches. {r.rank.next ? `${r.rank.next.need} more for ${r.rank.next.what.replace(/^your /, "the ")}.` : "Every one of them."}</div>
      <div><b>{r.mastered} of {r.types} math types mastered</b>{r.moves} of {r.allMoves} Desmos moves down.{r.answered > 0 && ` ${pct(r.right, r.answered)}% right on ${r.answered.toLocaleString()} math ${r.answered === 1 ? "question" : "questions"}.`}</div></div>
    <section className="sm-card"><h3>The last two weeks</h3><p className="pp-note" style={{ margin: "3px 0 0" }}>{r.run > 1 ? `${r.run} days in a row. ` : ""}{missed ? `${some(missed, "learning day")} with no work. The plan moves things over by itself after a missed day.` : "A check means work got done that day."}</p>
      <ol className="pp-days">{r.days.map((d) => { const say = { did: [d.n && some(d.n, "new skill"), d.r && some(d.r, "review"), d.w && some(d.w, "word")].filter(Boolean).join(", "), missed: "no work", today: "nothing yet", off: "no lesson planned" }[d.state]; return <li key={d.d} className={d.state === "did" && d.d === today() ? "did today" : d.state} title={say} aria-label={`${fmt(d.d, { weekday: "long", month: "long", day: "numeric" })}: ${say}`}>{fmt(d.d, { weekday: "short" })}<b>{dayDate(d.d).getDate()}</b><i>{{ did: "✓", missed: "✗", today: "…", off: "–" }[d.state]}</i></li>; })}</ol>
      {r.week.r > 0 && <p style={{ margin: "14px 0 0" }}><b>Reviews this week:</b> {r.week.r} done, {r.week.x ? `${r.week.x} missed or needed a peek. ${r.week.x / r.week.r > 0.4 ? "That's a hard week. The course offers a lighter day when that happens." : "Some misses are normal. That's how the course finds what to practice."}` : "none missed."}</p>}</section>
    <section className="sm-card"><h3>Weak spots</h3>{r.weak.length ? <><p className="pp-note" style={{ margin: "3px 0 0" }}>Missed lately. Each one is already scheduled to come back.</p><ul className="pp-list">{r.weak.slice(0, 8).map((w) => <li key={w.id}><b>{w.name}</b><span>{w.kind}, missed {w.miss === 1 ? "once" : `${w.miss} times`}</span></li>)}</ul></> : <p style={{ margin: "4px 0 0" }}>{r.levels.some(Boolean) ? "None right now." : "Nothing to show until the first reviews are done."}</p>}</section>
    {r.ask && <section className="sm-card pp-ask"><h3>One to ask at dinner</h3><p style={{ margin: "8px 0 6px" }}><Rich>{r.ask.q}</Rich></p><details><summary>The answer, so you look smart</summary>{r.ask.a.map((x) => <p key={x} style={{ margin: "4px 0 0" }}><Rich>{x}</Rich></p>)}</details><p style={{ margin: "10px 0 0", fontSize: 15, opacity: 0.85 }}>From “{r.ask.name}.” Explaining it out loud is one of the best ways to keep it.</p></section>}
    <section className="sm-card"><h3>Practice tests</h3>{r.tests.length ? <ul className="pp-list">{r.tests.map((t) => <li key={t.at}><b>{t.name}, {date(t.at)}</b><span>{t.rw && t.math ? <><b style={{ color: "#2A2350" }}>{t.rw + t.math}</b>: Reading and Writing {t.rw}, Math {t.math}</> : t.math ? `Math ${t.math}` : `Reading and Writing ${t.rw}`}</span></li>)}</ul> : <p style={{ margin: "4px 0 0" }}>None finished yet.</p>}{r.testNow > 0 && <p style={{ margin: "8px 0 0" }}>Practice Test {r.testNow} is in progress.</p>}{r.tests.length > 0 && <p className="pp-note" style={{ margin: "8px 0 0" }}>Scores are estimates.</p>}</section></>;
}

function Others({ kid }) {
  const [rows, setRows] = useState(null), grades = gradeList(kid.grades), week = weekOf(kid.days, today());
  useEffect(() => {
    let live = true; const get = async (k) => reader(kid.saved)(k);
    Promise.all([loadApProgress(get), loadOtherProgress(get)]).then(([ap, o]) => {
      const row = (id, name, p, total) => ({ id, name, at: p.lastActive, say: [p.done > 0 && `${p.done}${total ? ` of ${total.toLocaleString()}` : ""} questions, ${pct(p.correct, p.done)}% right`, p.sectionsDone > 0 && `${some(p.sectionsDone, "study section")} done`, p.examsDone > 0 && `${some(p.examsDone, "practice exam")} done`, p.cardsKnown > 0 && `${some(p.cardsKnown, "card")} known`].filter(Boolean).join(" · ") });
      const out = [...Object.values(ap).filter((p) => p.started).map((p) => row(p.id, p.name, p, p.units.reduce((n, u) => n + u.mcq, 0))),
        ...COURSES.filter((c) => o.college[c.id]?.started).map((c) => row(c.id, c.name, o.college[c.id])), ...HS_COURSES.filter((c) => o.highschool[c.id]?.started).map((c) => row(c.id, c.name, o.highschool[c.id])),
        ...PREP_COURSES.filter((c) => o.prep[c.id]?.started).map((c) => ({ id: c.id, name: c.name, at: o.prep[c.id].lastActive, say: `${o.prep[c.id].done} of ${some(o.prep[c.id].units, "unit")} finished` }))];
      if (o.sat.wordsSeen || o.sat.questionsDone) out.push({ id: "vocab", name: "SAT vocabulary", at: Math.max(o.sat.lastWords, o.sat.lastQuestions), say: [o.sat.wordsSeen && `${o.sat.wordsKnown} of ${o.sat.wordsSeen} words known`, o.sat.questionsDone && `${some(o.sat.questionsDone, "question")}, ${pct(o.sat.questionsCorrect, o.sat.questionsDone)}% right`].filter(Boolean).join(" · ") });
      if (live) setRows(out.sort((a, b) => b.at - a.at));
    });
    return () => { live = false; };
  }, [kid]);
  return <>{grades.length > 0 && <section className="sm-card"><h3>Exam grades</h3><p className="pp-note" style={{ margin: "3px 0 0" }}>The highest grade counts.</p><ul className="pp-list">{grades.map((g) => <li key={g.book + g.exam}><b>{g.title}</b><span><b style={{ color: "#2A2350" }}>{pct(g.score, g.points)}%</b>, {date(g.last)}{g.tries.length > 1 ? `, ${g.tries.length} tries (${g.tries.map((t) => `${pct(t.score, t.points)}%`).join(", ")})` : ""}{g.essay != null ? `, essay ${g.essay}` : ""}</span></li>)}</ul></section>}
    <section className="sm-card"><h3>Other subjects</h3>{week.n > 0 && <p className="pp-note" style={{ margin: "3px 0 0" }}>In the last 7 days: {some(week.n, "question")} on {some(week.days, "day")}, {pct(week.ok, week.n)}% right.</p>}{!rows ? <p>Adding it up…</p> : rows.length ? <ul className="pp-list">{rows.map((x) => <li key={x.id}><b>{x.name}</b><span>{x.say}{x.at ? `${x.say ? " · " : ""}${timeAgo(x.at)}` : ""}</span></li>)}</ul> : <p style={{ margin: "4px 0 0" }}>Nothing started yet.</p>}</section></>;
}

export default function ParentPage() {
  const [open, setOpen] = useState(() => !!parentPass()), [kids, setKids] = useState(null), [who, setWho] = useState(""), [err, setErr] = useState(""), [note, setNote] = useState(""), [at, setAt] = useState(0), last = useRef(0);
  const load = useCallback(async () => {
    last.current = Date.now(); setErr("");
    try { const r = await parentData(); if (!r?.ok) { setKids(null); setOpen(false); setNote("This page locked itself. Put the code in again."); return; } setKids(r.students.map((k) => ({ ...k, seen: lastSeen(k.saved) })).sort((a, b) => b.seen - a.seen)); setAt(Date.now()); } catch (e) { setErr(e.message); }
  }, []);
  useEffect(() => { document.title = "For parents | Peters Family Homeschool"; }, []);
  useEffect(() => { if (!open) return undefined; load(); const h = () => { if (document.visibilityState === "visible" && Date.now() - last.current > 60000) load(); }; document.addEventListener("visibilitychange", h); return () => document.removeEventListener("visibilitychange", h); }, [open, load]);
  const kid = kids?.find((k) => k.id === who) || kids?.[0], r = kid && satReport(kid.saved, today());
  return <div className="sm pp"><style>{CSS + css}</style><HubTopBar title="For parents" titleColor="#2A2350" tagColor="#6A6590" border="#E5E2F0" pillBg="#EFEDFA" pillColor="#3D3470" backTo="/" backLabel="← Home" />
    <main className="narrow">{!open ? <Lock note={note} onOpen={() => { setNote(""); setOpen(true); }} /> : <>
      {err && <p className="pp-err" role="alert" style={{ marginBottom: 16 }}>{err} {kids ? "This is the last copy that loaded." : ""}</p>}
      {!kids ? !err && <p role="status">Loading…</p> : !kid ? <section className="sm-card"><h2>No students yet</h2><p style={{ margin: "8px 0 0" }}>Students show up here once they've made a profile with the Sign in button.</p></section> : <>
        <div className="pp-who" role="group" aria-label="Student">{kids.map((k) => <button key={k.id} type="button" aria-pressed={k === kid} onClick={() => setWho(k.id)}>{k.name}<small>{k.seen ? `Last saved ${timeAgo(k.seen)}` : "Nothing saved yet"}</small></button>)}</div>
        <div key={kid.id}>{r && <Sat r={r} name={kid.name} />}<Others kid={kid} /></div>
        <p className="pp-note" style={{ margin: 0 }}>Only work done while signed in shows up here. If something looks missing, check that {kid.name} was signed in on that device.</p></>}
      <div className="pp-foot"><button type="button" className="sm-btn" onClick={load}>Refresh</button><button type="button" className="sm-btn lite" onClick={() => { parentClose(); setKids(null); setNote(""); setOpen(false); }}>Lock this page</button>{at > 0 && <span className="pp-note">Updated {new Date(at).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</span>}</div></>}</main></div>;
}
