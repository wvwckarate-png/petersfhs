// Writes the "same lens, five places" block into the Unit 13 study guide (section 13.4).   usage: node tools/exam-authoring/lens_study.mjs
import fs from "fs";
import { bench } from "./p2pic_c.mjs";
import { image } from "../../src/hubs/physics2/lens/optics.js";
const file = new URL("../../src/hubs/physics2/content.js", import.meta.url), START = "<!--gap:p2-lens-places-->", END = "<!--/gap:p2-lens-places-->";
const s = "s<sub>o</sub>", f = 15;
const pic = (o, alt) => bench({ f, img: true, show: [1, 2], H: 250, big: true, ...o }).replace("<svg ", `<svg role="img" aria-label="${alt}" style="width:100%;height:auto;display:block" `);
const PLACES = [
  ["1. Beyond 2F", { so: 45, range: 50 }, "Real, inverted, smaller", "Like a camera, or your eye."],
  ["2. At 2F", { so: 30, range: 42 }, "Real, inverted, same size", "The balance point."],
  ["3. Between F and 2F", { so: 22.5, range: 54 }, "Real, inverted, larger", "Like a projector."],
  ["4. At F", { so: 15, range: 40 }, "No image", "The rays leave parallel and never meet."],
  ["5. Inside F", { so: 7.5, range: 36 }, "Virtual, upright, larger", "Like a magnifying glass."],
];
const card = ([name, o, result, like]) => `<div style="border:1px solid #DDE3D8;border-radius:12px;padding:12px;background:#fff"><strong>${name}</strong>${pic(o, `${name.slice(3)}: ${result}`)}<p style="margin:6px 0 0"><strong>${result}.</strong> ${like}</p></div>`;
const html = `${START}
  <div class="new-material" data-added="2026-12-26">
  <h3>Same lens, five places</h3>
  <p>This is the whole lens topic in one set of pictures. The lens never changes. Only the object moves, from far away toward the glass. Two rays are drawn each time: the red one arrives parallel and leaves through F, and the other goes straight through the center.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:14px;margin:14px 0">${PLACES.map(card).join("")}</div>
  <div class="key-idea"><span class="tag-label idea">Key Idea — Two Crossing Points</span><p><strong>2F is about size. F is about real or virtual.</strong> When the object crosses 2F, the image goes from smaller than the object to larger. When the object crosses F, the image flips from real and inverted to virtual and upright.</p></div>
  <h3>Every lens problem in four moves</h3>
  <ol class="steps">
    <li><strong>Predict first.</strong> Compare ${s} with f and 2f, and say what kind of image to expect.</li>
    <li><strong>Get 1/s<sub>i</sub> alone</strong> and use a common denominator: 1/s<sub>i</sub> = 1/f − 1/${s}. Keep the minus sign on f for a diverging lens.</li>
    <li><strong>Flip it.</strong> You found 1/s<sub>i</sub>, not s<sub>i</sub>. If 1/s<sub>i</sub> = 1/30 cm, then s<sub>i</sub> = 30 cm.</li>
    <li><strong>Find M = −s<sub>i</sub>/${s} and read the signs.</strong> They should match what you predicted. If they don't, look for a missed flip or a lost minus sign.</li>
  </ol>
  <p style="margin-top:14px"><button type="button" data-open-lens-lab style="font:inherit;font-weight:800;background:#5E7A55;color:#fff;border:0;border-radius:999px;padding:11px 22px;min-height:44px;cursor:pointer">Open the Lens Lab: move it and see it flip</button></p>
  </div>
  ${END}
`;
const lines = fs.readFileSync(file, "utf8").split("\n"), i = lines.findIndex((l) => l.startsWith('  "13": "<div class=\\"hero')), m = lines[i].match(/^ {2}"13": (".*")(,?)$/);
let t = JSON.parse(m[1]);
if (t.includes(START)) t = t.slice(0, t.indexOf(START)) + html.trimEnd() + t.slice(t.indexOf(END) + END.length);
else { const at = t.indexOf('<div class="worked">', t.indexOf('id="s134"')); t = t.slice(0, at) + html + "\n  " + t.slice(at); }
lines[i] = `  "13": ${JSON.stringify(t)}${m[2]}`;
fs.writeFileSync(file, lines.join("\n"));
console.log("study block", html.length, "characters;", PLACES.map(([, o]) => image(o.so, f).si).join(", "));
