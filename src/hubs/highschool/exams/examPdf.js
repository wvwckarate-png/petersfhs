// Grade report and graded-exam copies as real PDF files, made in the browser. Loaded only when a download is asked for.
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { average, dateText, letter, parseText, percent, plain, scoreText } from "./examUtil";

const W = 612, H = 792, M = 54, INK = rgb(0.12, 0.13, 0.12), TEAL = rgb(0.082, 0.275, 0.314), GRAY = rgb(0.36, 0.4, 0.38), RULE = rgb(0.78, 0.8, 0.78), RED = rgb(0.64, 0.19, 0.1), GREEN = rgb(0.12, 0.42, 0.23);

async function open(title) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(title);
  const [r, b, i, bi] = await Promise.all(["TimesRoman", "TimesRomanBold", "TimesRomanItalic", "TimesRomanBoldItalic"].map((f) => pdf.embedFont(StandardFonts[f])));
  const has = new Set(r.getCharacterSet());
  // The built-in fonts cover Western letters and punctuation; anything else (an emoji, say) becomes "?".
  const clean = (t) => [...t.replace(/[\t\r]/g, " ")].map((c) => (has.has(c.codePointAt(0)) ? c : "?")).join("");
  const d = { pdf, page: null, y: 0, footer: title };
  d.newPage = () => { d.page = pdf.addPage([W, H]); d.y = H - M; };
  d.need = (h) => { if (d.y - h < M + 14) d.newPage(); };
  const pick = (run) => (run.b ? (run.i ? bi : b) : run.i ? i : r);
  // Break text into printed lines: [[{ t, f, u }]]
  d.lines = (paras, size, width) => {
    const out = [];
    for (const para of paras) for (const runs of para) {
      let line = [], w = 0;
      const push = () => { out.push(line); line = []; w = 0; };
      for (const run of runs) {
        const f = pick(run);
        for (let word of clean(run.text).split(/(\s+)/)) {
          if (!word) continue;
          let ww = f.widthOfTextAtSize(word, size);
          if (w + ww > width && w > 0) { push(); if (!word.trim()) continue; }
          while (ww > width) { // one very long word
            let n = word.length; while (n > 1 && f.widthOfTextAtSize(word.slice(0, n), size) > width) n--;
            line.push({ t: word.slice(0, n), f, u: run.u }); push(); word = word.slice(n); ww = f.widthOfTextAtSize(word, size);
          }
          line.push({ t: word, f, u: run.u }); w += ww;
        }
      }
      push();
    }
    return out;
  };
  // Draw text at x, wrapped to width, continuing on a new page when needed.
  d.text = (text, { x = M, width = W - M - x, size = 11, color = INK, b: bold, i: ital, verse, center, right, gap = 0, lead = 1.32 } = {}) => {
    const paras = typeof text === "string" ? parseText(text, verse) : text;
    const styled = bold || ital ? paras.map((p) => p.map((l) => l.map((q) => ({ ...q, b: q.b || bold, i: q.i || ital })))) : paras;
    for (const line of d.lines(styled, size, width)) {
      d.need(size * lead);
      d.y -= size * lead;
      const w = line.reduce((n, q) => n + q.f.widthOfTextAtSize(q.t, size), 0);
      let cx = center ? x + (width - w) / 2 : right ? x + width - w : x;
      for (const q of line) {
        d.page.drawText(q.t, { x: cx, y: d.y + size * 0.28, size, font: q.f, color });
        const qw = q.f.widthOfTextAtSize(q.t, size);
        if (q.u) d.page.drawLine({ start: { x: cx, y: d.y + size * 0.14 }, end: { x: cx + qw, y: d.y + size * 0.14 }, thickness: 0.6, color });
        cx += qw;
      }
    }
    d.y -= gap;
  };
  d.height = (text, size, width, verse) => d.lines(parseText(text, verse), size, width).length * size * 1.32;
  // Several cells side by side on one row that never splits across pages.
  d.row = (cells, { size = 11, pad = 5, rule = true } = {}) => {
    const h = Math.max(...cells.map((c) => d.height(c.t, c.size || size, c.w))) + pad * 2;
    d.need(h);
    const top = d.y - pad;
    let low = top;
    for (const c of cells) { d.y = top; d.text(c.t, { x: c.x, width: c.w, size: c.size || size, b: c.b, color: c.color, right: c.right }); low = Math.min(low, d.y); }
    d.y = low - pad;
    if (rule) d.rule(RULE);
  };
  d.rule = (color = INK, thickness = 0.7, x1 = M, x2 = W - M) => d.page.drawLine({ start: { x: x1, y: d.y }, end: { x: x2, y: d.y }, thickness, color });
  d.finish = () => {
    const pages = pdf.getPages();
    pages.forEach((p, n) => {
      const t = clean(`${d.footer}  ·  Page ${n + 1} of ${pages.length}`);
      p.drawText(t, { x: (W - r.widthOfTextAtSize(t, 9)) / 2, y: 30, size: 9, font: r, color: GRAY });
    });
    return pdf.save();
  };
  d.newPage();
  return d;
}
const raw = (t) => t.split("\n").map((line) => [[{ text: line }]]); // the student's own words: no formatting marks

