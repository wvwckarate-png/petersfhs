// /high-school: the list of High School courses.
import { Link } from "react-router-dom";
import HubTopBar from "../../components/HubTopBar";
import LanguageArtsIcon from "./LanguageArtsIcon";
import Crest from "./wvhistory/Crest";
import { useCourses } from "../../lib/enroll";
import EnrollBadge from "../../components/EnrollBadge";
import { HS_COURSES, HS_DEEP, HS_PALE } from "./courses";

export default function HighSchoolIndex() {
  const plans = useCourses();
  return <div style={{ minHeight: "100vh", boxSizing: "border-box", width: "100%", background: "#FAF9F5", padding: "40px 24px 80px", fontFamily: "'Nunito',sans-serif", color: "#2E332E", textAlign: "left" }}>
    <style>{`.hsi{max-width:1000px; margin:0 auto; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr)); gap:18px;} .hsi-card{position:relative; display:grid;} .hsi .enr{position:absolute; left:142px; bottom:24px;} .hsi-card>a:first-child{display:flex; gap:22px; align-items:center; background:#fff; border:1.5px solid #DDE7E8; border-radius:20px; padding:26px 28px; text-decoration:none; color:inherit; transition:transform .15s,box-shadow .15s;} .hsi-card>a:first-child:hover{transform:translateY(-3px); box-shadow:0 12px 26px rgba(21,70,80,.14);} .hsi-card>a:first-child:focus-visible{outline:3px solid #D9822B; outline-offset:3px;} .hsi h2{margin:0 0 5px; font:800 23px/1.25 'Manrope',sans-serif; color:${HS_DEEP};} .hsi p{margin:0; font-size:16.5px; line-height:1.5;} .hsi i{flex:none; width:96px; display:grid; place-items:center;} @media (max-width:560px){ .hsi a{padding:20px 18px; gap:14px;} .hsi i{width:72px;} .hsi i svg{max-width:100%; height:auto;} .hsi i span{padding:12px !important;} } @media (prefers-reduced-motion:reduce){ .hsi a{transition:none;} }`}</style>
    <HubTopBar title="High School" titleColor={HS_DEEP} tagColor="#5F6B66" border="#ECEAE3" pillBg={HS_PALE} pillColor={HS_DEEP} />
    <main className="hsi">{HS_COURSES.map((c) => { const plan = plans.find((x) => x.id === c.id); return <div key={c.id} className="hsi-card"><Link to={`/high-school/${c.id}`} style={plan ? { paddingBottom: 78 } : undefined}><i>{c.id === "wv-history" ? <Crest size={92} label="" stars={Array(13).fill(true)} /> : <span style={{ background: HS_PALE, borderRadius: 22, padding: 18, display: "block" }}><LanguageArtsIcon size={56} /></span>}</i><div><h2>{c.name}</h2><p>{c.about}</p></div></Link><EnrollBadge x={plan} className="hsi-enroll" /></div>; })}</main></div>;
}
