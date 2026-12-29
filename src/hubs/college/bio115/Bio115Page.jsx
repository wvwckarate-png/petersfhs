import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { BIO115_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to
import "../labs"; // turns <college-lab> tags in the study guides into working labs

export default function Bio115Page({ course }) {
  return <CourseHubTemplate course={course} content={BIO115_CONTENT} plan={PLAN} />;
}
