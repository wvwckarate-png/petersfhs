// A tied jiu-jitsu belt with its stripes on the bar at one end (black bar, or red on a black belt).
// Drawing: "BJJ White Belt" by Buddy23Lee, vector version by Jdcollins13, CC BY-SA 3.0, via Wikimedia Commons
// (https://commons.wikimedia.org/wiki/File:BJJ_White_Belt.svg). Changed here: belt colors and rank stripes. This drawing stays under CC BY-SA 3.0,
// and BeltCredit has to stay on a page that shows it (ClubPage.jsx).
import { useId } from "react";
import { Shine } from "../../../components/Moment";

const CLOTH = { White: ["#FFFFFF", "#1A1A1A"], Blue: ["#2F6BD8", "#101A33"], Purple: ["#8443BD", "#1F0F30"], Brown: ["#85502A", "#24140A"], Black: ["#25232D", "#9D99AE"] };
const CLOTH_PARTS = [
  "M192.044 46.054s-1.475 4.952.21 7.375c1.686 2.423 24.86 1.791 24.86 1.791L205.845 45l-13.801 1.054z",
  "M9.831 23.198S129.012 55.285 243.61 55.285 458.289 4.098 462.11 1.806c3.819-2.292 12.987 38.963.765 48.131-12.225 9.168-80.983 48.896-216.208 48.896-135.226 0-233.015-21.392-239.892-29.032-6.876-7.64-6.876-38.199 3.056-46.603z",
  "M252.014 126.336s-22.156-6.112-28.268-21.392c-6.111-15.279 58.827-29.795 58.827-29.795l-6.112 31.324-24.447 19.863z",
  "M195.479 102.652s30.56 21.392 35.143 19.1c4.584-2.292 58.827-36.671 58.827-36.671L243.61 51.465l-50.423 38.2 2.292 12.987z",
  "M22.818 152.312S148.111 75.914 223.746 45.354c75.635-30.56 30.56 29.031 30.56 29.031s-78.69 38.199-110.778 57.299-81.746 50.424-87.858 51.188c-6.112.763-32.852-30.56-32.852-30.56z",
  "M255.967 27.303s-5.29-1.851-14.146 8.46c-8.857 10.312 15.07 8.197 15.07 8.197l-.924-16.657z",
  "M232.15 28.546s94.734 49.659 127.586 60.355c32.851 10.696 113.832 46.603 116.889 55.771s-27.503 30.559-27.503 30.559-23.685-21.391-54.243-34.379c-30.56-12.987-83.274-34.379-112.306-48.131-29.031-13.751-89.387-47.367-89.387-47.367l38.964-16.808z",
  "M255.834 27.782s-2.292 92.442-4.584 97.026c-2.293 4.584 42.783-12.987 43.546-18.335.765-5.349 6.877-50.423 2.293-55.007s-36.672-25.976-41.255-23.684zM52.833 134.34s20.641 24.654 33.446 31.918c4.013-1.912 87.34-50.839 87.34-50.839s-25.801-22.933-29.623-32.107c-7.453 4.205-91.163 51.028-91.163 51.028z",
];
const BAR = "M62.006 129.18s20.641 24.655 33.446 31.917c4.013-1.911 68.995-40.707 68.995-40.707s-25.801-22.933-29.624-32.108c-7.452 4.205-72.817 40.898-72.817 40.898z";
// A stripe across the bar: from a to b, where 0 is the end by the belt's tip and 1 is the end by the knot. Its edges curve the same way the bar's do.
const at = (t) => [62 + 72.8 * t, 129.2 - 40.9 * t], to = (t) => [95.5 + 69 * t, 161.1 - 40.7 * t], n = (p) => p.map((x) => x.toFixed(1)).join(" ");
const mid = (t) => { const [x, y] = at(t), [u, v] = to(t); return [x + (u - x) * 0.55 - 1.6, y + (v - y) * 0.55 + 1.6]; };
const stripe = (a, b) => `M${n(at(a))}Q${n(mid(a))} ${n(to(a))}L${n(to(b))}Q${n(mid(b))} ${n(at(b))}Z`;

/** moment: "belt" (the whole belt lands) or "stripe" (its last stripe does), only inside components/Moment.jsx. */
export default function Belt({ name, stripes = 0, width = 150, dim, label, moment }) {
  const [cloth, line] = CLOTH[name], clip = "belt" + useId().replace(/[^\w-]/g, "");
  return (
    <svg width={width} viewBox="-1 -2 482 189" className={moment === "belt" ? "mo-belt" : moment ? "mo-still" : undefined} role="img" aria-label={label ?? `${name} belt${stripes ? `, ${stripes} ${stripes === 1 ? "stripe" : "stripes"}` : ""}`} style={{ flexShrink: 0, display: "block", maxWidth: "100%", height: "auto", opacity: dim ? 0.55 : 1, ...(moment ? { overflow: "visible" } : {}) }}>
      <g stroke={line} strokeWidth={width < 100 ? 5.5 : 4} strokeLinejoin="round">{CLOTH_PARTS.map((d) => <path key={d} d={d} fill={cloth} />)}<path d={BAR} fill={name === "Black" ? "#C8262B" : "#0B0B0D"} /></g>
      {Array.from({ length: stripes }, (_, k) => <path key={k} className={moment === "stripe" && k === stripes - 1 ? "mo-stripe" : undefined} d={stripe(0.1 + k * 0.215, 0.235 + k * 0.215)} fill="#fff" />)}
      <path d={BAR} fill="none" stroke={line} strokeWidth="4" />
      {moment && <><clipPath id={clip}>{[...CLOTH_PARTS, BAR].map((d) => <path key={d} d={d} />)}</clipPath><Shine clip={`url(#${clip})`} w={482} h={189} /></>}
    </svg>
  );
}
export const BeltCredit = () => <p style={{ fontSize: 13.5, color: "#5F5B73", margin: "26px 0 0" }}>Belt drawing: <a href="https://commons.wikimedia.org/wiki/File:BJJ_White_Belt.svg" target="_blank" rel="noreferrer" style={{ color: "#3D3470" }}>BJJ White Belt</a> by Buddy23Lee, vector version by Jdcollins13, via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer" style={{ color: "#3D3470" }}>CC BY-SA 3.0</a>. We changed the colors and added stripes, and our versions carry the same license.</p>;
