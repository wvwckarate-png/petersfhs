// A two-minute narrated tour of the site, for showing it to other people. The video, its captions and its cover picture are in public/demo.
import { useRef, useState } from "react";
import BrandLogo from "./components/BrandLogo";
import { Link } from "react-router-dom";
import { Scenery } from "./components/Ridges";
import { CHAPTERS } from "./demoChapters";

const css = `
.dv{position:relative; min-height:100vh; font-family:'Nunito',sans-serif; color:#fff;} .dv-in{position:relative; max-width:1040px; margin:0 auto; padding:20px 24px 90px;}
.dv h1{font:800 34px/1.2 'Manrope',sans-serif; color:#17302F; margin:4px 0 2px;} .dv-in>p{font-size:17.5px; line-height:1.5; color:#17302F; margin:0 0 18px;}
.dv video{display:block; width:100%; aspect-ratio:16/9; border-radius:18px; background:#1F4745; box-shadow:0 18px 50px rgba(6,28,27,.45);}
.dv-ch{display:flex; flex-wrap:wrap; gap:10px; margin:20px 0 0; padding:0; list-style:none;} .dv-ch button{display:flex; gap:9px; align-items:baseline; font:800 15.5px 'Nunito',sans-serif; color:#17302F; background:#fff; border:0; border-radius:100px; min-height:44px; padding:0 18px; align-items:center; cursor:pointer;} .dv-ch button:hover{background:#FFF3D6;} .dv-ch small{font-size:14px; font-weight:700; color:#5C6B69;}
@media (max-width:600px){ .dv-in{padding:14px 12px 70px;} .dv h1{font-size:27px;} .dv-in>p{font-size:16px;} .dv video{border-radius:12px;} }`;
const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

export default function DemoPage() {
  const v = useRef(null), [bad, setBad] = useState(false);
  const jump = (t) => { const x = v.current; if (!x) return; x.currentTime = t; x.play().catch(() => {}); x.scrollIntoView({ block: "nearest" }); };
  return (
    <div className="site-page home-page dv">
      <style>{css}</style>
      <Scenery />
      <header className="site-header"><div className="site-header-inner"><BrandLogo height={46} /><div className="topbar-actions"><Link to="/" className="btn-ghost" style={{ textDecoration: "none" }}>← Home</Link></div></div></header>
      <main className="dv-in">
        <h1>See how it works</h1>
        <p>A two-minute tour with sound. Captions are in the player.</p>
        <video ref={v} controls playsInline preload="metadata" poster="/demo/poster.jpg" onError={() => setBad(true)} aria-label="Narrated tour of Peters Family Homeschool">
          <source src="/demo/tour.mp4?v=2" type="video/mp4" onError={() => setBad(true)} />
          <track kind="captions" src="/demo/tour.vtt?v=2" srcLang="en" label="English" />
        </video>
        {bad && <p role="alert" style={{ color: "#fff", marginTop: 14 }}>The video didn't load. Check the internet connection and refresh the page.</p>}
        <ul className="dv-ch" aria-label="Jump to a part">{CHAPTERS.map(([t, name]) => <li key={t}><button type="button" onClick={() => jump(t)}>{name} <small>{clock(t)}</small></button></li>)}</ul>
      </main>
    </div>
  );
}
