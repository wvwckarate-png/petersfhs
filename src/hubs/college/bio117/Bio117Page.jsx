import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { BIO117_CONTENT } from "./content";

export default function Bio117Page({ course }) {
  return <CourseHubTemplate course={course} content={BIO117_CONTENT} />;
}