function drawExam(d, { student, result, book }) {
  const pc = percent(result), numW = 22;
  d.text(book.name, { size: 12, i: true, center: true });
  d.text(result.title, { size: 17, b: true, center: true, gap: 10 });
  d.text(raw(`Name: ${student}`), { size: 11 });
  d.text(`Date: ${dateText(result.submitted_at)}${result.attempt > 1 ? ` (attempt ${result.attempt})` : ""}`, { size: 11 });
  d.text(`Score: ${scoreText(result.score)} / ${result.points}  (${pc}%, ${letter(pc)})${result.essay_grade != null ? `    Essay: ${result.essay_grade}%` : ""}`, { size: 11, b: true, gap: 8 });
  d.rule();
  result.sections.forEach((s, i) => {
    d.need(60); d.y -= 12;
    d.text(s.heading, { size: 12, b: true, gap: 4 });
    for (const n of s.notes || []) d.text(n, { size: 10, gap: 4 });
    for (const x of s.items) {
      const id = `${i}.${x.n}`, a = result.answers[id] || "", key = result.key[id], ok = Number(result.marks[id]) >= 1;
      if (s.type === "match") {
        const full = (l) => { const c = s.choices.find((q) => q.l === l); return c ? `${l}. ${c.text}` : "(blank)"; };
        const w = W - M * 2 - 92;
        d.need(Math.min(300, d.height(x.text, 10.5, w) + d.height(full(a), 10, w - 40) + (ok ? 0 : d.height(full(key), 10, w - 40)) + 8));
        const top = d.y;
        d.text(ok ? "Correct" : "Wrong", { size: 9.5, b: true, color: ok ? GREEN : RED, width: 50 }); d.y = top;
        d.text(`${x.n}.`, { x: M + 50, width: numW, size: 10.5, b: true }); d.y = top;
        d.text(x.text, { x: M + 74, size: 10.5 });
        d.text(`Answer: ${full(a)}`, { x: M + 74, size: 10, color: ok ? INK : RED });
        if (!ok) d.text(`Correct answer: ${full(key)}`, { x: M + 74, size: 10, color: GREEN });
        d.y -= 5;
      } else if (s.type === "essay") {
        const top = d.y; d.text(`${x.n}.`, { width: numW, size: 10.5, b: true }); d.y = top;
        d.text(x.text, { x: M + numW, size: 10.5, verse: true, gap: 4 });
      } else {
        d.need(Math.min(320, d.height(x.text, 10.5, W - M * 2 - 74, true) + (x.choices?.length || 3) * 15 + 10));
        const top = d.y;
        d.text(ok ? "Correct" : x.written && Number(result.marks[id]) > 0 ? "Part" : "Wrong", { size: 9.5, b: true, color: ok ? GREEN : RED, width: 50 }); d.y = top;
        d.text(`${x.n}.`, { x: M + 50, width: numW, size: 10.5, b: true }); d.y = top;
        d.text(x.text, { x: M + 74, size: 10.5, verse: true, gap: 2 });
        if (x.written) {
          d.text(raw(a || "(blank)"), { x: M + 84, size: 10.5, gap: 2 });
          d.text(`Credit: ${scoreText(result.marks[id])} of 1. Answer key: ${key.text}`, { x: M + 84, size: 9.5, color: GRAY });
        } else for (const c of x.choices) {
          const mine = c.l === a, best = c.l === key;
          d.text(`${c.l}. ${c.text}${mine && best ? "  (chosen, correct)" : mine ? "  (chosen)" : best ? "  (correct answer)" : ""}`, { x: M + 84, size: 10.5, b: mine || best, color: best ? GREEN : mine ? RED : INK });
        }
        d.y -= 7;
      }
    }
    if (s.type === "essay") {
      const t = result.answers[`${i}.essay`];
      d.text(t ? `Topic chosen: ${result.answers[`${i}.topic`] || "none marked"}` : "No essay was typed.", { size: 10.5, b: true, gap: 4 });
      if (t) d.text(raw(t), { size: 11 });
    }
  });
}

