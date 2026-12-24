import { buildCourseContent } from "../builders";
import unit01 from "./unit01";
import unit02 from "./unit02";
import unit03 from "./unit03";
import unit04 from "./unit04";
import unit05 from "./unit05";
import unit06 from "./unit06";
import unit07 from "./unit07";
import unit08 from "./unit08";
import unit09 from "./unit09";
import unit10 from "./unit10";

// Units follow the order of WVU PHYS 102 (electricity, magnetism, light and optics).
export const PHYS102_CONTENT = buildCourseContent("Introductory Physics 2", [
  unit01,
  unit02,
  unit03,
  unit04,
  unit05,
  unit06,
  unit07,
  unit08,
  unit09,
  unit10,
], {});
