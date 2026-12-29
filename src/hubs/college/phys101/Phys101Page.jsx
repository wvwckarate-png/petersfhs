import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { PHYS101_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to
import "../labs"; // turns <college-lab> tags in the study guides into working labs

export default function Phys101Page({ course }) {
  return <CourseHubTemplate course={course} content={PHYS101_CONTENT} plan={PLAN} />;
}
