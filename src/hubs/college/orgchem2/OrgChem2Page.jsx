import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { ORGO2_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function OrgChem2Page({ course }) {
  return <CourseHubTemplate course={course} content={ORGO2_CONTENT} plan={PLAN} />;
}
