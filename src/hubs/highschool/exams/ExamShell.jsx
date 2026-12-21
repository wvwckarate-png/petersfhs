import HubTopBar from "../../../components/HubTopBar";
import LanguageArtsIcon from "../LanguageArtsIcon";
import { openProfilePanel } from "../../../lib/profileSlot";
import { HS_DEEP, HS_PALE } from "../courses";

const CSS = `
  .hx{overflow-x:clip; min-height:100vh; box-sizing:border-box; width:100%; background:#FAF9F5; padding:40px 24px 96px; font-family:'Nunito',sans-serif; color:#2E332E; text-align:left;}
  .hx *{box-sizing:border-box;}
  .hx main{max-width:1060px; margin:0 auto;}
  .hx h2{font-family:'Manrope',sans-serif; font-weight:800; font-size:26px; line-height:1.25; color:${HS_DEEP}; margin:0 0 6px;}
  .hx-btn{font-family:'Nunito',sans-serif; font-weight:800; font-size:15.5px; line-height:1.3; border:0; border-radius:100px; padding:11px 22px; background:${HS_DEEP}; color:#fff; cursor:pointer; text-decoration:none; display:inline-block; text-align:center;}
  .hx-btn:hover{background:#1F6470;} .hx-btn:disabled{opacity:.55; cursor:default;}
  .hx-btn.lite{background:${HS_PALE}; color:${HS_DEEP};} .hx-btn.lite:hover{background:#CBE1E4;}
  .hx button:focus-visible,.hx a:focus-visible,.hx input:focus-visible,.hx textarea:focus-visible,.hx select:focus-visible + span{outline:3px solid #E9A04F; outline-offset:2px;}
  .hx-card{background:#fff; border:1px solid #E4E4DC; border-radius:18px; padding:26px 28px;}
  .hx-note{font-size:16px; line-height:1.55; margin:0 0 16px;}
  .hx-err{background:#FBEAE6; color:#7D2A17; border-radius:12px; padding:12px 16px; font-size:15.5px; margin:0 0 16px;}
  @media (max-width:560px){ .hx{padding-left:14px; padding-right:14px;} .hx .hub-bar-icon{display:none !important;} .hx .hub-bar-inner h1{font-size:15px !important; line-height:1.3;} }`;

export default function ExamShell({ course, backTo, backLabel, css = "", children }) {
  return (
    <div className="hx">
      <style>{CSS + css}</style>
      <HubTopBar title="Exams & Grade Book" tag={`${course.name} · Peters Family Homeschool`} icon={<LanguageArtsIcon size={24} />}
        titleColor={HS_DEEP} tagColor="#5F6B66" border="#ECEAE3" pillBg={HS_PALE} pillColor={HS_DEEP} backTo={backTo} backLabel={backLabel} />
      <main>{children}</main>
    </div>
  );
}

export function SignInCard() {
  return (
    <div className="hx-card">
      <h2>Sign in first</h2>
      <p className="hx-note">Exams and grades are saved under your name, so you need to be signed in to see them.</p>
      <button className="hx-btn" onClick={openProfilePanel}>Sign in</button>
    </div>
  );
}
export function LoadError({ error, retry }) {
  return (
    <div className="hx-card">
      <p className="hx-err" role="alert">{error.offline ? "You appear to be offline. Exams need an internet connection." : `This could not be loaded (${error.message}).`}</p>
      <button className="hx-btn" onClick={retry}>Try again</button>
    </div>
  );
}
