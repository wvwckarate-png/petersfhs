// College Prep previews.   /college/prep-chem115   /college/prep-chem115/3   /college/prep-chem115/gym   /college/prep-chem115/gym/molar   /college/review
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import NotFoundPage from "../../../NotFoundPage";
import { PREP_COURSES } from "../courses";
import { streak, today } from "../../sat/review/schedule";
import { GYM } from "./gym";
import { GymHome, GymSkill } from "./GymPage";
import { UNITS } from "./index.generated";
import ReviewPage from "./ReviewPage";
import Shell from "./ui";
import { BOOK } from "./book";
import UnitPage from "./UnitPage";
import { due, level, usePrep } from "./store";

const css = `.ph-today{display:flex; flex-wrap:wrap; align-items:center; gap:14px 24px; background:#002855; color:#fff; border-radius:18px; padding:22px 26px; margin:0 0 18px; text-decoration:none;} .ph-today b{font:800 22px 'Manrope',sans-serif; display:block;} .ph-today span.g{background:#EAAA00; color:#231A00; font-weight:800; border-radius:100px; padding:11px 24px;} .ph-today p{margin:2px 0 0; color:#D7E2F2; font-size:16.5px;}
.ph-u{display:grid; grid-template-columns:46px minmax(0,1fr) auto; gap:4px 16px; align-items:center; background:#fff; border:1px solid #E2E6EE; border-radius:16px; padding:15px 19px; margin:0 0 11px; text-decoration:none; color:#26313F;} .ph-u:hover{border-color:#8CA3C4;} .ph-n{width:44px; height:44px; border-radius:50%; background:#E6EBF3; color:#002855; display:grid; place-items:center; font:800 18px 'Manrope',sans-serif;} .ph-u.done .ph-n{background:#2F855A; color:#fff;} .ph-u.now{border:2px solid #EAAA00; background:#FFFDF4;} .ph-u b{font:800 18.5px/1.3 'Manrope',sans-serif; color:#002855;} .ph-u small{display:block; font-size:16px; color:#46536A; line-height:1.45;}
.ph-d{display:flex; gap:5px;} .ph-d i{width:15px; height:15px; border-radius:50%; background:#fff; border:2px solid #B9C4D4;} .ph-d .l1{background:#FFE08A; border-color:#D99E00;} .ph-d .l2{background:#8CC5A2; border-color:#4C9A6B;} .ph-d .l3{background:#2F855A; border-color:#2F855A;} .ph-key{display:flex; flex-wrap:wrap; gap:8px 20px; font-size:15.5px; color:#46536A; margin:0 0 14px;} .ph-key span{display:inline-flex; align-items:center; gap:7px;}
@media (max-width:560px){ .ph-u{grid-template-columns:46px minmax(0,1fr);} .ph-d{grid-column:2;} }`;
const HOW = [["Predict", "Guess before you're taught. Being wrong first makes the right answer stick. It's annoying, and it works."], ["Get the picture", "One image, one story. Then four or five ideas, each with a worked example you can steal."], ["Sit with the tutor", "In organic: a recipe, one solved together, then you drive. Skills, not speeches."], ["Play with it", "Spot the lie, put things in order, draw it from memory."], ["Prove it", "A short exit check with old material mixed in, then teach it back in your own words."], ["Keep it", "Everything comes back after 1, 3 and 7 days, until you couldn't forget it if you tried."]];
const PITCH = {
  c: ["Walk in already speaking chemistry", "Freshman chemistry has a reputation. Mostly it's earned by people meeting the mole, molarity and electron orbitals in the same six weeks, at 9 a.m. You're going to meet them now, in private, with snacks."],
  b: ["Walk in already knowing the story", "Freshman biology buries people in words: hundreds of them, arriving weekly. The trick is that underneath the words there are about a dozen good stories. Learn the stories now, and in the fall the words will have somewhere to go."],
  o: ["Walk in able to push the arrows", "Organic chemistry is famous for making people cry over flashcards. Here's what they weren't told: it's a language, not a list. Electrons go from where there are plenty to where there aren't enough. Learn to follow them with a pencil, and a thousand reactions turn into about ten."],
  a: ["Walk in knowing how living things work", "Second semester goes from bacteria to brains in fifteen weeks, and it can feel like a trip through a museum at a dead run. It's really the same few problems over and over: get food, get oxygen, don't dry out, send a message, make more of yourself. Learn the problems first, and every animal and plant is just another answer."],
  d: ["Walk in already knowing the trick", "Second-semester chemistry looks like ten subjects and is really about three: how fast, how far, and which way. The same small fraction, products over reactants, comes back in half the units wearing a different hat. Meet it now, play with the labs, and by spring you'll be the one explaining it."],
  p: ["Walk in with the pictures already in your head", "Physics scares people because it looks like algebra. It isn't, really. It's about ten pictures: a ball in the air, a box on a ramp, two carts, a seesaw. If the picture is right, the algebra is short. If it's wrong, no amount of algebra will save you. So here we play with the pictures first, and there's a working lab in every unit."],
  q: ["Get comfortable with things you can't see", "The first physics course was about things you can throw. This one is about things you can't see: charge, fields, current, light. That's what makes it feel slippery, and it's why this preview is full of things to poke. Push the charges around, light the bulbs, bend the laser. When your professor draws a field line on the board, you'll already know what it does."],
  s: ["Learn who's in charge in there", "Biology told you what the parts are. This course asks what they're for, and who gives the orders. The secret is that it's nearly all one idea: something changes, somebody notices, somebody fixes it. Learn to spot that loop, and thirteen units turn into one unit wearing different hats. There's a lot to poke along the way: run a heart, starve a muscle, turn the thermostat up."],
  r: ["Walk in with the pattern already in your head", "Second semester is mostly one group, C=O, having the same argument with different visitors. If you can see where the electrons want to go, you can predict most of this course before anyone teaches it to you. So let's practice predicting."],
};
export default function PrepPage() {
  const { courseId, part, sub } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, [courseId, part, sub]);
  if (courseId === "review") return <ReviewPage />;
  const c = PREP_COURSES.find((x) => x.id === courseId), L = c?.k, list = c ? UNITS.filter((u) => u.id[0] === L) : [];
  if (!c) return <NotFoundPage />;
  if (part === "gym") return sub ? (GYM[sub] ? <GymSkill key={sub} c={c} id={sub} /> : <NotFoundPage />) : <GymHome c={c} />;
  if (part) { const u = list.find((x) => x.id === L + part); return u && !sub ? <UnitPage key={u.id} c={c} id={u.id} list={list} /> : <NotFoundPage />; }
  return <Home c={c} list={list} />;
}
export function TodayCard() {
  const s = usePrep(), d = due(s).length, n = Object.keys(s.c).length, run = streak(s.log, today());
  if (!n) return null;
  return <Link className="ph-today" to="/college/review"><div style={{ flex: "1 1 300px" }}><b>Daily review</b><p>{d ? `${d} ${d === 1 ? "thing is" : "things are"} due. Ten minutes now saves you an hour in October.` : "Nothing is due today. Learn something new so we have something to test."}{run > 1 ? ` ${run} days in a row.` : ""}</p></div>{d > 0 && <span className="g">Start</span>}</Link>;
}
function Home({ c, list }) {
  const s = usePrep(), done = list.filter((u) => s.u[u.id]?.done).length, now = list.find((u) => !s.u[u.id]?.done), pitch = PITCH[c.k], gym = Object.entries(GYM).filter(([, g]) => g.c === c.k);
  return <Shell title={`${c.name} preview`} css={css}>
    <TodayCard />
    <section className="cp-card"><p className="cp-kick">{c.code}</p><h2>{done === list.length ? "You've previewed the whole course" : pitch[0]}</h2>
      <p className="cp-lead">{pitch[1]}</p>
      <p style={{ margin: "14px 0 0" }}><b>{done} of {list.length} units done.</b> Each one takes 60 to 90 minutes, and you can stop anywhere. It saves your place.</p>
      {now && <p style={{ margin: "16px 0 0" }}><Link className="cp-btn gold" to={`/college/${c.id}/${now.n}`}>{s.u[now.id]?.step ? "Keep going" : "Start"}: Unit {now.n}, {now.name}</Link></p>}</section>
    <section><div className="ph-key" aria-label="What the dots mean">{["Not yet", "Learning", "Familiar", "Solid"].map((t, i) => <span key={t} className="ph-d"><i className={`l${i}`} />{t}</span>)}</div>
      {list.map((u) => <Link key={u.id} className={`ph-u${s.u[u.id]?.done ? " done" : u === now ? " now" : ""}`} to={`/college/${c.id}/${u.n}`}><span className="ph-n">{s.u[u.id]?.done ? "✓" : u.n}</span><span><b>{u.name}</b><small>{u.q}</small></span><span className="ph-d" aria-label={`${u.ideas.length} ideas`}>{u.ideas.map((t, i) => <i key={i} title={t} className={`l${level(s.c[`i:${u.id}.${i}`])}`} />)}</span></Link>)}</section>
    {gym.length > 0 && <section className="cp-card" style={{ marginTop: 22 }}><h3>The skill gym</h3><p style={{ margin: "5px 0 14px" }}>{gym.length} skills with fresh numbers every time. Reps, basically. Nobody ever watched their way to a bench press.</p><Link className="cp-btn" to={`/college/${c.id}/gym`}>Open the gym</Link></section>}
    {BOOK[c.k] && <section className="cp-card"><h3>Got Klein's book? Use them together</h3><p style={{ margin: "5px 0 10px" }}>David Klein's <em>Organic Chemistry as a Second Language</em> is a favorite of pre-med students because it teaches skills one at a time. Our "Tutor time" works the same way, with our own problems and worse jokes. Do the unit here first, then the matching chapter for more practice. These chapter numbers match the 5th edition of both books. In another edition, go by the title.</p><details><summary style={{ cursor: "pointer", fontWeight: 800, color: "#002855" }}>Which chapter goes with which unit</summary><ul style={{ margin: "10px 0 0", paddingLeft: 22 }}>{BOOK[c.k].map(([n, t]) => <li key={n} style={{ marginBottom: 6 }}><b>Unit{n.includes("and") ? "s" : ""} {n}:</b> {t}</li>)}</ul></details></section>}
    <section className="cp-card"><h3>How each unit works</h3><ol style={{ margin: "10px 0 0", paddingLeft: 24 }}>{HOW.filter(([a]) => BOOK[c.k] || a !== "Sit with the tutor").map(([a, b]) => <li key={a} style={{ marginBottom: 8 }}><b>{a}.</b> {b}</li>)}</ol><p style={{ margin: "14px 0 0" }}>This is the preview. When the semester starts, switch to the <Link to={`/college/${c.full}`} style={{ color: "#002855", fontWeight: 800 }}>full {c.code} course</Link> for every detail.</p></section>
  </Shell>;
}
