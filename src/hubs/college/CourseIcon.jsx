import React from "react";

// Course-specific icons for the College Hub. `color` is the main stroke, `accent` the highlight.
export default function CourseIcon({ id, color = "#002855", accent = "#EAAA00", size = 24 }) {
  const c = { width: size, height: size, viewBox: "0 0 24 24", fill: "none" };
  const stroke = { stroke: color, strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };

  if (id === "elementary-physiology") {
    // heart with a pulse line
    return (
      <svg {...c}>
        <path d="M12 20C12 20 4 14.8 4 9.5C4 7 5.9 5.2 8.2 5.2C9.7 5.2 11.1 6 12 7.3C12.9 6 14.3 5.2 15.8 5.2C18.1 5.2 20 7 20 9.5C20 14.8 12 20 12 20Z" {...stroke} />
        <path d="M2.5 12.5H8L9.8 9.5L12.4 15L14.2 12.5H21.5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "kinesiology") {
    // runner in motion
    return (
      <svg {...c}>
        <circle cx="15.5" cy="4.6" r="1.9" {...stroke} />
        <path d="M14.2 8L11.6 13.2" {...stroke} />
        <path d="M14 8.6L18.4 11.2" {...stroke} />
        <path d="M13.8 8.6L9.6 10" {...stroke} />
        <path d="M11.6 13.2L15.2 16.4L13.8 20.6" {...stroke} />
        <path d="M11.6 13.2L8 15.8L5.4 15.2" {...stroke} />
        <path d="M2.5 19.5H8" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M3.5 17.3H6" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "anatomy") {
    // cartoon long bone: cream fill, tan shading along the lower edge, navy outline
    const d = "M7.97 10.4H16.03A2.4 2.4 0 1 1 19.73 12A2.4 2.4 0 1 1 16.03 13.6H7.97A2.4 2.4 0 1 1 4.27 12A2.4 2.4 0 1 1 7.97 10.4Z";
    return (
      <svg {...c}>
        <clipPath id="college-bone-clip"><path d={d} /></clipPath>
        <g transform="translate(12 12) rotate(-45) scale(1.2) translate(-12 -12)">
          <path d={d} fill="#F3E3C3" />
          <rect x="0" y="12.5" width="24" height="6" fill="#D9BC8C" clipPath="url(#college-bone-clip)" />
          <path d={d} stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }
  if (id === "medical-terminology") {
    // page with medical cross and text lines
    return (
      <svg {...c}>
        <rect x="5" y="3.5" width="14" height="17" rx="2.2" {...stroke} />
        <path d="M12 6.4V11.2M9.6 8.8H14.4" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <path d="M8.5 14.5H15.5M8.5 17.5H13" {...stroke} strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === "exercise-nutrition") {
    // apple with a bite out of the right side
    return (
      <svg {...c}>
        <path d="M12 8.4C10.2 7 6.8 7 5.6 10C4.4 13 5.8 18.8 8.3 20.1C9.8 20.9 10.8 20 12 20C13.2 20 14.2 20.9 15.7 20.1C17.1 19.4 18.2 17.8 18.7 16.2A2.7 2.7 0 0 1 17.8 10.6C16.8 7.6 13.8 7 12 8.4Z" {...stroke} />
        <path d="M12 8.4C12 6.6 12.8 5 14.4 4" {...stroke} />
        <path d="M12.9 6C13.7 4.9 15.2 4.6 16.4 5.2C15.8 6.4 14.3 6.7 12.9 6Z" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" fill={accent} fillOpacity="0.35" />
      </svg>
    );
  }
  if (id === "organic-chemistry-1" || id === "organic-chemistry-2") {
    // benzene ring (alternating double bonds) with the course number in the upper right
    const n = id.endsWith("2") ? "2" : "1";
    return (
      <svg {...c}>
        <path d="M10 6.8L16.41 10.5V17.9L10 21.6L3.59 17.9V10.5Z" {...stroke} />
        <path d="M14.62 12.28V16.12" {...stroke} />
        <path d="M9.35 19.16L6.03 17.23" {...stroke} />
        <path d="M6.03 11.17L9.35 9.24" {...stroke} />
        <circle cx="19.4" cy="4.8" r="4.4" fill={accent} />
        <text x="19.4" y="7.4" textAnchor="middle" fontSize="7.4" fontWeight="800" fontFamily="'Manrope', 'Nunito', sans-serif" fill={color}>{n}</text>
      </svg>
    );
  }
  // Foundation courses (these open the AP Hub subjects)
  if (id === "introductory-physiology") {
    // branching tree of life with a leaf at each tip
    return (
      <svg {...c}>
        <path d="M12 21V6M12 16.5L6.5 11.5V8.5M12 13.5L17.5 9V6.5M8 21H16" {...stroke} />
        <path d="M6.5 8.5C4.6 7.6 4.4 5.4 6.5 3.6C8.6 5.4 8.4 7.6 6.5 8.5Z" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M12 6C10.4 5.2 10.2 3.6 12 2.2C13.8 3.6 13.6 5.2 12 6Z" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M17.5 6.5C15.8 5.7 15.6 3.9 17.5 2.4C19.4 3.9 19.2 5.7 17.5 6.5Z" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "biology" || id === "principles-of-biology") {
    return (
      <svg {...c}>
        <path d="M19 5C19 5 19.5 13 13.5 18C8.5 22 4 19.5 4 19.5C4 19.5 3 13.5 8 9C12.5 5 19 5 19 5Z" {...stroke} />
        <path d="M18 6L9.5 15.5" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "fundamentals-of-chemistry-2") {
    // equilibrium arrows above a beaker
    return (
      <svg {...c}>
        <path d="M5 10H19M6.5 10V18.5C6.5 19.9 7.6 21 9 21H15C16.4 21 17.5 19.9 17.5 18.5V10" {...stroke} />
        <path d="M6.7 15H17.3" {...stroke} />
        <path d="M6 3.4H18L15.6 1.6M18 6.4H6L8.4 8.2" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "chemistry" || id === "fundamentals-of-chemistry-1") {
    return (
      <svg {...c}>
        <path d="M9 3H15" {...stroke} />
        <path d="M10 3.5V9.5L4.8 18.2C4.2 19.3 5 20.5 6.2 20.5H17.8C19 20.5 19.8 19.3 19.2 18.2L14 9.5V3.5" {...stroke} />
        <path d="M7 15.5C8.5 14.3 10 16.5 12 15.5C14 14.5 15.5 16.3 17 15.5" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "introductory-physics-1") {
    // a ball launched off a ramp
    return (
      <svg {...c}>
        <path d="M3 20H21M3 20L10 13V20" {...stroke} />
        <path d="M11 11.5C13.5 5.5 17.5 5.5 20 14" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeDasharray="2.4 2.6" fill="none" />
        <circle cx="10.4" cy="10.4" r="2" fill={accent} />
      </svg>
    );
  }
  if (id === "introductory-physics-2") {
    // a horseshoe magnet with a spark
    return (
      <svg {...c}>
        <path d="M5 20V12a7 7 0 0 1 14 0V20H15V12a3 3 0 0 0-6 0V20Z" {...stroke} />
        <path d="M5 16.5H9M15 16.5H19" {...stroke} />
        <path d="M12.8 15L11 18.2H13.2L11.4 21.5" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  if (id === "physics1" || id === "physics2") {
    const n = id.endsWith("2") ? "2" : "1";
    return (
      <svg {...c}>
        <path d="M3 21V3" {...stroke} />
        <path d="M3 21H21" {...stroke} />
        <path d="M3.5 17C7 17 8 8 13 8C17 8 16.5 14 20.5 14" stroke={accent} strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <circle cx="17.8" cy="6.2" r="5.2" fill={accent} />
        <text x="17.8" y="9" textAnchor="middle" fontSize="8.4" fontWeight="800" fontFamily="'Manrope', 'Nunito', sans-serif" fill={color}>{n}</text>
      </svg>
    );
  }
  if (id === "statistics") {
    return (
      <svg {...c}>
        <path d="M4 20H20" {...stroke} />
        <path d="M7 20V13M12 20V6M17 20V10" {...stroke} />
        <path d="M5 9L10 5L14 8L19 3.5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }
  if (id === "cell-molecular-biology" || id === "biochemistry" || id === "genetics" || id === "microbiology") {
    return (
      <svg {...c}>
        <circle cx="12" cy="12" r="8" {...stroke} />
        <circle cx="12" cy="12" r="3" stroke={accent} strokeWidth="1.8" fill={accent} fillOpacity="0.35" />
        <circle cx="8" cy="9" r="0.9" fill={color} />
        <circle cx="16" cy="15" r="0.9" fill={color} />
      </svg>
    );
  }
  if (id === "intro-psychology" || id === "human-development") {
    return (
      <svg {...c}>
        <path d="M5 6.5C5 5.4 5.9 4.5 7 4.5H17C18.1 4.5 19 5.4 19 6.5V13C19 14.1 18.1 15 17 15H11L7 19V15C5.9 15 5 14.1 5 13V6.5Z" {...stroke} />
        <path d="M9 9.7H15" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "principles-of-accounting-1") {
    // ledger page: two columns over a total line
    return (
      <svg {...c}>
        <rect x="4.5" y="3.5" width="15" height="17" rx="2.2" {...stroke} />
        <path d="M4.5 8H19.5M12 8V16" {...stroke} />
        <path d="M7 11H9.5M7 13.5H9.5M14.5 11H17" {...stroke} strokeWidth="1.5" />
        <path d="M7 17.5H17" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "survey-of-economics") {
    // supply and demand curves crossing at equilibrium
    return (
      <svg {...c}>
        <path d="M4 3.5V20H20.5" {...stroke} />
        <path d="M7 6L18 17M7 17L18 6" {...stroke} />
        <circle cx="12.5" cy="11.5" r="2.3" fill={accent} />
      </svg>
    );
  }
  // Fallback: open book
  return (
    <svg {...c}>
      <path d="M12 6.5C12 6.5 9.2 4.5 4 4.5V17.5C9.2 17.5 12 19.5 12 19.5C12 19.5 14.8 17.5 20 17.5V4.5C14.8 4.5 12 6.5 12 6.5Z" {...stroke} />
      <path d="M12 6.5V19.5" {...stroke} />
    </svg>
  );
}
