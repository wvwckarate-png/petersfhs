// The one-time walkthrough, /sat/start: how the game works. Saved under its own key, "sat-start-v1" (never rename it), as { step, done: time finished }.
// It is not a skill: it is never on the review schedule, and it never comes back once it's done.
import { useEffect, useState } from "react";
import { storage } from "../../../lib/storage";
import { onSession } from "../../../lib/cloud";
import { read as readPlan } from "./store";

const KEY = "sat-start-v1";
export const START = "/sat/start", START_NAME = "Start here: how to beat this game";
export const readStart = () => { try { return { step: 0, done: 0, ...JSON.parse(storage.getSync(KEY)) }; } catch { return { step: 0, done: 0 }; } };
export function saveStart(x) { const old = readStart(); storage.setSync(KEY, JSON.stringify({ ...old, ...x, done: old.done || x.done || 0 })); window.dispatchEvent(new Event("sat-start")); }
export function useStart() {
  const [s, set] = useState(readStart);
  useEffect(() => {
    const load = () => set(readStart()), ev = ["storage", "focus", "sat-start"]; ev.forEach((e) => window.addEventListener(e, load));
    const off = onSession(load);
    return () => { ev.forEach((e) => window.removeEventListener(e, load)); off(); };
  }, []);
  return s;
}
/** True for a student who has a plan and hasn't done the walkthrough. Lessons, reviews and workouts wait for it (math/Shell.jsx). */
export const mustStart = () => !!readPlan().plan && !readStart().done;
