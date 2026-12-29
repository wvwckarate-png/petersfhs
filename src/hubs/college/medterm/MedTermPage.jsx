import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { MEDTERM_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function MedTermPage({ course }) {
  return <CourseHubTemplate course={course} content={MEDTERM_CONTENT} plan={PLAN} />;
}
