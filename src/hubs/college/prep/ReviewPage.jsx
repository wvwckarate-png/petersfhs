// Daily review for both previews: ideas (say it, then prove it), gym skills and words, mixed together, on days 1, 3, 7, 14, 30 and 60.
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { stage } from "../../sat/review/schedule";
import { when } from "../../sat/review/Memory";
import { PREP_COURSES } from "../courses";
import { GYM } from "./gym";
import { Rep } from "./GymPage";
import { UNITS } from "./index.generated";
import { loadUnit } from "./load";
import { due, grade, read, saw, usePrep } from "./store";
import Txt from "./Txt";
import Shell, { Ask, mix } from "./ui";
import { Look, css as UCSS, pick } from "./UnitPage";

const IDEAS = 8, WORDS = 20, unitOf = (id) => id.slice(2).split(".")[0], known = (id) => (id[0] === "g" ? !!GYM[id.slice(2)] : UNITS.some((u) => u.id === unitOf(id)));
const css = UCSS + `.rv-ans{background:#E9F6EE; border-radius:14px; padding:15px 19px; margin:0 0 16px;} .rv-ans p:last-child{margin:0;} .rv-l{list-style:none; margin:14px 0 0; padding:0;} .rv-l li{display:flex; flex-wrap:wrap; justify-content:space-between; gap:3px 16px; border-top:1px solid #E2E6EE; padding:10px 0;}`;
export default function ReviewPage() {
  const [round, setRound] = useState(0);
  return <Shell title="Daily review" css={css}><Round key={round} again={() => { setRound(round + 1); window.scrollTo(0, 0); }} /></Shell>;
}
function Round({ again }) {
  const ids = useMemo(() => { const d = due(read()).filter(known); return [...mix(d.filter((x) => x[0] !== "w").slice(0, IDEAS)), ...mix(d.filter((x) => x[0] === "w").slice(0, WORDS))]; }, []);
  const [us, setUs] = useState(null), [err, setErr] = useState(false), [i, setI] = useState(0), [out, setOut] = useState({}), s = usePrep();
  useEffect(() => { const need = [...new Set(ids.filter((x) => x[0] !== "g").map(unitOf))]; Promise.all(need.map((x) => loadUnit(x).then((u) => [x, u]))).then((a) => setUs(Object.fromEntries(a)), () => setErr(true)); }, [ids]);
  if (!ids.length) return <section className="cp-card"><h2>Nothing is due today</h2><p className="cp-lead">{Object.keys(s.c).length ? "Everything you've learned is holding. Go learn something new, or go outside. Both count." : "Finish an idea in a unit and it will show up here tomorrow, then on day 3 and day 7."}</p><div className="cp-row" style={{ marginTop: 16 }}>{PREP_COURSES.map((c) => <Link key={c.id} className="cp-btn lite" to={`/college/${c.id}`}>{c.code}</Link>)}</div></section>;
  if (err) return <p>Your review didn't load. Check your connection, then refresh the page.</p>;
  if (!us) return <p>Loading…</p>;
  const name = (id) => (id[0] === "g" ? GYM[id.slice(2)].name : id[0] === "w" ? id.slice(id.indexOf(".") + 1) : us[unitOf(id)].ideas[Number(id.split(".")[1])]?.t || "");
  if (i >= ids.length) {
    const good = ids.filter((x) => out[x] === "pass").length, left = due(s).filter(known).length, slow = ids.filter((x) => out[x] !== "pass");
    return <section className="cp-card" role="status"><div className="cp-big">{good} of {ids.length}</div><p className="cp-lead">{slow.length ? "The rest come back tomorrow. That's not failure; that's the schedule doing its one job." : "All of it. Future you, sitting in lecture, says thanks."}</p>{slow.length > 0 && <ul className="rv-l">{slow.map((x) => <li key={x}><b><Txt>{name(x)}</Txt></b><span>{when(s.c[x].due)}</span></li>)}</ul>}<div className="cp-row" style={{ marginTop: 18 }}>{left > 0 && <button className="cp-btn" onClick={again}>Next round ({left} left)</button>}{PREP_COURSES.map((c) => <Link key={c.id} className="cp-btn lite" to={`/college/${c.id}`}>{c.code}</Link>)}</div></section>;
  }
  const id = ids[i], fin = (r) => { grade(id, r); setOut((o) => ({ ...o, [id]: r })); }, next = () => { setI(i + 1); window.scrollTo(0, 0); }, head = <p className="cp-kick">{i + 1} of {ids.length}. {stage(s.c[id])} review</p>;
  const P = { id, fin, next, head };
  return id[0] === "g" ? <section key={id} className="cp-card">{head}<h2 style={{ marginBottom: 14 }}>{name(id)}</h2><Rep g={GYM[id.slice(2)]} n={i} onDone={(ok) => fin(ok ? "pass" : "miss")} next={next} /></section>
    : id[0] === "w" ? <Word key={id} {...P} w={us[unitOf(id)].words.find(([w]) => w === name(id))} /> : <IdeaCard key={id} {...P} n={i} u={us[unitOf(id)]} />;
}
function Word({ w, fin, next, head }) {
  const [open, setOpen] = useState(false);
  if (!w) return <section className="cp-card">{head}<p>This word was replaced.</p><button className="cp-btn" onClick={() => { fin("pass"); next(); }}>Next</button></section>;
  return <section className="cp-card">{head}<h2 style={{ fontSize: 32, marginBottom: 12 }}><Txt>{w[0]}</Txt></h2>{!open ? <><p>Say what it means before you look.</p><button className="cp-btn" onClick={() => setOpen(true)}>Show me</button></> : <><div className="rv-ans"><p><Txt>{w[1]}</Txt></p></div><div className="cp-row"><button className="cp-btn" onClick={() => { fin("pass"); next(); }}>I knew it</button><button className="cp-btn lite" onClick={() => { fin("miss"); next(); }}>I didn't</button></div></>}</section>;
}
function IdeaCard({ id, u, n, fin, next, head }) {
  const k = Number(id.split(".")[1]), x = u.ideas[k], [st, setSt] = useState(0), [blank, setBlank] = useState(false), [q] = useState(() => pick(u, k, 1)[0]);
  if (st < 2) return <section className="cp-card">{head}<p className="cp-kick">Say it</p><h2 style={{ marginBottom: 14 }}><Txt>{x.ask}</Txt></h2>{!st ? <><p>Out loud, no notes. Give it a full ten seconds before you give up.</p><button className="cp-btn" onClick={() => setSt(1)}>Show me</button></> : <><div className="rv-ans"><p><Txt>{x.ans}</Txt></p></div><p style={{ fontWeight: 800 }}>Be honest. How did it go?</p><div className="cp-row"><button className="cp-btn" onClick={() => setSt(2)}>I had it</button><button className="cp-btn lite" onClick={() => setSt(2)}>Part of it</button><button className="cp-btn lite" onClick={() => { setBlank(true); setSt(2); }}>Blank</button></div></>}</section>;
  return <section className="cp-card">{head}<p className="cp-kick">Prove it</p><Ask q={q.q} n={n} onDone={(r) => { saw(q.id); fin(!r ? "miss" : blank ? "hold" : "pass"); }}><Look u={u} k={k} /><p style={{ margin: "16px 0 0" }}><button className="cp-btn" onClick={next}>Next</button></p></Ask></section>;
}
