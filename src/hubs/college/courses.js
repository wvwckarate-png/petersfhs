// College Hub course list. WVU Exercise Physiology (Health Professions) plan of study.
//
// The hub has two areas:
//   College Prep       short previews to do before a course starts (PREP_COURSES)
//   College Companion  the full courses, to use during the semester (COURSES)
//
// kind "new": a College Hub course that gets its own page under /college/<id>.
//   Content is added later in ./courseContent.js; until then the page shows "coming soon".
// kind "ap":  a foundation course that already exists in the AP Hub; the card opens it directly.

export const NAVY = "#002855";
export const NAVY_DEEP = "#001A3A";
export const NAVY_PALE = "#E6EBF3";
export const GOLD = "#EAAA00";
export const GOLD_DEEP = "#8A6500";
export const GOLD_PALE = "#FFF6D9";

export const COURSES = [
  // Freshman foundation sciences, built as full College courses (WVU instructors' syllabi).
  { id: "principles-of-biology", section: "foundation", kind: "new", name: "Principles of Biology", code: "BIOL 115", description: "Molecules, cells, energy, genetics, and evolution: the first-semester majors biology course." },
  { id: "fundamentals-of-chemistry-1", section: "foundation", kind: "new", name: "Fundamentals of Chemistry 1", code: "CHEM 115", description: "Measurement, the mole, reactions, energy, atomic structure, bonding, and gases: the first semester of general chemistry." },
  { id: "fundamentals-of-chemistry-2", section: "foundation", kind: "new", name: "Fundamentals of Chemistry 2", code: "CHEM 116", description: "Solutions, reaction rates, equilibrium, acids and bases, thermodynamics, electrochemistry, and nuclear chemistry: the second semester of general chemistry." },
  { id: "introductory-physiology", section: "foundation", kind: "new", name: "Introductory Physiology", code: "BIOL 117", description: "Evolution, the diversity of life, and how plants and animals work: the second-semester majors biology course." },
  { id: "introductory-physics-1", section: "foundation", kind: "new", name: "Introductory Physics 1", code: "PHYS 101", description: "Motion, forces, energy, momentum, rotation, waves, fluids, and heat: the algebra-based first semester of physics, with a lab in every unit." },
  { id: "introductory-physics-2", section: "foundation", kind: "new", name: "Introductory Physics 2", code: "PHYS 102", description: "Electricity, circuits, magnetism, light, mirrors and lenses: the algebra-based second semester of physics, with a lab in every unit." },
  // Business and economics (online, next semester). Small starter courses; grown from his real course materials.
  { id: "principles-of-accounting-1", section: "business", kind: "new", name: "Principles of Accounting 1", code: "ACCT 201", description: "Financial statements, accrual accounting, costs, business decisions, and budgeting." },
  { id: "survey-of-economics", section: "business", kind: "new", name: "Survey of Economics", code: "ECON 200", description: "Trade, supply and demand, markets, and how the whole economy is measured and managed." },
  { id: "elementary-physiology", kind: "new", name: "Elementary Physiology", code: "PSIO 241", description: "How the major organ systems of the human body work together." },
  { id: "kinesiology", kind: "new", name: "Kinesiology", code: "EXPH 364", description: "The mechanics of human movement: joints, muscles, and motion." },
  { id: "anatomy", kind: "new", name: "Anatomy for Exercise Physiology", code: "EXPH 440", description: "Bones, muscles, and structures that matter for exercise science." },
  { id: "medical-terminology", kind: "new", name: "Medical Terminology", code: "EXPH 240", description: "The prefixes, roots, and suffixes behind medical language." },
  { id: "exercise-nutrition", kind: "new", name: "Exercise Nutrition", code: "EXPH 367", description: "Fuel, energy, and nutrition for performance and health." },
  { id: "organic-chemistry-1", kind: "new", name: "Organic Chemistry 1", code: "CHEM 233", description: "Structure, bonding, and reactions of carbon compounds." },
  { id: "organic-chemistry-2", kind: "new", name: "Organic Chemistry 2", code: "CHEM 234", description: "Further reactions, synthesis, and spectroscopy." },
  // Remaining courses on the plan of study. Placeholders until content is built ("Coming soon").
  { id: "advanced-physiology-1", section: "exph", kind: "new", name: "Advanced Physiology of Exercise 1", code: "EXPH 386", description: "Advanced study of the body's response to exercise." },
  { id: "advanced-physiology-2", section: "exph", kind: "new", name: "Advanced Physiology of Exercise 2", code: "EXPH 387", description: "Continuation of advanced exercise physiology." },
  { id: "pathophysiology", section: "exph", kind: "new", name: "Pathophysiology", code: "EXPH 460", description: "How disease disrupts normal physiology." },
  { id: "biochemistry", section: "support", kind: "new", name: "Introduction to Human Biochemistry", code: "BMM 339", description: "The chemistry of the molecules and pathways of the body." },
  { id: "cell-molecular-biology", section: "support", kind: "new", name: "Cellular and Molecular Biology", code: "BIOL 219", description: "How cells run: energy, membranes, metabolism, genes, signals and cancer. The third core biology course." },
  { id: "genetics", section: "support", kind: "new", name: "Principles of Genetics", code: "GEN 371", description: "Inheritance, genes, and variation." },
  { id: "statistics", section: "support", kind: "new", name: "Elementary Statistical Inference", code: "STAT 211", description: "Statistics for interpreting data and research." },
];

