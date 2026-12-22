// The check boxes on the Playbook page. Saved under "sat-plan-v1" as { [id]: time } (never rename it).
import { useEffect, useState } from "react";
import { storage } from "../../lib/storage";
import { onSession } from "../../lib/cloud";
const KEY = "sat-plan-v1", read = () => { try { return JSON.parse(storage.getSync(KEY)) || {}; } catch { return {}; } };
export function useSaved() {
  const [s, set] = useState(read);
  useEffect(() => { const h = () => set(read()); window.addEventListener("focus", h); const off = onSession(h); return () => { window.removeEventListener("focus", h); off(); }; }, []);
  return [s, (id) => { const n = { ...read() }; if (n[id]) delete n[id]; else n[id] = Date.now(); storage.setSync(KEY, JSON.stringify(n)); set(n); }];
}
