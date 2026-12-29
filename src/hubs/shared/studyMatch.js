// Which study-guide section teaches a question. Plain functions, so scripts/build-college-plans.mjs can use them too.
import { parseSections } from "./useSectionProgress";
import { questionList } from "./newMaterial";

/*
  How the "Study this" links (studyLinks.jsx) pick a section: from a question (practice, missed review, or an exam report) to the study-guide
  section that teaches it, and a bar that brings the student back to the question afterwards.

  Which section?
    1. A question whose topic starts with a section number ("6.1 DNA Replication") goes straight there.
    2. Otherwise the question's words (topic, stem, correct answer, explanation) are matched against each
       section of its unit's guide (BM25-style, with section titles weighted up). Practice questions whose
       topic names their section are added to that section's text, so exam questions match the way similar
       practice questions are filed. Questions that share a topic label ("Hormones") were written for the same
       section, so the whole group also votes. When the runner-up scores close to the winner, both are offered.
  Matchers are built lazily, one unit at a time, and cached per guide.
*/

const STOP = new Set(("the a an of and or to in is are was were be been being for on with as by at from that this these those it its " +
  "which what who whom whose when where why how than then into onto over under about between does do did not no yes can could would " +
  "should will may might must if but so such each any all most more less many much some other another only also very same both either " +
  "neither one two three four five correct answer choice wrong because there their they them he she his her we you your our has have had " +
  "statement best following true false likely").split(" "));

function tokens(s) {
  return String(s || "")
    .replace(/<(svg|style|script)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\{\{[^}]*\}\}/g, " ")
    .toLowerCase().replace(/[^a-z0-9α-ω+\- ]+/g, " ").split(/\s+/)
    .map((w) => w.replace(/^-+|-+$/g, ""))
    .filter((w) => w.length > 2 && !STOP.has(w))
    .map((w) => w.replace(/ies$/, "y").replace(/([^s])s$/, "$1"));
}

// Sections that summarize a whole unit would win too many matches; they are skipped when the unit has others.
export const SUMMARY_RE = /exam prep|how to prepare|game plan|practice|answer key|unit review|review questions|what .* will ask/i;
const SECNUM_RE = /^(\d+\.\d+)\b/;

function sectionsOf(html) {
  const list = parseSections(html);
  if (!list.length) return [];
  const pos = list.map((s) => {
    const m = html.match(new RegExp(`<h2[^>]*\\sid="${s.id}"`));
    return m ? m.index : -1;
  });
  return list.map((s, i) => {
    const start = pos[i];
    const later = pos.filter((p) => p > start);
    const end = later.length ? Math.min(...later) : html.length;
    return { ...s, body: start >= 0 ? html.slice(start, end) : "" };
  });
}

const VOTE = 0.7; // how much a question's topic group counts next to its own words

