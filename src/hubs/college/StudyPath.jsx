// "Class Order" tab: one course's sections re-listed in another textbook's order. Reads and writes the same
// section check-offs as the study guides, so a student can switch between the two at any time.
import React from "react";
import { Link } from "react-router-dom";

const NAVY = "#002855", GOLD = "#EAAA00", INK = "#2E332E", SOFT = "#5F675C";
const Md = ({ text }) => text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((p, i) => (p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith("*") ? <em key={i}>{p.slice(1, -1)}</em> : p));

export default function StudyPath({ path, units, sp, onOpen }) {
  const title = (u, s) => (sp.sections[u] || []).find((x) => x.id === s)?.title || "";
  const isDone = (u, s) => !!(sp.done[u] || {})[s];
  const all = path.steps.flatMap((st, i) => st.s.map(([u, s]) => ({ u, s, i })));
  const count = all.filter((x) => isDone(x.u, x.s)).length, next = all.find((x) => !isDone(x.u, x.s));
  const unitLabel = (id) => units.find((x) => x.id === id)?.label;
  return (
    <div className="cpath">
      <style>{CSS}</style>
      <div className="cpath-head">
        <h1>{path.title}</h1>
        <p><Md text={path.intro} /></p>
        <p className="cpath-soft"><Md text={path.note} /></p>
        <div className="cpath-count">{count} of {all.length} sections done</div>
        <div className="cpath-bar" role="progressbar" aria-valuemin={0} aria-valuemax={all.length} aria-valuenow={count} aria-label="Sections done"><div style={{ width: `${(count / all.length) * 100}%` }} /></div>
        {next && <button type="button" className="cpath-go" onClick={() => onOpen(next.u, next.s)}>{count ? "Continue" : "Start"}: {title(next.u, next.s)} →</button>}
      </div>
      {path.steps.map((st, i) => {
        const d = st.s.filter(([u, s]) => isDone(u, s)).length, full = d === st.s.length;
        return (
          <details key={i} className="cpath-step" open={next ? next.i === i : false}>
            <summary>
              <span className={full ? "cpath-num is-done" : "cpath-num"}>{full ? "✓" : i + 1}</span>
              <span className="cpath-t"><b>{st.t}</b><small>Karty {st.k.toLowerCase().replace(/interchapter ([ab])/, (_, c) => `interchapter ${c.toUpperCase()}`)}</small></span>
              <span className="cpath-n">{d}/{st.s.length}</span>
            </summary>
            <p className="cpath-d">{st.d}</p>
            <ul>
              {st.s.map(([u, s]) => {
                const on = isDone(u, s), t = title(u, s);
                return (
                  <li key={`${u}${s}`} className={on ? "is-done" : ""}>
                    <button type="button" className="cpath-check" aria-pressed={on} aria-label={`Mark "${t}" as read`} onClick={() => sp.toggle(u, s)}>
                      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                    <button type="button" className="cpath-link" onClick={() => onOpen(u, s)}>{t}<small>{unitLabel(u)}</small></button>
                  </li>
                );
              })}
              {st.more && <li className="cpath-more"><Link to={st.more.to}>{st.more.label} →</Link></li>}
            </ul>
          </details>
        );
      })}
      {path.after && <p className="cpath-after"><Md text={path.after} /></p>}
    </div>
  );
}

const CSS = `
.cpath{max-width:760px;margin:0 auto;font-family:'Nunito',sans-serif;color:${INK};}
.cpath-head{background:#fff;border-radius:22px;padding:24px 26px;margin-bottom:16px;box-shadow:0 4px 14px rgba(0,40,85,.08);border-top:4px solid ${GOLD};}
.cpath-head h1{font-family:'Manrope',sans-serif;font-weight:800;font-size:27px;color:${NAVY};margin:0 0 10px;line-height:1.2;}
.cpath-head p{margin:0 0 10px;line-height:1.6;font-size:16px;}
.cpath-soft{color:${SOFT};}
.cpath-count{font-weight:800;color:${NAVY};font-size:14px;margin:16px 0 6px;}
.cpath-bar{height:8px;border-radius:9px;background:#E6EBF3;overflow:hidden;}
.cpath-bar div{height:100%;background:${GOLD};border-radius:9px;transition:width .3s;}
.cpath-go{margin-top:16px;border:0;border-radius:14px;background:${NAVY};color:#fff;font:800 15px/1.4 'Nunito',sans-serif;padding:12px 18px;cursor:pointer;text-align:left;}
.cpath-step{background:#fff;border-radius:18px;margin-bottom:10px;box-shadow:0 2px 8px rgba(0,40,85,.07);}
.cpath-step summary{display:flex;align-items:center;gap:14px;padding:15px 18px;cursor:pointer;list-style:none;border-radius:18px;}
.cpath-step summary::-webkit-details-marker{display:none;}
.cpath-num{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:800 15px 'Manrope',sans-serif;background:#E6EBF3;color:${NAVY};}
.cpath-num.is-done{background:#2E7D4F;color:#fff;}
.cpath-t{flex:1;min-width:0;}
.cpath-t b{display:block;font:800 16.5px/1.3 'Manrope',sans-serif;color:${NAVY};}
.cpath-t small{color:${SOFT};font-size:13.5px;font-weight:600;}
.cpath-n{flex:none;font-weight:800;font-size:13.5px;color:${SOFT};}
.cpath-d{margin:0;padding:0 20px 8px 66px;line-height:1.55;color:#454C43;}
.cpath-step ul{list-style:none;margin:0;padding:4px 18px 16px 62px;}
.cpath-step li{display:flex;gap:10px;align-items:flex-start;padding:4px 0;}
.cpath-check{flex:none;width:24px;height:24px;margin-top:3px;border-radius:50%;border:2px solid #B9C4D6;background:#fff;color:transparent;display:grid;place-items:center;cursor:pointer;padding:0;}
.is-done>.cpath-check{background:#2E7D4F;border-color:#2E7D4F;color:#fff;}
.cpath-link{flex:1;text-align:left;border:0;background:none;font:700 15.5px/1.4 'Nunito',sans-serif;color:${INK};cursor:pointer;padding:3px 6px;border-radius:8px;}
.cpath-link:hover{background:#E6EBF3;color:${NAVY};}
.cpath-link small{display:inline-block;margin-left:8px;font-size:12.5px;font-weight:700;color:${SOFT};white-space:nowrap;}
.is-done>.cpath-link{color:${SOFT};}
.cpath-more a{color:${NAVY};font-weight:800;margin-left:40px;line-height:1.4;}
.cpath-after{padding:6px 8px 20px;line-height:1.6;color:#454C43;}
@media(max-width:600px){.cpath-head{padding:20px 18px;}.cpath-d{padding:0 18px 6px;}.cpath-step ul{padding:4px 14px 14px;}.cpath-more a{margin-left:0;}}
@media print{.cpath-step{break-inside:avoid;}}
`;
