import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./components/BrandLogo";
import ProfileSlot from "./components/ProfileSlot";
import SubjectIcon, { SUBJECT_COLORS, SUBJECT_DEEP } from "./components/SubjectIcon";
import CourseIcon from "./hubs/college/CourseIcon";
import { COURSES, PREP_COURSES } from "./hubs/college/courses";
import LanguageArtsIcon from "./hubs/highschool/LanguageArtsIcon";
import HorseshoeCrest from "./hubs/highschool/wvhistory/Crest";
import { HS_COURSES, HS_COLOR, HS_DEEP, bookPath } from "./hubs/highschool/courses";
import { getSession, onSession, legacyEntries, downloadBackup } from "./lib/cloud";
import { openProfilePanel } from "./lib/profileSlot";
import { useFavorites } from "./hubs/recipes/favorites";
import { useLayout } from "./lib/layoutPrefs";
import { Scenery } from "./components/Ridges";
import Club5Crest from "./hubs/shared/club5/Crest";
import Patch from "./hubs/sat/math/Patch";
import DoorArt from "./components/DoorArt";
import { VERSION, FOUNDED } from "./version";
import { useReview } from "./hubs/sat/review/store";
import { today } from "./hubs/sat/review/schedule";
import { SAT_TOTALS, MODE_LABELS, loadApProgress, loadOtherProgress, pct, timeAgo } from "./lib/progress";

// The home page is the student's desk: who is studying, where they left off, and every subject one click away.
// (Before v8.5 this page was four hub cards; that version is kept at the git tag v8.4.26-before-redesign.)

// The cards on the home page, in their default order. Each student can reorder and hide them ("Customize").
const SECTIONS = ["ap", "sat", "hs", "college", "jj", "recipes"];
const DOORS = {
  ap: { title: "AP Courses", to: "/ap", color: "#4B7547", text: "Nine subjects with study guides, practice questions and full exams." },
  sat: { title: "SAT", to: "/sat", color: "#3D3470", text: "Math, reading and writing, Desmos, vocabulary and practice tests." },
  hs: { title: "High School", to: "/high-school", color: HS_DEEP, text: "9th Grade Language Arts, and West Virginia History with Golden Horseshoe training." },
  college: { title: "College", to: "/college", color: "#002855", text: "Preview a course before it starts, then study with it all semester." },
  jj: { title: "Jiu-Jitsu", to: "/jiujitsu", color: "#B93A24", text: "Positions, systems, drills and sparring plans for home." },
  recipes: { title: "Recipes", to: "/recipes", color: "#A03A22", text: "Family favorites with printable cards." },
};

const SAT_COLOR = "#3D3470", SAT_DEEP = "#2A2350";
const NAVY = "#002855";

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Up late" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}


