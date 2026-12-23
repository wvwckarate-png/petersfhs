import { MOLS } from "./Txt";
let bank; /** Drawings for the organic skills. */
export const loadBank = () => (bank ||= import("./bank.generated.js").then((b) => { for (const [k, v] of Object.entries(b.default)) MOLS.set(k, v); return true; }).catch((e) => { bank = null; throw e; }));
// Loads one unit (its words and questions, and its pictures) when it is needed.
const UNIT = import.meta.glob("./units/*.js"), FIG = import.meta.glob("./figs/*.js"), DRILL = import.meta.glob("./drills/*.js"), cache = {};
const file = (id) => id[0] + id.slice(1).padStart(2, "0") + ".js";
export const loadUnit = (id) => (cache[id] ||= Promise.all([UNIT["./units/" + file(id)](), FIG["./figs/" + file(id)](), DRILL["./drills/" + file(id)]?.()]).then(([u, f, d]) => { for (const [k, v] of Object.entries(f.default)) if (k.startsWith("m:")) MOLS.set(k.slice(2), v); return { id, ...u.default, drills: d?.default || [], figs: f.default }; }).catch((e) => { delete cache[id]; throw e; }));
