// The parent page's zoomable sections: the calendar (one week or the whole plan), skills, and belts. Read-only, no links into the lessons.
import { Fragment, useState } from "react";
import Belt from "./hubs/sat/math/Belt";
import LEVEL_CSS from "./hubs/sat/review/levelCss";
import { LEVELS } from "./hubs/sat/review/plan";
import { skill } from "./hubs/sat/review/path";
import { dayDate, today } from "./hubs/sat/review/schedule";
import { monday } from "./lib/parent";

export const VIEW_CSS = `${LEVEL_CSS}
.pv-pick{display:inline-flex; flex-wrap:wrap; gap:4px; background:#EFEDFA; border-radius:14px; padding:4px; margin:12px 0 0;} .pv-pick button{font:800 15.5px/1.2 'Nunito',sans-serif; color:#3D3470; background:none; border:0; border-radius:11px; padding:10px 18px; min-height:44px; cursor:pointer;} .pv-pick button[aria-pressed=true]{background:#3D3470; color:#fff;}
.pv-nav{display:flex; align-items:center; justify-content:space-between; gap:10px; margin:16px 0 0;} .pv-nav b{font:800 17px/1.3 'Manrope',sans-serif; color:#2A2350; text-align:center;} .pv-nav button{font:800 20px 'Nunito',sans-serif; width:46px; height:46px; border-radius:12px; border:1.5px solid #CFC9E6; background:#fff; color:#3D3470; cursor:pointer;} .pv-nav button:disabled{opacity:.35; cursor:default;}
.pv-day{display:grid; grid-template-columns:104px minmax(0,1fr); gap:4px 16px; padding:13px 14px; border:1.5px solid #E5E2F0; border-radius:13px; margin:8px 0 0; line-height:1.45;} .pv-day h4{margin:0; font:800 15.5px/1.35 'Manrope',sans-serif; color:#2A2350;} .pv-day h4 small{display:block; font:700 14px 'Nunito',sans-serif; color:#5F5B73;} .pv-day p{margin:0; color:#4E4B5E; font-size:16px;} .pv-day p+p,.pv-day p+.pv-chips,.pv-chips+p{margin-top:6px;} .pv-day.did{background:#EFF8F1; border-color:#9FD1AE;} .pv-day.missed{background:#FDF0E9; border-color:#EDB797;} .pv-day.now{border:2.5px solid #E8A33D;} .pv-day.test{background:#3D3470;} .pv-day.test h4,.pv-day.test h4 small,.pv-day.test p{color:#fff;}
.pv-cols{display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:7px; margin:12px 0 0;} .pv-cols .pv-day{display:block; margin:0; padding:10px 8px 12px;} .pv-cols .pv-day h4{margin:0 0 8px;} .pv-cols .pv-day h4 small{font-size:13px;} .pv-cols .pv-day p{font-size:14px; line-height:1.4;} .pv-cols .pv-chip{display:block; width:100%; box-sizing:border-box; padding:5px 7px; font-size:13.5px; line-height:1.3; overflow-wrap:anywhere;} .pv-cols summary{cursor:pointer; font-weight:800; font-size:14px; color:#3D3470; padding:6px 0;} .pv-strip{display:none;}
.pv-chips{display:flex; flex-wrap:wrap; gap:6px;} .pv-chip{border:1.5px solid; border-radius:9px; padding:4px 10px; font-weight:700; font-size:14.5px; line-height:1.4;}
.pv-grid{display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:5px; margin:14px 0 0;} .pv-grid>span{font-weight:800; font-size:13px; text-align:center; color:#5F5B73;} .pv-cell{font:700 12px/1.25 'Nunito',sans-serif; min-height:56px; padding:5px 1px; border:1.5px solid #E5E2F0; border-radius:9px; background:#fff; color:#4E4B5E; cursor:pointer; min-width:0;} .pv-cell b{display:block; font:800 14.5px/1.35 'Manrope',sans-serif; color:#2A2350; white-space:nowrap;} .pv-cell.did{background:#DDF1E2; border-color:#3E9A5C; color:#1D6237;} .pv-cell.missed{background:#FCE6DA; border-color:#D9704A; color:#7A2F0C;} .pv-cell.off,.pv-cell.rest{background:#F7F6FC;} .pv-cell.ahead{border-color:#BDB5E3;} .pv-cell.now{border:3px solid #E8A33D;} .pv-cell.test{background:#3D3470; border-color:#3D3470; color:#fff;} .pv-cell.test b{color:#fff;} .pv-cell[aria-expanded=true]{outline:3px solid #6C5CC4; outline-offset:1px;} .pv-open{grid-column:1/-1;} .pv-open .pv-day{margin:2px 0 6px;}
.pv-key{display:flex; flex-wrap:wrap; gap:6px 16px; list-style:none; margin:12px 0 0; padding:0; font-size:14.5px; color:#4E4B5E;} .pv-key i{display:inline-block; width:15px; height:15px; border-radius:4px; border:1.5px solid; margin-right:6px; vertical-align:-2px;}
.pv-bar{height:14px; border-radius:9px; background:#E9E6F2; overflow:hidden; margin:14px 0 6px;} .pv-bar i{display:block; height:100%; background:#3E9A5C; border-radius:9px;}
.pv-marks{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr)); gap:10px; margin:14px 0 0;} .pv-marks div{background:#F6F5FC; border-radius:12px; padding:10px 14px; font-size:14.5px; line-height:1.4; color:#4E4B5E;} .pv-marks b{display:block; font:800 18px/1.3 'Manrope',sans-serif; color:#2A2350;}
.pv-table{width:100%; border-collapse:collapse; margin:10px 0 0; font-size:15.5px;} .pv-table th,.pv-table td{text-align:right; padding:9px 4px; border-top:1px solid #E9E6F2; vertical-align:top;} .pv-table thead th{border:0; font-size:13.5px; line-height:1.25; color:#5F5B73;} .pv-table th:first-child{text-align:left;} .pv-table tbody th{white-space:nowrap; font-weight:800; color:#2A2350;}
.pv-skills{list-style:none; margin:12px 0 0; padding:0; display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,235px),1fr)); gap:8px;} .pv-skills li{border:1.5px solid; border-radius:11px; padding:9px 12px; line-height:1.35; font-weight:800; font-size:15px;} .pv-skills small{display:block; font-weight:700; font-size:13.5px; margin-top:3px;} .pv-levels{display:flex; flex-wrap:wrap; gap:6px; list-style:none; margin:14px 0 0; padding:0;} .pv-levels li{border:1.5px solid; border-radius:9px; padding:4px 11px; font-weight:800; font-size:14.5px;}
.pv-belts{list-style:none; margin:14px 0 0; padding:0;} .pv-belts li{display:grid; grid-template-columns:92px minmax(0,1fr); gap:14px; align-items:center; padding:10px 0; border-top:1px solid #E9E6F2; line-height:1.4;} .pv-belts li:first-child{border:0;} .pv-belts b{display:block; color:#2A2350;} .pv-belts span{color:#5F5B73; font-size:15.5px;} .pv-belts .no svg{opacity:.4;}
.pv-act{display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:5px; list-style:none; margin:12px 0 0; padding:0;} .pv-act li{border:1.5px solid #E5E2F0; border-radius:9px; background:#F7F6FC; text-align:center; padding:5px 1px; font-size:12px; color:#5F5B73;} .pv-act b{display:block; font:800 16px/1.3 'Manrope',sans-serif;} .pv-act .did{background:#DDF1E2; border-color:#3E9A5C; color:#1D6237;}
.pv-units{flex:1 1 100%;} .pv-units summary,.pv-more summary{cursor:pointer; font-weight:800; color:#3D3470; padding:8px 0;} .pv-units ul{margin:0 0 4px !important; padding-left:12px !important; font-size:15.5px;}
.pv-trend{list-style:none; margin:12px 0 6px; padding:12px 16px; background:#F6F5FC; border-radius:12px;} .pv-trend li{display:flex; flex-wrap:wrap; gap:2px 14px; padding:4px 0;} .pv-trend i{font-style:normal; font-weight:800; color:#3D3470; margin-left:auto;}
@media (max-width:760px){ .pv-cols{display:none;} .pv-strip{display:block;} .pv-day{grid-template-columns:1fr;} .pv-pick{display:flex;} .pv-pick button{flex:1; padding:10px 8px;} .pv-cell{font-size:11.5px;} .pv-cell b{font-size:12.5px; letter-spacing:-.02em;} .pv-grid,.pv-act{gap:4px; margin-left:-8px; margin-right:-8px;} }`;
const some = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const fmt = (d, o = { month: "short", day: "numeric" }) => dayDate(d).toLocaleDateString(undefined, o), date = (ms) => new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" });

