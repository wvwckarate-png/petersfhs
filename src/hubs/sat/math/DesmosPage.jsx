import { Link } from "react-router-dom";
import Shell, { openDesmos } from "./Shell";
import Rich from "./Rich";
import Fig from "./Fig";
import { TYPE } from "./types";
import { TRICKS } from "./desmosTricks";

const css = `
.dz{display:grid; grid-template-columns:minmax(0,1fr) 300px; gap:28px;} .dz.solo{grid-template-columns:1fr;} .dz .sm-fig{width:100%; margin:0;} .dz ol{margin:0 0 14px; padding-left:24px;} .dz li{margin:0 0 8px;}
.dz-q{background:#F7F6FC; border-radius:12px; padding:12px 16px; margin:12px 0 14px !important;} .dz-codes{display:flex; flex-wrap:wrap; gap:8px; margin:0 0 14px;} .dz-tip{background:#FFF8E8; border-radius:12px; padding:11px 16px;}
.dz-for{font-size:15px; margin:0 !important;} .dz-for a{color:#3D3470; font-weight:700;} .dz-toc{columns:2; column-gap:30px; margin:16px 0 20px; padding-left:22px;} .dz-toc li{break-inside:avoid; margin:0 0 6px;} .dz-toc a{color:#3D3470; font-weight:700;}
.dz-cap{font-size:14px; color:#5F5B73; margin:6px 0 0 !important;}
@media (max-width:760px){ .dz{grid-template-columns:1fr;} .dz .sm-fig{max-width:300px;} .dz-toc{columns:1;} }`;
const nice = (c) => c.replace(/\{x_1\}/g, "x₁").replace(/_1/g, "₁");

export default function DesmosPage() {
  return (
    <Shell title="Desmos tricks" css={css}>
      <section className="sm-card"><h2>The calculator is built into the test. Use it.</h2>
        <p className="sm-lead">Every math question on the SAT lets you use Desmos. These 12 moves turn many of them into 15 seconds of typing. Open Desmos beside this page and do each one with your own hands.</p>
        <ol className="dz-toc">{TRICKS.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.name}</a></li>)}</ol>
        <button className="sm-btn" onClick={openDesmos}>Open Desmos</button></section>
      {TRICKS.map((t, i) => (
        <section key={t.id} id={t.id} className="sm-card" style={{ scrollMarginTop: 16 }}>
          <div className={t.fig ? "dz" : "dz solo"}><div><h3>{i + 1}. {t.name}</h3><p style={{ color: "#5F5B73", margin: "4px 0 0" }}>{t.saves}</p>
            <p className="dz-q"><Rich>{t.q}</Rich></p><p className="sm-kick">Type this</p><div className="dz-codes">{t.type.map((c) => <code key={c}>{nice(c)}</code>)}</div>
            <ol>{t.steps.map((x, j) => <li key={j}><Rich>{x}</Rich></li>)}</ol><p className="dz-tip"><b>Tip:</b> <Rich>{t.tip}</Rich></p>
            <p className="dz-for">Use it for: {t.for.map((f, j) => <span key={f}>{j ? ", " : ""}<Link to={`/sat/math/${f}`}>{TYPE[f].name}</Link></span>)}</p></div>
            {t.fig && <div><Fig fig={t.fig} /><p className="dz-cap">What you should see</p></div>}</div>
        </section>
      ))}
    </Shell>
  );
}
