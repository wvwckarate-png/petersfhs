// The lighter pages: short essay practice, and songs from a West Virginia songwriter (official videos only, no lyrics).
import { useState } from "react";
import { Link } from "react-router-dom";

const PROMPTS = [
  ["coal", "Did coal help West Virginia more than it hurt it?", "Pick a side. Think about jobs, railroads, company towns, disasters, and who owned the land."],
  ["state", "Was it right for western Virginia to become its own state?", "Think about taxes, votes, slavery, and the strange way the state gave itself permission."],
  ["person", "Which West Virginian should have a statue in the capitol, and why?", "Pick one person from the course. Three things that person did, and why each one matters."],
  ["job", "A company is choosing a place for a new factory. Convince it to come to West Virginia.", "Think about rivers, roads, energy, workers, and where the state sits on the map."],
];
export function EssayPage({ saved, save }) {
  const [all, setAll] = useState(saved), [k, setK] = useState("coal"), p = PROMPTS.find((x) => x[0] === k), text = all[k] || "", n = text.trim() ? text.trim().split(/\s+/).length : 0;
  const write = (v) => { const a = { ...all, [k]: v }; setAll(a); save(a); };
  return <><section className="c5-card"><h2>Essay practice</h2><p className="c5-lead">Some years students can write an essay as well as take the test. Even without one, writing about something is a sneaky good way to remember it.</p><div className="c5-row left c5-setup"><label>Pick a topic<select value={k} onChange={(e) => setK(e.target.value)} style={{ maxWidth: "100%" }}>{PROMPTS.map(([id, q]) => <option key={id} value={id}>{q}</option>)}</select></label></div>
    <h3 style={{ marginTop: 20 }}>{p[1]}</h3><p>{p[2]}</p><textarea aria-label="Your essay" value={text} onChange={(e) => write(e.target.value)} placeholder="Start anywhere. You can fix it later." /><p style={{ textAlign: "right", marginTop: 6 }}>{n} words. Saves as you type.</p></section>
    <section className="c5-card"><h3>Five paragraphs, no panic</h3><ul className="wv-ok"><li><b>Say what you think.</b> First paragraph: your answer in one clear sentence, plus the three reasons you're about to give.</li><li><b>One reason per paragraph.</b> Give the reason, then a fact that proves it: a name, a date or a place.</li><li><b>Explain the fact.</b> Don't just drop it and run. Tell the reader why it matters.</li><li><b>End strong.</b> Say your answer again in new words, and leave the reader with one last thought.</li><li><b>Read it out loud.</b> If you run out of breath, that sentence is too long.</li></ul></section></>;
}
const SONGS = [
  ["EVxWteZQPLM", "Seneca Creek", "The songwriter wrote this one about his grandparents and the long life they built together in the mountains. Seneca Creek runs beside Seneca Rocks, in Pendleton County.", "1.2", "Four Regions, One Very Lumpy State"],
  ["M7YwYGG1XNw", "Coal Country", "A song about what the mountains gave the rest of the country, and what the work cost the people who did it. Listen to it after you read about company towns.", "7.4", "Life in a Company Town"],
  ["tyDL1YYop-c", "Take Me Home, Country Roads", "One of West Virginia's four official state songs, sung here by a West Virginian. You're allowed to sing along. It may even be required.", "13.1", "Symbols: Birds, Bears and a Very Busy Seal"],
];
export function Songs() {
  const [on, setOn] = useState("");
  return <section className="c5-card"><h2>Songs</h2><p className="c5-lead">Charles Wesley Godwin is a songwriter from Morgantown. His first solo album is called <i>Seneca</i>, after a place you've met in this course. Each song goes with a lesson.</p>
    {SONGS.map(([id, name, about, l, title]) => <div key={id} className="wv-song">{on === id ? <iframe title={name} src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> : <button type="button" onClick={() => setOn(id)} aria-label={`Play ${name}`}><img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" /><span>Play</span></button>}<div><h3>{name}</h3><p style={{ marginTop: 6 }}>{about}</p><p style={{ marginTop: 8 }}>Goes with <Link to={`/high-school/wv-history/lessons?l=${l}`}>lesson {l}, {title}</Link>. <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Watch on YouTube</a></p></div></div>)}</section>;
}