function buildUnitMatcher(html, labeled, bank) {
  const all = sectionsOf(html);
  const usable = all.filter((s) => !SUMMARY_RE.test(s.title));
  const secs = usable.length ? usable : all;
  if (!secs.length) return null;
  const docs = secs.map((s) => {
    const tf = {};
    const add = (t, k) => tokens(t).forEach((w) => { tf[w] = (tf[w] || 0) + k; });
    add(s.body, 1);
    (labeled[s.id] || []).forEach((q) => { add(q.stem, 1); add(q.choices?.[q.correct], 2); add(q.explanation, 1); });
    const len = Object.values(tf).reduce((a, b) => a + b, 0);
    return { id: s.id, title: s.title, titleWords: new Set(tokens(s.title)), tf, len };
  });
  const N = docs.length;
  const avg = docs.reduce((a, d) => a + d.len, 0) / N || 1;
  const df = {};
  docs.forEach((d) => Object.keys(d.tf).forEach((w) => { df[w] = (df[w] || 0) + 1; }));
  const idf = (w) => Math.log(1 + (N - (df[w] || 0) + 0.5) / ((df[w] || 0) + 0.5));
  const score = (q) => {
    const qtf = {};
    const add = (t, k) => tokens(t).forEach((w) => { qtf[w] = (qtf[w] || 0) + k; });
    add(q.topic, 3); add(q.stem, 2); add(correctText(q), 3); add(q.explanation, 0.5);
    return docs.map((d) => {
      let s = 0;
      for (const [w, c] of Object.entries(qtf)) {
        const f = d.tf[w] || 0;
        const inTitle = d.titleWords.has(w);
        if (!f && !inTitle) continue;
        s += Math.sqrt(c) * idf(w) * ((f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.len / avg)) + (inTitle ? 3 : 0));
      }
      return { id: d.id, title: d.title, s };
    });
  };
  const groups = {}, votes = {};
  (bank || []).forEach((q) => { if (q.topic) (groups[q.topic] = groups[q.topic] || []).push(q); });
  const share = (rows) => { const top = Math.max(...rows.map((x) => x.s)) || 1; return rows.map((x) => x.s / top); };
  const vote = (t) => (votes[t] = votes[t] || groups[t].map((q) => share(score(q))).reduce((a, r) => a.map((v, i) => v + r[i] / groups[t].length), docs.map(() => 0)));
  return (q) => {
    const own = score(q), sh = share(own), v = groups[q.topic]?.length > 2 ? vote(q.topic) : null;
    return own.map((x, i) => ({ ...x, s: x.s <= 0 ? 0 : v ? sh[i] + VOTE * v[i] : sh[i] })).sort((a, b) => b.s - a.s);
  };
}

function correctText(q) {
  if (!q || !Array.isArray(q.choices)) return "";
  return Array.isArray(q.correct) ? q.correct.map((i) => q.choices[i]).join(" ") : q.choices[q.correct] || "";
}

const CACHE = new WeakMap(); // content object -> { units: { [unitId]: { secs, match } } }

/**
 * Study-guide sections for a question: [{ unitId, id, title }] (one, or two when the match is close),
 * or [] when the unit has no guide. `questions` is the hub's practice bank ({ [unitId]: [q] }), used to
 * learn which words belong to which section.
 */
export function studySectionsFor(content, questions, q, unitId) {
  if (!content || !q) return [];
  const uid = String(unitId ?? q.unit);
  const key = Object.keys(content).find((k) => String(k) === uid);
  if (key === undefined) return [];
  let cache = CACHE.get(content);
  if (!cache) { cache = {}; CACHE.set(content, cache); }
  if (!cache[uid]) {
    const html = content[key] || "";
    const secs = parseSections(html);
    const labeled = {};
    const bank = (questions && (questions[key] ?? questions[uid])) || [];
    questionList(bank).forEach((x) => {
      const num = (String(x.topic || "").match(SECNUM_RE) || [])[1];
      const s = num && secs.find((t) => t.title.startsWith(num + " "));
      if (s) (labeled[s.id] = labeled[s.id] || []).push(x);
    });
    cache[uid] = { secs, match: buildUnitMatcher(html, labeled, questionList(bank)) };
  }
  const { secs, match } = cache[uid];
  const num = (String(q.topic || "").match(SECNUM_RE) || String(q.stem || "").match(/\bSection (\d+\.\d+)/) || [])[1]; // the label, or a stem that names its section
  const exact = num && secs.find((s) => s.title.startsWith(num + " "));
  if (exact) return [{ unitId: key, id: exact.id, title: exact.title }];
  if (!match) return [];
  const r = match(q);
  if (!r.length || r[0].s <= 0) return [];
  const out = [{ unitId: key, id: r[0].id, title: r[0].title }];
  if (r[1] && r[1].s > 0 && r[0].s / r[1].s < 1.3) out.push({ unitId: key, id: r[1].id, title: r[1].title });
  return out;
}
