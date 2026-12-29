import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { PSIO_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to
import "../labs"; // turns <college-lab> tags in the study guides into working labs

export default function PhysiologyPage({ course }) {
  return <CourseHubTemplate course={course} content={PSIO_CONTENT} plan={PLAN} />;
}
