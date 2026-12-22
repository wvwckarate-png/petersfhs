// Every practice test, oldest first. Add new tests at the end; ids are saved with results.
import math1 from "./math1.js"; import rw1 from "./rw1.js";
import math2 from "./math2.js"; import rw2 from "./rw2.js";
import math3 from "./math3.js"; import rw3 from "./rw3.js";

export const TESTS = [[rw1, math1], [rw2, math2], [rw3, math3]].map(([rw, math], i) => ({ id: String(i + 1), name: `Practice Test ${i + 1}`, rw, math }));
