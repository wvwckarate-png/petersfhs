import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./components/BrandLogo";
import ProfileSlot from "./components/ProfileSlot";
import SubjectIcon, { SUBJECT_COLORS, SUBJECT_DEEP } from "./components/SubjectIcon";
import CourseIcon from "./hubs/college/CourseIcon";
import { COURSES, PREP_COURSES } from "./hubs/college/courses";
import LanguageArtsIcon from "./hubs/highschool/LanguageArtsIcon";
import { HS_COURSES, HS_COLOR, HS_DEEP, bookPath } from "./hubs/highschool/courses";
import { getSession, onSession, legacyEntries, downloadBackup } from "./lib/cloud";
import { openProfilePanel } from "./lib/profileSlot";
import { useFavorites } from "./hubs/recipes/favorites";
import { useLayout } from "./lib/layoutPrefs";
import Ridges from "./components/Ridges";
import DoorArt from "./components/DoorArt";
import { useReview } from "./hubs/sat/review/store";
import { today } from "./hubs/sat/review/schedule";
import { SAT_TOTALS, MODE_LABELS, loadApProgress, loadOtherProgress, pct, timeAgo } from "./lib/progress";

// The home page is the student's desk: who is studying, where they left off, and every subject one click away.
// (Before v8.5 this page was four hub cards; that version is kept at the git tag v8.4.26-before-redesign.)

