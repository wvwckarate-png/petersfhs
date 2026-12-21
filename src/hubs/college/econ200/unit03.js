export default {
  id: 3, name: "Why People Trade",
  intro: "Even someone who is better at everything gains by trading. This unit shows why, using one small table.",
  sections: [
    { id: "s31", num: "3.1", title: "Comparative Advantage", blocks: [
      { p: "<strong>Absolute advantage</strong> means you can make more with the same resources. <strong>Comparative advantage</strong> means you have the lower opportunity cost. Trade depends on the second one." },
      { table: { headers: ["In one day", "Fish", "or Bread", "Cost of 1 fish", "Cost of 1 bread"], rows: [["Ana", "12", "6", "½ bread", "2 fish"], ["Ben", "4", "4", "1 bread", "1 fish"]] } },
      { worked: { q: "Using the table, who should specialize in what?", a: "<strong>Step 1.</strong> Find each opportunity cost. Ana gives up 6 bread to get 12 fish, so 1 fish costs 6 ÷ 12 = ½ bread. For Ben, 1 fish costs 4 ÷ 4 = 1 bread.<br><strong>Step 2.</strong> Lower fish cost: Ana (½ &lt; 1). <strong>Ana fishes.</strong><br><strong>Step 3.</strong> Lower bread cost: Ben (1 fish &lt; 2 fish). <strong>Ben bakes</strong>, even though Ana can bake more in a day." } },
      { key: "Specialize where your opportunity cost is lowest, then trade. Both sides gain at any price between their two opportunity costs." },
      { trap: "Nobody can have the comparative advantage in both goods when opportunity costs differ. If yours is lower for one, it must be higher for the other." },
    ] },
    { id: "s32", num: "3.2", title: "The Division of Labor", blocks: [
      { p: "The <strong>division of labor</strong> splits a job into steps done by different people. Smith's example was a pin factory: ten workers dividing the steps made thousands of pins each per day, far more than one person working alone could." },
      { p: "It raises output because workers get skilled at one step, lose less time switching tasks, and use tools designed for that step. A bigger market allows more specializing: a small town has one general doctor, and a big city has a hand surgeon." },
    ] },
  ],
  practice: [
    ["From the table, would both gain if they trade 1 bread for 1.5 fish?", "Yes. Ana pays 1.5 fish instead of 2 to get a bread. Ben gets 1.5 fish instead of 1 for a bread."],
    ["A lawyer types faster than her assistant. Why might she still hire the assistant to type?", "Her opportunity cost is higher. An hour of typing costs her an hour of legal fees."],
  ],
  cards: [
    ["Absolute advantage", "Able to produce more with the same resources"],
    ["Comparative advantage", "Able to produce at a lower opportunity cost"],
    ["Rule for specializing", "Make what you have the comparative advantage in, then trade"],
    ["Prices that benefit both sides", "Any price between the two traders' opportunity costs"],
    ["Division of labor", "Splitting work into steps done by different people"],
    ["What limits the division of labor", "The size of the market (Adam Smith)"],
  ],
  questions: [
    ["3.1 Comparative Advantage", "In a day, Mia can make 10 hats or 5 scarves. Leo can make 6 hats or 6 scarves. What is Mia's opportunity cost of one scarf?", ["2 hats", "½ hat", "1 hat", "5 hats"], "Correct: 2 hats. She gives up 10 hats to make 5 scarves, and 10 ÷ 5 = 2. Half is the cost of a hat measured in scarves."],
    ["3.1 Comparative Advantage", "One day of work makes 10 hats or 5 scarves for Mia, and 6 hats or 6 scarves for Leo. Who should make scarves?", ["Leo, at a cost of 1 hat each", "Mia, at a cost of 2 hats each", "Mia, because she makes more hats", "Neither, because Leo is slower"], "Correct: Leo, at a cost of 1 hat each. Mia gives up 2 hats per scarf, so Leo has the comparative advantage in scarves."],
    ["3.1 Comparative Advantage", "Country A makes both cars and corn with fewer workers than country B. Can trade still help both?", ["Yes, if opportunity costs differ", "No, only B would gain", "No, only A would gain", "Yes, but only if wages are equal"], "Correct: Yes, if opportunity costs differ. Gains from trade come from comparative advantage, not from being better at everything."],
    ["3.2 The Division of Labor", "Which is a reason the division of labor raises output?", ["Workers lose less time switching tasks", "Workers need no training", "Each worker makes a whole product alone", "Fewer tools are needed"], "Correct: Workers lose less time switching tasks. They also get more skilled at their one step, and special tools can be built for it."],
    ["3.2 The Division of Labor", "Why is a specialized violin repair shop more likely in a large city?", ["The market is large enough to support it", "City workers are more talented than others", "City rents are lower", "Violins cost less there"], "Correct: The market is large enough to support it. Specializing requires enough customers, so the size of the market limits the division of labor."],
  ],
};
