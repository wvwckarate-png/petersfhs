export default {
  id: 5, name: "Prices at Work",
  intro: "A price does more than tell you what to pay. It carries information, and this unit shows what happens when it is blocked.",
  sections: [
    { id: "s51", num: "5.1", title: "Economic Surplus and Price Signals", blocks: [
      { p: "<strong>Consumer surplus</strong> is what a buyer was willing to pay minus the price. <strong>Producer surplus</strong> is the price minus the least the seller would accept. Together they make <strong>economic surplus</strong>, the total gain from trade." },
      { worked: { q: "Sam would pay $50 for a jacket. The store would accept as little as $30. The price is $42. Find each surplus.", a: "<strong>Step 1.</strong> Consumer: $50 − $42 = <strong>$8</strong>.<br><strong>Step 2.</strong> Producer: $42 − $30 = <strong>$12</strong>.<br><strong>Step 3.</strong> Total: $8 + $12 = <strong>$20</strong>, the same as $50 − $30." } },
      { key: "A price is a signal wrapped in an incentive. A rising price tells buyers to use less and sellers to make more, without anyone giving orders." },
      { p: "This is <strong>spontaneous order</strong>: a pattern that comes from many people's separate choices, not from a plan. Language is another example." },
    ] },
    { id: "s52", num: "5.2", title: "Price Controls", blocks: [
      { table: { headers: ["Control", "What it does", "It matters only if set", "Result"], rows: [["Price ceiling (rent control)", "Maximum legal price", "Below equilibrium", "Shortage"], ["Price floor (minimum wage)", "Minimum legal price", "Above equilibrium", "Surplus"]] } },
      { p: "A control that has an effect is called <strong>binding</strong>. Blocked trades create <strong>deadweight loss</strong>: gains that nobody gets, because the trade never happens." },
      { trap: "A ceiling keeps prices <em>down</em>, so it matters only when it is below equilibrium. A ceiling set above the market price does nothing." },
    ] },
  ],
  practice: [
    ["Equilibrium rent is $900. The city sets a maximum of $1,200. What happens?", "Nothing. The ceiling is above equilibrium, so it is not binding."],
    ["A hurricane raises the price of plywood. What does the higher price tell buyers and sellers?", "Buyers: use less and save it for important uses. Sellers: bring in more."],
  ],
  cards: [
    ["Consumer surplus", "Willingness to pay − price"],
    ["Producer surplus", "Price − the least the seller would accept"],
    ["Economic surplus", "Consumer surplus + producer surplus"],
    ["Price ceiling", "A maximum legal price; causes a shortage when below equilibrium"],
    ["Price floor", "A minimum legal price; causes a surplus when above equilibrium"],
    ["Deadweight loss", "Gains lost because beneficial trades do not happen"],
    ["Spontaneous order", "A pattern that comes from many separate choices, not a central plan"],
  ],
  questions: [
    ["5.1 Economic Surplus and Price Signals", "Kim would pay $25 for a ticket and buys it for $18. What is her consumer surplus?", ["$7", "$18", "$25", "$43"], "Correct: $7. Consumer surplus is willingness to pay minus price: $25 − $18."],
    ["5.1 Economic Surplus and Price Signals", "A drought raises the price of wheat. How does the price help without a central plan?", ["It gives people a reason to use less", "It tells people the cause of the drought", "It keeps everyone's bread affordable", "It stops farmers from planting more"], "Correct: It gives people a reason to use less. It also encourages more planting. Nobody needs to know the cause to respond to the price."],
    ["5.2 Price Controls", "Equilibrium rent is $1,000 and a law caps it at $700. What is the likely result?", ["A shortage of apartments", "A surplus of apartments", "No change in the market", "A higher equilibrium rent"], "Correct: A shortage of apartments. At $700 more people want apartments and fewer are offered. The cap is binding because it is below equilibrium."],
    ["5.2 Price Controls", "The market wage is $17 and the minimum wage is $12. What does the minimum wage do in this market?", ["It has no direct effect", "It creates a labor surplus", "It creates a labor shortage", "It lowers the wage to $12"], "Correct: It has no direct effect. A floor matters only when it is above equilibrium, and the market wage is already higher."],
    ["5.2 Price Controls", "What is deadweight loss?", ["Gains lost when trades do not happen", "Money moved from buyers to sellers", "The profit a business earns", "The tax money a government collects"], "Correct: Gains lost when trades do not happen. Money that moves between people is a transfer. Deadweight loss is value nobody receives."],
  ],
};
