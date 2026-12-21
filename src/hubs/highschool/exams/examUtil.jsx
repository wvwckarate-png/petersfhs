import { useEffect, useState } from "react";
import { getSession, onSession } from "../../../lib/cloud";

export const examPath = (course, book, n) => `/high-school/${course.id}/${book.id}/exam/${n}`;
export const percent = (r) => Math.round((r.score / r.points) * 100);
export const letter = (p) => (p >= 90 ? "A" : p >= 80 ? "B" : p >= 70 ? "C" : p >= 60 ? "D" : "F");
export const scoreText = (n) => String(Math.round(Number(n) * 100) / 100);
export const dateText = (d) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
export const average = (list) => (list.length ? Math.round(list.reduce((n, r) => n + (r.score / r.points) * 100, 0) / list.length) : null);

// Groups the server's lists by book, in the course's order. The highest attempt at an exam is its final grade.
export function gradebook(course, data) {
  return course.books.map((book) => {
    const rows = data.exams.filter((e) => e.book === book.key).map((e) => {
      const tries = data.results.filter((r) => r.book === e.book && r.exam === e.exam).sort((a, b) => a.attempt - b.attempt);
      return { ...e, tries, best: tries.reduce((b, t) => (!b || Number(t.score) > Number(b.score) ? t : b), null) };
    });
    return { book, rows, done: rows.filter((r) => r.best).map((r) => r.best) };
  }).filter((g) => g.rows.length);
}

export function useSession() {
  const [s, set] = useState(getSession);
  useEffect(() => onSession(set), []);
  return s && !s.expired ? s : null;
}

// Exam text: *italic*, **bold**, <u>underline</u>, " // " new paragraph, and (verse) " / " line break.
// Returns paragraphs of lines of { text, b, i, u } runs; shared by the page and the PDF.
export function parseText(text, verse) {
  return text.split(/\s*\/\/\s*/).reduce((out, para) => {
    const st = out.st;
    const lines = (verse ? para.split(" / ") : [para]).map((line) => {
      const runs = [];
      for (const part of line.split(/(\*\*|\*|<u>|<\/u>)/)) {
        if (part === "**") st.b = !st.b;
        else if (part === "*") st.i = !st.i;
        else if (part === "<u>") st.u = true;
        else if (part === "</u>") st.u = false;
        else if (part) runs.push({ text: part.replace(/_{3,}/g, "______"), b: st.b, i: st.i, u: st.u });
      }
      return runs;
    });
    out.paras.push(lines);
    return out;
  }, { st: { b: false, i: false, u: false }, paras: [] }).paras;
}
export const plain = (t) => parseText(t).flat(2).map((r) => r.text).join(" ").replace(/\s+/g, " ").trim();

export function Rich({ text, verse }) {
  const paras = parseText(text, verse);
  return paras.map((lines, i) => (
    <span key={i} style={i ? { display: "block", marginTop: 8 } : undefined}>
      {lines.map((runs, j) => (
        <span key={j}>{j > 0 && <br />}{runs.map((r, k) => (
          <span key={k} style={{ fontWeight: r.b ? 700 : undefined, fontStyle: r.i ? "italic" : undefined, textDecoration: r.u ? "underline" : undefined }}>{r.text}</span>
        ))}</span>
      ))}
    </span>
  ));
}
