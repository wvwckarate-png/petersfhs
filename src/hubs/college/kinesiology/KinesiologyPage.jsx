import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import "../labs"; // turns <college-lab> tags in the study guides into working labs
import { KIN_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function KinesiologyPage({ course }) {
  return <CourseHubTemplate course={course} content={KIN_CONTENT} plan={PLAN} />;
}
