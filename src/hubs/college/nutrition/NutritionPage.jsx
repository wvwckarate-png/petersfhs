import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { NUTR_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function NutritionPage({ course }) {
  return <CourseHubTemplate course={course} content={NUTR_CONTENT} plan={PLAN} />;
}
