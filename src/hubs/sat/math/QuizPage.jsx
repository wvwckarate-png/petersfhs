// Every kind of quiz in the math course: practice, mastery check, placement test, mixed review, area test, redo misses.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Shell, { openDesmos } from "./Shell";
import Rich from "./Rich";
import Fig from "./Fig";
import Patch from "./Patch";
import Reference from "./Reference";
import { AREAS, TYPES, TYPE, at, make, newSeed } from "./types";
import { QZ as css, answered, isRight } from "./quiz";
import Answer from "./Answer";
import { MIX, MODULE, SLOW, clock, rank } from "./club";
import Belt from "./Belt";
import Moment from "../../../components/Moment";
import LessonLink from "../LessonLink";
import { learn, pull, read as readReview } from "../review/store";
import Memory from "../review/Memory";
import NextUp from "../review/NextUp";
import { quip } from "../review/coach";
import { read, record, recordArea, recordCheck, recordClub, recordDiag, recordPatch, recordPoint, statusOf } from "./store";

const L = "ABCD", PACE = 95; // the real test: 70 minutes for 44 questions, about 95 seconds each
const mix = (a) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
const byLevel = (t, lv) => at(TYPE[t], ...lv);
const one = (t, lv) => { const ks = byLevel(t, lv); const all = ks.length ? ks : byLevel(t, [1, 2, 3]); return make(t, all[Math.floor(Math.random() * all.length)], newSeed()); };

function build(mode, id) {
  if (mode === "practice") { // easy to hard; every pattern comes up before any repeats
    const ks = byLevel(id, [1, 2, 3]), extra = mix(ks).slice(0, 10 - ks.length), all = [...ks, ...extra];
    return all.sort((a, b) => TYPE[id].T[a][0] - TYPE[id].T[b][0]).map((k) => make(id, k, newSeed()));
  }
  if (mode === "check") { // 5 different patterns; when there are 6, an easy one is left out
    const ks = byLevel(id, [1, 2, 3]), drop = ks.length > 5 ? mix(byLevel(id, [1]))[0] : -1;
    return mix(ks.filter((k) => k !== drop)).slice(0, 5).map((k) => make(id, k, newSeed()));
  }
  if (mode === "patch") { // 4 questions: every 800 Club pattern first, then one more round of them, then the hardest regular ones
    const top = mix(byLevel(id, [4])), ks = [...top, ...mix(top), ...mix(byLevel(id, [3]))].slice(0, 4);
    return ks.map((k) => make(id, k, newSeed()));
  }
  if (mode === "drill" || mode === "bank") { // 10 questions, areas mixed like the real test; types already mastered come first, so a beginner isn't buried
    const s = read(), first = (a, n) => { const ts = mix(a.types.map((t) => t.id)), good = ts.filter((t) => statusOf(s, t) === "master"), some = ts.filter((t) => !good.includes(t) && statusOf(s, t) !== "new"); return [...good, ...some, ...ts.filter((t) => !good.includes(t) && !some.includes(t))].slice(0, n); };
    const ts = mix(AREAS.flatMap((a) => first(a, MIX[a.id])));
    return mode === "bank" ? ts.map((t) => one(t, [1, 2])) : ts.map((t) => one(t, [4]));
  }
  if (mode === "mod1" || mode === "mod2") { // a whole module: the official number of questions from each area, every type before any repeats, easy to hard
    const ts = AREAS.flatMap((a) => { const l = mix(a.types.map((t) => t.id)); return Array.from({ length: MODULE[mode][a.id] }, (_, i) => l[i % l.length]); }), lv = mode === "mod1" ? [...Array(7).fill([1]), ...Array(9).fill([2]), ...Array(6).fill([3])] : [...Array(4).fill([2]), ...Array(9).fill([3]), ...Array(9).fill([4])];
    return mix(ts).map((t, i) => one(t, lv[i])).sort((x, y) => x.level - y.level);
  }
  if (mode === "point") { // only skills on the review schedule, newest and shakiest included
    const c = readReview().c, ts = mix(Object.keys(c).filter((x) => x.startsWith("m:") && TYPE[x.slice(2)]).map((x) => x.slice(2))); if (!ts.length) return [];
    return Array.from({ length: 15 }, (_, i) => one(ts[i % ts.length], i < 4 ? [1, 2] : i < 12 ? [2, 3] : [4])).sort((x, y) => x.level - y.level);
  }
  if (mode === "diagnostic") return AREAS.find((a) => a.id === id).types.map((t) => one(t.id, [2]));
  if (mode === "area") { const ts = AREAS.find((a) => a.id === id).types.map((t) => t.id); return mix([...ts, ...mix(ts), ...mix(ts)].slice(0, 15)).map((t) => one(t, [2, 3])); }
  if (mode === "misses") return read().miss.slice(0, 10).filter(([t, k]) => TYPE[t] && TYPE[t].T[k]).map(([t, k, seed]) => make(t, k, seed));
  // Mixed review: types already started, with the ones not seen for the longest time first.
  const s = read(), started = TYPES.filter((t) => statusOf(s, t.id) !== "new").sort((a, b) => (s.t[a.id].at || 0) - (s.t[b.id].at || 0)).map((t) => t.id);
  const pool = started.length >= 4 ? [...started.slice(0, 7), ...mix(started.slice(7))] : mix([...started, ...TYPES.map((t) => t.id)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 10));
  const ten = []; for (let i = 0; ten.length < 10; i++) ten.push(pool[i % pool.length]);
  return mix(ten).map((t) => one(t, [1, 2, 3]));
}

