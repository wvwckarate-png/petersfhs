// Course content registry for the College Hub.
//
// A course with no entry here shows its "coming soon" placeholder page.
// To add a course, create its content file and register it by course id, e.g.:
//
//   import { lazy } from "react";
//   export const COURSE_PAGES = {
//     kinesiology: lazy(() => import("./kinesiology/KinesiologyPage")),
//   };
//
// Each course page should use the same shared pieces as the AP subjects
// (useSectionProgress, ExamEngine, RichText) so progress and practice look and work the same.
import { lazy } from "react";

export const COURSE_PAGES = {
  "medical-terminology": lazy(() => import("./medterm/MedTermPage")),
  "elementary-physiology": lazy(() => import("./physiology/PhysiologyPage")),
  "kinesiology": lazy(() => import("./kinesiology/KinesiologyPage")),
  "anatomy": lazy(() => import("./anatomy/AnatomyPage")),
  "exercise-nutrition": lazy(() => import("./nutrition/NutritionPage")),
  "organic-chemistry-1": lazy(() => import("./orgchem1/OrgChem1Page")),
  "organic-chemistry-2": lazy(() => import("./orgchem2/OrgChem2Page")),
  "principles-of-biology": lazy(() => import("./bio115/Bio115Page")),
  "introductory-physiology": lazy(() => import("./bio117/Bio117Page")),
  "cell-molecular-biology": lazy(() => import("./bio219/Bio219Page")),
  "fundamentals-of-chemistry-1": lazy(() => import("./chem115/Chem115Page")),
  "fundamentals-of-chemistry-2": lazy(() => import("./chem116/Chem116Page")),
  "introductory-physics-1": lazy(() => import("./phys101/Phys101Page")),
  "introductory-physics-2": lazy(() => import("./phys102/Phys102Page")),
  "principles-of-accounting-1": lazy(() => import("./acct201/Acct201Page")),
  "survey-of-economics": lazy(() => import("./econ200/Econ200Page")),
};
