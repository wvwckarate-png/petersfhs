// Builds src/hubs/sat/vocab/core.js: the 250 high-yield SAT words (and their practice questions) picked from the full
// 1,000-word archive in content.js. Word and question ids stay the same, so saved progress still counts.
// To change the list, edit CORE and run: node scripts/build-vocab-core.mjs
import { writeFileSync } from "node:fs";
import { WORDS, QUESTIONS } from "../src/hubs/sat/vocab/content.js";

const CORE = [
  ["easy", "Reasoning", "Infer Conclude Justify Verify Contradict Illustrate Interpret Clarify Evaluate Relevant Coherent Consistent Evident Plausible Presume Rational Resolve Sustain Sound Criteria Consensus Anecdote Ascertain Assess Attribute"],
  ["easy", "Describing Things", "Subtle Stark Ample Distinct Uniform Diverse Comparable Akin Rigid Crucial Concise Abrupt Gradual Persistent Versatile Obsolete Pervasive Dormant Elaborate Dynamic Eclectic Ornate Mundane Cumulative Dearth"],
  ["easy", "Actions & Attitudes", "Reluctant Indifferent Conceal Pursue Exceed Surpass Adept Adhere Allege Alleviate Appease Apathetic Circumvent Compensate Complement Constrain Counteract Deter Dispel Disclose Dissent Elicit Elude Emulate Engender"],
  ["moderate", "Argument & Evidence", "Concede Refute Contend Compelling Credible Skeptical Bias Objective Subjective Substantiate Corroborate Undermine Bolster Discredit Endorse Dubious Articulate Premise Rationale Conjecture Hypothetical Empirical Discern Scrutinize Assert"],
  ["moderate", "Change & Growth", "Volatile Fluctuate Transient Erratic Precarious Sporadic Wane Dwindle Proliferate Diminish Deteriorate Erode Stagnate Augment Amplify Cultivate Foster Exacerbate Mitigate Curtail Flourish Drastic Intermittent Ephemeral Innovate"],
  ["moderate", "Clear & Unclear", "Ambiguous Nuance Paradox Anomaly Feasible Extrapolate Comprehensive Synthesize Explicit Cryptic Enigmatic Convoluted Opaque Obscure Elucidate Precise Lucid Ubiquitous Prevalent Redundant Superfluous Scarce Abundant Novel Arbitrary"],
  ["moderate", "People & Qualities", "Ambivalent Pragmatic Idealistic Cynical Complacent Meticulous Prudent Tenacious Reticent Contentious Conventional Deliberate Spontaneous Haphazard Inherent Innate Adamant Affinity Malleable Nascent Myriad Inhibit Induce Reconcile Speculative"],
  ["difficult", "Scholarly Words", "Rigorous Discrete Definitive Exhaustive Cogent Salient Pertinent Quintessential Exemplary Paramount Indispensable Integral Seminal Authoritative Scrupulous Ironic Rhetorical Satirical Didactic Terse Verbose Hyperbole Understatement Paradigm Tenet"],
  ["difficult", "Same & Different", "Distinguish Differentiate Discrepancy Disparate Divergent Congruent Incongruous Antithetical Juxtapose Analogous Synonymous Disparity Equivocal Connotation Implicit Delineate Idiosyncratic Transcend Dichotomy Abstract Dogmatic Ideology Censure Pejorative Derogatory"],
  ["difficult", "Hidden & Hard to Pin Down", "Profound Conundrum Ostensible Facade Covert Insidious Benign Innocuous Deleterious Gratuitous Elusive Inexplicable Indeterminate Esoteric Arcane Tangential Circuitous Obfuscate Diffuse Impervious Unassuming Ostentatious Pretentious Affable Perfunctory"],
];
const all = new Map(Object.values(WORDS).flat().map((w) => [w.word, w])), qs = new Map(Object.values(QUESTIONS).flat().map((q) => [q.wordId, q]));
const decks = [], words = {}, questions = {}, used = new Set(), n = {};
for (const [difficulty, name, list] of CORE) {
  n[difficulty] = (n[difficulty] || 0) + 1; const id = `core-${difficulty}-${n[difficulty]}`;
  words[id] = list.split(" ").map((w) => { if (!all.has(w) || used.has(w)) throw new Error(`${used.has(w) ? "Twice" : "Not in the archive"}: ${w}`); used.add(w); return all.get(w); });
  questions[id] = words[id].map((w) => { if (!qs.has(w.id)) throw new Error("No question: " + w.word); return qs.get(w.id); });
  decks.push({ id, difficulty, position: n[difficulty], name });
}
if (used.size !== 250) throw new Error("Expected 250 words, got " + used.size);
const diffs = [{ id: "easy", name: "Easy", subtitle: "Start here" }, { id: "moderate", name: "Moderate", subtitle: "The heart of the SAT list" }, { id: "difficult", name: "Difficult", subtitle: "For the hardest questions" }];
const out = (k, v) => `export const ${k} = ${JSON.stringify(v, null, 1)};\n`;
writeFileSync(new URL("../src/hubs/sat/vocab/core.js", import.meta.url), "// Made by scripts/build-vocab-core.mjs. Don't edit by hand.\n" + out("DIFFICULTIES", diffs) + out("DECKS", decks) + out("WORDS", words) + out("QUESTIONS", questions));
console.log("250 words in", decks.length, "decks");
