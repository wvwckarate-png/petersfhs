// My Plan in an AP hub: Club 5. Today's work, the calendar, and the belts. Shared by AP Physics 2, Biology and Chemistry.
// makePlan(kit) returns the page. kit = { c: the course, store, sync, videos, QUESTIONS, STUDY_CONTENT, FRQ_CONTENT, EXAMS, skillOf, progressKey }.
/* eslint-disable react/no-multi-comp */
import { useEffect, useMemo, useRef, useState } from "react";
import RichText from "../RichText";
import Explanation from "../Explanation";
import PracticeFigures from "../PracticeFigures";
import ChoiceHotkeys from "../ChoiceHotkeys";
import { StudyLink } from "../studyLinks";
import Belt, { BeltCredit } from "../../sat/math/Belt";
import LEVEL_CSS from "../../sat/review/levelCss";
import { LEVELS, STAGES, dayDate, today, weekday } from "../../sat/review/schedule";
import { CAL_CSS, Calendar } from "../../../components/PlanCalendar";
import { getSession } from "../../../lib/cloud";
import { storage } from "../../../lib/storage";
import { DEFAULT_BY, FEWEST, MOST, dayOf, minutes } from "./engine";
import { extraName } from "./report";
import { recolor } from "./tint";
import CSS from "./planCss";
import { RankBadge, beltsEvent, takeBelts } from "./Rank";
import Crest, { MarkIcon } from "./Crest";
import Moment from "../../../components/Moment";
import { beltLine, coachLine, firstTry, praise, unitLine } from "./coach";

