import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import "../labs"; // turns <college-lab> tags in the study guides into working labs
import { BIO117_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function Bio117Page({ course }) {
  return <CourseHubTemplate course={course} content={BIO117_CONTENT} plan={PLAN} />;
}
