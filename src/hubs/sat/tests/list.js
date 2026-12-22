// Every practice test, oldest first. Add new tests at the end; ids are saved with results.
import math1 from "./math1.js"; import rw1 from "./rw1.js";
import math2 from "./math2.js"; import rw2 from "./rw2.js";
import math3 from "./math3.js"; import rw3 from "./rw3.js";
import math4 from "./math4.js"; import rw4 from "./rw4.js";
import math5 from "./math5.js"; import rw5 from "./rw5.js";
import math6 from "./math6.js"; import rw6 from "./rw6.js";

export const TESTS = [[rw1, math1], [rw2, math2], [rw3, math3], [rw4, math4], [rw5, math5], [rw6, math6]].map(([rw, math], i) => ({ id: String(i + 1), name: `Practice Test ${i + 1}`, rw, math }));
