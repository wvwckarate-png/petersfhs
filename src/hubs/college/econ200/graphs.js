// Small economics graphs shared by the ECON 200 units.
const F = "font-family:'Nunito',sans-serif";
const wrap = (label, inner, caption) => `<div class="diagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 330" role="img" aria-label="${label}" style="${F};width:100%;max-width:520px;display:block;margin:0 auto"><path d="M70 20V280H490" fill="none" stroke="#2E332E" stroke-width="2"/>${inner}</svg><p style="text-align:center;font-size:14px;color:#5F675C;margin:6px 0 0">${caption}</p></div>`;
const t = (x, y, s, c = "#2E332E", a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="15" font-weight="700" fill="${c}">${s}</text>`;
const D = "#B14D3A", S = "#1F5FA8", dash = 'stroke="#767F73" stroke-width="1.5" stroke-dasharray="5 5" fill="none"';

export const supplyDemand = wrap("Supply slopes up and demand slopes down; they cross at the equilibrium price and quantity",
  `<path d="M110 50L440 250" stroke="${D}" stroke-width="3"/><path d="M110 250L440 50" stroke="${S}" stroke-width="3"/><path d="M70 150H275V280" ${dash}/><circle cx="275" cy="150" r="6" fill="#EAAA00" stroke="#2E332E"/>`
  + t(446, 262, "Demand", D, "start") + t(446, 48, "Supply", S, "start") + t(275, 112, "Equilibrium") + t(48, 155, "P*") + t(275, 302, "Q*") + t(40, 28, "Price") + t(440, 318, "Quantity"),
  "Where the lines cross, buyers want exactly as much as sellers offer.");

export const demandShift = wrap("Demand shifts right along an unchanged supply curve; equilibrium price and quantity both rise",
  `<path d="M100 90L370 254" stroke="${D}" stroke-width="3" opacity=".45"/><path d="M190 60L450 218" stroke="${D}" stroke-width="3"/><path d="M110 250L440 50" stroke="${S}" stroke-width="3"/><path d="M70 173H237V280M70 131H306.7V280" ${dash}/><circle cx="237" cy="173" r="5" fill="#EAAA00" stroke="#2E332E"/><circle cx="306.7" cy="131" r="5" fill="#EAAA00" stroke="#2E332E"/>`
  + t(388, 268, "D1", D) + t(468, 230, "D2", D) + t(446, 48, "Supply", S, "start") + t(48, 176, "P1") + t(48, 134, "P2") + t(239, 302, "Q1") + t(309, 302, "Q2") + t(40, 28, "Price") + t(440, 318, "Quantity"),
  "More demand, same supply: price rises and quantity rises.");

export const ppf = wrap("A production possibilities frontier bowed outward, with an inefficient point inside, an efficient point on the curve and an unattainable point outside",
  `<path d="M70 60C240 65 380 150 400 280" fill="none" stroke="${S}" stroke-width="3"/><circle cx="180" cy="200" r="6" fill="${D}"/><circle cx="291" cy="123" r="6" fill="#3F7F3A"/><circle cx="410" cy="95" r="6" fill="#767F73"/>`
  + t(180, 225, "Inside: wasteful", D) + t(282, 146, "On it: efficient", "#3F7F3A", "end") + t(410, 78, "Outside: can't reach yet", "#5F675C") + t(40, 28, "Food") + t(440, 318, "Computers"),
  "Making more computers means making less food. That trade-off is the opportunity cost.");
