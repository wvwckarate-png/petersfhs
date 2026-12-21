import { useEffect, useRef } from "react";

/*
  Keyboard answers for a multiple-choice question: A-E or 1-5 pick choice A-E.
  Render <ChoiceHotkeys q={q} onPick={selectChoice} /> next to the question that is on screen
  (only one at a time); it renders nothing.
*/

/** Choice index for a key press (a/A/1 -> 0 ... e/E/5 -> 4), or -1. */
export function choiceIndexForKey(key) {
  if (/^[a-eA-E]$/.test(key)) return key.toUpperCase().charCodeAt(0) - 65;
  if (/^[1-5]$/.test(key)) return Number(key) - 1;
  return -1;
}

/** True when a key press should be left alone (typing in a field, or a modifier shortcut). */
export function ignoreHotkey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return true;
  const t = e.target || {};
  const tag = (t.tagName || "").toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || !!t.isContentEditable;
}

export default function ChoiceHotkeys({ q, onPick }) {
  const ref = useRef({ q, onPick });
  ref.current = { q, onPick };
  useEffect(() => {
    function onKey(e) {
      if (ignoreHotkey(e)) return;
      const { q: cur, onPick: pick } = ref.current;
      const idx = choiceIndexForKey(e.key);
      if (!cur || idx < 0 || idx >= (cur.choices || []).length) return;
      e.preventDefault();
      pick(cur, idx);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
