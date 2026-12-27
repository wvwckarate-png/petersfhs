// The skills in the AP Physics 2 plan, in learning order, each with its Khan Academy videos.
// id is saved with the student's progress: never change one. The first number is the study-guide section it teaches (13.4b = section 13.4).
// v: videos to watch; x: extra ones, if it still isn't clear. Titles and lengths are in videos.js.
const S = (id, name, v = [], x = []) => ({ id, name, unit: +id.split(".")[0], sec: id.replace(/[a-z]$/, ""), sid: "s" + id.replace(".", "").replace(/[a-z]$/, ""), v, x });
export const SKILLS = [
  S("9.1", "Temperature, pressure and moving molecules", ["UMXSNjjUVt4"], ["tQcB9BLUoVI"]),
  S("9.2", "The ideal gas law", ["88uEsGgXJrU", "x34OTtDE5q8"]),
  S("9.3", "How heat moves", ["8GQvMt-ow4w", "PA-T6lMxCBI"], ["7jAPitc0bkY"]),
  S("9.4", "The first law and PV diagrams", ["u4-HYwo0Gsc", "Xcrco59p40o"], ["nkOtOMNS5bQ", "6sP3kV-zgZk"]),
  S("9.5", "Lab: specific heat and conductivity", ["hDP6egLrsdM"], ["GNelfJ6IAJw"]),
  S("9.6", "Entropy and the second law", ["f1OokOgtcqg"], ["dFFzAP2OZ3E"]),
  // Unit 13 comes early so lenses get the most time to settle in
  S("13.1", "Reflection", ["sd0BOnN6aNY"]),
  S("13.2", "Mirrors: rays and images", ["8X1AS9qD5AQ", "dWY25vb1ZB0"], ["7m0u6dxA5Xo"]),
  S("13.2b", "Mirrors: the equation", ["oeGC4-aQd_Q"], ["OIkD1viOMWk"]),
  S("13.3", "Refraction and Snell's law", ["y55tzg_jW9I"], ["HahjsBApxLE", "jxptCXHLxKQ"]),
  S("13.3b", "Total internal reflection", ["WRuatAcd2WY"]),
  S("13.4", "Lenses: rays and images", ["K0sjZ5nqQ7g", "xxF_mdoZom0"], ["nrOg85VPQgw"]),
  S("13.4b", "Lenses: the equation", ["7GV1UZSTNJg"], ["acQYX4nwhCk"]),
  S("13.4c", "Lenses: diverging lenses and graphs", ["Vh70PyitQzo"], ["GPomGcZ3_kk"]),
  S("10.1", "Coulomb's law", ["lU8qZ0UyZUk"], ["MsINeZMeTMQ"]),
  S("10.2", "Charging objects", ["ZgDIX2GOaxQ"], ["Sn5CwAODVdI", "IDQYakHRAG8"]),
  S("10.3", "Electric fields", ["_4VC3IHbuW8", "qzUE0ey1yQA"], ["Z_ddImEdmCQ", "ClLmdWL0bIQ"]),
  S("10.4", "Electric potential energy", ["CNNLv7COpyY"]),
  S("10.5", "Electric potential", ["Fj_G5tN84Eg"], ["PrykTpvJDOM"]),
  S("10.6", "Capacitors", ["u-jigaMJT10", "rkntp3_cZl4", "SIU_9SMd5q0"]),
  S("10.7", "Conservation of electric energy", ["cPxnWRp4oPo"]),
  S("11.1", "Electric current", ["6K1Bl0cqecE"], ["17EhKw2tsu4"]),
  S("11.2", "Simple circuits", ["Nbb5Lw14wvo"]),
  S("11.3", "Resistance and Ohm's law", ["FuIn1L3qeqI", "4rsswT_Rv1M"]),
  S("11.4", "Electric power", ["3zt7DWUiaDE"], ["tpSxReO1JlA"]),
  S("11.5", "Series and parallel circuits", ["1ASc6piVKhQ", "yE3eQ6q39f4"], ["3NcIK0s3IwU", "YZGSEcLlIH0"]),
  S("11.6", "Kirchhoff's loop rule", ["Bt6V7D5av9A"], ["j-iR7puLj6M"]),
  S("11.7", "Kirchhoff's junction rule", ["OYerdzZPSI0"]),
  S("11.8", "Resistor and capacitor circuits", ["PZM6acXvsoQ", "P-1mWGeJjmg"], ["-MaD9Ycy3a4", "zfqJRZyeGRE"]),
  S("12.1", "Magnets and magnetic fields", ["8Y4JSp5U82I"]),
  S("12.2", "Magnetic force on a moving charge", ["NnlAI4ZiUrQ", "LTuGQy4rmmo"]),
  S("12.2b", "Charges moving in circles", ["S6PZYpgoLjQ"]),
  S("12.3", "Magnetic fields around wires", ["E77NeY5Zmk8"]),
  S("12.3b", "Magnetic force on a wire", ["pAgPfr7MkkU"]),
  S("12.4", "Magnetic flux and Lenz's law", ["m1PPujngqAw", "xxZenoBs2Pg"]),
  S("12.4b", "Faraday's law and moving rods", ["9q-T8o1HUcw", "rqq11Id_x5E"], ["vcStzn55MG0"]),
  S("14.1", "What waves are", ["c38H6UKt3_I"], ["ClHuscLyuLo"]),
  S("14.2", "Speed, frequency and wavelength", ["tJW_a6JeXD8"], ["9WZM68aVnGk"]),
  S("14.3", "Boundaries and polarization", ["HH58VmUbOKM"], ["6uHk1Q-Qb8k"]),
  S("14.4", "Electromagnetic waves", ["7eutept5h0Q"], ["Je_f4RimfKI"]),
  S("14.5", "The Doppler effect", ["dc7l7Qqa8xk"], ["2TTu0TvB6N0"]),
  S("14.6", "Interference and standing waves", ["blur0MemUQA", "gT0IqL1dyyk"], ["BhQUW9s-R8M", "1S4DtuMY88I", "Ca91iOVGd9A"]),
  S("14.7", "Diffraction", ["7CmbItRjM-Y"], ["T-kgoxhFSmU"]),
  S("14.8", "Double slits and gratings", ["Pk6s2OlKzKQ", "1abpdO27KTo"], ["5-2RZsU8e3U", "F6dZjuw1KUo"]),
  S("14.9", "Thin films", ["oXowkdgJPO4", "yWkga94iBzU"]),
  S("15.1", "Photons and matter waves", ["Zqt3btS1FwE", "iTRxuBxttj8"]),
  S("15.2", "The Bohr model", ["nJ-PtF14EFw"], ["Hbuh5m3p0x0"]),
  S("15.3", "Spectra", ["N0lBsW3ZzN8"], ["12yg1R0RtSk"]),
  S("15.4", "Blackbody radiation", ["DHG61XPuWyk"]),
  S("15.5", "The photoelectric effect", ["HCCm0lFwqNw"], ["vuGpUFjLaYE"]),
  S("15.6", "Compton scattering", ["Qwtz-QSDyOM"]),
  S("15.7", "Fission, fusion and binding energy", ["vYKhS35m5Fs", "5jDFqpoTgDo"], ["b9qxAFLpz9U"]),
  S("15.8", "Alpha, beta and gamma decay", ["QCZQCi_uKpM", "iGr6atucsBw"], ["ksLNmLQbNT4"]),
  S("15.9", "Half-life", ["gDpyBifg6-s"]),
];
export const ORDER = SKILLS.map((s) => s.id);
export const SKILL = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
export const UNIT_ORDER = [...new Set(SKILLS.map((s) => s.unit))];
export const UNIT_NAME = { 9: "Thermodynamics", 10: "Electric Force, Field and Potential", 11: "Electric Circuits", 12: "Magnetism", 13: "Geometric Optics", 14: "Waves, Sound and Physical Optics", 15: "Modern Physics" };

