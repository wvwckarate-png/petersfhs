import { buildCourseContent } from "../builders";
import STRUCTS from "./structures.generated";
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
import unit11 from "./unit11";
import unit12 from "./unit12";
import unit13 from "./unit13";
import unit14 from "./unit14";

export const ORGO2_CONTENT = buildCourseContent("Organic Chemistry 2", [
  unit01,
  unit02,
  unit03,
  unit04,
  unit13, // WVU teaches Ch. 17-18 (alcohols, ethers) after aromatics
  unit14, // then the "Synthetic Transformations of C=O" block
  unit05,
  unit06,
  unit07,
  unit08,
  unit09,
  unit10,
  unit11,
  unit12,
], STRUCTS);
