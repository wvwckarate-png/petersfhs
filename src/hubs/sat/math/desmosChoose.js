// "Which tool?": knowing WHEN to use the calculator. Each item: the question, the best tool, and why.
const R = String.raw;
export const TOOLS = { line: "Type it on one line and read the answer", graph: "Graph it and click a dot", squig: "Use the squiggle ({t})", skip: "Leave Desmos alone" };
export const CHOOSE = [
  ["~2x + 3y = 12~ and ~y = x - 1~. What is ~x~?", "graph", "Two equations means two lines. Type both, click the crossing."],
  ["A cell phone plan costs ~C = 25 + 0.10m~ dollars for ~m~ minutes. What does 25 represent?", "skip", "It's a reading question. No calculator on earth knows what a sentence means."],
  ["A $360 bike is marked down 15%, and then 6% tax is added. What is the final price?", "line", "**360*.85*1.06**. One line, no rounding, done."],
  ["~5(n + 3) = 8n - 9~. What is ~n~?", "squig", "The letter isn't ~x~, so there's no graph to click. Put {t} where the equals sign goes and Desmos solves for ~n~."],
  ["~f(x) = x^2 - 10x + 16~. What is the minimum value of ~f(x)~?", "graph", "A minimum is a dot on a picture. Graph it and click the bottom."],
  ["If ~4x + 10 = 26~, what is the value of ~2x + 5~?", "skip", "Cut it in half: 13. You'd still be reaching for the mouse."],
  ["What is the median of 14, 9, 22, 17, 9, 30, 12?", "line", "**median(14,9,22,17,9,30,12)**. It sorts them for you."],
  [R`Solve ~V = \frac{1}{3}\pi r^2 h~ for ~h~.`, "skip", "Moving letters around is the one thing Desmos won't do for you. Undo it by hand."],
  ["After a 25% increase, a price is $90. What was it before?", "squig", "**k*1.25{t}90**. It finds the start without you walking percents backwards."],
  ["~x^2 - 4x + y^2 + 6y = 12~ is a circle. What is its radius?", "graph", "Graph it and click the top and bottom dots. No completing the square."],
  ["The table shows how 200 students get to school. What is the probability that a randomly chosen senior walks?", "skip", "The hard part is finding the right row. Then it's one small division."],
  ["~f(x) = 3x^2 - 7x + 2~. What is ~f(-4)~?", "line", "Type the function, then **f(-4)**. No dropped minus signs."],
  ["~f(x) = ax^2 + 5~ and ~f(3) = 32~. What is ~a~?", "squig", "**a(3)^2+5{t}32**. Plug in the point, squiggle the rest."],
  ["How many solutions does ~x^2 + 3x + 9 = 0~ have?", "graph", "Graph the left side and count how often it meets the ~x~-axis. (Never.)"],
  ["Lines ~m~ and ~n~ are parallel. One angle is ~3x + 10~ and the matching one is ~5x - 20~. Why are they equal?", "skip", "It's asking for a reason, not a number. Draw it and mark the matching angles."],
  ["A table shows ~(2, 11)~, ~(5, 23)~ and ~(9, 39)~. What is the equation of the line?", "squig", "Table, then **y1{t}mx1+b**. You get the slope and the intercept together."],
  [R`Which is a solution of ~\sqrt{3x + 4} = x~?`, "graph", "Graph each side as its own line and click where they cross. Fake answers never show up on a graph."],
  ["In a right triangle, ~\\sin A = \\frac{3}{5}~. What is ~\\cos B~, where ~B~ is the other acute angle?", "skip", "Partners add to 90, so ~\\cos B = \\sin A = \\frac{3}{5}~. Two seconds."],
  ["~(3x + a)(x - 2) = 3x^2 + bx - 8~ for all ~x~. What is ~b~?", "squig", "**x1=[1...10]**, then the equation with ~x1~ and {t}. Both letters come out at once."],
  ["What is ~\\frac{3^5 - 27}{12}~?", "line", "Straight arithmetic. Mind the right arrow after the exponent."],
  ["Hardcovers cost $9 and paperbacks cost $4. You need exactly 30 books and can spend at most $190. What is the greatest number of hardcovers you can buy?", "graph", "Graph the cost and the limit, click the crossing, then test the whole number on each side of it."],
  ["~f(x) = x^2 - 8x + 3~ and ~g(x) = f(x + 5) - 2~. What is the minimum value of ~g(x)~?", "graph", "Type ~f~, then type ~g~ exactly as written. Desmos moves the graph, and you click the bottom."],
  ["~x^2 + y^2 = 169~ and ~y = x + 7~. What is the positive value of ~x~ in a solution to the system?", "graph", "A circle and a line. Type both, click the crossing on the right, and skip a page of substitution."],
  ["~3p + 2q = 26~ and ~5p - q = 13~. What is the value of ~q~?", "graph", "Two facts, two letters. Call them ~x~ and ~y~, and it's just two lines crossing."],
];
