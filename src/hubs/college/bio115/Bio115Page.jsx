import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { BIO115_CONTENT } from "./content";

export default function Bio115Page({ course }) {
  return <CourseHubTemplate course={course} content={BIO115_CONTENT} />;
}
