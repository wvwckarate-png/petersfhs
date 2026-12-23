export const C = {
  bg: "#0F1216", panel: "#171B21", panel2: "#20262E", line: "#2B323C",
  text: "#ECE6D8", muted: "#AEB6C0", red: "#D8472E", redDeep: "#A9341F",
  white: "#F4F1EA", blue: "#2E6BC6", blueLight: "#7FB0F0", purple: "#7A3FB8", purpleLight: "#B58CE8",
  brown: "#7B4A2A", brownLight: "#C28E64", black: "#050607",
};
// The belt colors, in order: used for tiers, resistance levels, and progress.
export const BELT_BG = [C.white, C.blue, C.purple, C.brown, C.black];
export const BELT_FG = ["#15181C", "#fff", "#fff", "#fff", "#fff"];
export const BELT_TEXT = [C.white, C.blueLight, C.purpleLight, C.brownLight, C.white];

export const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap');
.jj{ background:${C.bg}; color:${C.text}; min-height:100vh; font-family:'Nunito',sans-serif; font-size:16px; line-height:1.55; }
.jj *{ box-sizing:border-box; }
.jj h1,.jj h2,.jj h3,.jj .display{ font-weight:800; font-family:'Manrope',sans-serif; letter-spacing:0; margin:0; }
.jj a{ color:inherit; text-decoration:none; }
.jj button{ font-family:inherit; cursor:pointer; }
.jj main button, .jj-hero button{ color:inherit; }
.jj-nav-edit{ margin-left:6px; padding:6px 10px; border-radius:8px; font-weight:700; font-size:12.5px; white-space:nowrap; cursor:pointer; background:transparent; color:${C.muted}; border:1px dashed ${C.line}; font-family:inherit; }
.jj-nav-edit:hover, .jj-nav-edit.on{ color:${C.text}; border-color:${C.red}; }
.jj-edit-row{ display:flex; align-items:center; gap:8px; padding:8px 10px 8px 14px; border:1px solid ${C.line}; border-radius:12px; background:${C.panel2}; }

