import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { CHEM115_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function Chem115Page({ course }) {
  return <CourseHubTemplate course={course} content={CHEM115_CONTENT} plan={PLAN} />;
}
