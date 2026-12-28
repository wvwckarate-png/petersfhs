// The lesson text's own little markup: **bold**, *italic*, ***both***. Line breaks in the text become line breaks on the page.
export default function Md({ t }) {
  return String(t).split(/(\*{1,3}[^*]+\*{1,3})/).map((x, i) => {
    const m = x.match(/^(\*{1,3})([^*]+)\1$/); if (!m) return x.split("\n").flatMap((l, k) => (k ? [<br key={`${i}-${k}`} />, l] : [l]));
    return m[1].length === 1 ? <em key={i}>{m[2]}</em> : m[1].length === 2 ? <strong key={i}>{m[2]}</strong> : <strong key={i}><em>{m[2]}</em></strong>;
  });
}
