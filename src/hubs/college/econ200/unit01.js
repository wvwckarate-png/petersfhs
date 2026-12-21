// Starter unit (small on purpose). Append new cards and questions at the end; see builders.js.
export default {
  id: 1, name: "Economic Thinking",
  intro: "Economics studies how people make choices when they can't have everything. Four ideas from this unit show up in every later one: scarcity, opportunity cost, gains from trade, and institutions.",
  sections: [
    { id: "s11", num: "1.1", title: "Scarcity, Choice, and Opportunity Cost", blocks: [
      { p: "<strong>Scarcity</strong> means there is not enough of something to satisfy everyone's wants. Time, money and land are all scarce, so people have to choose." },
      { key: "Opportunity cost is the value of the best alternative you give up." },
      { worked: { q: "You spend Saturday at a free concert. You could have worked and earned $80, or visited a friend, which you value at $50. What is the opportunity cost?", a: "<strong>Step 1.</strong> List the alternatives: $80 and $50.<br><strong>Step 2.</strong> You could only have done one, so pick the best: <strong>$80</strong>. Do not add them." } },
      { p: "Good decisions happen <strong>at the margin</strong>: is one <em>more</em> hour or one <em>more</em> unit worth what it costs?" },
    ] },
    { id: "s12", num: "1.2", title: "Trade, Institutions, and Value", blocks: [
      { p: "Voluntary trade happens because both sides expect to be better off. That works because value is <strong>subjective</strong>: the buyer values the item more than the money, and the seller values the money more than the item." },
      { p: "<strong>Institutions</strong> are the rules of the game: laws, property rights, contracts and customs. When people trust that agreements will be kept and property is safe, they trade and invest more." },
      { trap: "Trade is not zero-sum. One side's gain does not have to be the other side's loss." },
    ] },
  ],
  practice: [
    ["Why does a \"free\" college class still have an opportunity cost?", "The time spent on it could have gone to the next best use, such as a job."],
    ["A buyer would pay up to $30 for a book and the seller would take $20. They agree on $25. Who gains?", "Both. The buyer gains $5 and the seller gains $5."],
  ],
  cards: [
    ["Scarcity", "Not enough of something to satisfy all wants"],
    ["Opportunity cost", "The value of the best alternative given up"],
    ["Marginal thinking", "Comparing the benefit and cost of one more"],
    ["Subjective value", "Worth depends on the person, not only on the object"],
    ["Institutions", "The rules of the game: laws, property rights, contracts, customs"],
    ["Zero-sum", "One side's gain equals the other's loss; voluntary trade is not like this"],
  ],
  questions: [
    ["1.1 Scarcity and Choice", "You can spend an hour studying, working for $15, or napping, which you value at $10. You study. What is the opportunity cost?", ["$15", "$25", "$10", "$0"], "Correct: $15. Only the best alternative counts, because you could not have done both. Adding them gives $25, a common mistake."],
    ["1.1 Scarcity and Choice", "Why do economists say even billionaires face scarcity?", ["Their time is limited", "Their money runs out quickly", "They pay higher prices", "They cannot buy land"], "Correct: Their time is limited. Everyone has 24 hours a day, so using an hour one way means giving up another use of it."],
    ["1.2 Trade, Institutions, and Value", "Two people freely trade a bike for a guitar. What can we most reasonably conclude?", ["Each expected to be better off", "Both items have the same market price", "One of them was cheated", "The total number of goods grew"], "Correct: Each expected to be better off. Otherwise at least one would have refused. Nothing new was made, yet both can gain, because they value the items differently."],
    ["1.2 Trade, Institutions, and Value", "Which is an example of an institution, as economists use the word?", ["Contract law", "A new factory", "A shipment of steel", "A worker's skill"], "Correct: Contract law. Institutions are the rules people live and trade by. The others are resources used in production."],
    ["1.1 Scarcity and Choice", "A shop is deciding whether to stay open one extra hour. What should it compare?", ["Extra revenue with extra cost", "Total revenue with total cost", "Its yearly rent with extra revenue", "Its average cost with its average price"], "Correct: Extra revenue with extra cost. This is thinking at the margin. The yearly rent is owed either way."],
  ],
};
