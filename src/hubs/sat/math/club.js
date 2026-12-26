// The 800 Club: ranks earned with patches (one patch for each math question type), and the two timed sets.
export const RANKS = [[0, "Walk-on"], [1, "Rookie"], [6, "Starter"], [14, "Closer"], [26, "All-Star"], [41, "Hall of Famer"]];
/** { name, next: [patches, name] or null } for a number of patches. The last rank always means every patch there is. */
export function rank(n, of) {
  const list = RANKS.map(([k, name], i) => [i === RANKS.length - 1 ? of : k, name]), i = list.findLastIndex(([k]) => n >= k);
  return { name: list[i][1], i, next: list[i + 1] || null };
}
/** How many questions each area gets in a set of 10, about like the real test. */
export const MIX = { algebra: 3, advanced: 4, data: 1, geometry: 2 };
export const SLOW = 150; // seconds: past this, on the real test, it is time to guess, mark it and come back
export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, "0")}`;
