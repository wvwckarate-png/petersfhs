// The rest of the plan's questions: what to study, which days, and how many new skills a day. Used on the SAT Hub card and in the plan's settings.
const WEEK = [[1, "Mon"], [2, "Tue"], [3, "Wed"], [4, "Thu"], [5, "Fri"], [6, "Sat"], [0, "Sun"]];
const css = `.wt{display:grid; gap:17px; margin:18px 0 0;} .wt .wt-tick{display:flex; align-items:flex-start; gap:11px; min-height:34px; cursor:pointer; font-weight:700; font-size:16px; line-height:1.4; padding:4px 0;} .wt-tick input{width:22px; height:22px; min-height:0; margin:0; padding:0; flex-shrink:0; accent-color:#3D3470;} .wt-tick small{display:block !important; margin:0 !important; font-weight:400; font-size:14.5px; color:#5F5B73 !important;}
.wt select{font:400 17px 'Nunito',sans-serif; box-sizing:border-box; border:1.5px solid #8D87A8; border-radius:10px; padding:9px 13px; min-height:46px; background:#fff; color:#2A2350;} .wt select:focus-visible{outline:3px solid #E8A33D; outline-offset:2px;} .wt .wh-row.days button{min-width:56px; padding:9px 10px; border-radius:12px;}`;
/** v: { parts: "m" math, "d" Desmos, "r" reading and writing, e.g. "mdr"; words: bool; days: [weekdays]; per: 0 to 4 }. auto = the pace "Set it for me" comes to. */
export default function What({ value: v, onChange, auto }) {
  const m = v.parts.includes("m"), r = v.parts.includes("r"), d = v.parts.includes("d"), put = (x) => onChange({ ...v, ...x });
  const subject = (M, R) => put({ parts: (M ? (m && !d ? "m" : "md") : "") + (R ? "r" : ""), words: R });
  const pick = [["Math", true, false], ["English", false, true], ["Both", true, true]];
  const flip = (w) => { const days = v.days.includes(w) ? v.days.filter((x) => x !== w) : [...v.days, w]; if (days.length) put({ days }); };
  return <div className="wt"><style>{css}</style>
    <fieldset className="wh"><legend>What do you want to work on?</legend><div className="wh-row">{pick.map(([n, M, R]) => <button key={n} type="button" aria-pressed={m === M && r === R} onClick={() => (m !== M || r !== R) && subject(M, R)}>{n}</button>)}</div>
      <div>{m && <label className="wt-tick"><input type="checkbox" checked={d} onChange={(e) => put({ parts: (e.target.checked ? "md" : "m") + (r ? "r" : "") })} /><span>Desmos calculator training<small>30 moves that turn hard math questions into typing</small></span></label>}
        <label className="wt-tick"><input type="checkbox" checked={v.words} onChange={(e) => put({ words: e.target.checked })} /><span>Vocabulary<small>Five new words a day, about three minutes</small></span></label></div></fieldset>
    <fieldset className="wh"><legend>Which days can you learn something new?</legend><div className="wh-row days">{WEEK.map(([w, n]) => <button key={w} type="button" aria-pressed={v.days.includes(w)} onClick={() => flip(w)}>{n}</button>)}</div></fieldset>
    <div className="wh"><label>New skills a day<select value={v.per} onChange={(e) => put({ per: Number(e.target.value) })}><option value={0}>{`Set it for me${auto && !v.per ? ` (${auto})` : ""}`}</option>{[1, 2, 3, 4].map((x) => <option key={x} value={x}>{x}</option>)}</select></label></div></div>;
}
