import CourseHubTemplate from "../../college/CourseHubTemplate";
import LanguageArtsIcon from "../LanguageArtsIcon";
import { HS_BRAND } from "../courses";
import { ELA9_CONTENT } from "./content";

const BRAND = { ...HS_BRAND, icon: <LanguageArtsIcon size={24} /> };

export default function Ela9Page({ course }) {
  return <CourseHubTemplate course={course} content={ELA9_CONTENT} brand={BRAND} />;
}
