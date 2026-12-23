import React, { useMemo, useState } from "react";
import { C, BELT_BG, BELT_FG, BELT_TEXT } from "./theme";
import { POSITIONS, FAMILIES, TIERS, ESCAPES, FINISHES, byId, SYSTEMS, CURRICULUM, FOUR_QUESTIONS, PRINCIPLES, RULES, SOLO_DRILLS, WARMUPS, RESISTANCE_LADDER, GLOSSARY, HISTORY, TIMELINE, PEOPLE, SITE_PHOTO } from "./data";
import { ZenRing, KeysRing, SystemDiagram } from "./Mark";
import { Enso, StatusRing } from "./Enso";
import Pyramid, { RINGS } from "./Pyramid";
import Ridges from "../../components/Ridges";
import Timer from "./Timer";
import { STATUS } from "./store";

const posLink = (id) => `#/position/${id}`;
const roleLabel = { top: "Top", bottom: "Bottom", neutral: "Standing", sub: "Submission" };
const Tag = ({ role }) => <span className={`jj-tag ${role}`}>{roleLabel[role]}</span>;

function List({ items }) {
  return <ul className="jj-list">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
}

function PosChip({ id, store }) {
  const p = byId[id];
  if (!p) return null;
  const s = store.getStatus(id);
  return (
    <a className="jj-chip" href={posLink(id)} title={`${p.name} · ${STATUS[s]}`}>
      <StatusRing status={s} size={17} />
      {p.name}
    </a>
  );
}

const Head = ({ title, children }) => <div className="jj-head"><h1>{title}</h1>{children && <p>{children}</p>}</div>;

/* ---------- Map ---------- */
const EXTRA = [
  { id: "subs", name: "Submissions", dot: "#D8472E", ids: FINISHES, text: "Finishes, from the positions above. Win the position first, then finish slowly and with control." },
  { id: "escapes", name: "Escapes", dot: "#6B7582", ids: ESCAPES, text: "Under pressure, these take you back out toward the edge, one ring at a time." },
];
const RING_TEXT = {
  t1: "Everyone starts here. Win the hand-fight, then take it to the ground on your terms.",
  t2: "You're on the bottom, but your legs control the distance. Sweep, submit, or stand up.",
  t3: "You're on top and their legs are in the way. Get past them.",
  t4: "You're past the legs and holding them down. Settle, then move up.",
  t5: "The two best positions in jiu-jitsu, and where most finishes start.",
};

export function MapHero() {
  return (
    <div className="jj-hero">
      <Ridges tone="dojo" />
      <div className="jj-moon" aria-hidden="true"><Enso size="100%" seed={11} /></div>
      <div className="jj-hero-in">
        <h1>Position before submission</h1>
        <p>Learn what each position wants, how to hold it, and what comes next. The moves follow.</p>
        <div className="jj-acts"><a className="jj-btn" href="#/plan">Build today's session</a><a className="jj-btn ghost" href="#/positions">Browse positions</a></div>
      </div>
    </div>
  );
}