function SatIcon({ size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4v16h16" stroke={SAT_COLOR} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M7 7c1.6 10.5 8.4 10.5 11-2" stroke="#E8A33D" strokeWidth="1.8" strokeLinecap="round" /><path d="M6.5 17.5 18.5 9.5" stroke={SAT_COLOR} strokeWidth="1.5" strokeLinecap="round" /></svg>;
}

// One line describing where the student was in an AP subject, from the page's own "last position" record.
function apWhere(s) {
  const nav = s.nav;
  const unit = nav && s.units.find((u) => u.id === nav.unitId);
  const mode = nav && MODE_LABELS[nav.mode];
  const perUnit = unit && (nav.mode === "study" || nav.mode === "mcq" || nav.mode === "frq");
  return { unit: perUnit ? unit : null, mode };
}

export default function HomePage() {
  const [session, setSession] = useState(getSession());
  const [ap, setAp] = useState(null);
  const [other, setOther] = useState(null);
  const [Badge, setBadge] = useState(null);
  const [mine, setMine] = useState(null); // courses with a plan (lib/enroll.js), and what each one has for today
  const [edit, setEdit] = useState(false);
  const layout = useLayout("home-layout-v1", SECTIONS);
  const recipeFavs = useFavorites().favs.length;
  const { isHidden } = layout;
  const review = useReview(), day = today(), satDue = Object.entries(review.c).filter(([id, c]) => c.due <= day && !(id.startsWith("w:") && review.plan?.words === false)).length;

  useEffect(() => onSession(setSession), []);
  useEffect(() => {
    let live = true;
    const plans = Promise.all([import("./lib/enroll"), import("./components/EnrollBadge")]).catch(() => null); // never holds the page up if it can't load
    Promise.all([loadApProgress(), loadOtherProgress(), plans]).then(([a, o, e]) => { if (live) { if (e) { setMine({ list: e[0].courses(), aim: e[0].aim }); setBadge(() => e[1].default); } setAp(a); setOther(o); } });
    return () => { live = false; };
  }, [session && session.id]);

  // The Wall of Fame looks for new medals once the page is up; it loads by itself so it never slows this page down.
  const [wall, setWall] = useState(null);
  useEffect(() => {
    let live = true;
    const t = setTimeout(() => import("./wall/awards").then((m) => m.loadWall()).then((w) => { if (live) setWall(w); }).catch(() => {}), 400);
    return () => { live = false; clearTimeout(t); };
  }, [session && session.id]);

  const signedIn = !!session && !session.expired;
  const deviceHasProgress = useMemo(() => !session && legacyEntries().length > 0, [session]);

  // Everything the student has touched, most recent first.
  const resume = useMemo(() => {
    if (!ap || !other) return [];
    const items = [];
    for (const s of Object.values(ap)) {
      if (!s.started && !s.lastActive) continue;
      const w = apWhere(s);
      const u = w.unit, p = u && s.per[u.id];
      items.push({
        key: s.id, sec: "ap", to: s.route, title: s.name, accent: SUBJECT_COLORS[s.id], deep: SUBJECT_DEEP[s.id],
        icon: <SubjectIcon id={s.id} size={26} />, last: s.lastActive, weight: s.done,
        stats: [
          [`${s.done}/${s.mcqTotal}`, "questions answered"],
          [s.done ? `${pct(s.correct, s.done)}%` : "–", "correct overall"],
          [`${s.sectionsDone}/${s.sectionTotal}`, "study sections done"],
        ],
        where: u ? <><b>Unit {u.id}</b> · {u.name}</> : <>All units</>, mode: w.mode,
        bar: u && u.mcq ? pct(p ? p.done : 0, u.mcq) : pct(s.done, s.mcqTotal),
        note: u && u.mcq
          ? <><b>{p ? p.done : 0}</b> of {u.mcq} questions in this unit{p && p.done ? <> · <b>{pct(p.correct, p.done)}%</b> correct</> : null}</>
          : <><b>{s.done}</b> of {s.mcqTotal} questions{s.done ? <> · <b>{pct(s.correct, s.done)}%</b> correct</> : null}</>,
      });
    }
    for (const c of COURSES) {
      const p = other.college[c.id];
      if (!p || (!p.started && !p.lastActive)) continue;
      items.push({
        key: c.id, sec: "college", to: `/college/${c.id}`, title: c.name, accent: "#EAAA00", deep: NAVY,
        icon: <CourseIcon id={c.id} size={26} />, last: p.lastActive, weight: p.done,
        where: <>{c.code}</>, mode: p.nav && MODE_LABELS[p.nav.mode], bar: null,
        note: p.done ? <><b>{p.done}</b> questions answered · <b>{pct(p.correct, p.done)}%</b> correct</> : <>Study guide in progress</>,
      });
    }
    for (const c of HS_COURSES) {
      const p = other.highschool[c.id];
      if (!c.ready || !p || (!p.started && !p.lastActive)) continue;
      const cur = p.current; // the book used most recently
      const n = cur || p;
      items.push({
        key: `hs-${c.id}`, sec: "hs", to: cur ? bookPath(c, cur.book) : `/high-school/${c.id}`, title: cur ? cur.book.name : c.name, accent: HS_COLOR, deep: HS_DEEP,
        icon: c.id === "wv-history" ? <HorseshoeCrest size={26} label="" /> : <LanguageArtsIcon size={26} />, last: p.lastActive, weight: p.done,
        where: <>{cur ? c.name : "High School"}</>, mode: null, bar: null,
        note: n.done ? <><b>{n.done}</b> questions answered · <b>{pct(n.correct, n.done)}%</b> correct</> : <>Study guide in progress</>,
      });
    }
    const sat = other.sat;
    for (const c of PREP_COURSES) {
      const p = other.prep[c.id];
      if (c.ready && (p.started || p.lastActive)) items.push({
        key: `prep-${c.id}`, sec: "prep", to: p.now ? `/college/${c.id}/${p.now.n}` : `/college/${c.id}`, title: `${c.name} preview`, accent: "#EAAA00", deep: NAVY,
        icon: <CourseIcon id={c.full} size={26} />, last: p.lastActive, weight: p.done * 20 + 1, where: p.now ? <>Unit {p.now.n}: {p.now.name}</> : <>Every unit done</>, mode: null,
        bar: pct(p.done, p.units), note: <><b>{p.done}</b> of {p.units} units done</>,
      });
    }
    const satLast = Math.max(sat.lastMath, sat.lastRw, sat.lastTests, sat.lastWords, sat.lastQuestions, sat.lastHub), mastered = sat.mathMastered + sat.rwMastered, types = SAT_TOTALS.mathTypes + SAT_TOTALS.rwTypes;
    if (satLast || sat.mathStarted || sat.rwStarted || sat.wordsSeen || sat.questionsDone) items.push({
      key: "sat", sec: "sat", to: "/sat", title: "SAT", accent: SAT_COLOR, deep: SAT_DEEP, icon: <SatIcon size={26} />, last: satLast, weight: sat.mathAnswered + sat.questionsDone,
      where: sat.testCur ? <>A practice test is in progress. Your place is saved.</> : satDue ? <><b>Today's workout:</b> {satDue} {satDue === 1 ? "thing" : "things"} to review</> : <><b>Today's workout</b></>, mode: null,
      bar: pct(mastered, types), note: <><b>{mastered}</b> of {types} question types mastered</>,
    });
    items.sort((a, b) => (b.last - a.last) || (b.weight - a.weight));
    // the courses they're enrolled in come first, with today's work; anything else they've been studying fills the row
    const on = (mine?.list || []).filter((x) => x.on).map((x) => ({
      ...items.find((it) => it.key === x.key), key: x.key, to: x.to, title: x.name, on: true, go: () => mine.aim(x.id), where: x.say || "Your plan",
      accent: SUBJECT_COLORS[x.id] || (x.id === "sat" ? SAT_COLOR : HS_COLOR), deep: SUBJECT_DEEP[x.id] || (x.id === "sat" ? SAT_DEEP : HS_DEEP),
      icon: x.c ? <Club5Crest c={x.c} marks={x.rank.marks} size={34} label="" /> : x.id === "sat" ? <Patch size={36} label="" /> : <HorseshoeCrest size={32} stars={x.rank.stars} label="" />,
    }));
    const rest = items.filter((it) => !on.some((x) => x.key === it.key) && !isHidden(it.sec === "prep" ? "college" : it.sec));
    return [...on, ...rest.slice(0, Math.max(0, 3 - on.length))];
  }, [ap, other, isHidden, mine, satDue]);

  // One short line on a card, only when there is something worth saying.
  const apUsed = ap ? Object.values(ap).filter((x) => x.started) : [], n = (k, one, many = one + "s") => `${k} ${k === 1 ? one : many}`;
  const status = {
    ap: apUsed.length > 0 && `${n(apUsed.length, "subject")} started, ${n(apUsed.reduce((t, x) => t + x.done, 0), "question")} answered`,
    sat: satDue > 0 && `${satDue} to review today`,
    college: other && other.prepDue > 0 && `${other.prepDue} to review today`,
    jj: other && other.jj.inProgress > 0 && `${n(other.jj.inProgress, "technique")} in progress`,
    recipes: recipeFavs > 0 && `${n(recipeFavs, "favorite")} saved`,
  };
  const hiddenCount = SECTIONS.filter(isHidden).length;
  const returning = resume.length > 0;
  const name = signedIn ? session.name : "";
  const date = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="site-page home-page">
      <Scenery house />
      <header className="site-header">
        <div className="site-header-inner">
          <BrandLogo height={46} />
          <div className="topbar-actions">
            <Link to="/demo" className="demo-link" title="A two-minute tour of the site">
              <svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="M1.5 1.2v11.6L12 7Z" fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
              <span className="demo-w">Watch <span className="demo-long">the </span></span><span>demo</span>
            </Link>
            <button className={edit ? "btn-ghost cust on" : "btn-ghost cust"} onClick={() => setEdit((e) => !e)} aria-pressed={edit} aria-label={edit ? "Done customizing" : "Customize this page"} title="Choose what this page shows and in what order">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h10M18 7h2M4 12h3M11 12h9M4 17h12M20 17h0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><circle cx="16" cy="7" r="2" stroke="currentColor" strokeWidth="1.9"/><circle cx="9" cy="12" r="2" stroke="currentColor" strokeWidth="1.9"/><circle cx="18" cy="17" r="2" stroke="currentColor" strokeWidth="1.9"/></svg>
              <span className="pf-label">{edit ? "Done" : "Customize"}</span>
            </button>
            <ProfileSlot />
          </div>
        </div>
      </header>

      <div className="home-hello">
        <div>
          <div className="home-date"><div className="eyebrow">{date}</div>
            {(signedIn || (wall && wall.count > 0)) && <Link to="/wall" className="home-wall"><svg width="13" height="17" viewBox="0 0 30 38" aria-hidden="true"><path d="M6 0h7l5 14h-6z" fill="#6F2219" /><path d="M24 0h-7l-5 14h6z" fill="#A63A2B" /><circle cx="15" cy="24" r="12.5" fill="#D9A32B" stroke="#6E4A06" strokeWidth="1.5" /></svg>Wall of Fame{wall && !wall.first && wall.fresh.length > 0 && <em>{wall.fresh.length} new</em>}</Link>}</div>
          <h1>{returning ? `${name ? `${greeting()}, ${name}` : "Welcome back"}.` : name ? `${greeting()}, ${name}.` : "What are we learning today?"}</h1>
        </div>
        <p className="home-quote">"Each thing you learn is one more thing you know."<b>Michael D. Peters, DVM</b></p>
      </div>

      <main className="site-main">
        {edit && (
          <div className="edit-bar" role="region" aria-label="Customize this page">
            <div><b>Customizing your home page.</b> Use the arrows to change the order, and hide anything you don't use. Nothing is deleted: come back here any time to show it again.</div>
            <div className="edit-bar-btns">
              {layout.customized && <button className="btn-ghost" onClick={layout.reset}>Reset to default</button>}
              <button className="btn-dark" onClick={() => setEdit(false)}>Done</button>
            </div>
          </div>
        )}

        {edit && <button className="btn-dark edit-done-float" onClick={() => setEdit(false)}>Done customizing</button>}

        {returning && !edit && (
          <section aria-label="Pick up where you left off">
            <div className={`pickup${resume.some((it) => it.on) ? " mine" : ""}${resume.length > 3 ? ` many${resume.length === 4 ? " four" : ""}` : ""}`}>{resume.map((it) => <PickupCard key={it.key} item={it} />)}</div>
          </section>
        )}

        <section aria-label="Everything here">
          <div className="doors">{layout.order.map((id, i) => {
            const d = DOORS[id], hidden = isHidden(id), D = edit ? "div" : Link;
            if (hidden && !edit) return null;
            const sat = id === "sat" && !edit && Badge && mine?.list.find((x) => x.id === "sat");
            return <div key={id} className="tile-wrap door-wrap"><D {...(edit ? {} : { to: d.to })} className={`door${hidden ? " is-hidden" : ""}`} style={{ "--accent": d.color }}>
              <DoorArt id={id} />
              <span className="door-text"><span className="door-title">{d.title}</span><span className="door-about">{d.text}</span>{status[id] && !edit && <span className="door-now">{status[id]}</span>}</span>
              {edit && <span className="edit-tools door-tools">
                <button onClick={() => layout.move(id, -1)} disabled={i === 0} aria-label={`Move ${d.title} earlier`}>←</button><button onClick={() => layout.move(id, 1)} disabled={i === layout.order.length - 1} aria-label={`Move ${d.title} later`}>→</button>
                <button className="wide" onClick={() => layout.toggle(id)} aria-pressed={hidden}>{hidden ? "Show" : "Hide"}</button></span>}
            </D>{sat && <Badge x={sat} />}</div>;
          })}</div>
        </section>

        {!session && (
          <div className="save-nudge" role="note">
            <div>{deviceHasProgress ? <><b>Your progress is saved on this device only.</b> Sign in to back it up and use it anywhere.</> : <><b>Studying here regularly?</b> Sign in so your progress follows you to any device.</>}</div>
            <button className="btn-dark" onClick={openProfilePanel}>Sign in</button>
          </div>
        )}

        <footer className="site-foot">
          <span>{signedIn ? `Signed in as ${session.name}. Progress saves to your profile automatically.` : "Progress saves on this device automatically."}</span>
          {hiddenCount > 0 && !edit && <button className="link-btn" onClick={() => { setEdit(true); window.scrollTo(0, 0); }}>{hiddenCount} hidden · show or rearrange</button>}
          <Link className="link-btn" to="/parent">For parents</Link>
          <button className="link-btn" onClick={downloadBackup}>Download a backup file</button>
          <span className="foot-version">v{VERSION} · Founded {FOUNDED}</span>
        </footer>
      </main>
    </div>
  );
}

// One slim row, so the six main cards stay on the first screen.
function PickupCard({ item }) {
  return (
    <Link to={item.to} onClick={item.go} className={`pickup-card${item.on ? " on" : ""}`} style={{ "--accent": item.accent, "--accent-deep": item.deep }} title={item.last > 0 ? `Last studied ${timeAgo(item.last)}` : undefined}>
      <span className="tile-icon">{item.icon}</span>
      <span className="pickup-main"><span className="pickup-title">{item.title}</span><span className="pickup-where">{item.where}</span></span>
      <span className="pickup-go">Continue →</span>
    </Link>
  );
}