export function makePlan({ c, store, sync, videos: VIDEOS, QUESTIONS, STUDY_CONTENT, FRQ_CONTENT, EXAMS, skillOf, progressKey }) {
const { SKILLS, ORDER, SKILL, UNIT_ORDER, BELTS, chances, lessonSet, newPlan, owed, place, rank, reviewSet } = c.engine, { answer, begin, flag, logOf, update, usePlan } = store;
const BANK = {}, FIND = {};
for (const q of Object.values(QUESTIONS).flat()) { const k = skillOf(q); if (!k) continue; (BANK[k] ||= []).push(q.id); FIND[q.id] = { q, skill: k, unit: SKILL[k].unit, bank: true }; }
for (const e of EXAMS) for (const q of e.questions) FIND[q.id] = { q, unit: q.unit, set: q.setId && e.sets?.[q.setId] };
const sk = (id) => FIND[id]?.skill;
const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const fmt = (d, o = { weekday: "long", month: "long", day: "numeric" }) => dayDate(d).toLocaleDateString(undefined, o), iso = (d) => new Date(d * 864e5).toISOString().slice(0, 10);
const len = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const COLORS = c.colors, TEST = c.test, FIRST = c.first, VIEW = `c5-view-${c.id}`, STYLE = `${LEVEL_CSS + CAL_CSS + recolor(CSS, c.tint)}${c.tint ? ".c5-choices [data-state=right]{border-color:#5E7A55;}" : ""}`;
const GLOW = c.tint && recolor("radial-gradient(circle at 50% 38%,#47693D 0,#23371D 45%,#0D160A 100%)", c.tint);
/** Questions in one review. The first look at a skill from earlier work is a longer one. */
const setFor = (s, id, day) => reviewSet(s, BANK[id], s.c[id].step, day, s.c[id].cr ? 8 : FEWEST);
/** Counts the work already done in this hub, for a plan that starts with credit. */
const credit = (x, day) => { if (!c.credit) return x; let got = {}; try { got = JSON.parse(storage.getSync(progressKey)) || {}; } catch { /* nothing saved */ } return place(x, got, BANK, sync.unitScores(), day); };
const top = () => document.querySelector(".app-body")?.scrollTo({ top: 0 });

function Video({ id }) {
  const [open, setOpen] = useState(false), [title, channel, secs] = VIDEOS[id];
  return <div className={`c5-vid${open ? " open" : ""}`}>
    {open ? <div className="c5-box"><iframe title={title} src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
      : <button type="button" className="c5-box" onClick={() => setOpen(true)} aria-label={`Play: ${title}, by Khan Academy, ${len(secs)}`}><img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" /><i aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M7 4v16l13-8z" fill="#fff" /></svg></i><span>{len(secs)}</span></button>}
    <b>{title}</b><small>Video by <a href={channel} target="_blank" rel="noreferrer">Khan Academy</a> · <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Watch on YouTube</a></small></div>;
}

/** The questions of one round, one at a time. Each gets one try, then the explanation. */
function Round({ s, name, onRecord, onStudy, onDone, label }) {
  const o = s.open[name], first = o.ids.findIndex((id) => o.a[id] === undefined), [at, setAt] = useState(first < 0 ? o.ids.length - 1 : first), box = useRef(null);
  const id = o.ids[at], f = FIND[id], q = f?.q, a = o.a[id], done = a !== undefined, right = done && o.ok[id]; let run = 0; for (let i = at; i >= 0 && o.ok[o.ids[i]]; i--) run++;
  const pick = (_, i) => { if (!q || done || i >= q.choices.length) return; const ok = i === q.correct; onRecord(f, i); answer(name, id, i, ok, f.skill); };
  const on = () => { if (at + 1 < o.ids.length) { setAt(at + 1); box.current?.scrollIntoView({ block: "start" }); } else onDone(); };
  useEffect(() => { if (!q) answer(name, id, -1, true); }, [q, name, id]); // a question that has since been retired never blocks a round
  if (!q) return <section className="c5-card"><p>This question was replaced.</p><button type="button" className="c5-btn" onClick={on}>Next</button></section>;
  return <section className="c5-card c5-round" ref={box}><div className="c5-head"><h3>{label}</h3><span>Question {at + 1} of {o.ids.length}</span></div>
    <div className="c5-dots" aria-hidden="true">{o.ids.map((x, i) => <i key={x} data-s={o.a[x] === undefined ? (i === at ? "now" : "") : o.ok[x] ? "ok" : "no"} />)}</div>
    {(!label.includes(SKILL[f.skill]?.name) || (s.owe[id] && !done)) && <p className="c5-tag">{[!label.includes(SKILL[f.skill]?.name) && (f.skill ? SKILL[f.skill].name : `From a practice exam, Unit ${f.unit}`), s.owe[id] && !done && (s.owe[id].f ? "You flagged this one" : "Second chance")].filter(Boolean).join(" · ")}</p>}
    {f.set && <div className="c5-set"><p><RichText text={f.set.text} /></p><PracticeFigures q={{ id: q.setId, figures: f.set.figures }} colors={COLORS} /></div>}
    <p className="c5-stem"><RichText text={q.stem} /></p><PracticeFigures q={q} colors={COLORS} />{!done && <ChoiceHotkeys q={q} onPick={pick} />}
    <div className="c5-choices">{q.choices.map((c, i) => <button key={i} type="button" disabled={done} data-state={!done ? "" : i === q.correct ? "right" : i === a ? "wrong" : "off"} onClick={() => pick(q, i)}><b>{String.fromCharCode(65 + i)}</b><span><RichText text={c} /></span></button>)}</div>
    {done && <div className="c5-fb" role="status"><p className={right ? "ok" : "no"}>{right ? praise(at, run) : `Not this time. The answer is ${String.fromCharCode(65 + q.correct)}. It'll be back for a second chance.`}</p><p className="c5-why"><Explanation text={q.explanation} picked={a} correct={q.correct} /></p>
      {f.bank && <StudyLink content={STUDY_CONTENT} questions={QUESTIONS} q={q} unitId={f.unit} onStudy={(u, sid) => onStudy(u, sid)} />}</div>}
    {done && <div className="c5-row">{right ? <button type="button" className="c5-flag" aria-pressed={!!s.owe[id]?.f} onClick={() => flag(id, f.skill)}>{s.owe[id]?.f ? "⚑ Flagged. It'll come back." : "⚐ Got it, but I wasn't sure"}</button> : <span />}<button type="button" className="c5-btn" onClick={on}>{at + 1 < o.ids.length ? "Next question" : "See how it went"}</button></div>}
  </section>;
}

function Result({ name, res, rank: now, onHome }) {
  const [kind, id] = name.split(":"), k = SKILL[id], how = res.how, { units } = now, u = UNIT_ORDER.indexOf(res.unit), up = `${res.on} belt, ${some(res.stripe, "stripe")}`;
  const big = [res.belt && { kick: "New belt", title: `You're a ${res.belt.toLowerCase()} belt`, text: beltLine(res.belt, c.subject), art: <Belt name={res.belt} width={310} moment="belt" /> }, res.stripe && { kick: "New stripe", title: up, text: "Stand up straight. You earned it.", art: <Belt name={res.on} stripes={res.stripe} width={310} moment="stripe" /> },
    u >= 0 && { kick: `Every skill in Unit ${res.unit} won`, title: "You lit a gold mark", text: unitLine(units, c.units), art: <Crest c={c} marks={now.marks} size={218} moment={u} /> }].filter(Boolean);
  const title = kind === "l" ? `Learned: ${k.name}` : kind === "m" ? "Second chances done" : how === "pass" ? (res.won || res.old ? `${k.name}: yours for good` : "Passed. It stuck.") : how === "hold" ? "Close. One more look tomorrow." : "Back to Day 1 on this one";
  return <section className="c5-card c5-res">{big.length > 0 && !res.seen && <Moment glow={GLOW} items={big} onDone={() => update((x) => { if (x.open[name]?.res) x.open[name].res.seen = 1; })} />}<h2>{title}</h2><p className="c5-lead">{res.ok} of {res.n} right.{" "}
    {kind === "l" && `${firstTry(res.ok, res.n)} `}{kind === "l" && "It comes back tomorrow for its Day 1 review, and anything you missed comes with it."}
    {kind === "m" && (res.clear ? `${some(res.clear, "question")} cleared for good. The others need one more right answer on another day.` : "Get one right on two different days and it's cleared for good.")}
    {kind === "r" && how === "pass" && `${res.old ? "Weeks later and it's still in there. That's not luck, that's learning. " : res.won ? "A week later and it's still in there. That's not luck, that's learning. " : "You pulled it out of your own head, and that's the rep that counts. "}Next review: ${fmt(res.due)}.`}
    {kind === "r" && how === "hold" && "Close, but we don't round up. You kept your place. Pass it tomorrow and it moves up."}
    {kind === "r" && how === "miss" && "Good. We found the hole today instead of on exam day. Watch the video again, then take another run at it. This is how the 5 gets built."}</p>
    {res.belt ? <div className="c5-win"><Belt name={res.belt} width={190} /><div><b>You're a {res.belt.toLowerCase()} belt</b><p>{beltLine(res.belt, c.subject)}</p></div></div> : res.stripe ? <div className="c5-prize"><Belt name={res.on || "White"} stripes={res.stripe} width={170} /><b>New stripe. Stand up straight, you earned it.</b></div> : null}
    {res.unit && <div className="c5-win"><Crest c={c} marks={now.marks} size={104} /><div><b>Unit {res.unit} is yours</b><p>{unitLine(units, c.units)}</p></div></div>}
    <div className="c5-row">{kind === "r" && how === "miss" && <button type="button" className="c5-btn soft" onClick={() => onHome(id)}>Watch the video again</button>}<button type="button" className="c5-btn" onClick={() => onHome()}>Back to today</button></div></section>;
}

/** One skill: watch, read, then questions. Also opened later to look back at the videos. */
function Lesson({ id, s, day, onQuestions, onStudy, onLab, onBack }) {
  const k = SKILL[id], got = !!s.c[id], going = s.open[`l:${id}`], n = going?.ids.length || lessonSet(s, BANK[id], day).length;
  return <section className="c5-card"><button type="button" className="c5-link" onClick={onBack}>← Today</button><p className="c5-kick">Unit {k.unit}, {k.secs?.length > 1 ? `sections ${k.secs.map((x) => x.sec).join(" and ")}` : `section ${k.sec}`}</p><h2>{k.name}</h2>{!got && s.base?.[id] && <p className="c5-lead">You got {s.base[id][0]} of {s.base[id][1]} right last time. That's a crack in the wall, so we fix it now. Questions you missed come first.</p>}
    <ol className="c5-steps"><li><h3>Watch</h3><p>Pencil out. When a problem shows up, pause and beat the teacher to it. Already know this from Khan? Skip straight to the questions and prove it.</p>{k.note && <p className="pp-note">{k.note}</p>}<div className="c5-vids">{k.v.map((v) => <Video key={v} id={v} />)}</div>
      {k.x.length > 0 && <details><summary>Still fuzzy? {k.x.length === 1 ? "One more video" : `${k.x.length} more videos`}</summary><div className="c5-vids">{k.x.map((v) => <Video key={v} id={v} />)}</div></details>}</li>
      <li><h3>Read</h3><p>The study guide has the pictures, the equations and worked examples. A button there brings you back here.</p><div className="c5-row left">{(k.secs || [k]).map((x) => <button key={x.sid} type="button" className="c5-btn soft" onClick={() => onStudy(k.unit, x.sid)}>Open section {x.sec}</button>)}{onLab && k.sec === "13.4" && <button type="button" className="c5-btn soft" onClick={onLab}>Play with the Lens Lab</button>}</div></li>
      <li><h3>Try it</h3><p>{got ? "You've learned this one. Its questions come back in your reviews." : `${n} questions, about ${minutes(n)} minutes. Go for it. A miss today just tells the plan what to bring back.`}</p>{!got && <button type="button" className="c5-btn big" onClick={onQuestions}>{going && Object.keys(going.a).length ? "Pick up where you left off" : "Start the questions"}</button>}</li></ol></section>;
}

function Settings({ s, day }) {
  const p = s.plan, set = (x) => update((y) => { const n = { ...y.plan, ...x }; y.plan = { ...newPlan(y, { by: n.by, start: n.start, test: n.test }, day), made: n.made }; });
  return <details className="c5-card c5-setup"><summary>Change the plan</summary><p>This never touches what you've learned. It only moves what's left.</p>
    <div className="c5-days" role="group" aria-label="New skills each day">{["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((n, i) => <label key={n}>{n.slice(0, 3)}<select aria-label={`New skills on ${n}`} value={p.by[i]} onChange={(e) => set({ by: p.by.map((v, j) => (j === i ? +e.target.value : v)) })}>{[0, 1, 2].map((v) => <option key={v}>{v}</option>)}</select></label>)}</div>
    <div className="c5-row left"><label>First day<input type="date" value={iso(p.start)} onChange={(e) => e.target.value && set({ start: dayOf(e.target.value) })} /></label><label>AP exam<input type="date" value={p.test} min={iso(day + 7)} onChange={(e) => e.target.value && dayOf(e.target.value) > day && set({ test: e.target.value })} /></label></div></details>;
}

function Today({ s, r, day, open, onFrq, onExams }) {
  const { P } = r, L = s.log[day] || {}, chance = chances(s, sk, P, day), going = s.open.m && !s.open.m.res, allOwed = owed(s, Object.keys(s.owe), day), later = allOwed.filter((id) => !P.due.some((x) => x.id === sk(id)));
  const off = (v) => update((x) => { if (v) x.off[day] = v; else delete x.off[day]; });
  const essay = useMemo(() => { if (r.extra?.k !== "essay") return null; const known = UNIT_ORDER.filter((u) => ORDER.some((id) => SKILL[id].unit === u && s.c[id])), units = r.extra.unit ? [r.extra.unit, ...known] : [...known].reverse(); for (const u of units) { const f = (FRQ_CONTENT[u] || []).find((x) => !s.frq[x.id]); if (f) return { ...f, unit: u }; } return null; }, [r.extra, s.c, s.frq]);
  const lessons = [...new Set([...P.now, ...Object.keys(s.open).filter((k) => k[0] === "l" && !s.open[k].res && Object.keys(s.open[k].a).length && !s.c[k.slice(2)]).map((k) => k.slice(2))])];
  const reviewN = (x) => (s.open[`r:${x.id}`] && !s.open[`r:${x.id}`].res ? s.open[`r:${x.id}`].ids.length : setFor(s, x.id, day).length);
  const mins = lessons.reduce((a, id) => a + minutes(lessonSet(s, BANK[id], day).length) + 10 + Math.round(SKILL[id].v.reduce((n, v) => n + VIDEOS[v][2], 0) / 60), 0) + minutes(P.due.reduce((a, x) => a + reviewN(x), 0) + (going ? s.open.m.ids.length : chance.length)) + ({ exam: c.minutes[0], frqexam: c.minutes[1], essay: essay ? 20 : 0 }[r.extra?.k] || 0);
  const done = !lessons.length && !P.due.length && !chance.length && !going && !essay && !(r.extra && r.extra.k !== "essay"), next = r.another;
  const Item = ({ kick, name, note, act, cta, k = "" }) => <li className={k}><div><small>{kick}</small><b>{name}</b>{note && <span>{note}</span>}</div><button type="button" className="c5-btn" onClick={act}>{cta}</button></li>;
  if (r.state === "soon") return <section className="c5-card"><h2>You start {fmt(r.begins)}</h2><p className="c5-lead">First up: {SKILL[P.left[0]].name.toLowerCase()}. Want a head start?</p><button type="button" className="c5-btn big" onClick={() => open(`l:${P.left[0]}`)}>Start the first skill now</button></section>;
  return <>
    {r.inClub === day && <Member r={r} fresh />}
    <section className="c5-card"><div className="c5-head"><h2>{done ? (r.did ? "Done. Good work today." : r.off === 1 ? "Day off" : "Nothing due today") : "Today"}</h2>{!done && mins > 0 && <span>About {mins} minutes</span>}</div>
      {r.did && <p className="c5-lead">Finished so far: {r.did}.</p>}
      <ol className="c5-todo">
        {(chance.length > 0 || going) && <Item kick="Warm up" name="Second chances" note={`${some(going ? s.open.m.ids.length : chance.length, "question")} you missed or flagged`} cta={going ? "Keep going" : "Start"} act={() => open("m", chance)} />}
        {P.due.map((x) => <Item key={x.id} kick={x.stage === "Check-up" ? `Check-up, Unit ${SKILL[x.id].unit}` : `Review, ${x.stage}`} name={SKILL[x.id].name} note={some(reviewN(x), "question")} cta={s.open[`r:${x.id}`] && !s.open[`r:${x.id}`].res ? "Keep going" : "Start"} act={() => open(`r:${x.id}`)} />)}
        {lessons.map((id) => <Item key={id} k="new" kick={`${s.base?.[id] ? "Tune-up" : "New skill"}, Unit ${SKILL[id].unit}`} name={SKILL[id].name} note="Watch, read, try it" cta={s.open[`l:${id}`] ? "Keep going" : s.base?.[id] ? "Fix it" : "Learn it"} act={() => open(`l:${id}`)} />)}
        {r.extra?.k === "essay" && essay && <li><div><small>Essay question, Unit {essay.unit}</small><b>{essay.title}</b><span>Write it out, then check yourself against the answer.</span></div><div className="c5-two"><button type="button" className="c5-btn soft" onClick={() => onFrq(essay.unit, essay.id)}>Open it</button><button type="button" className="c5-btn" onClick={() => update((x, d) => { x.frq[essay.id] = d; logOf(x, d).e = 1; })}>I did it</button></div></li>}
        {r.extra && r.extra.k !== "essay" && <Item kick="The real thing" name={extraName(r.extra)} note={r.extra.k === "exam" ? c.examNote : c.essayNote} cta="Go to it" act={() => onExams(r.extra.k)} />}
      </ol>
      {done && <p className="c5-lead">{r.off === 1 ? "The plan has already moved things over." : r.next && Number.isFinite(r.next) ? `The next new skill is ${fmt(r.next)}.` : "Everything is caught up."}</p>}</section>
    {(next || later.length > chance.length || (r.did && P.left.length > 0)) && done && <section className="c5-card c5-more"><h3>Still got gas in the tank?</h3><p>Anything extra you do today moves your finish date up.</p><div className="c5-row left">{next && r.off !== 1 && <button type="button" className="c5-btn" onClick={() => open(`l:${next}`)}>Learn another one: {SKILL[next].name}</button>}{later.length > 0 && <button type="button" className="c5-btn soft" onClick={() => open("m", later.slice(0, 10))}>{some(Math.min(10, later.length), "more second chance")}</button>}{!next && P.left.length > 0 && P.did.length >= MOST && <p>{MOST} new skills is the most for one day. More than that and they stop sticking. Go home, champ.</p>}</div></section>}
    {(!done || s.off[day]) && <p className="c5-off">{s.off[day] ? <button type="button" className="c5-link" onClick={() => off(0)}>Put today back on the plan</button> : <>Rough day? {lessons.length > 0 && !L.n && <><button type="button" className="c5-link" onClick={() => off(2)}>Just do reviews</button> or </>}<button type="button" className="c5-link" onClick={() => off(1)}>{lessons.length > 0 && !L.n ? "take" : "Take"} today off</button>. The plan moves things over.</>}</p>}</>;
}

/** Club 5 members only: the finished crest, their name and the day they got in. */
function Member({ r, fresh }) {
  const name = getSession()?.name;
  return <section className="c5-member"><Crest c={c} member size={150} /><div><p>{fresh ? "Welcome to the club" : "Club 5 member"}</p><h2>{name || "Black belt"}</h2><span>{c.Word} units won. Every miss cleared. A practice score in the 5 range.</span><span>Member since {fmt(r.inClub, { month: "long", day: "numeric", year: "numeric" })}</span>{fresh && <strong>Nobody handed you this. You did the work on the days you didn't feel like it. Now go do it one more time on exam day.</strong>}</div></section>;
}

function Belts({ r }) {
  return <>{!!r.inClub && <Member r={r} />}<section className="c5-card c5-rank"><Belt name={r.rank.name} stripes={r.rank.stripes} width={230} /><div><h2>{r.rank.label}</h2><p className="c5-lead">{r.inClub ? "You're in Club 5." : r.rank.next ? `${some(r.rank.won, "skill")} won. ${r.rank.next.need} more for ${r.rank.next.what}.` : `All ${c.word} units are yours. The Club 5 list below is all that's left.`}</p><p>A skill is won when you pass its Day 7 review, and it's yours for good.{r.base ? " Work you did before the plan counted too, and each of those skills comes back once for a check-up." : ""} Skills earn stripes, and four stripes later comes the next belt.</p></div></section>
    <section className="c5-card"><h3>The road to black</h3><ol className="c5-belts">{BELTS.map(([n, k], i) => <li key={n} aria-current={i === r.rank.i ? "step" : undefined}><Belt name={n} stripes={i === r.rank.i ? r.rank.stripes : i < r.rank.i ? 4 : 0} width={150} dim={i > r.rank.i} label="" /><b>{n}</b><span>{i === r.rank.i ? "You're here" : i < r.rank.i ? "Earned" : i === 4 ? "Club 5" : `${k} skills won`}</span></li>)}</ol></section>
    <section className="c5-card c5-door"><Crest c={c} marks={r.rank.marks} member={!!r.inClub} size={190} /><div><h2>The {c.word} gold marks</h2><p className="c5-lead">Your crest has {c.word} marks, one for each unit. Win every skill in a unit and its mark turns gold. It never goes dark again.</p>
      <ol className="c5-marks">{r.units.map((u) => { const lit = u.won === u.n; return <li key={u.u} data-lit={lit}><MarkIcon c={c} on={lit} /><div><b>Unit {u.u}: {u.name}</b><span>{lit ? "Lit" : u.won ? `${u.won} of ${u.n} skills won` : some(u.n, "skill")}</span></div></li>; })}</ol></div></section>
    <section className="c5-card"><div><h2>{r.inClub ? "How you got in" : "What it takes to get in"}</h2><p className="c5-lead">{r.inClub ? `${r.club.length === 4 ? "Four" : "Three"} things, and you did all of them.` : `Club 5 is the black belt. There's no shortcut and no curve, just these ${r.club.length === 4 ? "four" : "three"}. Light all ${c.word} marks, ${r.base ? "prove the old work is still there, " : ""}clear every miss, and post the score${r.base ? " twice" : ""}.`}</p><ul className="c5-club">{r.club.map(([n, ok, note]) => <li key={n} data-done={ok}><i aria-hidden="true">{ok ? "✓" : ""}</i><div><b>{n}</b><span>{note}{ok ? ", done" : ""}</span></div></li>)}</ul></div></section>
    <section className="c5-card"><h3>Units and skills</h3><ul className="pv-levels">{[5, 4, 3, 2, 1, 0].map((l) => <li key={l} className={`pl-l${l}`}>{r.every.filter((x) => x.level === l).length} {LEVELS[l].toLowerCase()}</li>)}</ul>
      {r.units.map((u) => <details key={u.u} open={u.won < u.n && u === r.units.find((x) => x.won < x.n)}><summary>Unit {u.u}: {u.name}<span>{u.won === u.n ? "Won" : `${u.won} of ${u.n}`}</span></summary><ul className="c5-skills">{r.every.filter((x) => x.unit === u.u).map((x) => <li key={x.id} className={`pl-l${x.level}`}>{x.won && "✓ "}{x.name}<small>{x.level ? `${LEVELS[x.level]}. Next review ${fmt(x.due, { month: "short", day: "numeric" })}.` : x.plan ? `Planned ${fmt(x.plan, { month: "short", day: "numeric" })}` : ""}{x.n > 0 && ` ${Math.round((x.ok / x.n) * 100)}% right on ${some(x.n, "question")}.`}</small></li>)}</ul></details>)}</section><BeltCredit /></>;
}

return function Plan({ onRecord, onStudy, onLab, onFrq, onExams }) {
  const s = usePlan(), day = today(), r = useMemo(() => c.report(s, day), [s, day]), [tab, setTab] = useState("today"), [view, setView] = useState(() => { try { return sessionStorage.getItem(VIEW) || ""; } catch { return ""; } }), name = getSession()?.name; // view: "", "l:9.1" (lesson page), "q:l:9.1" (its questions), "q:r:9.1", "q:m"
  useEffect(() => { try { sessionStorage.setItem(VIEW, view); } catch { /* private window */ } top(); }, [view, tab]);
  useEffect(() => { if (r && !r.inClub && r.club.every(([, ok]) => ok)) update((x, d) => { x.club = d; }); }, [r]);
  useEffect(() => { const h = () => { if (takeBelts(c)) { setView(""); setTab("belts"); } }; h(); window.addEventListener(beltsEvent(c), h); return () => window.removeEventListener(beltsEvent(c), h); }, []);
  const css = <style>{STYLE}</style>;
  if (!s.plan) { const st = Math.max(day, dayOf(FIRST)), test = day < dayOf(TEST) - 14 ? TEST : iso(day + 120), pre = c.credit ? credit(structuredClone(s), day) : null, had = pre?.base && rank(pre), b = had && Object.values(pre.base).reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]), cards = had ? Object.keys(pre.c).length : 0, tune = had ? Object.keys(pre.base).length - cards : 0;
    return <div className="c5">{css}<RankBadge c={c} store={store} /><section className="c5-card c5-hero"><div className="c5-banner"><Crest c={c} size={132} /><div><p>{c.name}</p><h1>Welcome to Club 5</h1><span>The goal is a 5. You bring the effort and I'll bring the plan. Every day until the exam, you'll know exactly what to do.</span></div></div>
      {had && <div className="c5-had"><Belt name={had.name} stripes={had.stripes} width={200} /><div><h2>You're not starting from zero</h2><p className="c5-lead">You've already answered {b[1]} questions here and got {Math.round((b[0] / b[1]) * 100)}% right. So you start as a <b>{had.label.toLowerCase()}</b>, with {some(had.won, "skill")} won{had.units > 0 && ` and ${some(had.units, "gold mark")} lit`}.</p></div></div>}
      {had ? <ul className="c5-how"><li><b>Every skill gets a check-up.</b> About two a day, because knowing it once isn't the same as knowing it on exam day.{cards > had.won && ` ${some(cards - had.won, "skill")} you were close on ${cards - had.won === 1 ? "is" : "are"} one good check-up away from being won.`}</li>{tune > 0 && <li><b>{some(tune, "skill")} {tune === 1 ? "gets" : "get"} a tune-up:</b> a Khan Academy video, a bit of reading and more practice on the ones that gave you trouble.</li>}<li><b>The {Object.keys(pre.owe).length} questions you missed come back</b> a few at a time, until you get each one right on two different days. No hiding.</li><li><b>Essay practice three days a week, and a full exam every other week</b> until the real one. Weekends stay light, and the plan recalculates if you miss a day or work ahead.</li><li><b>Win skills, earn stripes and belts.</b> Every unit you finish lights a gold mark on the crest. The black belt is Club 5.</li></ul> : <ul className="c5-how"><li><b>{SKILLS.length} skills, about five a week.</b> Each one is a Khan Academy video, a bit of reading, and practice questions.</li><li><b>Each skill comes back</b> after 1, 3 and 7 days, then less and less often. By Day 7 you've seen every question on it.</li><li><b>Misses come back too,</b> along with anything you flag, until you get them right on two different days. No hiding.</li><li><b>Go faster whenever you want.</b> The plan recalculates. It does the same if you miss a day, with no guilt trip. Weekends stay light.</li><li><b>Win skills, earn stripes and belts:</b> white, blue, purple, brown, black. Every unit you finish lights a gold mark on the crest. The black belt is Club 5.</li></ul>}
      <button type="button" className="c5-btn big" onClick={() => update((x, d) => { credit(x, d); x.plan = newPlan(x, { by: DEFAULT_BY, start: st, test }, d); })}>Start my plan{st > day ? `, beginning ${fmt(st, { weekday: "long", month: "long", day: "numeric" })}` : ""}</button></section></div>; }
  if (!r.P) return <div className="c5">{css}<RankBadge c={c} store={store} /><section className="c5-card"><h2>That's the final bell</h2><p className="c5-lead">You learned {r.every.filter((x) => x.level).length} skills and took on {r.seen} questions. Whatever the score says, you put in the work, and that part is yours.</p></section><Belts r={r} /></div>;
  const go = (key, ids) => { if (key[0] === "l") return setView(s.open[key] && !s.open[key].res && Object.keys(s.open[key].a).length ? `q:${key}` : key); const id = key.slice(2); begin(key, key === "m" ? ids : setFor(s, id, day)); setView(`q:${key}`); };
  const round = view.startsWith("q:") ? view.slice(2) : "", o = round && s.open[round], lesson = !round && view[0] === "l" && SKILL[view.slice(2)] ? view.slice(2) : "", { plan } = r;
  if (o) { const [k, id] = round.split(":"), home = (again) => { setTab("today"); setView(typeof again === "string" ? `l:${again}` : ""); };
    return <div className="c5">{css}<RankBadge c={c} store={store} />{o.res && o.shown ? <Result name={round} res={o.res} rank={r.rank} onHome={home} /> : <><button type="button" className="c5-link" onClick={() => home()}>← Save and go back to today</button><Round key={round} {...{ s, name: round, onRecord, onStudy }} label={k === "m" ? "Second chances" : k === "l" ? SKILL[id].name : (o.res ? o.res.old : s.c[id]?.cr) ? `Check-up: ${SKILL[id].name}` : `${STAGES[s.c[id]?.step] && !o.res ? STAGES[s.c[id].step] : ""} review: ${SKILL[id].name}`.trim()} onDone={() => { update((x) => { if (x.open[round]) x.open[round].shown = 1; }); top(); }} /></>}</div>; }
  if (lesson) return <div className="c5">{css}<RankBadge c={c} store={store} /><Lesson {...{ id: lesson, s, day, onStudy, onLab }} onBack={() => setView("")} onQuestions={() => { begin(`l:${lesson}`, lessonSet(s, BANK[lesson], day)); setView(`q:l:${lesson}`); }} /></div>;
  const tools = (d) => (d < day || d >= r.test ? null : <div className="c5-tools">{s.off[d] ? <button type="button" className="c5-btn soft" onClick={() => update((x) => { delete x.off[d]; })}>Put this day back</button> : <><button type="button" className="c5-btn soft" onClick={() => update((x) => { x.off[d] = 2; })}>Reviews only</button><button type="button" className="c5-btn soft" onClick={() => update((x) => { x.off[d] = 1; })}>Day off</button></>}</div>);
  const club = !!r.inClub && !s.clubSeen && <Moment glow={GLOW} onDone={() => update((x) => { x.clubSeen = 1; })} items={[{ tone: "black", kick: `${c.Word} units. Every miss cleared. The score.`, title: "You're a black belt", text: "A black belt is a white belt who never quit. You just proved it.", art: <Belt name="Black" width={310} moment="belt" /> }, { tone: "black", kick: "Welcome to the club", title: name ? `${name}, you're in Club 5` : "You're in Club 5", text: "Nobody handed you this. Now go do it one more time on exam day.", art: <Crest c={c} member size={218} moment="member" /> }]} />;
  const hello = !!r.base && !s.hello && <Moment glow={GLOW} onDone={() => update((x) => { x.hello = 1; })} items={[{ kick: `${r.base ? Object.values(r.base).reduce((a, x) => a + x[1], 0) : 0} questions already behind you`, title: `You start as a ${r.rank.name.toLowerCase()} belt`, text: `${r.rank.stripes ? `${some(r.rank.stripes, "stripe")}, ` : ""}${some(r.rank.won, "skill")} won. You earned every bit of it before today.`, art: <Belt name={r.rank.name} stripes={r.rank.stripes} width={310} moment="belt" /> }]} />;
  return <div className="c5">{css}{club}{hello}<RankBadge c={c} store={store} /><header className="c5-banner"><button type="button" className="c5-crest" onClick={() => setTab("belts")} aria-label="Your Club 5 crest. See what the gold marks mean"><Crest c={c} marks={r.rank.marks} member={!!r.inClub} size={92} label="" /></button><div><p>{r.inClub ? "Club 5 member" : "The road to Club 5"}</p><h1>{name ? `${name}'s ${c.short} Plan` : `My ${c.short} Plan`}</h1><span>{coachLine({ days: plan.days, ahead: plan.ahead, started: plan.learned > 0, learning: plan.total - plan.learned, weekend: [0, 6].includes(weekday(day)), off: s.off[day] === 1, soon: r.state === "soon", inClub: r.inClub, back: !!r.base && plan.days && s.plan.made === day, practice: c.credit }, day, c)}</span></div></header>
    <div className="c5-seg" role="group" aria-label="Plan pages">{[["today", "Today"], ["cal", "Calendar"], ["belts", "Belts"]].map(([k, n]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{n}</button>)}</div>
    <div className="c5-stats"><div><b>{plan.learned} of {plan.total}</b>skills learned</div><div><b>{plan.ahead > 0 ? `${some(plan.ahead, "day")} ahead` : plan.ahead < 0 ? `${some(-plan.ahead, "day")} behind` : "On schedule"}</b>{plan.last ? `last new skill ${fmt(plan.last, { month: "short", day: "numeric" })}` : "every skill learned"}</div><div><b>{r.owing}</b>{r.owing === 1 ? "question" : "questions"} to clear</div><div><b>{some(plan.days, "day")}</b>to the AP exam</div></div>
    {plan.tight && <p className="c5-tight" role="status"><b>Straight talk: time is getting tight.</b> At this pace, {plan.late ? `${some(plan.late, "skill")} won't fit before the exam` : "the last reviews land in the final week"}. An extra skill on a good day fixes it, or add one under "Change the plan" on the Calendar page.</p>}
    {tab === "today" && <Today {...{ s, r, day, onFrq, onExams }} open={go} />}
    {tab === "cal" && <><Calendar r={r} tools={tools} start title="Calendar" /><Settings s={s} day={day} /></>}
    {tab === "belts" && <Belts r={r} />}</div>;
};
}
