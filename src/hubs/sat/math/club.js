// The 800 Club: jiu-jitsu belts earned with patches (one patch for each math question type), and the two timed sets.
// from = patches needed. Each belt before black has four stripes, spread evenly on the way to the next one. Black always means every patch there is.
export const BELTS = [["White", 0], ["Blue", 8], ["Purple", 18], ["Brown", 29], ["Black", 41]];
const stripeAt = (from, to, k) => from + Math.max(k, Math.floor(((to - from) * k) / 5));
/** The belt for a number of patches: { i, name: "White", stripes: 0 to 4, label, next: { need: patches to go, what } or null at black }. */
export function rank(n, of) {
  const start = BELTS.map(([, k], i) => (i === BELTS.length - 1 ? of : k)), i = start.findLastIndex((k) => n >= k), name = BELTS[i][0];
  if (i === BELTS.length - 1) return { i, name, stripes: 0, label: "Black belt", next: null };
  const stripes = [1, 2, 3, 4].filter((k) => n >= stripeAt(start[i], start[i + 1], k)).length;
  const next = stripes < 4 ? { need: stripeAt(start[i], start[i + 1], stripes + 1) - n, what: "your next stripe" } : { need: start[i + 1] - n, what: `your ${BELTS[i + 1][0].toLowerCase()} belt` };
  return { i, name, stripes, label: `${name} belt${stripes ? `, ${stripes} ${stripes === 1 ? "stripe" : "stripes"}` : ""}`, next };
}
/** How many questions each area gets in a set of 10, about like the real test. */
export const MIX = { algebra: 3, advanced: 4, data: 1, geometry: 2 };
/** Questions from each area in one whole module (22), from the College Board's own numbers: about 35% algebra, 35% advanced math, 15% data, 15% geometry. */
export const MODULE = { mod1: { algebra: 8, advanced: 7, data: 4, geometry: 3 }, mod2: { algebra: 7, advanced: 8, data: 3, geometry: 4 } };
export const SLOW = 150; // seconds: past this, on the real test, it is time to guess, mark it and come back
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, "0")}`;
