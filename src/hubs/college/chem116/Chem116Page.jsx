import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { CHEM116_CONTENT } from "./content";
import "../labs"; // turns <college-lab> tags in the study guides into working labs

export default function Chem116Page({ course }) {
  return <CourseHubTemplate course={course} content={CHEM116_CONTENT} />;
}