// The cards on the home page, in their default order. Each student can reorder and hide them ("Customize").
const SECTIONS = ["ap", "sat", "hs", "college", "jj", "recipes"];
const HS = HS_COURSES.find((c) => c.ready) || HS_COURSES[0];
const DOORS = {
  ap: { title: "AP Courses", to: "/ap", color: "#4B7547", text: "Nine subjects with study guides, practice questions and full exams." },
  sat: { title: "SAT", to: "/sat", color: "#3D3470", text: "A daily workout, both courses, practice tests and vocabulary." },
  hs: { title: "High School", to: `/high-school/${HS.id}`, color: HS_DEEP, text: `${HS.name}: study guides, flashcards and practice.` },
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

function Bar({ value, thin }) {
  return <span className={thin ? "bar thin" : "bar"} aria-hidden="true"><i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></span>;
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
  const [edit, setEdit] = useState(false);
  const layout = useLayout("home-layout-v1", SECTIONS);
  const recipeFavs = useFavorites().favs.length;
  const { isHidden } = layout;
  const review = useReview(), day = today(), satDue = Object.values(review.c).filter((c) => c.due <= day).length;

  useEffect(() => onSession(setSession), []);
  useEffect(() => {
    let live = true;
    Promise.all([loadApProgress(), loadOtherProgress()]).then(([a, o]) => { if (live) { setAp(a); setOther(o); } });
    return () => { live = false; };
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
        icon: <LanguageArtsIcon size={26} />, last: p.lastActive, weight: p.done,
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
    return items.filter((it) => !isHidden(it.sec === "prep" ? "college" : it.sec)).slice(0, 3);
  }, [ap, other, isHidden, satDue]);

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
    <div className="site-page">
      <header className="site-header">
        <div className="site-header-inner">
          <BrandLogo height={52} />
          <div className="topbar-actions">
            <button className={edit ? "btn-ghost on" : "btn-ghost"} onClick={() => setEdit((e) => !e)} aria-pressed={edit} title="Choose what this page shows and in what order">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h10M18 7h2M4 12h3M11 12h9M4 17h12M20 17h0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><circle cx="16" cy="7" r="2" stroke="currentColor" strokeWidth="1.9"/><circle cx="9" cy="12" r="2" stroke="currentColor" strokeWidth="1.9"/><circle cx="18" cy="17" r="2" stroke="currentColor" strokeWidth="1.9"/></svg>
              <span className="pf-label">{edit ? "Done" : "Customize"}</span>
            </button>
            <ProfileSlot />
          </div>
        </div>
      </header>

      <div className="home-hero"><Ridges house />
        <div className="home-hello">
          <div>
            <div className="eyebrow">{date}</div>
            <h1>{returning ? `${name ? `${greeting()}, ${name}` : "Welcome back"}.` : name ? `${greeting()}, ${name}.` : "What are we learning today?"}</h1>
          </div>
          <p className="home-quote">"Each thing you learn is one more thing you know."<b>Michael D. Peters, DVM</b></p>
        </div>
      </div>

      <main className="site-main home-main">
        {deviceHasProgress && (
          <div className="save-nudge" role="note">
            <div><b>Your progress is saved on this device only.</b> Sign in with your name and PIN to back it up and pick up where you left off on any device.</div>
            <button className="btn-dark" onClick={openProfilePanel}>Sign in</button>
          </div>
        )}
        {!session && !deviceHasProgress && (
          <div className="save-nudge" role="note" style={{ background: "#F3F5F0", borderColor: "#DCE3D6" }}>
            <div><b>Studying here regularly?</b> Sign in with your name and PIN so your progress is saved and follows you to any device. You can also just start: everything works without signing in.</div>
            <button className="btn-dark" onClick={openProfilePanel}>Sign in</button>
          </div>
        )}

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
            <div className="eyebrow" style={{ marginBottom: 10 }}>Pick up where you left off</div>
            <div className={resume.length === 1 ? "resume single" : "resume"}>
              <ResumeCard item={resume[0]} />
              {resume.length > 1 && (
                <div className="resume-side">
                  {resume.slice(1).map((it) => <ResumeCard key={it.key} item={it} small />)}
                </div>
              )}
            </div>
          </section>
        )}

        <section aria-label="Everything here">
          {returning && !edit && <div className="eyebrow" style={{ marginBottom: 10 }}>Everything on the site</div>}
          <div className="doors">{layout.order.map((id, i) => {
            const d = DOORS[id], hidden = isHidden(id), D = edit ? "div" : Link;
            if (hidden && !edit) return null;
            return <D key={id} {...(edit ? {} : { to: d.to })} className={`door${hidden ? " is-hidden" : ""}`} style={{ "--accent": d.color }}>
              <DoorArt id={id} />
              <span className="door-text"><span className="door-title">{d.title}</span><span className="door-about">{d.text}</span>{status[id] && !edit && <span className="door-now">{status[id]}</span>}</span>
              {edit && <span className="edit-tools door-tools">
                <button onClick={() => layout.move(id, -1)} disabled={i === 0} aria-label={`Move ${d.title} earlier`}>←</button><button onClick={() => layout.move(id, 1)} disabled={i === layout.order.length - 1} aria-label={`Move ${d.title} later`}>→</button>
                <button className="wide" onClick={() => layout.toggle(id)} aria-pressed={hidden}>{hidden ? "Show" : "Hide"}</button></span>}
            </D>;
          })}</div>
        </section>

        <footer className="site-foot">
          <span>{signedIn ? `Signed in as ${session.name}. Progress saves to your profile automatically.` : "Progress saves on this device automatically."}</span>
          {hiddenCount > 0 && !edit && <button className="link-btn" onClick={() => { setEdit(true); window.scrollTo(0, 0); }}>{hiddenCount} hidden · show or rearrange</button>}
          <button className="link-btn" onClick={downloadBackup}>Download a backup file</button>
        </footer>
      </main>
    </div>
  );
}

function ResumeCard({ item, small }) {
  return (
    <Link to={item.to} className={small ? "resume-card small" : "resume-card"}
      style={{ "--accent": item.accent, "--accent-deep": item.deep, "--accent-pale": `color-mix(in srgb, ${item.accent} 16%, #fff)` }}>
      <div className="resume-top">
        <span className="tile-icon" style={small ? undefined : { width: 52, height: 52, borderRadius: 16 }}>{item.icon}</span>
        <div style={{ minWidth: 0 }}>
          <div className="resume-title">{item.title}</div>
          {item.last > 0 && <div className="ago">Last studied {timeAgo(item.last)}</div>}
        </div>
      </div>
      <div className="resume-where">{item.where}{item.mode && <span className="mode-chip">{item.mode}</span>}</div>
      <div>
        {item.bar !== null && <Bar value={item.bar} thin={small} />}
        <div className="bar-note">{item.note}</div>
      </div>
      {!small && (
        <div className="resume-foot">
          {item.stats ? (
            <div className="resume-stats">
              {item.stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}
            </div>
          ) : <span />}
          <span className="resume-go">Continue →</span>
        </div>
      )}
    </Link>
  );
}