export async function examCopy({ student, book, result }) {
  const d = await open(`${book.name}: ${plain(result.title)} - Graded exam`);
  drawExam(d, { student, result, book });
  return d.finish();
}

export async function gradeReport({ student, course, books, copies }) {
  const d = await open(`${course.name} - Grade Report`);
  const done = books.flatMap((b) => b.done), overall = average(done), total = books.reduce((n, b) => n + b.rows.length, 0);
  const tries = books.flatMap((b) => b.rows).flatMap((r) => r.tries);
  const dates = tries.map((r) => +new Date(r.submitted_at));
  d.text("Peters Family Homeschool", { size: 12, b: true, color: TEAL, center: true });
  d.text("Grade Report", { size: 24, b: true, center: true, gap: 12 });
  d.rule(TEAL, 1.5); d.y -= 8;
  for (const [k, v] of [["Student", student], ["Course", course.name], ["Report date", dateText(Date.now())], ["Exam dates", [...new Set([dateText(Math.min(...dates)), dateText(Math.max(...dates))])].join(" to ")], ["Exams taken", `${done.length} of ${total}${tries.length > done.length ? ` (${tries.length} attempts in all)` : ""}`]]) {
    const top = d.y; d.text(k, { size: 11.5, color: GRAY, width: 90 }); d.y = top; d.text(raw(v), { x: M + 92, size: 11.5, b: true });
  }
  d.y -= 6;
  d.text(`Overall average: ${overall}% (${letter(overall)})`, { size: 15, b: true, color: TEAL, gap: 8 });
  const C = { name: [M, 262], date: [M + 270, 108], score: [M + 378, 62], grade: [M + 440, 64] };
  const cell = (c, t, o) => ({ x: C[c][0], w: C[c][1], t, ...o });
  for (const { book, rows, done: bd } of books.filter((b) => b.done.length)) {
    d.need(92); d.y -= 10;
    d.text(book.name, { size: 13.5, b: true, color: TEAL, gap: 3 });
    d.rule(TEAL, 1);
    d.row([cell("name", "Exam"), cell("date", "Date"), cell("score", "Score", { right: true }), cell("grade", "Grade", { right: true })].map((c) => ({ ...c, color: GRAY })), { size: 9.5, pad: 3 });
    for (const r of rows.filter((q) => q.best)) {
      const essay = (t) => (t.essay_grade != null ? ` // Essay: ${t.essay_grade}% (not in the average)` : "");
      const line = (name, t, o = {}) => d.row([cell("name", name, o), cell("date", dateText(t.submitted_at), { size: 10.5 }), cell("score", `${scoreText(t.score)} / ${t.points}`, { right: true }), cell("grade", `${percent(t)}%  ${letter(percent(t))}`, { right: true, b: t === r.best })], { pad: 3.5 });
      if (r.tries.length === 1) { line(r.title + essay(r.best), r.best); continue; }
      // Retaken: the exam's name, then every attempt in order with its own date, score and grade.
      d.need(70);
      d.row([cell("name", r.title)], { pad: 3.5, rule: false });
      for (const t of r.tries) line(`Attempt ${t.attempt}${t === r.best ? " (highest, final grade)" : ""}${essay(t)}`, t, { x: M + 16, w: 246 });
    }
    d.row([cell("name", `${book.name} average`, { b: true }), cell("grade", `${average(bd)}%  ${letter(average(bd))}`, { b: true, right: true })], { pad: 4, rule: false });
  }
  d.need(100); d.y -= 14;
  d.text("Grading scale: A 90-100, B 80-89, C 70-79, D 60-69, F below 60. Every exam counts equally toward the averages; when an exam was retaken, every attempt is shown and the highest one is the final grade.", { size: 9.5, color: GRAY, gap: 38 });
  d.rule(INK, 0.7, M, M + 280); d.rule(INK, 0.7, M + 320, W - M);
  const top = d.y; d.text("Parent signature", { size: 9.5, color: GRAY, width: 200 }); d.y = top; d.text("Date", { x: M + 320, size: 9.5, color: GRAY });
  for (const result of copies || []) { d.newPage(); drawExam(d, { student, result, book: course.books.find((b) => b.key === result.book) }); }
  return d.finish();
}

export function savePdf(bytes, name) {
  const day = new Date(), iso = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  a.download = `${name.replace(/[\\/:*?"<>|]/g, "-")} ${iso}.pdf`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
