// The parent page's zoomable sections: skills and belts (the calendar is components/PlanCalendar.jsx). Read-only, no links into the lessons.
import { useState } from "react";
import Belt from "./hubs/sat/math/Belt";
import LEVEL_CSS from "./hubs/sat/review/levelCss";
import { LEVELS, dayDate, today } from "./hubs/sat/review/schedule";
import { CAL_CSS, Pick } from "./components/PlanCalendar";

export { Calendar, Pick } from "./components/PlanCalendar";

export const VIEW_CSS = `${LEVEL_CSS}${CAL_CSS}
.pv-skills{list-style:none; margin:12px 0 0; padding:0; display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,235px),1fr)); gap:8px;} .pv-skills li{border:1.5px solid; border-radius:11px; padding:9px 12px; line-height:1.35; font-weight:800; font-size:15px;} .pv-skills small{display:block; font-weight:700; font-size:13.5px; margin-top:3px;} .pv-levels{display:flex; flex-wrap:wrap; gap:6px; list-style:none; margin:14px 0 0; padding:0;} .pv-levels li{border:1.5px solid; border-radius:9px; padding:4px 11px; font-weight:800; font-size:14.5px;}
.pv-belts{list-style:none; margin:14px 0 0; padding:0;} .pv-belts li{display:grid; grid-template-columns:92px minmax(0,1fr); gap:14px; align-items:center; padding:10px 0; border-top:1px solid #E9E6F2; line-height:1.4;} .pv-belts li:first-child{border:0;} .pv-belts b{display:block; color:#2A2350;} .pv-belts span{color:#5F5B73; font-size:15.5px;} .pv-belts .no svg{opacity:.4;}
.pv-act{display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:5px; list-style:none; margin:12px 0 0; padding:0;} .pv-act li{border:1.5px solid #E5E2F0; border-radius:9px; background:#F7F6FC; text-align:center; padding:5px 1px; font-size:12px; color:#5F5B73;} .pv-act b{display:block; font:800 16px/1.3 'Manrope',sans-serif;} .pv-act .did{background:#DDF1E2; border-color:#3E9A5C; color:#1D6237;}
.pv-units{flex:1 1 100%;} .pv-units summary,.pv-more summary{cursor:pointer; font-weight:800; color:#3D3470; padding:8px 0;} .pv-units ul{margin:0 0 4px !important; padding-left:12px !important; font-size:15.5px;}
.pv-trend{list-style:none; margin:12px 0 6px; padding:12px 16px; background:#F6F5FC; border-radius:12px;} .pv-trend li{display:flex; flex-wrap:wrap; gap:2px 14px; padding:4px 0;} .pv-trend i{font-style:normal; font-weight:800; color:#3D3470; margin-left:auto;}`;
const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const fmt = (d, o = { month: "short", day: "numeric" }) => dayDate(d).toLocaleDateString(undefined, o), date = (ms) => new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" });

export function Skills({ r }) {
  const [all, setAll] = useState(false), got = r.every.filter((x) => x.level), rest = r.every.filter((x) => !x.level);
  const Row = ({ x }) => <li className={`pl-l${x.level}`}>{x.name}{x.level > 0 && <span className="pl-bars" role="img" aria-label={LEVELS[x.level]}>{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= x.level ? "on" : ""} />)}</span>}
    <small>{x.level ? `Learned ${fmt(x.learned)}. Next review ${x.due <= today() ? "today" : fmt(x.due)} (${x.stage}).` : x.plan ? `Planned ${fmt(x.plan)}.` : "Not on the calendar yet."}{x.n > 0 && ` ${Math.round((x.ok / x.n) * 100)}% right on ${some(x.n, "question")}.`}{x.miss > 0 && ` Missed ${x.miss === 1 ? "once" : `${x.miss} times`}.`}</small></li>;
  return <section className="sm-card"><h3>Skills</h3><Pick label="Skills view" value={all} set={setAll} of={[[false, "Weak spots"], [true, "Every skill"]]} />
    {!all ? r.weak.length ? <><p className="pp-note" style={{ margin: "12px 0 0" }}>Missed lately. Each one is already scheduled to come back.</p><ul className="pp-list">{r.weak.slice(0, 8).map((w) => <li key={w.id}><b>{w.name}</b><span>{w.kind}, missed {w.miss === 1 ? "once" : `${w.miss} times`}</span></li>)}</ul></> : <p style={{ margin: "12px 0 0" }}>{got.length ? "None right now." : "Nothing to show until the first reviews are done."}</p>
      : <><ul className="pv-levels">{[5, 4, 3, 2, 1, 0].map((l) => <li key={l} className={`pl-l${l}`}>{r.every.filter((x) => x.level === l).length} {LEVELS[l].toLowerCase()}</li>)}</ul>
        <h4 style={{ margin: "20px 0 0", fontSize: 17 }}>Learned so far</h4>{got.length ? <ul className="pv-skills">{got.map((x) => <Row key={x.id} x={x} />)}</ul> : <p style={{ margin: "4px 0 0" }}>None yet.</p>}
        {rest.length > 0 && <><h4 style={{ margin: "22px 0 0", fontSize: 17 }}>Still to come, in order</h4><ul className="pv-skills">{rest.map((x) => <Row key={x.id} x={x} />)}</ul></>}</>}</section>;
}

export function Belts({ r }) {
  const [all, setAll] = useState(false), { belts, patches } = r.road, list = all ? patches : patches.slice(0, 3);
  return <section className="sm-card"><h3>Belts and patches</h3><Pick label="Belts view" value={all} set={setAll} of={[[false, "Latest"], [true, "Road to black belt"]]} />
    {all && <ul className="pv-belts">{belts.map((b) => <li key={b.name} className={b.has ? "" : "no"}><Belt name={b.name} stripes={0} width={88} label="" /><div><b>{b.name} belt{b.name === r.rank.name ? " (now)" : ""}</b><span>{!b.need ? "Where everyone starts" : b.has ? `${some(b.need, "patch", "patches")}, earned ${date(b.at)}` : `${some(b.need, "patch", "patches")}. ${b.togo} to go.`}</span></div></li>)}</ul>}
    {list.length ? <><p style={{ margin: "14px 0 0" }}><b>{all ? `All ${some(patches.length, "patch", "patches")}` : "Newest patches"}</b></p><ul className="pp-list" style={{ margin: 0 }}>{list.map((p) => <li key={p.id}><b>{p.name}</b><span>{date(p.at)}</span></li>)}</ul></> : <p style={{ margin: "12px 0 0" }}>No patches yet. Each one means a whole type of math question beaten at the 800 level, so the first ones take a while.</p>}</section>;
}
