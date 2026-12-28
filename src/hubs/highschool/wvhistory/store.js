// Saved progress for the West Virginia course. Two keys, never renamed: the plan ("-cards-v1" at the end, so the parent page can read it) and the plain answers, which the home page counts.
import { useCallback, useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { today } from "../../sat/review/schedule";
import { EMPTY, advance, note, rank, result, start } from "./engine";
import { FIND } from "./content";

export const KEY = "highschool-wv-history-plan-cards-v1", ANSWERS = "highschool-wv-history-mcq-progress-v1", CARDS = "highschool-wv-history-cards-v1", ESSAY = "highschool-wv-history-essay-v1";
export const get = (k, or) => { try { return JSON.parse(storage.getSync(k)) || or; } catch { return or; } };
export const put = (k, v) => { storage.setSync(k, JSON.stringify(v)); window.dispatchEvent(new Event("wv-plan")); };
export const read = () => ({ ...structuredClone(EMPTY), ...get(KEY, {}) });
export const update = (fn) => { const s = read(), day = today(); for (const k of Object.keys(s.open)) if (s.open[k].res && s.open[k].day < day) delete s.open[k]; fn(s, day); s.ts = Date.now(); put(KEY, s); return s; };
const useKey = (load) => { const [s, set] = useState(load), again = useCallback(() => set(load()), [load]); useEffect(() => { const ev = ["storage", "focus", "wv-plan"]; ev.forEach((e) => window.addEventListener(e, again)); const off = onSession(again); return () => { ev.forEach((e) => window.removeEventListener(e, again)); off(); }; }, [again]); return s; };
export const usePlan = () => useKey(read);
const cards = () => get(CARDS, {}); export const useCards = () => useKey(cards);
export const logOf = (s, day) => (s.log[day] ||= { n: 0, r: 0, x: 0, q: 0, ok: 0 });

/** Starts a round, or picks up the one already going. Keys: "l:1.2" a lesson's questions, "r:1.2" its review, "p:3" practice, "w" weak spots, "t:t1" a practice test. */
export const begin = (key, ids, more = {}) => ids.length && update((s, day) => { if (!s.open[key] || s.open[key].res) s.open[key] = { day, ids, a: {}, ok: {}, ...more }; });
export const drop = (key) => update((s) => { delete s.open[key]; });
const record = (ids, a) => { const all = get(ANSWERS, {}); for (const id of ids) if (a[id] >= 0) all[id] = { selected: a[id], correct: a[id] === FIND[id].correct, ts: Date.now() }; put(ANSWERS, all); };
function prizes(s, was) { const now = rank(s), res = {}; if (now.name !== was.name) res.belt = now.name; else if (now.stripes > was.stripes) { res.stripe = now.stripes; res.on = now.name; } const u = now.per.find((x, i) => x.won === x.n && was.per[i].won < x.n); if (u) res.unit = u.u; return res; }
/** One answer in a round (not a test). The last one grades the round. */
export function answer(key, id, choice) {
  const ok = choice < 0 || choice === FIND[id]?.correct; if (choice >= 0) record([id], { [id]: choice });
  update((s, day) => {
    const o = s.open[key]; if (!o || o.a[id] !== undefined) return;
    o.a[id] = choice; o.ok[id] = ok ? 1 : 0; note(s, id, ok, day); s.seen[id] = day; const l = logOf(s, day); l.q++; if (ok) l.ok++;
    if (Object.keys(o.a).length < o.ids.length) return;
    const was = rank(s), [kind, sk] = key.split(":"), n = o.ids.length, right = o.ids.filter((x) => o.ok[x]).length, res = { ok: right, n };
    if (kind === "l" && !s.c[sk]) { s.c[sk] = start(day); l.n++; res.first = 1; }
    if (kind === "r" && s.c[sk]) { const first = !s.c[sk].won; res.how = result(right, n); s.c[sk] = advance(s.c[sk], res.how, day); res.due = s.c[sk].due; l.r++; if (res.how !== "pass") l.x++; if (first && s.c[sk].won) res.won = 1; }
    if (kind === "w") l.w = (l.w || 0) + 1;
    o.res = { ...res, ...prizes(s, was) };
  });
}
/** Test answers can be changed until the test is handed in. */
export const mark = (key, id, choice, sec) => update((s) => { const o = s.open[key]; if (o && !o.res) { if (id) o.a[id] = choice; o.sec = sec; } });
export function finish(key, sec) {
  let done = null; const s0 = read().open[key]; if (!s0 || s0.res) return; record(s0.ids, s0.a);
  update((s, day) => {
    const o = s.open[key], u = {}; let right = 0; const l = logOf(s, day);
    for (const id of o.ids) { const f = FIND[id], ok = o.a[id] === f.correct; o.ok[id] = ok ? 1 : 0; if (ok) right++; const x = (u[f.unit] ||= [0, 0]); x[1]++; if (ok) x[0]++; note(s, id, ok, day); s.seen[id] = day; l.q++; if (ok) l.ok++; }
    l.t = (l.t || 0) + 1; o.sec = sec; o.res = { ok: right, n: o.ids.length }; done = { id: key.slice(2), at: Date.now(), day, ok: right, n: o.ids.length, sec, u }; s.tests = [...s.tests, done].slice(-40);
  });
}