/** Two or more views of the same thing. of = [[value, name]] */
export function Pick({ label, value, set, of }) {
  return <div><div className="pv-pick" role="group" aria-label={label}>{of.map(([v, n]) => <button key={n} type="button" aria-pressed={v === value} onClick={() => set(v)}>{n}</button>)}</div></div>;
}
const Chips = ({ ids, cls, tick }) => <div className="pv-chips">{ids.map((id) => <span key={id} className={`pv-chip ${cls}`}>{tick && "✓ "}{skill(id).name}</span>)}</div>;
/** Everything about one day: what got done, or what's planned. */
function Day({ o, now, col }) { // col = a narrow column in the week view: short names, reviews folded up
  const { d } = o, past = d < now, done = [o.r && `${some(o.r, "review")} done${o.x ? `, ${o.x} missed or needed a peek` : ", none missed"}`, o.w && some(o.w, "word")].filter(Boolean);
  return <div className={`pv-day ${o.state}${d === now ? " now" : ""}`}><h4>{fmt(d, { weekday: col ? "short" : "long" })}<small>{fmt(d)}{d === now ? (col ? " (today)" : ", today") : ""}</small></h4><div>
    {o.test && <p><b>{o.frame ? "The finish line." : "SAT day."}</b></p>}
    {o.walk && <p>✓ Finished the walkthrough</p>}
    {o.learned.length > 0 && <Chips ids={o.learned} cls="pl-l4" tick />}
    {done.map((x) => <p key={x}>✓ {x}</p>)}
    {o.fresh.length > 0 && <><p><b>{d === now ? "Still to learn" : "New"}</b></p><Chips ids={o.fresh} cls="pl-l0" /></>}
    {o.reviews.length > 0 && col && <details><summary>{some(o.reviews.length, "review")}{d === now ? " waiting" : ""}</summary>{o.reviews.map((x) => <p key={x.id}>{skill(x.id).name} ({x.stage})</p>)}</details>}
    {o.reviews.length > 0 && !col && <p><b>{d === now ? `${some(o.reviews.length, "review")} waiting` : some(o.reviews.length, "review")}:</b> {o.reviews.map((x) => `${skill(x.id).name} (${x.stage})`).join(", ")}</p>}
    {o.state === "missed" && <p>No work this day. The plan moved things over by itself.</p>}
    {o.state === "off" && !o.walk && <p>No lesson planned.</p>}{o.state === "rest" && <p>Nothing planned.</p>}{o.state === "today" && !o.fresh.length && !o.reviews.length && <p>Nothing due today.</p>}
    {past && o.state === "did" && !o.learned.length && !done.length && <p>✓ Work done</p>}</div></div>;
}

