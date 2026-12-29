import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { PHYS102_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to
import "../labs"; // turns <college-lab> tags in the study guides into working labs

export default function Phys102Page({ course }) {
  return <CourseHubTemplate course={course} content={PHYS102_CONTENT} plan={PLAN} />;
}
