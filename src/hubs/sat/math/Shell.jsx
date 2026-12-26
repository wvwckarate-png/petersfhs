import { Suspense, lazy, useMemo } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import CalcDock, { openDesmos } from "./CalcDock";
import HubTopBar from "../../../components/HubTopBar";
import { START, mustStart } from "../review/started";

const Rank = lazy(() => import("./Rank"));

export const CSS = `
.sm{overflow-x:clip; min-height:100vh; box-sizing:border-box; width:100%; background:#FAFAF7; padding:40px 24px 96px; font-family:'Nunito',sans-serif; color:#2B2A33; text-align:left; font-size:17px; line-height:1.6;}
.sm *{box-sizing:border-box;}
.sm main{max-width:1060px; margin:0 auto;} .sm main.narrow{max-width:820px;}
.sm h1,.sm h2,.sm h3{font-family:'Manrope',sans-serif; font-weight:800; color:#2A2350; line-height:1.25; margin:0;}
.sm main h2{font-size:27px;} .sm h3{font-size:19px;} .sm p{margin:0 0 12px;}
.sm-lead{font-size:17.5px; color:#4E4B5E; margin:6px 0 0 !important; max-width:68ch;}
.sm-card{background:#fff; border:1px solid #E5E2F0; border-radius:18px; padding:24px 26px; margin:0 0 18px;}
.sm-btn{font-family:'Nunito',sans-serif; font-weight:800; font-size:15.5px; line-height:1.3; border:0; border-radius:100px; padding:12px 22px; min-height:44px; background:#3D3470; color:#fff; cursor:pointer; text-decoration:none; display:inline-flex; align-items:center; justify-content:center; gap:8px; text-align:center;}
.sm-btn:hover{background:#2A2350;} .sm-btn:disabled{opacity:.5; cursor:default;}
.sm-btn.lite{background:#EFEDFA; color:#3D3470;} .sm-btn.lite:hover{background:#E0DCF5;}
.sm-btn.gold{background:#E8A33D; color:#2A1C00;} .sm-btn.gold:hover{background:#DB9226;}
.sm-row{display:flex; flex-wrap:wrap; gap:10px; align-items:center;}
.sm button:focus-visible,.sm a:focus-visible,.sm input:focus-visible,.sm summary:focus-visible{outline:3px solid #E8A33D; outline-offset:2px;}
.sm-m .katex{font-size:1.09em;}
.sm code{font-family:'IBM Plex Mono',monospace; font-size:15px; background:#F3F1FB; color:#2A2350; border:1px solid #DDD8F0; border-radius:8px; padding:5px 10px; display:inline-block; overflow-wrap:anywhere;}
.sm-fig{display:block; max-width:100%; height:auto; margin:6px 0 14px;}
.sm-tablewrap{overflow-x:auto; margin:4px 0 14px;} .sm-table{border-collapse:collapse; background:#fff;} .sm-table th,.sm-table td{border:1px solid #BFBAD6; padding:7px 16px; text-align:center;} .sm-table th{background:#F3F1FB; font-weight:800;}
.sm-table td:first-child{font-weight:700;}
.sm-hub{display:inline-block; font-weight:800; font-size:15px; color:#3D3470; text-decoration:none; margin:-12px 0 12px; padding:4px 0;} .sm-hub:hover{text-decoration:underline;}
.sm-top{display:flex; justify-content:space-between; align-items:center; gap:10px; min-height:36px; margin:-16px 0 12px;} .sm-top .sm-hub{margin:0;} .sm-top>:last-child{margin-left:auto;}
.sm-kick{font-size:14px; font-weight:800; color:#6A6590; margin:0 0 4px !important;}
@media (max-width:620px){ .sm{padding-left:14px; padding-right:14px;} .sm-card{padding:18px 16px;} .sm main h2{font-size:23px;} .sm .hub-bar-icon{display:none !important;} .sm .hub-bar-inner h1{font-size:15px !important;} }
`;
/** free: open even before the one-time walkthrough is done (the walkthrough, the calendar and the practice tests). */
export default function Shell({ title = "SAT Math", backTo = "/sat/math", backLabel = "← Math map", css = "", narrow, calc, belt = true, free, children }) {
  const { pathname } = useLocation(), wait = useMemo(() => !free && !!pathname && mustStart(), [free, pathname]); // checked when a page opens, never in the middle of a set
  if (wait) return <Navigate to={START} replace state={{ from: pathname }} />;
  return (
    <div className="sm">
      <style>{CSS + css}</style>
      <HubTopBar title={title} titleColor="#2A2350" tagColor="#6A6590" border="#E5E2F0" pillBg="#EFEDFA" pillColor="#3D3470" backTo={backTo} backLabel={backLabel} />
      <CalcDock start={calc} />
      {belt && <div className={narrow ? "rk-rail narrow" : "rk-rail"}><Suspense fallback={null}><Rank side /></Suspense></div>}
      <main className={narrow ? "narrow" : ""}>{belt ? <div className={backTo === "/sat" ? "sm-top solo" : "sm-top"}>{backTo !== "/sat" && <Link to="/sat" className="sm-hub">← SAT Hub and today's workout</Link>}<Suspense fallback={null}><Rank /></Suspense></div>
        : backTo !== "/sat" && <Link to="/sat" className="sm-hub">← SAT Hub and today's workout</Link>}{children}</main>
    </div>
  );
}
export { openDesmos };
