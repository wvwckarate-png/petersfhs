import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { CHEM115_CONTENT } from "./content";

export default function Chem115Page({ course }) {
  return <CourseHubTemplate course={course} content={CHEM115_CONTENT} />;
}
