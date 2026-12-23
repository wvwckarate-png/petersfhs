import { useState } from "react";
import { VIDEOS } from "./videos";

// Videos by other teachers, embedded from YouTube with the creator credited under each one.
// Nothing from YouTube's player loads until the student presses play (privacy-enhanced address, no related videos from strangers).
const css = `.wv{display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr)); gap:18px; margin-top:14px;} .wv-one{min-width:0;} .wv-one.open{grid-column:1/-1;}
.wv-box{position:relative; display:block; width:100%; aspect-ratio:16/9; padding:0; border:0; border-radius:14px; overflow:hidden; background:#1E1A33; cursor:pointer;} .wv-box img{width:100%; height:100%; object-fit:cover; display:block; opacity:.92;} .wv-box iframe{position:absolute; inset:0; width:100%; height:100%; border:0;}
button.wv-box:hover img{opacity:1;} button.wv-box:focus-visible{outline:3px solid #E8A33D; outline-offset:3px;} .wv-play{position:absolute; left:50%; top:50%; width:62px; height:62px; margin:-31px 0 0 -31px; border-radius:50%; background:#E8A33D; display:grid; place-items:center; box-shadow:0 6px 18px rgba(0,0,0,.35);}
.wv-len{position:absolute; right:9px; bottom:9px; background:rgba(20,16,40,.86); color:#fff; font-weight:800; font-size:13.5px; border-radius:7px; padding:2px 8px;}
.wv-t{font-weight:800; font-size:16px; line-height:1.35; margin:9px 0 1px !important;} .wv-by{font-size:15px; color:#5F5B73; margin:0 !important;} .wv-by a{color:#3D3470; font-weight:700;}`;
const len = (s) => { const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`; };

function One({ id }) {
  const [open, setOpen] = useState(false), [title, by, channel, secs] = VIDEOS[id];
  return (
    <div className={`wv-one${open ? " open" : ""}`}>
      {open ? <div className="wv-box"><iframe title={title} src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
        : <button type="button" className="wv-box" onClick={() => setOpen(true)} aria-label={`Play: ${title}, by ${by}, ${len(secs)}`}><img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" /><span className="wv-play"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z" fill="#2A1C00" /></svg></span><span className="wv-len">{len(secs)}</span></button>}
      <p className="wv-t">{title}</p>
      <p className="wv-by">Video by <a href={channel} target="_blank" rel="noreferrer">{by}</a> · <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Watch on YouTube</a></p>
    </div>
  );
}

/** A "Watch it" card. `ids` come from videos.js; with none, nothing is shown. */
export default function Watch({ ids, title = "Watch it", children }) {
  if (!ids?.length) return null;
  return <section className="sm-card"><style>{css}</style><h3>{title}</h3><p style={{ margin: "4px 0 0" }}>{children || "A different voice helps. Pause when the problem appears and try it yourself first."}</p><div className="wv">{ids.map((id) => <One key={id} id={id} />)}</div></section>;
}