export function MapView({ store }) {
  const [pick, setPick] = useState("t1");
  const all = [...TIERS.map((t, i) => ({ ...t, dot: RINGS[i], text: RING_TEXT[t.id] })), ...EXTRA];
  const t = all.find((x) => x.id === pick);
  const today = useMemo(() => POSITIONS[Math.floor(Date.now() / 86400000) % POSITIONS.length], []);
  return (
    <div>
      <section aria-label="Positional hierarchy">
        <h2 style={{ fontSize: 30, letterSpacing: "-.01em" }}>Work your way in</h2>
        <p className="jj-muted" style={{ margin: "8px 0 0", maxWidth: 720, fontSize: 17 }}>Each ring is a better position than the one outside it. Pick one to see what lives there.</p>
        <div className="jj-map">
          <Pyramid selected={pick} onSelect={setPick} />
          <div>
            <div className="jj-steps">
              {all.map((x) => <button key={x.id} type="button" className="jj-step" aria-pressed={pick === x.id} onClick={() => setPick(x.id)}><span className="jj-dot" style={{ background: x.dot }} />{x.name}</button>)}
            </div>
            <div className="jj-panel" aria-live="polite">
              <h3 style={{ fontSize: 22 }}>{t.name}</h3>
              <p className="jj-muted" style={{ margin: "4px 0 14px" }}>{t.text}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{t.ids.map((id) => <PosChip key={id} id={id} store={store} />)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="jj-band jj-two" style={{ alignItems: "stretch" }}>
        <div className="jj-card" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div className="jj-eyebrow">Today's position</div>
          <h2 className="jj-h2" style={{ marginTop: 4 }}>{today.name}</h2>
          <p style={{ margin: "0 0 16px" }}>{today.one}</p>
          <a className="jj-btn" href={posLink(today.id)} style={{ marginTop: "auto" }}>Study it</a>
        </div>
        <div className="jj-card">
          <h2 className="jj-h2">How to train a position</h2>
          <ol className="jj-list" style={{ marginBottom: 0 }}>
            <li><a href="#/positions" style={{ color: C.blueLight, fontWeight: 800 }}>Learn it.</a> Read the three keys, the goals, and the moves.</li>
            <li><a href="#/plan" style={{ color: C.blueLight, fontWeight: 800 }}>Drill it.</a> Build a session with a partner and a timer, or drill alone.</li>
            <li><a href="#/cycle" style={{ color: C.blueLight, fontWeight: 800 }}>Spar it.</a> Start from the position and turn up the resistance one level at a time.</li>
          </ol>
        </div>
      </section>

      <section className="jj-band">
        <h2 style={{ fontSize: 26 }}>Ask four questions in every position</h2>
        <div className="jj-four">{FOUR_QUESTIONS.map(([q, a]) => <div key={q}><strong>{q}</strong><span className="jj-muted">{a}</span></div>)}</div>
      </section>
    </div>
  );
}

/* ---------- Positions list ---------- */
export function PositionsView({ store }) {
  const [role, setRole] = useState("all");
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const match = (p) => !term || [p.name, p.one, ...p.keys, ...p.moves.map((m) => m[0])].join(" ").toLowerCase().includes(term);
  const shown = POSITIONS.filter((p) => (role === "all" || p.role === role) && match(p));
  return (
    <div>
      <Head title="Positions" />
      <div className="jj-seg" style={{ margin: "0 0 12px" }}>
        {[["all", "All"], ["top", "From the top"], ["bottom", "From the bottom"], ["neutral", "Standing"], ["sub", "Submissions"]].map(([k, n]) => (
          <button key={k} type="button" aria-pressed={role === k} onClick={() => setRole(k)}>{n}</button>
        ))}
      </div>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search positions, moves, or keys" aria-label="Search positions" className="jj-search" />
      <p className="jj-muted" style={{ margin: "8px 0 16px", fontSize: 14 }}>{shown.length} of {POSITIONS.length} shown</p>
      {shown.length === 0 && <div className="jj-card">Nothing matches that. Try a shorter word, like "guard" or "choke".</div>}
      {FAMILIES.map((f) => {
        const list = shown.filter((p) => p.family === f.id);
        if (!list.length) return null;
        return (
          <div key={f.id} style={{ marginBottom: 24 }}>
            <h2 className="jj-h2" style={{ marginBottom: 2 }}>{f.name}</h2>
            <p className="jj-muted" style={{ margin: "0 0 10px" }}>{f.blurb}</p>
            <div className="jj-grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))" }}>
              {list.map((p) => (
                <a key={p.id} className="jj-card" href={posLink(p.id)} style={{ display: "block" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}><Tag role={p.role} /><StatusRing status={store.getStatus(p.id)} size={20} /></div>
                  <div className="display" style={{ fontSize: 22, fontWeight: 800, margin: "8px 0 4px" }}>{p.name}</div>
                  <div className="jj-muted" style={{ fontSize: 14.5 }}>{p.keys.join(" · ")}</div>
                </a>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- One position ---------- */
function Section({ title, children, open = true, wide }) {
  return <details className={`jj-card jj-sec${wide ? " wide" : ""}`} open={open}><summary>{title}</summary><div style={{ marginTop: 8 }}>{children}</div></details>;
}

export function PositionView({ id, store }) {
  const p = byId[id];
  if (!p) return <div className="jj-card">That position does not exist. <a href="#/positions" style={{ color: C.red }}>Back to positions</a></div>;
  const systems = SYSTEMS.filter((s) => s.from === p.id);
  const s = store.getStatus(p.id);
  const idx = POSITIONS.findIndex((x) => x.id === p.id);
  const isSub = p.role === "sub";
  const defTitle = isSub ? "How it's defended (and your answer)" : p.role === "bottom" ? "When it goes wrong (recover)" : p.role === "top" ? "What they'll try (and how to stop it)" : "Defending";
  return (
    <div>
      <a href="#/positions" className="jj-muted" style={{ fontSize: 14 }}>← All positions</a>
      <div className="jj-poshead" style={{ paddingTop: 16 }}>
        <div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Tag role={p.role} />{!isSub && <span className="jj-eyebrow">{FAMILIES.find((f) => f.id === p.family).name}</span>}</div>
          <h1 style={{ margin: "10px 0 10px" }}>{p.name}</h1>
          <p style={{ margin: 0, fontSize: 17 }}>{p.one}</p>
          <div style={{ marginTop: 18 }}>
            <span className="jj-eyebrow">Your progress</span>
            <div className="jj-seg">{STATUS.map((n, i) => <button key={n} type="button" aria-pressed={s === i} onClick={() => store.setStatus(p.id, i)}>{n}</button>)}</div>
          </div>
        </div>
        <div><KeysRing keys={p.keys} /></div>
      </div>

      <div className="jj-two">
      <Section title={isSub ? "What you are trying to do" : "Goals"}><List items={p.goals} /></Section>
      <Section title={isSub ? "Setup and grips" : "How you hold it (controls)"}><List items={p.controls} /></Section>
      <Section wide title={isSub ? "The finish, step by step" : "Moves from here"}>
        <div className="jj-moves">{p.moves.map(([n, how]) => <div key={n}><strong style={{ color: C.blueLight }}>{n}</strong>{how}</div>)}</div>
      </Section>
      <Section title={defTitle}><List items={p.defense} /></Section>
      <Section title="Common mistakes"><List items={p.mistakes} /></Section>
      <Section wide title="Gi and no-gi">
        <div className="jj-split">
          <div><span className="jj-tag">Gi</span><List items={p.gi} /></div>
          <div><span className="jj-tag">No-gi</span><List items={p.nogi} /></div>
        </div>
      </Section>
      <Section wide title="Drills">
        <div className="jj-split">
          <div><span className="jj-tag">Solo</span><List items={p.solo} /></div>
          <div><span className="jj-tag">With a partner</span><List items={p.partner} /></div>
        </div>
      </Section>
      <Section wide title="Situational sparring">
        <p style={{ marginTop: 0 }}><strong>Start:</strong> {p.spar.start}</p>
        <div className="jj-split">
          <div className="jj-card" style={{ background: C.panel2 }}><span className="jj-tag top">{isSub ? "Attacker goal" : "Top goal"}</span><div>{p.spar.topGoal}</div></div>
          <div className="jj-card" style={{ background: C.panel2 }}><span className="jj-tag bottom">{isSub ? "Defender goal" : "Bottom goal"}</span><div>{p.spar.bottomGoal}</div></div>
        </div>
        <h3 style={{ fontSize: 20, margin: "14px 0 6px" }}>Turn up the resistance</h3>
        {RESISTANCE_LADDER.map((l) => {
          const cue = l.level >= 2 && l.level <= 4 ? p.spar.cues[l.level - 2] : null;
          return (
            <div key={l.level} style={{ display: "flex", gap: 12, margin: "8px 0", alignItems: "flex-start" }}>
              <div className="display" style={{ minWidth: 56, background: BELT_BG[l.level - 1], color: BELT_FG[l.level - 1], border: l.level === 5 ? `1px solid ${C.text}` : "none", borderRadius: 10, textAlign: "center", padding: "6px 4px", fontWeight: 800 }}><span style={{ fontSize: 22 }}>{l.level}</span><div style={{ fontSize: 12, opacity: 0.85 }}>{l.pct}</div></div>
              <div><strong>{l.name}.</strong> {cue || l.text}</div>
            </div>
          );
        })}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
          <a className="jj-btn" href="#/timer">Start a round timer</a>
          <a className="jj-btn ghost" href={`#/plan?focus=${p.id}&level=4`}>Build a session around this</a>
        </div>
      </Section>
      {systems.length > 0 && (
        <Section wide title="Systems that start here">
          {systems.map((x) => <div key={x.id} style={{ margin: "8px 0" }}><a href="#/systems" style={{ color: C.blueLight, fontWeight: 800 }}>{x.name}</a> · {x.nodes.map((n) => n.label).join(" → ")}</div>)}
        </Section>
      )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", marginTop: 22, gap: 8 }}>
        {idx > 0 ? <a className="jj-btn ghost" href={posLink(POSITIONS[idx - 1].id)}>← {POSITIONS[idx - 1].name}</a> : <span />}
        {idx < POSITIONS.length - 1 ? <a className="jj-btn ghost" href={posLink(POSITIONS[idx + 1].id)}>{POSITIONS[idx + 1].name} →</a> : <span />}
      </div>
    </div>
  );
}

/* ---------- Systems ---------- */
export function SystemsView() {
  return (
    <div>
      <Head title="Systems">A system is three moves that answer each other. Their defense to one move opens the next, so you are never guessing. Follow the numbered arrows: when the situation on arrow 1 happens, do what it says and you land on the next corner.</Head>
      <div className="jj-grid" style={{ marginTop: 14 }}>
        {SYSTEMS.map((s) => (
          <div key={s.id} className="jj-card jj-sys">
            <SystemDiagram nodes={s.nodes} />
            <div>
              <h2 className="jj-h2">{s.name}</h2>
              <p style={{ margin: "0 0 10px" }}>{s.intro}</p>
              {s.edges.map(([when, then], i) => (
                <div key={i} style={{ margin: "7px 0" }}><span className="display" style={{ color: C.blueLight, fontWeight: 800, marginRight: 6 }}>{i + 1}</span><strong>{when}</strong><span className="jj-muted"> → </span>{then}</div>
              ))}
              <div style={{ marginTop: 10 }}><span className="jj-tag">The three moves</span> {s.nodes.map((n) => `${n.label} (${n.sub})`).join(" · ")}</div>
              <List items={s.tips} />
              <p style={{ margin: "10px 0 0" }}><strong style={{ color: C.blueLight }}>Drill:</strong> {s.drill}</p>
              <a href={posLink(s.from)} className="jj-muted" style={{ fontSize: 14 }}>Starts from → {byId[s.from].name}</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Drills ---------- */
export function DrillsView() {
  return (
    <div>
      <Head title="Solo drills">Everything here can be done alone on a mat or carpet. Move slowly and keep the movement clean before you add speed.</Head>
      <div className="jj-grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", alignItems: "start" }}>
        {SOLO_DRILLS.map((d) => (
          <details key={d.id} className="jj-card jj-sec" style={{ marginTop: 0 }}>
            <summary>{d.name}</summary>
            <div className="jj-muted" style={{ margin: "6px 0" }}>{d.focus} · <strong style={{ color: C.blueLight }}>{d.dose}</strong></div>
            <ol className="jj-list">{d.how.map((h, i) => <li key={i}>{h}</li>)}</ol>
            <p style={{ margin: "8px 0 0" }}><strong>Why:</strong> {d.why}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

/* ---------- Session planner ---------- */
function useQuery() {
  const q = window.location.hash.split("?")[1] || "";
  return Object.fromEntries(new URLSearchParams(q));
}

export function PlanView() {
  const q = useQuery();
  const [focus, setFocus] = useState(q.focus && byId[q.focus] ? q.focus : "closed-guard");
  const [minutes, setMinutes] = useState(45);
  const [partner, setPartner] = useState(true);
  const [target, setTarget] = useState([2, 3, 4, 5].includes(+q.level) ? +q.level : 4);
  const p = byId[focus];
  const isSub = p.role === "sub";
  const warm = WARMUPS.map((id) => SOLO_DRILLS.find((d) => d.id === id)).slice(0, minutes >= 45 ? 5 : 3);
  const warmMin = minutes >= 45 ? 8 : 5, coolMin = 4;
  const rest = minutes - warmMin - coolMin;
  const techMin = Math.round(rest * 0.25), drillMin = Math.round(rest * 0.25), sparMin = rest - techMin - drillMin;
  const perRound = sparMin >= 12 ? 3 : 2;
  const totalRounds = Math.max(1, Math.floor(sparMin / perRound));
  // Fill the available rounds with the top resistance levels first, then work back down so the session always ends at the goal level.
  const allLevels = []; for (let l = 2; l <= target; l++) allLevels.push(l);
  const levels = allLevels.slice(-Math.min(totalRounds, allLevels.length));
  const roundsPerLevel = Math.max(1, Math.floor(totalRounds / levels.length));
  const plannedRounds = roundsPerLevel * levels.length;
  const block = (title, mins, body) => (
    <div className="jj-card" style={{ marginTop: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><h2 className="jj-h2" style={{ marginBottom: 4 }}>{title}</h2><span className="display" style={{ color: C.blueLight, fontSize: 24, fontWeight: 800 }}>{mins} min</span></div>
      {body}
    </div>
  );
  const sel = { display: "flex", flexDirection: "column", fontWeight: 800, fontSize: 13, color: C.muted };
  return (
    <div>
      <Head title="Build a session">Pick a position and how long you have. The plan below fills in, timers included.</Head>
      <div className="jj-card" style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-end", marginTop: 10 }}>
        <label style={sel}>Focus position
          <select value={focus} onChange={(e) => setFocus(e.target.value)} style={{ marginTop: 4 }}>
            {FAMILIES.map((f) => <optgroup key={f.id} label={f.name}>{POSITIONS.filter((x) => x.family === f.id).map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</optgroup>)}
          </select>
        </label>
        <label style={sel}>Time
          <select value={minutes} onChange={(e) => setMinutes(+e.target.value)} style={{ marginTop: 4 }}>{[20, 30, 45, 60].map((m) => <option key={m} value={m}>{m} minutes</option>)}</select>
        </label>
        <label style={sel}>Training with
          <select value={partner ? "p" : "s"} onChange={(e) => setPartner(e.target.value === "p")} style={{ marginTop: 4 }}><option value="p">A partner</option><option value="s">Solo</option></select>
        </label>
        <label style={sel}>Resistance goal
          <select value={target} onChange={(e) => setTarget(+e.target.value)} style={{ marginTop: 4 }}>{[2, 3, 4, 5].map((l) => <option key={l} value={l}>Level {l} ({RESISTANCE_LADDER[l - 1].pct})</option>)}</select>
        </label>
      </div>

      {block("Warm-up", warmMin, <ol className="jj-list">{warm.map((d) => <li key={d.id}><strong>{d.name}</strong> · {d.dose}</li>)}</ol>)}
      {block("Learn it", techMin, <><p style={{ margin: "0 0 6px" }}><strong style={{ color: C.blueLight }}>{p.name}.</strong> {p.one}</p><List items={[...p.goals.slice(0, 2), ...p.moves.slice(0, 2).map(([n, h]) => `${n}: ${h}`)]} /> <a href={posLink(p.id)} style={{ color: C.blueLight, fontWeight: 800 }}>Open the full page →</a></>)}
      {block(partner ? "Drill it" : "Drill it (solo)", drillMin, <List items={partner ? p.partner : p.solo} />)}
      {partner
        ? block("Situational sparring", sparMin, <>
            <p style={{ margin: "0 0 8px" }}><strong>Start:</strong> {p.spar.start} Switch roles after each round. {isSub ? "Attacker" : "Top"} goal: {p.spar.topGoal} {isSub ? "Defender" : "Bottom"} goal: {p.spar.bottomGoal}</p>
            {levels.map((l) => (
              <div key={l} style={{ margin: "8px 0" }}><span className="jj-tag top">Level {l} · {RESISTANCE_LADDER[l - 1].pct}</span> <strong>{roundsPerLevel} round{roundsPerLevel > 1 ? "s" : ""} of {perRound} min.</strong> {l <= 4 ? p.spar.cues[l - 2] : RESISTANCE_LADDER[4].text}</div>
            ))}
            <Timer key={`${plannedRounds}-${perRound}`} work={perRound * 60} rest={30} rounds={plannedRounds} compact />
          </>)
        : block("Flow rounds (solo)", sparMin, <><p style={{ margin: "0 0 6px" }}>Shadow the position: move through the goals and moves above with an imaginary partner, then switch to the opposite side. Hold each finishing position for 3 seconds.</p><Timer key={`${totalRounds}-${perRound}`} work={perRound * 60} rest={30} rounds={totalRounds} compact /></>)}
      {block("Cool-down", coolMin, <List items={["Slow nasal breathing for one minute, sitting tall.", "Hip flexor, hamstring, and shoulder stretches for 30 seconds each.", "Write down one thing that worked and one question for your coach."]} />)}
    </div>
  );
}

/* ---------- 8-week cycle ---------- */
export function CycleView() {
  return (
    <div>
      <Head title="8-week cycle">Three sessions a week: learn it, drill it, then situational spar. Each session opens the session builder on that position at the resistance level shown. When you finish week 8, start again and aim one level higher.</Head>
      <div className="jj-grid" style={{ marginTop: 14 }}>
        {CURRICULUM.map((w) => (
          <div key={w.week} className="jj-card">
            <div className="jj-eyebrow">Week {w.week}</div>
            <h2 className="jj-h2">{w.theme}</h2>
            <p className="jj-muted" style={{ margin: "0 0 10px" }}>{w.why}</p>
            <div className="jj-grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))" }}>
              {w.sessions.map(([label, id, level, note], i) => (
                <a key={i} href={`#/plan?focus=${id}&level=${level}`} className="jj-card" style={{ display: "block", background: C.panel2, borderColor: "transparent", padding: "13px 15px" }}>
                  <span className="jj-tag">Session {i + 1} · {label}</span>
                  <div className="display" style={{ fontSize: 19, margin: "6px 0 2px" }}>{byId[id].name}</div>
                  <div className="jj-muted" style={{ fontSize: 14 }}>{note}</div>
                  <div style={{ marginTop: 6 }}><span style={{ display: "inline-block", width: 14, height: 14, borderRadius: "50%", background: BELT_BG[level - 1], border: `1px solid ${C.text}`, verticalAlign: "middle", marginRight: 6 }} /><span style={{ fontSize: 13, fontWeight: 800 }}>Level {level} · {RESISTANCE_LADDER[level - 1].pct}</span></div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Timer view ---------- */
export function TimerView() {
  return (
    <div className="jj-center jj-compact" style={{ textAlign: "center" }}>
      <h1>Round timer</h1>
      <div style={{ maxWidth: 860, margin: "10px auto 0" }}><Timer work={300} rest={60} rounds={5} /></div>
      <details style={{ maxWidth: 640, margin: "10px auto 0", fontSize: 14 }} className="jj-muted">
        <summary style={{ cursor: "pointer", fontWeight: 700 }}>Show it on a TV or an Apple TV</summary>
        <p style={{ margin: "8px 0 0" }}>Tap Full screen for a big ring and clock that fill the display. To show it on an Apple TV, mirror this screen with AirPlay (Screen Mirroring on an iPhone or iPad, or the AirPlay menu on a Mac) and it will fill the TV. The sound plays on the device you are using.</p>
      </details>
    </div>
  );
}

/* ---------- Progress ---------- */
export function ProgressView({ store }) {
  const total = POSITIONS.length;
  const counts = [0, 0, 0, 0, 0];
  POSITIONS.forEach((p) => { counts[store.getStatus(p.id)]++; });
  const points = counts.reduce((s, n, i) => s + n * i, 0), pct = points / (total * 4);
  return (
    <div>
      <Head title="Progress">Tap a position's status to move it up: not yet, learning, drilled, hits live, could teach it.</Head>
      <div className="jj-card" style={{ display: "flex", gap: 24, flexWrap: "wrap", margin: "10px 0 14px", alignItems: "center" }}>
        <ZenRing progress={pct} style={{ width: 136 }}><div className="display" style={{ fontSize: 28, fontWeight: 800 }}>{Math.round(pct * 100)}%</div></ZenRing>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {STATUS.map((n, i) => <div key={n} style={{ textAlign: "center" }}><StatusRing status={i} size={34} /><div className="display" style={{ fontSize: 34, fontWeight: 800, color: BELT_TEXT[i], lineHeight: 1.1 }}>{counts[i]}</div><div className="jj-muted" style={{ fontSize: 13 }}>{n}</div></div>)}
        </div>
        <div className="jj-muted" style={{ marginLeft: "auto" }}>of {total} positions</div>
      </div>
      {FAMILIES.map((f) => (
        <div key={f.id} style={{ margin: "16px 0" }}>
          <h2 className="jj-h2">{f.name}</h2>
          {POSITIONS.filter((p) => p.family === f.id).map((p) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.line}` }}>
              <StatusRing status={store.getStatus(p.id)} size={22} /><a href={posLink(p.id)} style={{ flex: 1, fontWeight: 700 }}>{p.name}</a>
              <Tag role={p.role} />
              <button className="jj-btn ghost" style={{ minWidth: 134, minHeight: 38, padding: "5px 10px", fontSize: 14, color: BELT_TEXT[store.getStatus(p.id)], borderColor: BELT_BG[store.getStatus(p.id)] }} onClick={() => store.cycle(p.id)}>{STATUS[store.getStatus(p.id)]}</button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- Reference: principles, rules, history, glossary ---------- */
function Sec({ id, title, hint, open, setOpen, children, nested }) {
  return (
    <details className={`jj-card jj-sec${nested ? " nested" : ""}`} open={!!open[id]} onToggle={(e) => { const v = e.currentTarget.open; setOpen((o) => (o[id] === v ? o : { ...o, [id]: v })); }}>
      <summary>{title}{hint && <span className="jj-sec-hint">{hint}</span>}</summary>
      <div className="jj-sec-body">{children}</div>
    </details>
  );
}

function Person({ p }) {
  return (
    <figure className="jj-person">
      <img src={`/images/bjj-history/${p.img}`} alt={p.alt} loading="lazy" />
      <figcaption>
        <strong>{p.name}</strong>{p.years && <span className="jj-muted"> · {p.years}</span>}
        <div className="jj-muted">{p.role}</div>
        <a className="jj-credit" href={p.src} target="_blank" rel="noopener noreferrer">{p.credit}</a>
      </figcaption>
    </figure>
  );
}

function HistoryBlock({ b }) {
  if (b.p) return <p>{b.p}</p>;
  if (b.h) return <h3 className="jj-h3">{b.h}</h3>;
  if (b.list) return <List items={b.list} />;
  if (b.people) return <div className="jj-people">{b.people.map((id) => <Person key={id} p={PEOPLE.find((x) => x.id === id)} />)}</div>;
  if (b.site) return <div className="jj-people"><Person p={{ ...SITE_PHOTO, name: "The Kodokan", years: "", role: "Judo's home in Tokyo" }} /></div>;
  return null;
}

const REF_IDS = ["principles", "rules", "history", ...HISTORY.map((h) => h.id), "people", "timeline", "glossary"];

export function ReferenceView() {
  const [open, setOpen] = useState({ principles: true });
  const setAll = (v) => setOpen(Object.fromEntries(REF_IDS.map((k) => [k, v])));
  const allPeople = PEOPLE.filter((p) => p.id !== "helio52");
  return (
    <div>
      <Head title="Reference">Principles, mat rules, the history of jiu-jitsu, and a glossary. Tap a section to open it.</Head>
      <div style={{ display: "flex", gap: 8, margin: "12px 0 4px" }}>
        <button className="jj-btn ghost" onClick={() => setAll(true)}>Expand all</button>
        <button className="jj-btn ghost" onClick={() => setAll(false)}>Collapse all</button>
      </div>

      <Sec id="principles" title="Principles" hint="How to think on the mat" open={open} setOpen={setOpen}>
        {PRINCIPLES.map((p) => <div key={p.title} style={{ margin: "10px 0" }}><strong style={{ color: C.blueLight }}>{p.title}.</strong> {p.text}</div>)}
      </Sec>

      <Sec id="rules" title="Home mat rules" hint="Safety first" open={open} setOpen={setOpen}>
        <List items={RULES} />
        <p className="jj-muted" style={{ fontSize: 14, marginBottom: 0 }}>This hub is a study companion. Follow your coach's rules at the gym first, and ask them about anything you're unsure about.</p>
      </Sec>

      <Sec id="history" title="History of jiu-jitsu" hint="From samurai to the UFC and your own mat" open={open} setOpen={setOpen}>
        <p className="jj-muted" style={{ marginTop: 0 }}>Brazilian jiu-jitsu grew out of Japanese judo and jujutsu, was reshaped by the Gracie family in Brazil, and spread to America. Open each part below. Photos are from Wikimedia Commons (public domain or CC0); tap a credit to see the original.</p>
        {HISTORY.map((h) => (
          <Sec key={h.id} id={h.id} title={h.title} hint={h.summary} open={open} setOpen={setOpen} nested>
            {h.blocks.map((b, i) => <HistoryBlock key={i} b={b} />)}
          </Sec>
        ))}
        <Sec id="people" title="Key figures" hint="Faces behind the story" open={open} setOpen={setOpen} nested>
          <div className="jj-people">{allPeople.map((p) => <Person key={p.id} p={p} />)}</div>
        </Sec>
        <Sec id="timeline" title="Timeline at a glance" hint="Fifteen dates" open={open} setOpen={setOpen} nested>
          <dl className="jj-timeline">{TIMELINE.map(([y, t]) => <div key={y}><dt>{y}</dt><dd>{t}</dd></div>)}</dl>
        </Sec>
      </Sec>

      <Sec id="glossary" title="Glossary" hint={`${GLOSSARY.length} plain-language terms`} open={open} setOpen={setOpen}>
        <Glossary />
      </Sec>
    </div>
  );
}

function Glossary() {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const list = GLOSSARY.filter(([t, m]) => !term || `${t} ${m}`.toLowerCase().includes(term));
  return (
    <div>
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the glossary" aria-label="Search the glossary" className="jj-search" />
      <dl className="jj-gloss">
        {list.map(([t, m]) => <div key={t}><dt>{t}</dt><dd>{m}</dd></div>)}
      </dl>
      {list.length === 0 && <p className="jj-muted">No matches.</p>}
    </div>
  );
}
