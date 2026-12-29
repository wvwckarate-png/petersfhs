import { Link } from "react-router-dom";
import { COURSES, PREP_COURSES, FOUNDATION_COURSES, NAVY, NAVY_PALE, GOLD, GOLD_DEEP } from "./courses";
import { COURSE_PAGES } from "./courseContent";
import { UNITS } from "./prep/index.generated";
import { due, usePrep } from "./prep/store";
import CourseIcon from "./CourseIcon";
import HubTopBar from "../../components/HubTopBar";
import { HubHero } from "../../components/Ridges";
import { useCourses } from "../../lib/enroll";
import EnrollBadge from "../../components/EnrollBadge";

const ORDER = ["foundation", "", "business", "exph", "support"];

export default function CollegeHubPage() {
  const plans = useCourses(), prep = usePrep(), dueNow = due(prep).length;
  return (
    <div style={styles.page}>
      <HubTopBar title="College Hub" titleColor={NAVY} tagColor="#767F73" border="#ECEAE3" pillBg={NAVY_PALE} pillColor={NAVY} />
      <HubHero tone="college" title="College">Preview a course, then use it all semester.</HubHero>

      <section style={{ ...styles.area, borderTop: `5px solid ${GOLD}` }} aria-labelledby="college-prep">
        <h2 id="college-prep" style={styles.areaTitle}>College Prep</h2>
        <p style={styles.areaText}>Short previews to do before a course starts, so the first lecture already feels familiar.</p>
        {dueNow > 0 && <Link to="/college/review" className="college-card" style={styles.review}><span><b>Daily review:</b> {dueNow} {dueNow === 1 ? "thing" : "things"} due today</span><span style={styles.reviewGo}>Start</span></Link>}
        <div style={{ ...styles.grid, margin: "18px 0 0", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))" }}>
          {PREP_COURSES.map((c) => {
            const list = UNITS.filter((u) => u.id[0] === c.k), done = list.filter((u) => prep.u[u.id]?.done).length, Card = c.ready ? Link : "div";
            return <Card key={c.id} {...(c.ready ? { to: `/college/${c.id}`, className: "college-card" } : {})} style={{ ...styles.card, ...styles.prepCard }}>
              <div style={{ ...styles.iconBadge, background: "#FFF6D9" }}><CourseIcon id={c.full} size={28} /></div>
              <div style={styles.cardText}>
                <div style={styles.cardName}>{c.name}</div>
                <div style={styles.codeRow}><span style={{ ...styles.cardCode, marginTop: 0 }}>{c.code}</span>
                <span style={styles.soonPill}>{!c.ready ? "Coming soon" : done ? `${done} of ${list.length} units done` : `${list.length} units`}</span></div>
              </div>
            </Card>;
          })}
        </div>
      </section>

      <section style={{ ...styles.area, borderTop: `5px solid ${NAVY}` }} aria-labelledby="college-companion">
        <h2 id="college-companion" style={styles.areaTitle}>College Companion</h2>
        <p style={styles.areaText}>Full courses to use during the semester. Open one to look around, or press + to enroll and get a daily plan, a calendar and belts.</p>
        <div style={{ ...styles.grid, margin: "18px 0 0" }}>
          {ORDER.flatMap((k) => COURSES.filter((c) => (c.section || "") === k && COURSE_PAGES[c.id])).map((c) => { const plan = plans.find((x) => x.id === c.id && x.c?.college); return (
            <div key={c.id} className="tile-wrap"><Link to={`/college/${c.id}`} style={{ ...styles.card, ...styles.plain, ...(plan ? { paddingRight: 52 } : {}) }} className="college-card">
              <div style={styles.iconBadge}><CourseIcon id={c.id} size={28} /></div>
              <div style={styles.cardText}><div style={styles.cardName}>{c.name}</div><div style={styles.cardCode}>{c.code}</div></div>
            </Link><EnrollBadge x={plan} /></div>); })}
        </div>
        <details style={{ marginTop: 18 }}><summary style={styles.later}>Coming later</summary><ul style={styles.laterList}>{COURSES.filter((c) => !COURSE_PAGES[c.id]).map((c) => <li key={c.id}>{c.name} <span style={{ color: GOLD_DEEP, fontWeight: 700 }}>{c.code}</span></li>)}</ul></details>
      </section>

      <h3 style={styles.sectionTitle}>Foundation review in the AP Hub</h3>
      <p style={styles.sectionNote}>The AP versions of the foundation sciences. Tap one to open it there.</p>
      <div style={{ ...styles.grid, gridTemplateColumns: "repeat(auto-fit, minmax(215px, 1fr))" }}>
        {FOUNDATION_COURSES.map((c) => (
          <Link key={c.id} to={c.apPath} style={{ ...styles.card, ...styles.apCard }} className="college-card">
            <div style={{ ...styles.iconBadge, background: "#FFF6D9" }}><CourseIcon id={c.id} size={28} /></div>
            <div style={styles.cardText}>
              <div style={styles.cardName}>{c.name}</div>
              <div style={styles.cardCode}>{c.code}</div>
              <div style={styles.apTag}>Opens {c.apName} →</div>
            </div>
          </Link>
        ))}
      </div>


      <style>{`
        .college-card { transition: transform 0.18s ease, box-shadow 0.18s ease; }
        .college-card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(0,40,85,0.14); }
      `}</style>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#FAFAF7", fontFamily: "'Nunito', 'Manrope', sans-serif", padding: "40px 24px", boxSizing: "border-box" },
  header: { textAlign: "center", margin: "0 0 32px" },
  title: { fontSize: 32, fontWeight: 800, color: NAVY, margin: 0 },
  titleBar: { width: 64, height: 4, borderRadius: 2, background: GOLD, margin: "12px auto 0" },
  subtitle: { color: "#767F73", marginTop: 14 },
  area: { maxWidth: 940, margin: "0 auto 26px", background: "white", borderRadius: 18, padding: "22px 24px 24px", boxShadow: "0 4px 14px rgba(0,40,85,0.08)", boxSizing: "border-box", textAlign: "left" },
  areaTitle: { margin: 0, fontFamily: "'Manrope', sans-serif", fontSize: 25, lineHeight: 1.25, fontWeight: 800, color: NAVY },
  areaText: { margin: "6px 0 0", fontSize: 16, lineHeight: 1.5, color: "#4D564E" },
  plain: { borderTop: "none", border: "1px solid #D5DEE9", boxShadow: "none" },
  later: { cursor: "pointer", fontSize: 16, fontWeight: 800, color: NAVY },
  laterList: { margin: "10px 0 0", paddingLeft: 22, fontSize: 16, lineHeight: 1.7, color: "#4D564E" },
  prepCard: { borderTop: "none", border: "1px solid #EBDDAF", boxShadow: "none", background: "#FFFDF6" },
  review: { display: "flex", flexWrap: "wrap", gap: "10px 20px", alignItems: "center", justifyContent: "space-between", margin: "18px 0 0", padding: "14px 18px", borderRadius: 14, background: NAVY, color: "white", textDecoration: "none", fontSize: 17 },
  reviewGo: { background: GOLD, color: "#1F1700", fontWeight: 800, borderRadius: 100, padding: "7px 20px" },
  codeRow: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 10px", marginTop: 5 },
  soonPill: { display: "inline-block", fontSize: 12.5, fontWeight: 800, color: GOLD_DEEP, background: "#FFF1C2", borderRadius: 100, padding: "2px 10px" },
  sectionTitle: { maxWidth: 940, margin: "0 auto 8px", fontSize: 18, fontWeight: 800, color: "#fff" },
  sectionNote: { maxWidth: 940, margin: "-6px auto 14px", fontSize: 15, color: "#D5DEE9" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, maxWidth: 940, margin: "0 auto 36px" },
  card: { background: "white", borderRadius: 18, padding: "18px 20px", boxShadow: "0 4px 14px rgba(0,40,85,0.08)", display: "flex", alignItems: "center", gap: 14, textDecoration: "none", borderTop: `4px solid ${NAVY}` },
  apCard: { borderTop: `4px solid ${GOLD}` },
  iconBadge: { width: 50, height: 50, borderRadius: 14, background: NAVY_PALE, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  cardText: { minWidth: 0 },
  cardName: { overflowWrap: "anywhere", fontSize: 16.5, fontWeight: 800, color: NAVY, lineHeight: 1.25 },
  cardCode: { fontSize: 12.5, fontWeight: 700, color: GOLD_DEEP, marginTop: 3, letterSpacing: "0.03em" },
  soon: { fontSize: 11.5, color: "#9AA096", marginTop: 5, fontWeight: 600 },
  apTag: { fontSize: 12, color: "#767F73", marginTop: 5, fontWeight: 600 },
  homeCard: { display: "flex", alignItems: "center", gap: 14, width: 320, maxWidth: "100%", margin: "30px auto 0", background: "white", borderRadius: 18, padding: "18px 22px", boxShadow: "0 4px 14px rgba(0,0,0,0.06)", textDecoration: "none" },
  homeCardIcon: { fontSize: 20, color: NAVY, flexShrink: 0 },
  homeCardTitle: { fontSize: 15, fontWeight: 800, color: "#2E332E" },
  homeCardSub: { fontSize: 12.5, color: "#9AA096", marginTop: 2 },
};