function Explain({ q }) { return <ol>{q.ex.map((e, i) => <li key={i}><Rich>{e}</Rich></li>)}</ol>; }

const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const INFO = {
  practice: { live: true, title: (id) => `Practice: ${TYPE[id].name}` }, mixed: { live: true, title: () => "Mixed review" }, misses: { live: true, title: () => "Redo my misses" },
  patch: { live: true, title: (id) => `800 Club: ${TYPE[id].name}`, intro: ["4 questions, the kind that show up at the end of the harder math module.", "Take your time. These have two or three steps, and no clock is running.", "Get all 4 on the first try and you earn this type's **800 patch**. The questions change every time, so come back as often as you like."] },
  drill: { timed: true, pace: 120, title: () => "The Hard Ten", intro: ["10 hard questions from all over the course.", "20 minutes. That's 2 minutes each, about what you have left for the hard ones if you were quick on the easy ones.", "Stuck after 30 seconds with no plan? Put down a guess, go on, and come back. That's what the best scorers do."] },
  bank: { timed: true, pace: 54, title: () => "Bank Time", intro: ["10 easy and medium questions.", "9 minutes, so a little under a minute each.", "Quick, not sloppy. A fast wrong answer banks nothing."] },
  mod1: { timed: true, pace: PACE, title: () => "Module 1", intro: ["22 questions, easy to hard, mixed exactly like the first math module of the real test.", "35 minutes.", "This is the module where 800s are won. Nothing in it is above your level, so the goal is **zero misses**. Finish early? Go back and check with Desmos."] },
  mod2: { timed: true, pace: PACE, title: () => "The Hard Module", intro: ["22 questions, like the harder second math module: a few medium, then hard, then 800-level.", "35 minutes.", "Take the first ones quickly to save time for the last nine. Stuck after 30 seconds with no plan? Guess, go on, and come back."] },
  point: { timed: true, pace: 96, home: "/sat/today", title: () => "Checkpoint", intro: ["15 questions from the math you've **already learned**. Nothing new.", "24 minutes, the real test's pace.", "What you miss comes back in your reviews over the next days, a few at a time."] },
  check: { timed: true, title: (id) => `Mastery check: ${TYPE[id].name}`, intro: ["5 new questions.", "7 minutes 55 seconds, the same pace as the real test.", "You need all 5. If you miss one, you can try again as often as you like, and the questions change every time."] },
  area: { timed: true, title: (id) => `Area test: ${AREAS.find((a) => a.id === id).name}`, intro: ["15 questions from all over this area.", "23 minutes 45 seconds, the same pace as the real test.", "Nobody tells you which type each question is. Missing a type you mastered sends it back for a refresh."] },
  diagnostic: { unsure: true, title: (id) => `Placement test: ${AREAS.find((a) => a.id === id).name}`, intro: ["One question for each type in this area, with no time limit.", "Get one right and that type is marked “Ready for the check”, so you can skip its lesson.", "**Don't guess.** If you don't know how to do one, press “I don't know this yet”. A lucky guess would hide something you need to learn."] },
};

