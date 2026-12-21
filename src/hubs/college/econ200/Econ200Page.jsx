import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { ECON200_CONTENT } from "./content";

export default function Econ200Page({ course }) {
  return <CourseHubTemplate course={course} content={ECON200_CONTENT} />;
}
