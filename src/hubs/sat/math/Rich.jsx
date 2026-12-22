import { Fragment, memo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

const cache = new Map();
function tex(src) {
  if (!cache.has(src)) cache.set(src, katex.renderToString((/\{\\frac/.test(src) ? src : src.replace(/\\frac/g, "\\dfrac")).replace(/(\d),(?=\d{3})/g, "$1{,}"), { throwOnError: false, strict: "ignore" }));
  return cache.get(src);
}
/** Course text: ~math~, **bold**. {t} is a real ~ character. */
export default memo(function Rich({ children }) {
  return String(children).split("**").map((chunk, i) => {
    const inner = chunk.split("~").map((p, j) => (j % 2 ? <span key={j} className="sm-m" dangerouslySetInnerHTML={{ __html: tex(p) }} /> : p.replace(/\{t\}/g, "~")));
    return i % 2 ? <b key={i}>{inner}</b> : <Fragment key={i}>{inner}</Fragment>;
  });
});
