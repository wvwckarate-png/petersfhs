import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { ORGO1_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function OrgChem1Page({ course }) {
  return <CourseHubTemplate course={course} content={ORGO1_CONTENT} plan={PLAN} />;
}