.jj-edit-row .jj-btn{ min-height:38px; padding:6px 13px; }
.jj-edit-row .jj-btn:disabled{ opacity:.35; cursor:default; }
.jj-edit-note{ margin-left:10px; font-size:11.5px; font-weight:700; color:${C.muted}; }
.jj-wrap{ max-width:1140px; margin:0 auto; padding:34px 20px 84px; }
.jj-card{ background:${C.panel}; border:1px solid ${C.line}; border-radius:14px; padding:20px 22px; }
a.jj-card{ transition:border-color .15s, background .15s; } a.jj-card:hover{ border-color:#5A6573; background:#1B2027; }
.jj .jj-h2{ font-size:24px; line-height:1.2; margin-bottom:10px; }
.jj-timer{ padding:14px 20px; }
.jj-timer-grid{ display:grid; grid-template-columns:minmax(240px,330px) 1fr; gap:28px; align-items:center; text-align:center; }
@media (max-width:760px){ .jj-timer-grid{ grid-template-columns:1fr; gap:12px; } }
.jj-timer-full{ position:fixed; inset:0; z-index:100; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:clamp(6px,1.4vh,16px); padding:16px; text-align:center; overflow-y:auto; color:${C.text}; }
.jj-full-exit{ position:absolute; top:14px; right:14px; opacity:.7; }
.jj-full-exit:hover{ opacity:1; }
.jj-full-settings{ max-width:760px; width:100%; background:rgba(23,27,33,.9); border:1px solid ${C.line}; border-radius:16px; padding:8px 18px 14px; }
.jj-eyebrow{ color:${C.muted}; font-weight:700; font-size:14.5px; }
.jj-muted{ color:${C.muted}; }
.jj-grid{ display:grid; gap:14px; }
.jj-chip{ display:inline-flex; align-items:center; gap:8px; padding:8px 13px; min-height:40px; border-radius:10px; border:1px solid ${C.line}; background:${C.panel2}; font-weight:700; font-size:14.5px; }
.jj-chip:hover{ border-color:#5A6573; }
.jj-btn{ display:inline-flex; align-items:center; justify-content:center; gap:7px; background:${C.red}; border:1px solid ${C.red}; color:#fff; border-radius:10px; padding:9px 17px; min-height:42px; font-weight:800; font-size:15px; line-height:1.2; }
.jj-btn:hover{ background:#C23D26; border-color:#C23D26; }
.jj-btn.ghost{ background:transparent; border-color:#46505C; color:${C.text}; }
.jj-btn.ghost:hover{ border-color:${C.text}; background:rgba(255,255,255,.05); }
.jj-list{ margin:6px 0 0; padding-left:20px; }
.jj-list li{ margin:5px 0; }
.jj-tag{ display:inline-block; font-size:13px; font-weight:800; padding:2px 9px; border-radius:6px; background:${C.panel2}; color:${C.muted}; }
.jj-tag.top{ background:rgba(216,71,46,.16); color:#ff8f7a; }
.jj-tag.bottom{ background:rgba(76,134,216,.18); color:#8db8f0; }
.jj-tag.sub{ background:rgba(139,82,207,.2); color:#c9a6f2; }
.jj-tag.neutral{ background:rgba(244,241,234,.14); color:${C.white}; }
.jj-poshead{ display:grid; grid-template-columns:1fr 340px; gap:26px; align-items:center; padding:6px 0 18px; }
.jj-split{ display:grid; grid-template-columns:1fr 1fr; gap:14px; }
@media (max-width:720px){ .jj-poshead{ grid-template-columns:1fr; } .jj-split{ grid-template-columns:1fr; } }
.jj-sec summary{ cursor:pointer; list-style:none; font-family:'Manrope',sans-serif; font-size:19px; font-weight:700; padding:2px 0; }
.jj-sec summary::-webkit-details-marker{ display:none; }
.jj-sec summary::after{ content:"+"; float:right; color:${C.red}; }
.jj-sec[open] > summary::after{ content:"–"; }
.jj-sec{ margin-top:12px; }
.jj-sec summary{ display:flex; align-items:baseline; gap:10px; flex-wrap:wrap; padding-right:28px; position:relative; }
.jj-sec summary::after{ position:absolute; right:0; top:0; float:none; }
.jj-sec-hint{ font-family:'Nunito',sans-serif; font-weight:600; font-size:13.5px; color:${C.muted}; }
.jj-sec-body{ margin-top:10px; line-height:1.65; }
.jj-sec-body p{ margin:10px 0; }
.jj-sec.nested{ background:${C.panel2}; padding:12px 16px; }
.jj-sec.nested summary{ font-size:17px; }
.jj .jj-h3{ font-size:17px; margin:18px 0 4px; color:${C.blueLight}; }
.jj-people{ display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:14px; margin:14px 0; }
.jj-person{ margin:0; background:${C.panel}; border:1px solid ${C.line}; border-radius:14px; overflow:hidden; }
.jj-person img{ display:block; width:100%; aspect-ratio:4/5; object-fit:cover; object-position:50% 20%; background:#000; }
.jj-person figcaption{ padding:10px 12px 12px; font-size:14px; line-height:1.4; }
.jj-credit{ display:block; margin-top:6px; font-size:11.5px; color:${C.muted}; text-decoration:underline !important; text-underline-offset:2px; }
.jj-timeline{ margin:0; }
.jj-timeline > div{ display:grid; grid-template-columns:84px 1fr; gap:12px; padding:6px 0; border-top:1px solid ${C.line}; }
.jj-timeline > div:first-child{ border-top:0; }
.jj-timeline dt{ font-family:'Manrope',sans-serif; font-weight:800; color:${C.red}; }
.jj-timeline dd{ margin:0; }
.jj-gloss{ margin:12px 0 0; columns:300px; column-gap:28px; font-size:14px; line-height:1.4; }
.jj-gloss > div{ break-inside:avoid; padding:5px 0; border-bottom:1px solid ${C.line}; }
.jj-gloss dt{ display:inline; font-weight:800; }
.jj-gloss dt::after{ content:" – "; font-weight:400; color:${C.muted}; }
.jj-gloss dd{ display:inline; margin:0; color:${C.muted}; }
.jj-opt{ display:block; width:100%; text-align:left; padding:12px 14px; margin:8px 0; border-radius:10px; border:1px solid ${C.line}; background:${C.panel2}; font-size:15.5px; }
.jj-opt:hover{ border-color:${C.red}; }
.jj-opt.right{ border-color:${C.blueLight}; background:rgba(46,107,198,.2); }
.jj-opt.wrong{ border-color:${C.red}; background:rgba(216,71,46,.14); }
.jj input[type=range]{ accent-color:${C.red}; }
.jj-search{ width:100%; max-width:520px; background:${C.panel2}; border:1px solid ${C.line}; color:${C.text}; border-radius:10px; padding:10px 14px; font-family:inherit; font-size:16px; }
.jj :focus-visible{ outline:2px solid ${C.blueLight}; outline-offset:2px; border-radius:6px; }
.jj-skip{ position:absolute; left:-999px; top:8px; background:${C.red}; color:#fff; padding:8px 14px; border-radius:8px; font-weight:800; z-index:50; }
.jj-skip:focus{ left:8px; }
.jj select, .jj input[type=number]{ background:${C.panel2}; border:1px solid ${C.line}; color:${C.text}; border-radius:8px; padding:8px 10px; font-family:inherit; font-size:15px; }
.jj-top{ position:sticky; top:0; z-index:21; background:#0B0D10; }
.jj-top-in{ max-width:1140px; margin:0 auto; padding:12px 20px; display:flex; align-items:center; gap:18px; }
.jj-brand{ display:flex; align-items:center; gap:12px; margin-right:auto; font-family:'Manrope',sans-serif; font-weight:800; font-size:23px; letter-spacing:-.01em; white-space:nowrap; }
.jj-logos{ display:flex; align-items:center; gap:14px; flex-shrink:0; }
.jj-bar{ position:sticky; top:66px; z-index:20; background:rgba(11,13,16,.96); border-bottom:1px solid ${C.line}; }
.jj-bar-in{ max-width:1140px; margin:0 auto; padding:0 20px; display:flex; align-items:stretch; }
.jj-nav{ display:flex; gap:2px; overflow-x:auto; flex:1; min-width:0; margin-left:-12px; scrollbar-width:none; }
.jj-nav::-webkit-scrollbar{ display:none; }
.jj-nav a{ display:flex; align-items:center; padding:0 13px; min-height:46px; font-weight:700; font-size:15px; color:${C.muted}; white-space:nowrap; box-shadow:inset 0 0 0 transparent; }
.jj-nav a:hover{ color:#fff; }
.jj-nav a.on{ color:#fff; box-shadow:inset 0 -3px 0 ${C.red}; }
.jj-nav-edit{ display:flex; align-items:center; gap:7px; margin-left:8px; padding:0 0 0 12px; border:0; background:transparent; color:${C.muted}; font-weight:700; font-size:14px; white-space:nowrap; }
.jj-nav-edit:hover, .jj-nav-edit.on{ color:#fff; }
.jj h1{ font-size:clamp(32px,4.4vw,44px); line-height:1.08; letter-spacing:-.02em; }
.jj-head{ margin-bottom:22px; } .jj-head p{ margin:10px 0 0; max-width:680px; color:${C.muted}; font-size:17px; }
.jj-hero{ position:relative; overflow:hidden; min-height:clamp(330px,27vw,470px); background:#0B0D10; }
.jj-hero .ridges{ position:absolute; inset:0; width:100%; height:100%; }
.jj-moon{ position:absolute; right:max(4%,calc(50% - 540px)); top:9%; width:clamp(250px,25vw,390px); }
.jj-hero-in{ position:relative; max-width:1140px; margin:0 auto; padding:clamp(34px,4.4vw,64px) 20px 0; }
.jj-hero h1{ font-size:clamp(38px,5.4vw,62px); line-height:1.02; max-width:9.500em; color:#fff; }
.jj-hero p{ max-width:460px; margin:14px 0 20px; font-size:18px; line-height:1.45; color:#D9D6CD; }
.jj-acts{ display:flex; flex-wrap:wrap; gap:10px; }
.jj-hero .jj-btn.ghost{ background:rgba(11,13,16,.55); border-color:rgba(255,255,255,.35); color:#fff; }
.jj-map{ display:grid; grid-template-columns:330px minmax(0,1fr); gap:20px 44px; align-items:center; margin-top:24px; }
.jj-steps{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:6px; margin-bottom:18px; }
.jj-step{ display:flex; align-items:center; gap:10px; width:100%; text-align:left; padding:9px 12px; min-height:46px; border-radius:10px; border:1px solid transparent; background:transparent; font-weight:700; font-size:15px; line-height:1.2; }
.jj-steps{ grid-template-columns:repeat(auto-fill,minmax(205px,1fr)); }
.jj-step:hover{ background:rgba(255,255,255,.05); }
.jj-step[aria-pressed=true]{ background:${C.panel2}; border-color:#46505C; color:#fff; }
.jj-dot{ width:16px; height:16px; border-radius:50%; flex-shrink:0; box-shadow:0 0 0 1.500px #AEB6C0; }
.jj-panel{ background:${C.panel}; border-radius:14px; padding:20px 22px; min-height:206px; }
.jj-four{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:26px; margin:18px 0 0; }
.jj-four strong{ display:block; font-family:'Manrope',sans-serif; font-size:17px; line-height:1.3; margin-bottom:5px; }
.jj-band{ margin-top:52px; }
.jj-two{ display:grid; grid-template-columns:1fr 1fr; gap:14px; align-items:stretch; }
.jj-two > .wide{ grid-column:1/-1; } .jj-two .jj-sec{ margin-top:0; }
.jj-moves{ display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:14px 34px; }
.jj-moves strong{ display:block; font-size:16.500px; }
.jj-sys{ display:grid; grid-template-columns:minmax(240px,320px) minmax(0,1fr); gap:32px; align-items:center; }
.jj-seg{ display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
.jj-seg button{ display:flex; align-items:center; gap:8px; min-height:42px; padding:7px 13px; border-radius:10px; border:1px solid ${C.line}; background:transparent; font-weight:700; font-size:14.500px; color:${C.muted}; }
.jj-seg button:hover{ border-color:#5A6573; color:#fff; }
.jj-seg button[aria-pressed=true]{ background:${C.text}; border-color:${C.text}; color:#14171B; }
.version-badge{ background:transparent !important; border-color:transparent !important; color:#7C8794 !important; }
@media (max-width:900px){ .jj-map{ grid-template-columns:1fr; } .jj-four{ grid-template-columns:1fr 1fr; } }
@media (max-width:760px){ .jj-sys, .jj-two{ grid-template-columns:minmax(0,1fr); } .jj-two .jj-split{ grid-template-columns:1fr; } }
@media (max-width:640px){
  .jj-top-in{ padding:10px 16px; gap:10px; } .jj-brand{ font-size:18px; gap:8px; } .jj-brand svg{ width:32px; height:32px; } .jj-logos, .jj-logos a{ gap:7px !important; } .jj-logos img{ height:22px !important; }
  .jj-bar-in{ padding:0 16px; } .jj-nav-edit span{ display:none; } .jj-wrap{ padding:26px 16px 84px; } .jj-card, .jj-panel{ padding:17px 16px; }
  .jj-steps{ grid-template-columns:1fr 1fr; } .jj-step{ font-size:14px; padding:8px; gap:8px; } .jj-four{ gap:20px; }
  .jj-bar{ top:53px; } .jj-moon{ width:200px; top:auto; bottom:22px; right:20px; } .jj-hero{ min-height:470px; background:#0E1218; } .jj-hero .ridges{ inset:auto 0 0 -187px; width:calc(100% + 187px); height:240px; } .jj-hero-in{ padding:30px 16px 0; } .jj-hero p{ font-size:16.500px; }
}
`;
