// "Got it, but I wasn't sure", under a right answer in MCQ Practice: the question comes back in My Plan.
const css = ".fl5{display:block; margin:12px 0 0; border:2px solid #DAD8CE; background:#fff; border-radius:999px; padding:8px 16px; min-height:44px; font:800 14.5px 'Nunito',sans-serif; color:#50594E; cursor:pointer;} .fl5[aria-pressed=true]{border-color:#D8922B; background:#FFF3DC; color:#6B4300;}";
export default function Flag({ q, answer, plan }) {
  const s = plan.store.usePlan(), on = !!s.owe[q.id]?.f; if (!answer?.correct) return null;
  return <><style>{css}</style><button type="button" className="fl5" aria-pressed={on} onClick={() => plan.store.flag(q.id, plan.skillOf(q))}>{on ? "⚑ Flagged. It'll come back in My Plan." : "⚐ Got it, but I wasn't sure"}</button></>;
}
