import React from "react";
import { Link } from "react-router-dom";
import HubTopBar from "../../components/HubTopBar";
import { streak, today } from "./review/schedule";
import { useReview } from "./review/store";

const subjects = [
  { id: "playbook", name: "The Playbook", about: "How the test really works, and how to beat it" },
  { id: "math/desmos", icon: "desmos", name: "The Desmos Course", about: "30 calculator moves that turn hard questions into typing" },
  { id: "math", name: "Math Course", about: "All 39 question types. There is no 40th" },
  { id: "reading", name: "Reading and Writing Course", about: "All 11 question types, traps included" },
  { id: "tests", name: "Practice Tests", about: "Six full tests, timed and scored out of 1600" },
  { id: "vocab", name: "Vocabulary Flash Cards", about: "The 250 words worth knowing" },
  { id: "vocab-questions", name: "Vocabulary Questions", about: "One question for each word" },
].map((s) => ({ color: "#3D3470", ready: true, icon: s.id, ...s }));

function SubjectIcon({ id, color }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none" };
  if (id === "math") return <svg {...common}><path d="M4 4v16h16" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><path d="M7 7c1.6 10.5 8.4 10.5 11-2" stroke="#E8A33D" strokeWidth="1.8" strokeLinecap="round" /><path d="M6.5 17.5 18.5 9.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" /></svg>;
  if (id === "desmos") return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2.500" stroke={color} strokeWidth="1.600" /><path d="M7 10.500c2.500-6 4.500 1.500 10-4.500" stroke="#E8A33D" strokeWidth="1.800" strokeLinecap="round" /><path d="M7.500 14.500h1.500m2.300 0h1.500m2.300 0h1.500M7.500 17.800h1.500m2.300 0h1.500m2.300 0h1.500" stroke={color} strokeWidth="1.700" strokeLinecap="round" /></svg>;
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
  const s = useReview(), day = today(), list = Object.entries(s.c), due = list.filter(([id, c]) => c.due <= day && !id.startsWith("w:")).length, words = list.filter(([id, c]) => c.due <= day && id.startsWith("w:")).length, run = streak(s.log, day), log = s.log[day];
  const n = list.filter(([id]) => !id.startsWith("w:")).length;
  return <Link to="/sat/today" style={styles.today}><div style={{ flex: "1 1 320px" }}><div style={styles.todayName}>Today's workout</div>
    <div style={styles.todayAbout}>{!list.length ? "This is the heart of the course. Learn a little each day, and it comes back after 1, 3 and 7 days so you never lose it."
      : due || words ? `${[due && `${due} ${due === 1 ? "skill" : "skills"} to review`, words && `${words} ${words === 1 ? "word" : "words"} to remember`].filter(Boolean).join(" and ")}. Catch ${due + words === 1 ? "it" : "them"} before ${due + words === 1 ? "it leaks" : "they leak"} out.`
      : log ? "Nothing else is due today. Your brain is on filing duty." : "Nothing is due, so it's a good day to learn something new."}{n > 0 && ` ${n} of 80 skills on your ladder.`}{run > 1 ? ` ${run} days in a row.` : ""}</div></div><span style={styles.todayBtn}>{list.length ? "Go" : "Start here"}</span></Link>;
}

export default function SatHubPage() {
  return (
    <div style={styles.page}>
      <HubTopBar title="SAT Hub" titleColor="#2A2350" tagColor="#8A84A8" border="#E5E2F0" pillBg="#EFEDFA" pillColor="#3D3470" />
      <TodayCard />
      <div style={styles.grid}>
        {subjects.map((s) => (
          <Link key={s.id} to={s.ready ? `/sat/${s.id}` : "#"} style={{ ...styles.card, opacity: s.ready ? 1 : 0.55, textDecoration: "none" }}>
            <div style={{ ...styles.cardIconBadge, background: `${s.color}22` }}>
              <SubjectIcon id={s.icon} color={s.color} />
            </div>
            <div><div style={styles.cardName}>{s.name}</div>{s.about && <div style={styles.cardAbout}>{s.about}</div>}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#FAFAF7", fontFamily: "'Nunito', sans-serif", padding: "40px 24px 90px", boxSizing: "border-box" },
  today: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px", maxWidth: 782, boxSizing: "border-box", margin: "0 auto 22px", background: "#2A2350", color: "#fff", borderRadius: 20, padding: "24px 28px", textDecoration: "none" },
  todayName: { fontFamily: "'Manrope', sans-serif", fontSize: 25, fontWeight: 800 },
  todayAbout: { fontSize: 16.5, lineHeight: 1.5, color: "#DCD8F2", marginTop: 4 },
  todayBtn: { background: "#E8A33D", color: "#2A1C00", fontWeight: 800, fontSize: 16.5, borderRadius: 100, padding: "12px 26px" },
  header: { textAlign: "center", margin: "0 0 32px" },
  title: { fontSize: 32, fontWeight: 800, color: "#2A2350", margin: 0 },
  subtitle: { color: "#5F5B73", marginTop: 8 },
  grid: { display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", maxWidth: 860, margin: "0 auto" },
  card: { width: 250, background: "white", borderRadius: 18, padding: "20px 20px", boxShadow: "0 4px 14px rgba(61,52,112,0.08)", display: "flex", alignItems: "center", gap: 14 },
  cardIconBadge: { width: 44, height: 44, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  cardAbout: { fontSize: 14, color: "#5F5B73", marginTop: 3, lineHeight: 1.4 },
  cardName: { fontSize: 17, fontWeight: 800, color: "#2A2350" },
  homeCard: { display: "flex", alignItems: "center", gap: 14, width: 320, margin: "50px auto 0", background: "white", borderRadius: 18, padding: "18px 22px", boxShadow: "0 4px 14px rgba(61,52,112,0.08)", textDecoration: "none" },
  homeCardIcon: { fontSize: 20, color: "#3D3470", flexShrink: 0 },
  homeCardTitle: { fontSize: 15, fontWeight: 800, color: "#2A2350" },
  homeCardSub: { fontSize: 12.5, color: "#8A84A8", marginTop: 2 },
};