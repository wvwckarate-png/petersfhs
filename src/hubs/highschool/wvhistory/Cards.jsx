// Flashcards. The flip and the controls work the same way as in the other courses (college/CourseHubTemplate.jsx), and the arrow keys as in SAT vocabulary.
import { useEffect, useMemo, useState } from "react";
import Md from "./Md";
import { UNITS } from "./content";
import { CARDS, get, put, useCards } from "./store";

const mixed = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export default function Cards() {
  const known = useCards(), [u, setU] = useState("1"), [learning, setLearning] = useState(false), [order, setOrder] = useState(null), [at, setAt] = useState(0), [back, setBack] = useState(false);
  const cards = UNITS.find((x) => x.id === u).cards, isKnown = (i) => known[`${u}-${i}`] === "know", n = cards.filter((_, i) => isKnown(i)).length;
  const deck = useMemo(() => (order || cards.map((_, i) => i)).filter((i) => !learning || known[`${u}-${i}`] !== "know"), [order, cards, learning, known, u]);
  const here = Math.min(at, deck.length - 1), i = deck[here], card = cards[i];
  const move = (to) => { if (to < 0 || to >= deck.length) return; setAt(to); setBack(false); }, restart = () => { setAt(0); setBack(false); };
  const say = (v) => { put(CARDS, { ...get(CARDS, {}), [`${u}-${i}`]: v }); setBack(false); if (here < deck.length - 1 && (!learning || v !== "know")) setAt(here + 1); };
  useEffect(() => {
    const key = (e) => {
      if (!card || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.("select,input,textarea,dialog")) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") setBack((b) => !b); else if (e.key === "ArrowUp") move(here + 1); else if (e.key === "ArrowDown") move(here - 1); else return;
      e.preventDefault();
    };
    document.addEventListener("keydown", key); return () => document.removeEventListener("keydown", key);
  });
  return <section className="c5-card"><div className="c5-head"><h2>Flashcards</h2><span>{n} of {cards.length} known in this unit</span></div>
    <div className="wv-cbar"><select aria-label="Unit" value={u} onChange={(e) => { setU(e.target.value); setOrder(null); restart(); }}>{UNITS.map((x) => <option key={x.id} value={x.id}>{x.id}. {x.name}</option>)}</select>
    <div className="wv-fil"><button type="button" aria-pressed={!learning} onClick={() => { setLearning(false); restart(); }}>All Cards ({cards.length})</button><button type="button" aria-pressed={learning} onClick={() => { setLearning(true); restart(); }}>Still Learning ({cards.length - n})</button><button type="button" aria-pressed={!!order} onClick={() => { setOrder(order ? null : mixed(cards.map((_, k) => k))); restart(); }}>{order ? "Shuffled" : "Shuffle"}</button></div></div>
    {card ? <div className="wv-deck"><div className="wv-turn"><button type="button" disabled={here === 0} onClick={() => move(here - 1)}>← Previous</button><span>Card {here + 1} of {deck.length}</span><button type="button" disabled={here === deck.length - 1} onClick={() => move(here + 1)}>Next →</button></div>
      {/* key: a new card starts face up instead of spinning back and flashing its answer */}
      <button key={`${u}-${i}`} type="button" className={`wv-flip${back ? " on" : ""}`} onClick={() => setBack(!back)} aria-label={back ? "Show the front" : "Show the answer"} aria-pressed={back}><span className="wv-flip-in">
        <span className="wv-face" aria-hidden={back}><Md t={card[0]} /><small>Say it out loud, then tap to flip</small>{isKnown(i) && <em>✓ known</em>}</span>
        <span className="wv-face back" aria-hidden={!back}><Md t={card[1]} /><small>Tap to flip back</small>{isKnown(i) && <em>✓ known</em>}</span></span></button>
      <div className="wv-two"><button type="button" className="c5-btn soft" onClick={() => say("learning")}>Still learning</button><button type="button" className="c5-btn" onClick={() => say("know")}>Got it</button></div>
      <p className="wv-keys">← → flip · ↑ ↓ next and back</p></div>
      : <div className="wv-deck" style={{ textAlign: "center" }}><p className="c5-lead">You know every card in this unit.</p><button type="button" className="c5-btn" style={{ marginTop: 12 }} onClick={() => { setLearning(false); restart(); }}>Go through them again</button></div>}</section>;
}
