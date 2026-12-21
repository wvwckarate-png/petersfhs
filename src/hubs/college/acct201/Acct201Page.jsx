import React from "react";
import CourseHubTemplate from "../CourseHubTemplate";
import { ACCT201_CONTENT } from "./content";

export default function Acct201Page({ course }) {
  return <CourseHubTemplate course={course} content={ACCT201_CONTENT} />;
}