/** The skill a practice question belongs to. Works for questions added later, too. */
export function skillOf(q) {
  const sec = /^(\d+\.\d+)/.exec(q.topic)?.[1], t = q.stem.replace(/<[^>]+>/g, "");
  if (sec === "12.2") return /circ|radius|period|straight path|Hall|copper strip|both a uniform electric|follow the paths|Their paths/i.test(t) ? "12.2b" : sec;
  if (sec === "12.3") return /force|oriented parallel|A wire carries current I at/i.test(t) && !/moves directly toward/.test(t) ? "12.3b" : sec;
  if (sec === "12.4") return /EMF|\brod\b|dissipates|induced current in the loop\.$|falls freely/i.test(t) ? "12.4b" : sec;
  if (sec === "13.2") return /\d cm|magnification|\d m in front/i.test(t) && !/always|convex mirror shown/i.test(t) ? "13.2b" : sec;
  if (sec === "13.3") return /critical|total internal|strikes that boundary/i.test(t) ? "13.3b" : sec;
  if (sec === "13.4") return /diverging|graph|plot|table shows|hidden|side views/i.test(t) ? "13.4c" : /\d (cm|mm)|magnification|focal length f, as shown|twice as|focal length 25/i.test(t) && !/covers|coin/.test(t) ? "13.4b" : sec;
  if (/^15\.[78]$/.test(sec) && /half-life|undecayed/i.test(t)) return "15.9";
  return SKILL[sec] ? sec : null;
}
