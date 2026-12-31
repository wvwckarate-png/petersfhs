/** Puts each exam skill lesson at the end of its section in the study guide, before the "Before You Move On" box when there is one. lessons = { "2.4": html } */
export function addLessons(content, lessons) {
  for (const [sec, html] of Object.entries(lessons)) {
    const u = sec.split(".")[0], s = content[u], at = s.search(new RegExp(`<h2[^>]*><span class="num">${sec.replace(".", "\\.")}</span>`)); if (at < 0) throw new Error("no section " + sec);
    const next = s.indexOf("<h2", at + 5), end = next < 0 ? s.length : next, box = s.lastIndexOf('<div class="recap">', end), put = box > at ? box : end;
    content[u] = s.slice(0, put) + html + s.slice(put);
  }
}
