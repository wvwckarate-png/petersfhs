// Every skill in the course, in the order to learn them. Math, Desmos and Reading take turns, because mixing beats marathons.
// Nothing comes before what it needs: NEEDS in scripts/check-sat-review.mjs lists that for every skill. Changing the order is safe for saved plans (skills already learned stay learned).
import { TYPE as M } from "../math/types/index.js";
import { MOVE } from "../math/desmosMoves.js";
import { FAST, TYPE as R } from "../rw/types.js";

export const PATH = `d:settings d:arrow m:lin-eq d:solve r:bound m:lin-expr d:oneline m:ratios m:percents r:words d:store m:lin-word m:lin-interpret r:trans
m:lin-graph r:commas d:points m:lin-func d:system m:sys-solve r:form d:window m:sys-word d:function r:colons m:functions r:synth m:equiv d:equivalent d:quadratic m:quad-solve d:yline r:ideas
m:vertex r:apos d:shift d:split m:rad-abs r:purpose d:anyletter r:tense m:pct-change d:mystery m:lin-ineq d:inequality d:whole r:evidence m:discriminant r:verbform d:count m:num-sol d:nosol m:exponents d:choices r:data
m:quad-word r:pronouns d:stats m:center-spread m:nonlin-sys d:slider r:infer m:exp-model r:modifiers d:regression d:zeros m:poly-zeros r:cross d:plugin d:unknowns m:rational m:avg-missing
d:regression2 m:two-way m:isolate d:identity m:scatter m:samples d:fourup m:area m:angles d:formula m:volume m:right-tri d:distance m:similar m:trig d:circle m:circle-eq m:arcs m:unit-circle m:tangents d:circleline`.split(/\s+/);

/** The short English plan: only the skills that raise a score fastest (rw/types.js). */
export const LITE = FAST.map((x) => "r:" + x);

/** Skills added after students had already made plans. A plan made before then gets a later finish line, instead of looking like it fell behind. */
export const ADDED = ["m:unit-circle", "m:tangents", "d:whole", "d:shift", "d:unknowns", "d:circleline", "r:commas", "r:colons", "r:apos", "r:tense", "r:verbform", "r:pronouns", "r:modifiers"];

/** { kind, name, to, what } for a skill id, or null if the skill no longer exists. */
export function skill(id) {
  const k = id[0], x = id.slice(2);
  if (k === "m" && M[x]) return { kind: "Math", name: M[x].name, to: `/sat/math/${x}` };
  if (k === "r" && R[x]) return { kind: "Reading and Writing", name: R[x].name, to: `/sat/reading/${x}` };
  if (k === "d" && MOVE[x]) return { kind: "Desmos", name: MOVE[x].name, to: `/sat/math/desmos/${x}` };
  return null;
}
