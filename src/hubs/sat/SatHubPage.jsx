import React, { Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import HubTopBar from "../../components/HubTopBar";
import { streak, today } from "./review/schedule";
import { useReview } from "./review/store";
import { useTests } from "./tests/store";
import Patch from "./math/Patch";
import { HubHero } from "../../components/Ridges";

const Rank = lazy(() => import("./math/Rank"));
const PlanCard = lazy(() => import("./review/PlanCard"));

const GROUPS = [
  ["Learn it", [
    { id: "math", name: "Math Course", about: "Learn to play it like a game: 41 kinds of questions, and there is no 42nd" },
    { id: "reading", name: "Reading and Writing", about: "18 skills, with the fast points marked" },
    { id: "math/desmos", icon: "desmos", name: "The Desmos Course", about: "The best equipment in the game: 34 moves that turn hard questions into typing" }]],
  ["Practice it", [
    { id: "tests", name: "Practice Tests", about: "Six full practice games, timed and scored out of 1600" },
    { id: "vocab", name: "Flash Cards", about: "The 250 words worth knowing" },
    { id: "vocab-questions", name: "Vocabulary Questions", about: "One question for each word" }]],
  ["Beat it", [{ id: "math/club", icon: "club", name: "The 800 Club", about: "The hardest math questions, a patch for every type, and belts to earn, white to black" }, { id: "playbook", name: "The Playbook", about: "The rules, the clock, the strategy, and how to win" }]],
];

function SubjectIcon({ id, color }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none" };
  if (id === "math") return <svg {...common}><path d="M4 4v16h16" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M7 7c1.6 10.5 8.4 10.5 11-2" stroke="#E8A33D" strokeWidth="1.8" strokeLinecap="round" /><path d="M6.5 17.5 18.5 9.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" /></svg>;
  if (id === "desmos") return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2.500" stroke={color} strokeWidth="1.600" /><path d="M7 10.500c2.500-6 4.500 1.500 10-4.500" stroke="#E8A33D" strokeWidth="1.800" strokeLinecap="round" /><path d="M7.500 14.500h1.500m2.300 0h1.500m2.300 0h1.500M7.500 17.800h1.500m2.300 0h1.500m2.300 0h1.500" stroke={color} strokeWidth="1.700" strokeLinecap="round" /></svg>;
  if (id === "club") return <Patch size={46} label="" />;
  if (id === "playbook") return <svg {...common}><circle cx="7" cy="7" r="2.8" stroke={color} strokeWidth="1.6" /><path d="m14.500 14.500 5 5m0-5-5 5" stroke="#E8A33D" strokeWidth="1.900" strokeLinecap="round" /><path d="M7 12.500c0 5 2.500 7 5 4s2-8 7-10.500m0 0-3.200-.3M19 6l-.8 3.100" stroke={color} strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (id === "reading") return <svg {...common}><path d="M12 6.5C10 5 7 4.6 3.5 5v13.5c3.500-.4 6.500 0 8.500 1.500 2-1.500 5-1.900 8.500-1.500V5C17 4.600 14 5 12 6.500Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" /><path d="M12 6.500V20" stroke={color} strokeWidth="1.400" /><path d="M14.500 9.500h3.300M14.500 12.800h3.300" stroke="#E8A33D" strokeWidth="1.600" strokeLinecap="round" /></svg>;
  if (id === "tests") return <svg {...common}><path d="M6 3.5h9l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" /><circle cx="12" cy="13.5" r="4" stroke="#E8A33D" strokeWidth="1.6" /><path d="M12 11.3v2.3l1.5 1" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (id === "vocab") {
    return (
      <svg {...common}>
        <path d="M6 3.5H16.5C17.3 3.5 18 4.2 18 5V19.5C18 20.3 17.3 21 16.5 21H6C5.4 21 5 20.6 5 20V5C5 4.2 5.4 3.5 6 3.5Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M5 17.5H18" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
        <text x="8.2" y="11.5" fontSize="5.5" fontWeight="700" fill={color} fontFamily="Arial, sans-serif">A</text>
        <path d="M9.5 13.3H12.5" stroke="#E8A33D" strokeWidth="1.3" strokeLinecap="round"/>
        <text x="13.3" y="15.3" fontSize="5.5" fontWeight="700" fill="#E8A33D" fontFamily="Arial, sans-serif">Z</text>
      </svg>
    );
  }
  if (id === "vocab-questions") {
    return (
      <svg {...common}>
        <path d="M3 9.5L12 4L21 9.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M3.5 9.5H20.5" stroke={color} strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M4.5 9.5V18.5M8.5 9.5V18.5M12 9.5V18.5M15.5 9.5V18.5M19.5 9.5V18.5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M3 19.5H21" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="12" cy="6.7" r="0.9" fill="#E8A33D"/>
      </svg>
    );
  }
  return null;
}

function TodayCard() {
  const s = useReview(), day = today(), list = Object.entries(s.c), due = list.filter(([id, c]) => c.due <= day && !id.startsWith("w:")).length, words = s.plan?.words === false ? 0 : list.filter(([id, c]) => c.due <= day && id.startsWith("w:")).length, run = streak(s.log, day), log = s.log[day];
  const n = list.filter(([id]) => !id.startsWith("w:")).length;
  return <Link to="/sat/today" style={styles.today}><div style={{ flex: "1 1 320px" }}><div style={styles.todayName}>Today's workout</div>
    <div style={styles.todayAbout}>{!list.length ? "This is your training, and it's the heart of the course. A little every day beats a lot on Sunday. Learn something new, and it comes back after 1, 3 and 7 days so you never lose it."
      : due || words ? `${[due && `${due} ${due === 1 ? "skill" : "skills"} to review`, words && `${words} ${words === 1 ? "word" : "words"} to remember`].filter(Boolean).join(" and ")}. Catch ${due + words === 1 ? "it" : "them"} before ${due + words === 1 ? "it leaks" : "they leak"} out.`
      : log ? "Nothing else is due today. Your brain is on filing duty." : "Nothing is due, so it's a good day to learn something new."}{n > 0 && !s.plan && ` ${n} ${n === 1 ? "skill" : "skills"} on your ladder so far.`}{run > 1 ? ` ${run} days in a row.` : ""}</div></div><span style={styles.todayBtn}>Go</span></Link>;
}

export default function SatHubPage() {
  const { cur } = useTests();
  return (
    <div style={styles.page}>
      <HubTopBar title="SAT Hub" titleColor="#2A2350" tagColor="#8A84A8" border="#E5E2F0" pillBg="#EFEDFA" pillColor="#3D3470" />
      <HubHero tone="sat" title="SAT">It's a game. Let's train a player.</HubHero>
      <div style={styles.lift}>
        <div className="rk-rail hub"><Suspense fallback={null}><Rank side /></Suspense></div><Suspense fallback={<div style={{ minHeight: 150, marginBottom: 14, borderRadius: 22, background: "#FFF6E0" }} />}><PlanCard /></Suspense><TodayCard />
        {cur && <Link to={`/sat/tests/${cur.test}`} style={styles.test}><span><b>Practice test in progress.</b> Your place is saved.</span><b>Continue →</b></Link>}
        {GROUPS.map(([title, list], i) => <section key={title}><div style={styles.row}><h3 style={styles.group}>{title}</h3>{i === 0 && <span className="rk-home"><Suspense fallback={null}><Rank /></Suspense></span>}</div><div style={styles.grid}>
          {list.map((s) => <Link key={s.id} to={`/sat/${s.id}`} style={styles.card}><span style={styles.cardIconBadge}><SubjectIcon id={s.icon || s.id} color="#3D3470" /></span>
            <span><span style={styles.cardName}>{s.name}</span><span style={styles.cardAbout}>{s.about}</span></span></Link>)}
        </div></section>)}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#FAFAF7", fontFamily: "'Nunito', sans-serif", padding: "40px 24px 90px", boxSizing: "border-box" },
  lift: { position: "relative", maxWidth: 940, margin: "0 auto" },
  today: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px", background: "#fff", color: "#2A2350", borderRadius: 20, padding: "20px 26px", textDecoration: "none", boxShadow: "0 12px 34px rgba(42,35,80,.34)" },
  todayName: { fontFamily: "'Manrope', sans-serif", fontSize: 21, fontWeight: 800 },
  todayAbout: { fontSize: 16.5, lineHeight: 1.5, color: "#5F5B73", marginTop: 3 },
  todayBtn: { background: "#EFEDFA", color: "#3D3470", fontWeight: 800, fontSize: 16.5, borderRadius: 100, padding: "12px 26px" },
  test: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "6px 20px", marginTop: 14, background: "#FFF1D6", border: "1.5px solid #E8A33D", color: "#4A3000", borderRadius: 16, padding: "14px 20px", fontSize: 16, textDecoration: "none" },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center", margin: "20px 0 9px", minHeight: 27 },
  group: { fontFamily: "'Manrope', sans-serif", fontSize: 19, fontWeight: 800, color: "#fff", margin: 0 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 14 },
  card: { background: "white", borderRadius: 18, padding: "13px 17px", boxShadow: "0 4px 14px rgba(61,52,112,0.1)", display: "flex", alignItems: "center", gap: 14, textDecoration: "none" },
  cardIconBadge: { width: 46, height: 46, borderRadius: 14, background: "#E6E2F6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  cardAbout: { display: "block", fontSize: 14.5, color: "#5F5B73", marginTop: 2, lineHeight: 1.4 },
  cardName: { display: "block", fontSize: 17, lineHeight: 1.3, fontWeight: 800, color: "#2A2350" },
};
