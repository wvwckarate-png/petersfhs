import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { PSIO_CONTENT } from "./content";
import "../labs"; // turns <college-lab> tags in the study guides into working labs

export default function PhysiologyPage({ course }) {
  return <CourseHubTemplate course={course} content={PSIO_CONTENT} />;
}
