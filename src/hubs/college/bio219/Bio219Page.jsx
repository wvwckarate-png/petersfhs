import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import "../labs";
import { BIO219_CONTENT } from "./content";
import PLAN from "./plan.generated.json"; // My Plan: which skill each question belongs to

export default function Bio219Page({ course }) {
  return <CourseHubTemplate course={course} content={BIO219_CONTENT} plan={PLAN} />;
}