// College Prep previews. `full` is the matching College Companion course. Each preview will be its own course with its
// own saved progress; until it is built it shows "Coming soon".
// k: the letter its unit ids start with ("o3"). Saved progress uses those ids, so never change a letter.
export const PREP_COURSES = [
  { id: "prep-biol115", full: "principles-of-biology", name: "Principles of Biology", code: "BIOL 115", k: "b", ready: true },
  { id: "prep-chem115", full: "fundamentals-of-chemistry-1", name: "Fundamentals of Chemistry 1", code: "CHEM 115", k: "c", ready: true },
  { id: "prep-chem116", full: "fundamentals-of-chemistry-2", name: "Fundamentals of Chemistry 2", code: "CHEM 116", k: "d", ready: true },
  { id: "prep-biol117", full: "introductory-physiology", name: "Introductory Physiology", code: "BIOL 117", k: "a", ready: true },
  { id: "prep-chem233", full: "organic-chemistry-1", name: "Organic Chemistry 1", code: "CHEM 233", k: "o", ready: true },
  { id: "prep-chem234", full: "organic-chemistry-2", name: "Organic Chemistry 2", code: "CHEM 234", k: "r", ready: true },
  { id: "prep-phys101", full: "introductory-physics-1", name: "Introductory Physics 1", code: "PHYS 101", k: "p", ready: true },
  { id: "prep-phys102", full: "introductory-physics-2", name: "Introductory Physics 2", code: "PHYS 102", k: "q", ready: true },
  { id: "prep-psio241", full: "elementary-physiology", name: "Elementary Physiology", code: "PSIO 241", k: "s", ready: true },
];

export const FOUNDATION_COURSES = [
  { id: "biology", kind: "ap", name: "Biology", code: "BIOL 115 / 117", apPath: "/ap/biology", apName: "AP Biology" },
  { id: "chemistry", kind: "ap", name: "General Chemistry", code: "CHEM 115 / 116", apPath: "/ap/chemistry", apName: "AP Chemistry" },
  { id: "physics1", kind: "ap", name: "Physics 1", code: "PHYS 101", apPath: "/ap/physics1", apName: "AP Physics 1" },
  { id: "physics2", kind: "ap", name: "Physics 2", code: "PHYS 102", apPath: "/ap/physics2", apName: "AP Physics 2" },
];

export const findCourse = (id) => COURSES.find((c) => c.id === id);
