// High School courses (separate from the AP subjects). Each one lives at /high-school/<id>.
// The id is also the prefix for saved progress ("highschool-<id>-..."), so never rename it.
export const HS_COLOR = "#1F6470", HS_DEEP = "#154650", HS_PALE = "#E3F0F1";

export const HS_COURSES = [
  {
    id: "ela9", name: "9th Grade Language Arts", ready: true, about: "Five books, with flashcards, practice and exams for each one.",
    // Shown in this order. `id` is the web address; `key` is the saved-progress prefix, so never change it
    // ("ela9" alone is British Tradition 1, which came first). Tests live in ela9/books.
    books: [
      { id: "british-tradition-1", key: "ela9", name: "British Tradition 1", about: "Tests 1-9 and the Final Exam", color: "#1F6470" },
      { id: "beowulf", key: "ela9-beowulf", name: "Beowulf", about: "Introduction, three parts and the Final Exam", color: "#8A3B2E" },
      { id: "sir-gawain", key: "ela9-gawain", name: "Sir Gawain and the Green Knight", about: "Fits I-IV, quick facts and the Final Exam", color: "#3F6B35" },
      { id: "midsummer", key: "ela9-midsummer", name: "A Midsummer Night's Dream", about: "Acts I-V and literary devices", color: "#4A4A8C" },
      { id: "hound-of-the-baskervilles", key: "ela9-hound", name: "The Hound of the Baskervilles", about: "Three tests, Chapters 1-15", color: "#4B5563" },
    ],
  },
  { id: "wv-history", name: "West Virginia History", ready: true, about: "The whole 8th grade course, plus training for the Golden Horseshoe test: lessons, a daily plan, practice and maps." },
];

export const bookPath = (course, book) => `/high-school/${course.id}/${book.id}`;

// Look and saved-progress prefix for the shared course page (hubs/college/CourseHubTemplate).
export const HS_BRAND = {
  keyPrefix: "highschool", tag: "High School", alwaysOpenStudy: true, unitsLabel: "Tests",
  css: `
    .wp-table td:first-child{font-family:inherit; font-weight:700; white-space:normal; width:38%;}
    .topbar-back{background:${HS_PALE} !important; color:${HS_DEEP} !important;}
    /* flashcards: a wider card on a stacked deck, white front and deep teal back */
    .cflip{max-width:580px !important; position:relative; isolation:isolate; margin-bottom:26px !important;}
    .cflip::before,.cflip::after{content:""; position:absolute; inset:0; border-radius:22px; background:#fff; border:1px solid #DDE7E8; z-index:-1; transition:transform .3s ease;}
    .cflip::before{transform:translateY(9px) scale(.97);}
    .cflip::after{transform:translateY(18px) scale(.94); z-index:-2; background:#F3F8F8;}
    .cflip:hover::before{transform:translateY(12px) scale(.97);} .cflip:hover::after{transform:translateY(23px) scale(.94);}
    .cflip-face{min-height:330px !important; border-radius:22px !important; padding:44px 36px !important; box-shadow:0 10px 28px rgba(21,70,80,.13) !important;}
    .cflip-back{background:linear-gradient(145deg,#237383,${HS_DEEP}) !important; border-color:${HS_DEEP} !important; border-top-color:#E9A04F !important;}
    .cflip-back .card-meaning{color:#fff !important; font-size:22px !important; max-width:470px !important;}
    .cflip-back .card-side{color:#FFD9AC !important;} .cflip-back .card-hint{color:#C4DDE1 !important;}
    @media (max-width:600px){ .cflip-face{min-height:290px !important; padding:36px 22px !important;} .cflip-back .card-meaning{font-size:19px !important;} }
    /* long book titles need the icon's space on phones */
    @media (max-width:600px){ .topbar-logo-row > div:first-of-type{display:none !important;} .topbar-logo-row > div:last-of-type > div:first-child{font-size:15px !important; line-height:1.25 !important;} }
    @media (prefers-reduced-motion:reduce){ .cflip::before,.cflip::after{transition:none;} }`,
  colors: { sage: HS_COLOR, sageDeep: HS_DEEP, sagePale: HS_PALE, sagePill: "#CBE1E4", amber: "#D9822B", amberPale: "#FCEFE0" },
  vars: { "--hub-main": HS_DEEP, "--hub-accent": "#E9A04F", "--hub-pale": HS_PALE, "--hub-pill": "#CBE1E4" },
};
