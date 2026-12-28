import { lazy } from "react";
import { Navigate, useParams } from "react-router-dom";
import HubTopBar from "../../components/HubTopBar";
import NotFoundPage from "../../NotFoundPage";
import LanguageArtsIcon from "./LanguageArtsIcon";
import { HS_COURSES, HS_COLOR, HS_DEEP, HS_PALE } from "./courses";

// Courses with content; the rest show "Coming soon".
const PAGES = { ela9: lazy(() => import("./ela9/Ela9Page")), "wv-history": lazy(() => import("./wvhistory/WvPage")) };

const PARTS = [
  ["Study guides", "The main ideas from each unit, explained clearly with examples."],
  ["Flashcards", "Terms and definitions to learn before each exam."],
  ["Practice questions", "Check what you know before the real exam."],
];

export default function HighSchoolCoursePage() {
  const { courseId, bookId, examId } = useParams();
  const course = HS_COURSES.find((c) => c.id === courseId);
  if (!course) return <NotFoundPage />;
  const Page = PAGES[course.id];
  if (Page) return <Page course={course} bookId={bookId} examId={examId} />;
  if (bookId) return <Navigate to={`/high-school/${course.id}`} replace />;
  return (
    <div style={{ minHeight: "100vh", boxSizing: "border-box", width: "100%", background: "#FAF9F5", padding: "40px 24px 80px", fontFamily: "'Nunito',sans-serif", color: "#2E332E", textAlign: "left" }}>
      {/* The long title needs the icon's space on phones. */}
      <style>{"@media (max-width:560px){ .hub-bar-icon{ display:none !important; } .hub-bar-inner h1{ font-size:15px !important; line-height:1.3; } }"}</style>
      <HubTopBar title={course.name} tag="High School · Peters Family Homeschool" icon={<LanguageArtsIcon size={24} />}
        titleColor={HS_DEEP} tagColor="#5F6B66" border="#ECEAE3" pillBg={HS_PALE} pillColor={HS_DEEP} />
      <main style={{ maxWidth: 860, margin: "0 auto" }}>
        <div style={{ background: "#fff", border: "1px solid #ECEAE3", borderTop: `5px solid ${HS_COLOR}`, borderRadius: 20, padding: "28px 28px 30px" }}>
          <span style={{ display: "inline-block", background: HS_PALE, color: HS_DEEP, fontWeight: 800, fontSize: 13, borderRadius: 100, padding: "4px 14px" }}>Coming soon</span>
          <h2 style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 26, lineHeight: 1.25, color: HS_DEEP, margin: "14px 0 8px" }}>Get ready for your exams here</h2>
          <p style={{ fontSize: 16.5, lineHeight: 1.6, margin: 0 }}>Units will appear on this page as they are finished. Each one will match what your course covers.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14, marginTop: 22 }}>
            {PARTS.map(([title, text]) => (
              <div key={title} style={{ background: HS_PALE, borderRadius: 14, padding: "16px 18px" }}>
                <div style={{ fontWeight: 800, fontSize: 16.5, color: HS_DEEP }}>{title}</div>
                <div style={{ fontSize: 15, lineHeight: 1.5, marginTop: 4 }}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
