// Finished practice exams feed the plan: anything missed, blank or flagged comes back as a second chance, and the best score counts toward Club 5.
import { storage } from "../../../lib/storage";
import { today } from "../../sat/review/schedule";
import { scoreExam } from "../../shared/ExamEngine";

const load = (k) => { try { return JSON.parse(storage.getSync(k)) || {}; } catch { return {}; } };
const when = (r) => r.submittedAt || r.finishedAt || 1;
export function makeSync({ examKey, essayKey }, { logOf, read, update }, EXAMS) {
/** How each unit went on the finished practice exams: { [unit]: [right, asked] }. */
const unitScores = () => { const mc = load(examKey), out = {}; for (const e of EXAMS) if (!e.sample && mc[e.id]?.status === "completed") for (const q of e.questions) { const u = (out[q.unit] ||= [0, 0]); u[1]++; if (mc[e.id].answers?.[q.id] === q.correct) u[0]++; } return out; };
function syncExams() {
  const s = read(), mc = load(examKey), fr = load(essayKey);
  const news = EXAMS.filter((e) => mc[e.id]?.status === "completed" && s.exams[e.id]?.at !== when(mc[e.id])), essays = Object.keys(fr).filter((id) => fr[id]?.status === "completed" && s.essays[id]?.at !== when(fr[id]));
  if (!news.length && !essays.length) return;
  update((x, day) => {
    const did = (at) => { const d = Math.min(day, at > 1 ? today(new Date(at)) : day); logOf(x, d).t = 1; return d; };
    for (const e of news) {
      const r = mc[e.id], sc = scoreExam(e, r.answers || {}), d = did(when(r));
      x.exams[e.id] = { at: when(r), pct: Math.max(x.exams[e.id]?.pct || 0, Math.round((sc.correct / sc.total) * 100)) };
      for (const q of e.questions) { const ok = r.answers?.[q.id] === q.correct; if (!ok || r.flags?.[q.id]) x.owe[q.id] = { ...(ok ? { f: 1 } : {}), g: 0, d }; }
    }
    for (const id of essays) { did(when(fr[id])); x.essays[id] = { at: when(fr[id]) }; }
  });
}
return { syncExams, unitScores };
}
