// The rest of the plan's questions: what to study, which days, and how many new skills a day. Used on the SAT Hub card and in the plan's settings.
import { PATH } from "./path";

const WEEK = [[1, "Mon"], [2, "Tue"], [3, "Wed"], [4, "Thu"], [5, "Fri"], [6, "Sat"], [0, "Sun"]];
const n = (k) => PATH.filter((id) => id[0] === k).length;
const PARTS = [["m", "Math", `${n("m")} kinds of questions, each with a lesson and practice`], ["r", "Reading and Writing", `${n("r")} skills, from grammar to finding evidence`], ["d", "Desmos calculator", `${n("d")} moves that turn hard math questions into typing`]];
const css = `.wt{display:grid; grid-template-columns:minmax(0,1fr); gap:17px; margin:18px 0 0;} .wt .wt-tick{display:flex; align-items:flex-start; gap:11px; min-height:34px; cursor:pointer; font-weight:700; font-size:16px; line-height:1.4; padding:4px 0;} .wt-tick input{width:22px; height:22px; min-height:0; margin:0; padding:0; flex-shrink:0; accent-color:#3D3470;} .wt-tick small{display:block !important; margin:0 !important; font-weight:400; font-size:14.5px; color:#5F5B73 !important;}
.wt select{font:400 17px 'Nunito',sans-serif; box-sizing:border-box; border:1.5px solid #8D87A8; border-radius:10px; padding:9px 13px; min-height:46px; background:#fff; color:#2A2350;} .wt select:focus-visible{outline:3px solid #E8A33D; outline-offset:2px;} .wt-by{display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:8px; max-width:560px; min-width:0;} .wt-by select{width:100%; padding:9px 8px;} .wt-parts{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr)); gap:4px 22px;} .wt-note{margin:8px 0 0 !important; font-size:14.5px !important; color:#5F5B73 !important;} .wt-tick:has(input:disabled){cursor:default;}
@media (max-width:620px){ .wt-by{grid-template-columns:repeat(4,minmax(0,1fr));} } .wt .wh-row.days button{min-width:56px; padding:9px 10px; border-radius:12px;}`;
/** v: { parts: "m" math, "d" Desmos, "r" reading and writing, e.g. "mdr"; words: bool; tests: bool (practice tests on the calendar); days: [weekdays]; per: 0 to 4; by: null, or [Sunday to Saturday] with a number for each day }. auto = the pace "Set it for me" comes to. */
export default function What({ value: v, onChange, auto }) {
  const put = (x) => onChange({ ...v, ...x }), has = (k) => v.parts.includes(k);
  const part = (k, on) => { const parts = ["m", "d", "r"].filter((x) => (x === k ? on : has(x))).join(""); if (parts) put({ parts }); };
  const flip = (w) => { const days = v.days.includes(w) ? v.days.filter((x) => x !== w) : [...v.days, w]; if (days.length) put({ days }); };
  const total = v.by ? v.by.reduce((a, b) => a + b, 0) : 0, mix = (by) => by.some(Boolean) && put({ by, days: by.flatMap((n, w) => (n ? [w] : [])) });
  const pace = (x) => (x === "by" ? mix([0, 1, 2, 3, 4, 5, 6].map((w) => (v.days.includes(w) ? v.per || auto || 1 : 0))) : put({ by: null, per: Number(x) }));
  return <div className="wt"><style>{css}</style>
    <fieldset className="wh"><legend>Which parts do you want on your plan?</legend><div className="wt-parts">
      {PARTS.map(([k, n, about]) => <label key={k} className="wt-tick"><input type="checkbox" checked={has(k)} disabled={v.parts === k} onChange={(e) => part(k, e.target.checked)} /><span>{n}<small>{about}</small></span></label>)}
      <label className="wt-tick"><input type="checkbox" checked={v.words} onChange={(e) => put({ words: e.target.checked })} /><span>Vocabulary<small>Five new words a day, about three minutes</small></span></label>
      <label className="wt-tick"><input type="checkbox" checked={!!v.tests} onChange={(e) => put({ tests: e.target.checked })} /><span>Practice tests<small>Timed and scored like the real one, spread over the plan</small></span></label></div>
      {v.parts.length === 1 && <p className="wt-note">The plan is built from skills, so it keeps at least one of the first three.</p>}</fieldset>
    {v.by ? <fieldset className="wh"><legend>New skills on each day ({total} a week)</legend><div className="wt-by">{WEEK.map(([w, n]) => <label key={w}>{n}<select value={v.by[w]} onChange={(e) => mix(v.by.map((x, i) => (i === w ? Number(e.target.value) : x)))}>{[0, 1, 2, 3, 4].map((x) => <option key={x} value={x}>{x}</option>)}</select></label>)}</div></fieldset>
    : <fieldset className="wh"><legend>Which days can you learn something new?</legend><div className="wh-row days">{WEEK.map(([w, n]) => <button key={w} type="button" aria-pressed={v.days.includes(w)} onClick={() => flip(w)}>{n}</button>)}</div></fieldset>}
    <div className="wh"><label>New skills a day<select value={v.by ? "by" : v.per} onChange={(e) => pace(e.target.value)}><option value={0}>{`Set it for me${auto && !v.per ? ` (${auto})` : ""}`}</option>{[1, 2, 3, 4].map((x) => <option key={x} value={x}>{x}</option>)}<option value="by">Different each day</option></select></label></div></div>;
}
