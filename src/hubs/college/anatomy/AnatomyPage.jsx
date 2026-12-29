import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { ANAT_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function AnatomyPage({ course }) {
  return <CourseHubTemplate course={course} content={ANAT_CONTENT} plan={PLAN} />;
}
