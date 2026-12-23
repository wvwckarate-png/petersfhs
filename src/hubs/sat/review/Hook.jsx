// The tutor's opening line on a lesson, with the one thing to remember.
import Rich from "../math/Rich";
import { COACH } from "./coach";

const css = `.hk{border-left:6px solid #E8A33D; background:#fff; border-radius:0 16px 16px 0; padding:16px 22px; margin:0 0 16px; box-shadow:0 2px 12px rgba(42,35,80,.07);} .hk p{margin:0; font-size:18.5px; line-height:1.6; color:#2A2350;} .hk .st{margin-top:10px; font-size:17px;} .hk .st>span{font:800 13.5px 'Nunito',sans-serif; background:#2A2350; color:#fff; border-radius:100px; padding:3px 11px; margin-right:9px; white-space:nowrap;}`;
export default function Hook({ id }) {
  const c = COACH[id]; if (!c) return null;
  return <div className="hk"><style>{css}</style><p><Rich>{c.hook}</Rich></p><p className="st"><span>{c.stick ? "Make it stick" : "Use it when you see"}</span><b><Rich>{c.stick || c.cue}</Rich></b></p></div>;
}
