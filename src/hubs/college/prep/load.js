// Loads one unit (its words and questions, and its pictures) when it is needed.
const UNIT = import.meta.glob("./units/*.js"), FIG = import.meta.glob("./figs/*.js"), cache = {};
const file = (id) => id[0] + id.slice(1).padStart(2, "0") + ".js";
export const loadUnit = (id) => (cache[id] ||= Promise.all([UNIT["./units/" + file(id)](), FIG["./figs/" + file(id)]()]).then(([u, f]) => ({ id, ...u.default, figs: f.default })).catch((e) => { delete cache[id]; throw e; }));
