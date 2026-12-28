// Five new words a day, plus the ones that are due. Nothing counts until Check answer or Next is pressed, so a misclick can be changed. Day 1 and Day 7: say the meaning. Day 0, Day 3 and later: use it in a sentence.
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Answer from "../math/Answer";
import { Text } from "../rw/Passage";
import { storage } from "../../../lib/storage";
import { DECKS, QUESTIONS, WORDS } from "../vocab/core";
import { quip } from "./coach";
import { today } from "./schedule";
import { grade, learn, read } from "./store";

const NEW = 5, MAX = 20, LIST = DECKS.flatMap((d) => WORDS[d.id]), WORD = Object.fromEntries(LIST.map((w) => [w.id, w])), ASK = Object.fromEntries(Object.values(QUESTIONS).flat().map((q) => [q.wordId, q]));
/** The words to learn today: the next five that aren't on the schedule and weren't already marked as known in the flash cards. */
export function newWords(s, day) {
  let known = {}; try { known = JSON.parse(storage.getSync("vocab-word-progress-v1")) || {}; } catch { /* none yet */ }
  const did = Object.entries(s.c).filter(([id, c]) => id.startsWith("w:") && c.d0 === day).length;
  return LIST.filter((w) => !s.c["w:" + w.id] && known[w.id] !== "got").slice(0, Math.max(0, NEW - did));
}
const mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const deal = (w) => { const q = ASK[w.id], ch = mix(q.choices); return { w, use: true, q: { q: q.passage.replace(/_{2,}/g, "______"), ch, ans: ch.indexOf(q.choices[q.correct]) } , ex: q.explanation }; };
function plan() {
  const s = read(), day = today(), fresh = newWords(s, day);
  const due = Object.entries(s.c).filter(([id, c]) => id.startsWith("w:") && c.due <= day && WORD[id.slice(2)]).sort((a, b) => a[1].due - b[1].due).slice(0, MAX);
  return { fresh, items: [...mix(due).map(([id, c]) => { const w = WORD[id.slice(2)]; return { ...(c.step % 2 && ASK[w.id] ? deal(w) : { w, use: false }), old: true }; }), ...mix(fresh).map((w) => (ASK[w.id] ? deal(w) : { w, use: false }))] };
}
export default function Words() {
  const p = useMemo(plan, []), [i, setI] = useState(0), [queue, setQueue] = useState(p.items), [j, setJ] = useState(0), [a, setA] = useState(undefined), [open, setOpen] = useState(false), [miss, setMiss] = useState([]);
  if (!p.items.length) return <section className="sm-card"><h2>No words left today</h2><p className="sm-lead">Come back tomorrow for five more.</p><p style={{ marginTop: 16 }}><Link className="sm-btn" to="/sat/today">Back to today</Link></p></section>;
  if (i < p.fresh.length) { const w = p.fresh[i]; return <section className="sm-card"><p className="sm-kick">New word {i + 1} of {p.fresh.length}</p><h2 style={{ fontSize: 34 }}>{w.word}</h2><p style={{ color: "#5F5B73" }}>{w.partOfSpeech}</p><p className="td-say">{w.definition}.</p><p className="td-ans">{w.example}</p><p>Say it out loud, then make up your own sentence. The dumber the sentence, the better it sticks.</p><button className="sm-btn" onClick={() => setI(i + 1)}>{i < p.fresh.length - 1 ? "Next word" : "Quiz me"}</button></section>; }
  if (j >= queue.length) { const n = p.items.length - miss.length; return <section className="sm-card" role="status"><div className="qz-score">{n} of {p.items.length}</div><p className="sm-lead">{miss.length ? "The ones you missed came back until you got them, and they'll be here again tomorrow." : "All of them on the first try. Go use one at dinner and watch everyone's face."}</p>{miss.length > 0 && <ul className="td-res">{miss.map((id) => <li key={id}><b>{WORD[id].word}</b><span>{WORD[id].definition}</span></li>)}</ul>}<p style={{ marginTop: 16 }}><Link className="sm-btn" to="/sat/today">Back to today</Link></p></section>; }
  const it = queue[j], w = it.w, again = j >= p.items.length;
  const save = (ok) => {
    if (!again) { if (it.old) grade("w:" + w.id, ok ? "pass" : "miss"); else learn("w:" + w.id); if (!ok) setMiss([...miss, w.id]); }
    if (!ok) setQueue([...queue, it.use ? { ...deal(w), old: it.old } : it]); // missed words come around again until they are right
  };
  const go = () => { setJ(j + 1); setA(undefined); setOpen(false); };
  if (it.use) return <section className="sm-card"><p className="sm-kick">{again ? "One more time" : `Word ${j + 1} of ${p.items.length}`}{it.old ? "" : ", new today"}</p><p className="qz-stem"><Text>{it.q.q}</Text></p><Answer key={j} q={it.q} value={a} locked={open} T={Text} onChange={setA} />
    {!open ? <div className="qz-nav"><span /><button className="sm-btn" disabled={a === undefined} onClick={() => { setOpen(true); save(a === it.q.ans); }}>Check answer</button></div> : <><div className={`qz-fb ${a === it.q.ans ? "y" : "n"}`} role="status"><h3>{quip(a === it.q.ans, j)}</h3><p>{it.ex}</p><p style={{ margin: 0 }}><b>{w.word}:</b> {w.definition}.</p></div><div className="qz-nav"><span /><button className="sm-btn" onClick={go}>Next</button></div></>}</section>;
  return <section className="sm-card"><p className="sm-kick">{again ? "One more time" : `Word ${j + 1} of ${p.items.length}`}</p><h2 style={{ fontSize: 34, marginBottom: 12 }}>{w.word}</h2>
    {!open ? <><p>Say what it means, out loud, before you look.</p><button className="sm-btn" onClick={() => setOpen(true)}>Show me</button></> : <><p className="td-say">{w.definition}.</p><p className="td-ans">{w.example}</p><div className="sm-row" role="group" aria-label="Did you know it?">{[[true, "I knew it"], [false, "I didn't"]].map(([v, name]) => <button key={name} className={`sm-btn${a === v ? "" : " lite"}`} aria-pressed={a === v} onClick={() => setA(v)}>{a === v ? "✓ " : ""}{name}</button>)}</div><div className="qz-nav"><span /><button className="sm-btn" disabled={a === undefined} onClick={() => { save(a); go(); }}>Next</button></div></>}</section>;
}
