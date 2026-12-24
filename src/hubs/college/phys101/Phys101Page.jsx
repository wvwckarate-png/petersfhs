import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { PHYS101_CONTENT } from "./content";
import "../labs"; // turns <college-lab> tags in the study guides into working labs

export default function Phys101Page({ course }) {
  return <CourseHubTemplate course={course} content={PHYS101_CONTENT} />;
}
