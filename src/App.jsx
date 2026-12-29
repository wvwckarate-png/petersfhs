import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { noteVisit } from "./lib/progress";
import HomePage from "./HomePage";
import NotFoundPage from "./NotFoundPage";
import ErrorBoundary from "./ErrorBoundary";
const DemoPage = lazy(() => import("./DemoPage"));
const ApHubPage = lazy(() => import("./hubs/ap/ApHubPage"));
const Physics2Page = lazy(() => import("./hubs/physics2/Physics2Page"));
const BiologyPage = lazy(() => import("./hubs/biology/BiologyPage"));
const ChemistryPage = lazy(() => import("./hubs/chemistry/ChemistryPage"));
const Physics1Page = lazy(() => import("./hubs/physics1/Physics1Page"));
const GovernmentPage = lazy(() => import("./hubs/government/GovernmentPage"));
const EnvSciencePage = lazy(() => import("./hubs/apes/EnvSciencePage"));
const UsHistoryPage = lazy(() => import("./hubs/apush/USHistoryPage"));
const EnglishLangPage = lazy(() => import("./hubs/englang/EnglishLangPage"));
const EngLitPage = lazy(() => import("./hubs/aplit/EngLitPage"));
const CollegeHubPage = lazy(() => import("./hubs/college/CollegeHubPage"));
const PrepPage = lazy(() => import("./hubs/college/prep/PrepPage"));
const CollegeCoursePage = lazy(() => import("./hubs/college/CollegeCoursePage"));
const HighSchoolIndex = lazy(() => import("./hubs/highschool/HighSchoolIndex"));
const HighSchoolCoursePage = lazy(() => import("./hubs/highschool/HighSchoolCoursePage"));
const JiuJitsuPage = lazy(() => import("./hubs/jiujitsu/JiuJitsuPage"));
const RecipesPage = lazy(() => import("./hubs/recipes/RecipesPage"));
const ParentPage = lazy(() => import("./ParentPage"));
const WallPage = lazy(() => import("./wall/WallPage"));
const SatHubPage = lazy(() => import("./hubs/sat/SatHubPage"));
const StartPage = lazy(() => import("./hubs/sat/review/StartPage"));
const PlanPage = lazy(() => import("./hubs/sat/review/PlanPage"));
const TodayPage = lazy(() => import("./hubs/sat/review/TodayPage"));
const MathPage = lazy(() => import("./hubs/sat/math/MathPage"));
const PlaybookPage = lazy(() => import("./hubs/sat/PlaybookPage"));
const RwPage = lazy(() => import("./hubs/sat/rw/RwPage"));
const TestsPage = lazy(() => import("./hubs/sat/tests/TestsPage"));
const VocabPage = lazy(() => import("./hubs/sat/vocab/VocabPage"));
const QuestionBankPage = lazy(() => import("./hubs/sat/vocab/QuestionBankPage"));

import FloatingTimer from "./components/FloatingTimer";
import VersionBadge from "./components/VersionBadge";
import ProfileChip from "./components/ProfileChip";

// Remembers which study page was opened when, so the home page can offer "pick up where you left off".
function RecentTracker() {
  const { pathname } = useLocation();
  useEffect(() => { noteVisit(pathname); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <RecentTracker />
      <ErrorBoundary>
      <Suspense fallback={<div style={{ margin: "auto", padding: 24, fontFamily: "sans-serif", color: "#767F73" }}>Loading…</div>}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/parent" element={<ParentPage />} />
        <Route path="/wall" element={<WallPage />} />
        <Route path="/ap" element={<ApHubPage />} />
        <Route path="/ap/physics2" element={<Physics2Page />} />
        <Route path="/ap/biology" element={<BiologyPage />} />
        <Route path="/ap/chemistry" element={<ChemistryPage />} />
        <Route path="/ap/physics1" element={<Physics1Page />} />
        <Route path="/ap/government" element={<GovernmentPage />} />
        <Route path="/ap/environmental" element={<EnvSciencePage />} />
        <Route path="/ap/ushistory" element={<UsHistoryPage />} />
        <Route path="/ap/englang" element={<EnglishLangPage />} />
        <Route path="/ap/englit" element={<EngLitPage />} />
        <Route path="/college" element={<CollegeHubPage />} />
        <Route path="/college/:courseId" element={<CollegeCoursePage />} />
        <Route path="/college/:courseId/:part" element={<PrepPage />} />
        <Route path="/college/:courseId/:part/:sub" element={<PrepPage />} />
        <Route path="/high-school" element={<HighSchoolIndex />} />
        <Route path="/high-school/:courseId" element={<HighSchoolCoursePage />} />
        <Route path="/high-school/:courseId/:bookId" element={<HighSchoolCoursePage />} />
        <Route path="/high-school/:courseId/:bookId/exam/:examId" element={<HighSchoolCoursePage />} />
        <Route path="/jiujitsu" element={<JiuJitsuPage />} />
        <Route path="/recipes" element={<RecipesPage />} />
        <Route path="/recipes/:slug" element={<RecipesPage />} />
        <Route path="/sat" element={<SatHubPage />} />
        <Route path="/sat/start" element={<StartPage />} />
        <Route path="/sat/plan" element={<PlanPage />} />
        <Route path="/sat/today" element={<TodayPage />} />
        <Route path="/sat/today/:part" element={<TodayPage />} />
        <Route path="/sat/math" element={<MathPage />} />
        <Route path="/sat/math/:a" element={<MathPage />} />
        <Route path="/sat/math/:a/:b" element={<MathPage />} />
        <Route path="/sat/playbook" element={<PlaybookPage />} />
        <Route path="/sat/reading" element={<RwPage />} />
        <Route path="/sat/reading/:a" element={<RwPage />} />
        <Route path="/sat/reading/:a/:b" element={<RwPage />} />
        <Route path="/sat/tests" element={<TestsPage />} />
        <Route path="/sat/tests/:id" element={<TestsPage />} />
        <Route path="/sat/tests/:id/:attempt" element={<TestsPage />} />
        <Route path="/sat/vocab" element={<VocabPage />} />
        <Route path="/sat/vocab-questions" element={<QuestionBankPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </Suspense>
      </ErrorBoundary>
      <VersionBadge />
      <ProfileChip />
      <FloatingTimer />
    </BrowserRouter>
  );
}