export default function QuizPage({ mode, id }) {
  const info = INFO[mode], [round, setRound] = useState(0);
  const [begun, setBegun] = useState(!info.intro);
  const qs = useMemo(() => build(mode, id), [mode, id, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const back = ["practice", "check", "patch"].includes(mode) ? { backTo: `/sat/math/${id}`, backLabel: "← Lesson" } : info.home ? { backTo: info.home, backLabel: "← Today" } : info.pace ? { backTo: "/sat/math/club", backLabel: "← 800 Club" } : {};
  if (!qs.length && mode === "point") return <Shell narrow css={css}><section className="sm-card"><h2>Not yet</h2><p className="sm-lead">A checkpoint tests the math you've learned, so learn a skill or two first.</p><p style={{ marginTop: 16 }}><Link className="sm-btn" to="/sat/today">Back to today</Link></p></section></Shell>;
  if (!qs.length) return <Shell narrow css={css}><section className="sm-card"><h2>Nothing to redo</h2><p className="sm-lead">Questions you get wrong are saved here, and they leave when you get them right.</p><p style={{ marginTop: 16 }}><Link className="sm-btn" to="/sat/math">Back to the math map</Link></p></section></Shell>;
  return (
    <Shell narrow css={css} {...back}>
      {!begun ? <section className="sm-card"><h2>{info.title(id)}</h2><ul style={{ margin: "14px 0 20px", paddingLeft: 24 }}>{info.intro.map((x, i) => <li key={i} style={{ marginBottom: 7 }}><Rich>{mode === "diagnostic" && i === 0 ? `${qs.length} questions: one for each type in this area, with no time limit.` : x}</Rich></li>)}</ul>
        <p>Have scratch paper ready.</p><div className="sm-row"><button className="sm-btn" onClick={() => setBegun(true)}>Start</button><button className="sm-btn lite" onClick={openDesmos}>Open the calculator</button></div></section>
        : <Run key={round} mode={mode} id={id} qs={qs} info={info} again={() => { setRound(round + 1); setBegun(!info.intro); window.scrollTo(0, 0); }} />}
    </Shell>
  );
}

function Run({ mode, id, qs, info, again }) {
  const [i, setI] = useState(0), [ans, setAns] = useState({}), [locked, setLocked] = useState({}), [done, setDone] = useState(false), [ref, setRef] = useState(false), [ask, setAsk] = useState(false);
  const total = info.timed ? qs.length * (info.pace || PACE) : 0, [end] = useState(() => Date.now() + total * 1000), [left, setLeft] = useState(total), [late, setLate] = useState(false);
  const q = qs[i], saved = useRef(false), [spent] = useState(() => ({ at: Date.now(), on: 0, s: qs.map(() => 0) })), top = useRef(null), a = ans[i];

  const note = useCallback((j) => { const now = Date.now(); spent.s[spent.on] += (now - spent.at) / 1000; spent.at = now; spent.on = j; }, [spent]); // adds the time since the last move to the question that was open
  const finish = useCallback(() => {
    if (saved.current) return; saved.current = true; note(0);
    const score = qs.filter((x, j) => isRight(x, ans[j])).length;
    if (!info.live) qs.forEach((x, j) => record(x, isRight(x, ans[j]), mode));
    if (mode === "check") recordCheck(id, score, qs.length);
    if (mode === "practice" || (mode === "check" && score === qs.length)) learn("m:" + id);
    const had = read().t[id]?.p; if (mode === "patch") recordPatch(id, score, qs.length);
    if (mode === "point") recordPoint(score, qs.length); else if (info.pace) recordClub(mode, score, Math.round(Math.min(total, spent.s.reduce((x, y) => x + y, 0))));
    if (["point", "mod1", "mod2", "area"].includes(mode)) pull(qs.filter((x, j) => !isRight(x, ans[j]) && x.level < 4).map((x) => "m:" + x.type));
    if (mode === "area") recordArea(id, score, qs.length);
    if (mode === "diagnostic") recordDiag(id, score, qs.length);
    setDone(mode === "patch" && score === qs.length && !had ? "earned" : true); window.scrollTo(0, 0);
  }, [ans, qs, info, mode, id, note, spent, total]);

  useEffect(() => {
    if (!info.timed || done) return undefined;
    const tick = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); setLeft(s); if (!s) { setLate(true); finish(); } };
    const h = setInterval(tick, 500); return () => clearInterval(h);
  }, [info, end, done, finish]);

  const go = (j) => { note(j); setI(j); setAsk(false); if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView(); };
  const lock = () => { if (locked[i]) return; record(q, isRight(q, a), mode); setLocked({ ...locked, [i]: true }); };
  const last = i === qs.length - 1, open = qs.filter((_, j) => !answered(ans[j])).length;
  const turnIn = () => { if (open && !ask) setAsk(true); else finish(); };

  if (done) return <Results earned={done === "earned"} {...{ mode, id, qs, ans, late, again, secs: info.timed ? spent.s : null }} />;
  const right = locked[i] && isRight(q, a);
  return (
    <div ref={top}>
      <div className="qz-bar"><h2>{info.title(id)}</h2><div className="sm-row">{info.timed && <span className={left <= 60 ? "qz-time low" : "qz-time"} role="timer" aria-label={`${mmss(left)} left`}>{mmss(left)}</span>}
        <button className="qz-tool" onClick={openDesmos}>Calculator</button><button className="qz-tool" aria-expanded={ref} onClick={() => setRef(!ref)}>Reference sheet</button></div></div>
      {ref && <div className="sm-card" style={{ padding: 0 }}><Reference /></div>}
      <div className="qz-dots">{qs.map((x, j) => { const l = locked[j], c = l ? (isRight(x, ans[j]) ? "y" : "n") : answered(ans[j]) ? "did" : ""; const free = !info.live || j <= Object.keys(locked).length; return <button key={j} className={`${c}${j === i ? " now" : ""}`} disabled={!free} aria-label={`Question ${j + 1}${l ? (c === "y" ? ", right" : ", missed") : c ? ", answered" : ""}`} aria-current={j === i} onClick={() => go(j)}>{j + 1}</button>; })}</div>
      <section className="sm-card"><span className="qz-num">{i + 1}</span><Fig fig={q.fig} /><p className="qz-stem"><Rich>{q.q}</Rich></p>
        <Answer key={i} q={q} value={a} locked={!!locked[i]} onChange={(v) => setAns({ ...ans, [i]: v })} onEnter={info.live ? lock : () => !last && go(i + 1)} />
        {info.unsure && <button className="qz-tool" style={{ marginTop: 6 }} onClick={() => { const n = { ...ans }; delete n[i]; setAns(n); if (!last) go(i + 1); else setAsk(true); }}>I don't know this yet</button>}
        {locked[i] && <div className={`qz-fb ${right ? "y" : "n"}`} role="status"><h3>{quip(right, i)}{!right && <> The answer is <Rich>{q.ch ? `${L[q.ans]}` : q.show}</Rich>.</>}</h3><Explain q={q} /><LessonLink to={`/sat/math/${q.type}`} name={TYPE[q.type].name} /></div>}
        {ask && <div className="qz-fb n" role="alert"><b>{open === 1 ? "1 question is" : `${open} questions are`} still blank.</b> {info.unsure ? "Blank ones count as “I don't know this yet”." : "Blank ones count as wrong. On the real test there is no penalty for guessing, so put something down."}</div>}
        <div className="qz-nav">{i > 0 ? <button className="sm-btn lite" onClick={() => go(i - 1)}>Back</button> : <span />}
          {info.live ? !locked[i] ? <button className="sm-btn" disabled={!answered(a)} onClick={lock}>Check answer</button> : last ? <button className="sm-btn" onClick={finish}>See results</button> : <button className="sm-btn" onClick={() => go(i + 1)}>Next question</button>
            : <div className="sm-row">{!last && <button className="sm-btn" onClick={() => go(i + 1)}>Next</button>}{(last || !open || ask) && <button className="sm-btn gold" onClick={turnIn}>{ask && open ? "Finish anyway" : "Finish"}</button>}</div>}</div>
      </section>
    </div>
  );
}

function Times({ qs, ans, secs, bank }) { // where the minutes went
  const max = Math.max(...secs, 60), slow = secs.map((s, j) => [s, j]).filter(([s]) => s > (bank ? 75 : SLOW)), lost = slow.filter(([, j]) => !isRight(qs[j], ans[j])), quick = secs.filter((s, j) => s < 60 && isRight(qs[j], ans[j])).length;
  const name = (l) => l.map(([, j]) => j + 1).join(", ").replace(/, (\d+)$/, " and $1"), q = (l) => `Question${l.length > 1 ? "s" : ""} ${name(l)}`;
  return <section className="sm-card"><h3>Where the time went</h3><p style={{ margin: "4px 0 12px", color: "#5F5B73" }}>{clock(secs.reduce((a, b) => a + b, 0))} in all.</p>
    <ol className="qz-times">{secs.map((s, j) => { const r = isRight(qs[j], ans[j]); return <li key={j} aria-label={`Question ${j + 1}, ${r ? "right" : "missed"}, ${clock(s)}`}><span>{j + 1}</span><i><b className={r ? "y" : "n"} style={{ width: `${Math.max(2, (s / max) * 100)}%` }} /></i><span>{clock(s)}</span></li>; })}</ol>
    <p style={{ margin: "12px 0 0" }}>{bank ? quick ? `${quick} right in under a minute each. That's time in the bank for the hard ones.${slow.length ? ` ${q(slow)} ran past 1:15, so practice ${slow.length > 1 ? "those types" : "that type"} until ${slow.length > 1 ? "they feel" : "it feels"} automatic.` : ""}` : "Nothing right in under a minute yet. That's what this set is for. Speed comes from seeing the same type enough times."
      : lost.length ? `${q(lost)} took more than 2:30 and still got away. On test day, that's the moment to guess, mark it and move on.` : slow.length ? `${q(slow)} took more than 2:30, but you got ${slow.length > 1 ? "them" : "it"}. Look for a faster way in the steps below.` : "Nothing ran past 2:30. That pace gets you to the last question with time to check."}</p></section>;
}

/** The first time a patch is earned: the patch gets sewn on, then the stripe or belt it brought, if any. */
function Earned({ id }) {
  const s = read(), n = TYPES.filter((t) => s.t[t.id]?.p).length, now = rank(n, TYPES.length), was = rank(n - 1, TYPES.length), [open, setOpen] = useState(true); if (!open) return null;
  const items = [{ kick: "800 patch earned", title: TYPE[id].name, text: `Four 800-level questions, four right. Patch ${n} of ${TYPES.length} is yours, and nobody can take it back.`, art: <Patch size={230} moment /> },
    now.name !== was.name ? { kick: "New belt", title: `You're a ${now.name.toLowerCase()} belt`, text: now.next ? "You earned it the only way there is: one patch at a time. Take a breath, then get back on the mat." : "Every patch there is. A black belt is a white belt who never quit, and you just proved it.", tone: now.next ? "" : "black", art: <Belt name={now.name} width={310} moment="belt" /> }
      : now.stripes > was.stripes && { kick: "New stripe", title: now.label, text: `Stand up straight. You earned it. ${now.next.need} more ${now.next.need === 1 ? "patch" : "patches"} for ${now.next.what}.`, art: <Belt name={now.name} stripes={now.stripes} width={310} moment="stripe" /> }].filter(Boolean);
  return <Moment tone="navy" items={items} onDone={() => setOpen(false)} />;
}

function Results({ mode, id, qs, ans, late, again, secs, earned }) {
  const score = qs.filter((x, j) => isRight(x, ans[j])).length, all = score === qs.length;
  const head = { mod1: `${late ? "Time ran out. " : ""}${all ? "A perfect Module 1. That is what an 800 is built on." : score >= 20 ? "So close to clean. Every miss here costs more than you'd think, so look at what slipped." : score >= 15 ? "On the real test, that opens the harder module. Now go get the ones that slipped." : "This is the module to win first. Read the misses, fix those skills, and take a new one."}`,
    mod2: `${late ? "Time ran out. " : ""}${score >= 20 ? "That's what 800 looks like. Frame it." : score >= 16 ? "Strong. That's a 700s kind of module." : score >= 10 ? "You're in the fight. These are the questions most people never even see." : "It's called the Hard Module for a reason. Read the steps, earn some patches, come back."}`,
    point: all ? "All 15. What you've learned is sticking." : score >= 12 ? "Solid. The ones you missed are on their way back into your reviews." : "Good to know now and not in March. These skills are coming back in your reviews, a few a day.", drill: `${late ? "Time ran out. " : ""}${score >= 9 ? "That's an 800-level set. Frame it." : score >= 7 ? "Strong. These are the questions most people skip." : score >= 4 ? "A real fight, and you landed some. Read the ones that got you, then go again." : "These are supposed to hurt at first. Read the steps, earn a few patches, and come back."}`,
    bank: `${late ? "Time ran out. " : ""}${all ? "All 10. These are the points you never want to give away." : score >= 8 ? "Close. A missed easy question costs as much as a missed hard one, so check what slipped." : "Slow down a notch. Right first, then fast."}`, patch: all ? "Patch earned. Those were 800-level questions, and you just swept them." : `${score} of 4. You got caught, so tap, reset and go again. First read the ones that got you and find what they changed.`, practice: all ? "All 10. Take the mastery check." : score >= 8 ? "Close. Read the ones you missed, then try the mastery check." : "Read through the ones you missed, then practice again.",
    check: all ? "Mastered. This type is green on your map." : late ? "Time ran out. You need all 5 inside the time." : `${score} of 5. You need all 5, so look at what went wrong and try again.`,
    diagnostic: `${score} ${score === 1 ? "type is" : "types are"} ready for the mastery check. ${qs.length - score ? `${qs.length - score} to learn.` : ""}`, area: all ? "Perfect." : "The types you missed are listed below.", mixed: all ? "All 10 right." : "Look at the ones you missed. They are also saved in “Redo my misses”.", misses: all ? "All cleared." : "The ones you missed again stay on the list." }[mode];
  const info = INFO[mode], saved = read(), belt = rank(TYPES.filter((t) => saved.t[t.id]?.p).length, TYPES.length), nextArea = AREAS[AREAS.findIndex((a) => a.id === id) + 1];
  return (
    <div>{earned && <Earned id={id} />}
      <section className="sm-card" role="status"><div className="qz-score">{score} of {qs.length}</div>{mode === "patch" && all && <div className="sm-row" style={{ gap: 20, margin: "6px 0 10px" }}><Patch size={104} /><div><Belt name={belt.name} stripes={belt.stripes} /><p style={{ margin: "4px 0 0" }}><b>{belt.label}.</b>{belt.next && ` ${belt.next.need} more ${belt.next.need === 1 ? "patch" : "patches"} for ${belt.next.what}.`}</p></div></div>}<p className="sm-lead" style={{ marginBottom: "18px !important" }}>{head}</p>
        <div className="sm-row" style={{ marginTop: 16 }}>
          {mode === "practice" && <Link className={score >= 8 ? "sm-btn" : "sm-btn lite"} to={`/sat/math/${id}/check`}>Mastery check</Link>}
          {mode === "check" && all && <Link className="sm-btn gold" to={`/sat/math/${id}/club`}>Go for the 800 patch</Link>}
          {info.home && <Link className="sm-btn" to={info.home}>Back to today</Link>}
          {info.pace && !info.home && <Link className="sm-btn" to="/sat/math/club">Back to the 800 Club</Link>}
          {mode === "patch" && all && <Link className="sm-btn gold" to="/sat/math/club">See your patch wall</Link>}
          {mode === "patch" && <Link className="sm-btn lite" to={`/sat/math/${id}`}>Back to the lesson</Link>}
          {(mode === "check" || mode === "patch") && all && <NextUp id={"m:" + id} className={mode === "check" ? "sm-btn lite" : "sm-btn"} word="Next type" />}
          {mode === "diagnostic" && nextArea && <Link className="sm-btn" to={`/sat/math/placement/${nextArea.id}`}>Next part: {nextArea.name}</Link>}
          {(mode !== "diagnostic" && !(mode === "misses" && !read().miss.length) && !((mode === "check" || mode === "patch") && all)) && <button className={mode === "practice" && score >= 8 ? "sm-btn lite" : "sm-btn"} onClick={again}>{mode === "check" || mode === "patch" ? "Try again with new questions" : mode === "misses" ? "Keep going" : "Do another set"}</button>}
          <Link className="sm-btn lite" to="/sat/math">Math map</Link></div></section>
      {(mode === "practice" || (mode === "check" && all)) && <Memory id={"m:" + id} done />}
      {info.pace && secs && <Times {...{ qs, ans, secs }} bank={mode === "bank"} />}
      <h3 style={{ margin: "26px 0 12px" }}>Your answers</h3>
      {qs.map((q, j) => { const r = isRight(q, ans[j]), a = ans[j]; return (
        <details key={j} className="sm-card qz-rev" open={!r && qs.length <= 5}><summary><span className="qz-tag" style={r ? { background: "#DDF1E2", color: "#1D6237" } : { background: "#FCE6DA", color: "#8A3B12" }}>{r ? "Right" : "Missed"}</span><span>{j + 1}. {TYPE[q.type].name}</span></summary>
          <div className="in"><Fig fig={q.fig} /><p className="qz-stem"><Rich>{q.q}</Rich></p>
            {q.ch ? <Answer q={q} value={a} locked /> : <p>You typed <b>{answered(a) ? a : "nothing"}</b>. The answer is <b><Rich>{q.show}</Rich></b>.</p>}{q.ch && !answered(a) && <p>You left this one blank.</p>}
            <div className={`qz-fb ${r ? "y" : "n"}`}><Explain q={q} /></div><LessonLink to={`/sat/math/${q.type}`} name={TYPE[q.type].name} /></div></details>); })}
    </div>
  );
}