export function Calendar({ r }) {
  const { cal, plan } = r, now = today(), [wide, setWide] = useState(false), [week, setWeek] = useState(monday(now)), [sel, setSel] = useState(0), [one, setOne] = useState(now), first = monday(cal.from), last = monday(cal.to), t = cal.total;
  const weeks = []; for (let m = first; m <= last; m += 7) weeks.push(m);
  const seven = (m) => [0, 1, 2, 3, 4, 5, 6].map((i) => m + i), inside = (d) => d >= cal.from && d <= cal.to;
  const mark = (o) => ({ did: o.n ? `${o.n} new` : "✓", missed: "✗", off: "–", rest: "–", test: o.frame ? "Finish" : "SAT", today: "Today", ahead: o.fresh.length ? `${o.fresh.length} new` : "review" })[o.state];
  const say = (o) => ({ did: "work done", missed: "learning day with no work", off: "no lesson planned", rest: "nothing planned", test: o.frame ? "finish line" : "SAT day", today: "nothing done yet", ahead: [o.fresh.length && some(o.fresh.length, "new skill"), o.reviews.length && some(o.reviews.length, "review")].filter(Boolean).join(" and ") + " planned" })[o.state];
  const cell = (d, open, tap) => { const o = cal.on(d), n = dayDate(d).getDate(); return <button key={d} type="button" className={`pv-cell ${o.state}${d === now ? " now" : ""}`} aria-expanded={open} aria-label={`${fmt(d, { weekday: "long", month: "long", day: "numeric" })}: ${say(o)}`} onClick={tap}><b>{n === 1 || d === cal.from ? fmt(d) : n}</b>{mark(o)}</button>; };
  const picked = one >= week && one < week + 7 ? one : week; // the day opened under the row on a phone
  return <section className="sm-card"><h3>Calendar</h3><Pick label="Calendar view" value={wide} set={setWide} of={[[false, "One week"], [true, r.hasPlan ? "Whole plan" : "Everything so far"]]} />
    {!wide ? <><div className="pv-nav"><button type="button" aria-label="Earlier week" disabled={week <= first} onClick={() => setWeek(week - 7)}>‹</button><b aria-live="polite">{week === monday(now) ? "This week" : `Week of ${fmt(week, { month: "long", day: "numeric" })}`}</b><button type="button" aria-label="Later week" disabled={week >= last} onClick={() => setWeek(week + 7)}>›</button></div>
      <div className="pv-cols">{seven(week).map((d) => <Day key={d} o={cal.on(d)} now={now} col />)}</div>
      <div className="pv-strip"><div className="pv-grid">{seven(week).map((d) => <span key={d} aria-hidden="true">{fmt(d, { weekday: "short" })}</span>)}{seven(week).map((d) => cell(d, picked === d, () => setOne(d)))}</div><Day o={cal.on(picked)} now={now} /></div></> : <>
      {plan && <><div className="pv-bar" aria-hidden="true"><i style={{ width: `${(plan.learned / plan.total) * 100}%` }} /></div><p style={{ margin: 0 }}><b>{plan.learned} of {plan.total} skills learned.</b> {some(plan.days, "day")} to {plan.frame ? "the finish line" : "the test"}, {fmt(r.test, { month: "long", day: "numeric" })}.</p></>}
      <div className="pv-marks"><div><b>{some(t.days, "day")}</b>worked so far{t.missed ? `, ${t.missed} missed` : ""}</div><div><b>{some(t.r, "review")}</b>{t.r ? `done, ${t.x} missed or needed a peek` : "done so far"}</div>{plan?.last > 0 && <div><b>{fmt(plan.last)}</b>last new skill</div>}{r.sure > 0 && <div><b>{fmt(r.sure)}</b>last Day 7 review</div>}</div>
      <p className="pp-note" style={{ margin: "16px 0 0" }}>Tap any day to see what happened or what's planned.</p>
      <div className="pv-grid">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((x) => <span key={x} aria-hidden="true">{x}</span>)}
        {weeks.map((m) => <Fragment key={m}>{seven(m).map((d) => { if (!inside(d)) return <i key={d} aria-hidden="true" />; return cell(d, sel === d, () => setSel(sel === d ? 0 : d)); })}
          {sel >= m && sel < m + 7 && <div className="pv-open"><Day o={cal.on(sel)} now={now} /></div>}</Fragment>)}</div>
      <ul className="pv-key"><li><i style={{ background: "#DDF1E2", borderColor: "#3E9A5C" }} />Work done</li><li><i style={{ background: "#FCE6DA", borderColor: "#D9704A" }} />Missed</li><li><i style={{ background: "#fff", borderColor: "#E8A33D" }} />Today</li><li><i style={{ background: "#fff", borderColor: "#BDB5E3" }} />Planned</li><li><i style={{ background: "#F7F6FC", borderColor: "#DAD6E8" }} />Day off</li></ul>
      {r.hasPlan && <p className="pp-note" style={{ margin: "12px 0 0" }}>Days ahead assume each review is passed. A missed one comes back sooner, and the calendar adjusts.</p>}
      <h3 style={{ marginTop: 24 }}>Week by week</h3><table className="pv-table"><thead><tr><th scope="col">Week of</th><th scope="col">Days worked</th><th scope="col">New skills</th><th scope="col">Reviews</th><th scope="col">Missed reviews</th></tr></thead><tbody>{cal.weeks.map((w) => <tr key={w.m}><th scope="row">{fmt(w.m)}</th><td>{w.days}</td><td>{w.n}</td><td>{w.r}</td><td>{w.x}</td></tr>)}</tbody></table></>}
    {!wide && <p style={{ margin: "14px 0 0" }}>{r.run > 1 && <><b>{r.run} days in a row.</b> </>}{r.week.r > 0 && <><b>Reviews, last 7 days:</b> {r.week.r} done, {r.week.x ? `${r.week.x} missed or needed a peek. ${r.week.x / r.week.r > 0.4 ? "That's a hard week. The course offers a lighter day when that happens." : "Some misses are normal. That's how the course finds what to practice."}` : "none missed."}</>}</p>}</section>;
}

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
