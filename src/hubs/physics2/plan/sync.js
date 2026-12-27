// Finished practice exams feed the plan: anything missed, blank or flagged comes back as a second chance, and the best score counts toward Club 5.
import { storage } from "../../../lib/storage";
import { today } from "../../sat/review/schedule";
import { scoreExam } from "../../shared/ExamEngine";
import { EXAMS } from "../exams";
import { logOf, read, update } from "./store";

const load = (k) => { try { return JSON.parse(storage.getSync(k)) || {}; } catch { return {}; } };
export function syncExams() {
  const s = read(), mc = load("physics2-exams-v1"), fr = load("physics2-frq-exams-v1");
  const news = EXAMS.filter((e) => mc[e.id]?.status === "completed" && s.exams[e.id]?.at !== (mc[e.id].finishedAt || 1)), essays = Object.keys(fr).filter((id) => fr[id]?.status === "completed" && s.essays[id]?.at !== (fr[id].finishedAt || 1));
  if (!news.length && !essays.length) return;
  update((x, day) => {
    const did = (at) => { const d = Math.min(day, at ? today(new Date(at)) : day); logOf(x, d).t = 1; return d; };
    for (const e of news) {
      const r = mc[e.id], sc = scoreExam(e, r.answers || {}), d = did(r.finishedAt);
      x.exams[e.id] = { at: r.finishedAt || 1, pct: Math.max(x.exams[e.id]?.pct || 0, Math.round((sc.correct / sc.total) * 100)) };
      for (const q of e.questions) { const ok = r.answers?.[q.id] === q.correct; if (!ok || r.flags?.[q.id]) x.owe[q.id] = { ...(ok ? { f: 1 } : {}), g: 0, d }; }
    }
    for (const id of essays) { did(fr[id].finishedAt); x.essays[id] = { at: fr[id].finishedAt || 1 }; }
  });
}
