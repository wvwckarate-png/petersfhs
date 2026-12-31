// Shows a Reading and Writing passage: paragraphs, bullets, <<underline>>, *italic*, **bold**, and any table or chart.
import { Fragment } from "react";
import Fig from "../math/Fig";

export function Text({ children }) {
  return String(children).split(/(<<.*?>>|~~.*?~~|\*\*.*?\*\*|\*[^*]+\*|_{6})/g).map((t, i) => t.startsWith("<<") ? <u key={i} className="ps-u">{t.slice(2, -2)}</u> : t.startsWith("~~") ? <s key={i}>{t.slice(2, -2)}</s> : t.startsWith("**") ? <b key={i}>{t.slice(2, -2)}</b> : /^\*[^*]+\*$/.test(t) ? <em key={i}>{t.slice(1, -1)}</em>
    : t === "______" ? <span key={i}><span aria-hidden="true">______</span><span className="ps-sr">blank</span></span> : <Fragment key={i}>{t}</Fragment>);
}
export const PCSS = `.ps p{margin:0 0 13px; font-size:18px; line-height:1.7;} .ps ul{margin:0 0 14px; padding-left:24px;} .ps li{font-size:17.5px; line-height:1.6; margin:0 0 7px;} .ps-u{text-decoration-thickness:1.5px; text-underline-offset:4px;} .ps-sr{position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%);}`;
export default function Passage({ q }) {
  const out = []; let list = null;
  q.p.split("\n").forEach((l, i) => { if (l.startsWith("- ")) { if (!list) { list = []; out.push(<ul key={i}>{list}</ul>); } list.push(<li key={i}><Text>{l.slice(2)}</Text></li>); } else { list = null; out.push(<p key={i}><Text>{l}</Text></p>); } });
  return <div className="ps"><Fig fig={q.fig} />{out}</div>;
}
