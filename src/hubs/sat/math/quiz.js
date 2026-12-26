// Styles and small helpers shared by every quiz in the SAT course.
import { gridOk } from "./lib";

export const QZ = `
.qz-bar{display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px 16px; margin:0 0 14px;} .qz-bar h2{font-size:21px !important;}
.qz-time{font-family:'IBM Plex Mono',monospace; font-weight:500; font-size:19px; color:#2A2350; background:#fff; border:1px solid #D9D5EA; border-radius:10px; padding:6px 13px; min-width:78px; text-align:center;} .qz-time.low{background:#FCE6DA; border-color:#EDB797; color:#8A3B12;}
.qz-tool{font:800 14.5px 'Nunito',sans-serif; background:#fff; color:#3D3470; border:1px solid #CFC9E8; border-radius:100px; padding:9px 15px; cursor:pointer;} .qz-tool:hover,.qz-tool[aria-expanded=true]{background:#EFEDFA;}
.qz-num{display:inline-grid; place-items:center; min-width:34px; height:34px; border-radius:8px; background:#2A2350; color:#fff; font-weight:800; margin:0 0 14px;}
.qz-stem{font-size:18.5px; margin:0 0 18px !important; line-height:1.65;}
.qz-ch{display:flex; align-items:center; gap:14px; width:100%; text-align:left; font:400 17.5px/1.5 'Nunito',sans-serif; color:#2B2A33; background:#fff; border:1.5px solid #CFCADF; border-radius:12px; padding:12px 15px; min-height:54px; margin:0 0 10px; cursor:pointer;} .qz-ch:hover:not(:disabled){border-color:#6F62B5;} .qz-ch:disabled{cursor:default; color:#2B2A33;}
.qz-ch i{flex-shrink:0; width:30px; height:30px; border:1.5px solid #8D87A8; border-radius:50%; display:grid; place-items:center; font-style:normal; font-weight:800; font-size:15px;} .qz-ch.on{border-color:#3D3470; background:#F3F1FB;} .qz-ch.on i{background:#3D3470; border-color:#3D3470; color:#fff;}
.qz-ch.good{border-color:#3E9A5C; background:#EAF6ED;} .qz-ch.good i{background:#2F7D49; border-color:#2F7D49; color:#fff;} .qz-ch.bad{border-color:#C8603A; background:#FDF0E9;} .qz-ch.bad i{background:#B3431B; border-color:#B3431B; color:#fff;}
.qz-grid{font:500 21px 'IBM Plex Mono',monospace; width:190px; padding:11px 14px; border:1.5px solid #8D87A8; border-radius:10px; color:#2A2350; background:#fff;} .qz-hint{font-size:15px; color:#5F5B73; margin:8px 0 0 !important;}
.qz-fb{border-radius:14px; padding:16px 19px; margin:16px 0 0;} .qz-fb.y{background:#EAF6ED;} .qz-fb.n{background:#FDF0E9;} .qz-fb h3{margin:0 0 8px; font-size:18px;} .qz-fb ol{margin:0; padding-left:22px;} .qz-fb li{margin:0 0 7px;}
.qz-nav{display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; margin:22px 0 0;}
.qz-times{list-style:none; margin:0; padding:0; display:grid; gap:7px;} .qz-times li{display:grid; grid-template-columns:24px 1fr 46px; gap:10px; align-items:center; font-weight:800; font-size:15px;} .qz-times i{display:block; height:15px; border-radius:8px; background:#EFEDF5; overflow:hidden;} .qz-times b{display:block; height:100%; border-radius:8px;} .qz-times .y{background:#3E9A5C;} .qz-times .n{background:#C8603A;}
.qz-dots{display:flex; flex-wrap:wrap; gap:6px; margin:0 0 16px;} .qz-dots button{width:34px; height:34px; border-radius:8px; border:1.5px dashed #A9A3C4; background:#fff; font:800 14px 'Nunito',sans-serif; color:#3D3470; cursor:pointer;} .qz-dots button.did{border-style:solid; background:#E0DCF5;} .qz-dots button.now{border:2.5px solid #2A2350;} .qz-dots button.y{background:#CFEBD7; border:1.5px solid #3E9A5C;} .qz-dots button.n{background:#F9D9C8; border:1.5px solid #C8603A;}
.qz-score{font-family:'Manrope',sans-serif; font-weight:800; font-size:40px; color:#2A2350; line-height:1.15;}
.qz-rev{padding:0;} .qz-rev summary{cursor:pointer; padding:15px 20px; display:flex; gap:12px; align-items:center; font-weight:700; list-style:none;} .qz-rev summary::-webkit-details-marker{display:none;} .qz-rev summary::after{content:"Show"; margin-left:auto; color:#3D3470; font-weight:800; font-size:15px;} .qz-rev[open] summary::after{content:"Hide";} .qz-rev .in{padding:0 20px 18px;} .qz-tag{flex-shrink:0; font-size:14px; font-weight:800; border-radius:100px; padding:3px 12px;}`;

export const isRight = (q, a) => (q.ch ? a === q.ans : a !== undefined && gridOk(a, q.grid));
export const answered = (a) => a !== undefined && a !== "";
