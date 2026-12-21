export default {
  id: 6, name: "When Markets Struggle",
  intro: "Markets work best when people have good information and bear the costs of what they do. This unit covers what goes wrong when they don't, and how property rights can help.",
  sections: [
    { id: "s61", num: "6.1", title: "Agents and Hidden Information", blocks: [
      { p: "A <strong>principal</strong> hires an <strong>agent</strong> to act for them, such as an owner hiring a manager. The <strong>principal-agent problem</strong> is that the agent may want something different, and the principal can't watch everything. Bonuses and commissions try to line up their goals." },
      { p: "<strong>Asymmetric information</strong> means one side of a deal knows more. A used-car seller knows whether the car is a lemon and the buyer doesn't. Warranties, inspections and reputation help close the gap." },
    ] },
    { id: "s62", num: "6.2", title: "Externalities", blocks: [
      { key: "An externality is a cost or benefit that lands on a bystander who was not part of the deal." },
      { table: { headers: ["Type", "Example", "The market makes", "Common fix"], rows: [["Negative (cost)", "Factory pollution", "Too much", "Tax, rule, or legal rights"], ["Positive (benefit)", "Bees pollinating a neighbor's orchard", "Too little", "Subsidy or payment"]] } },
      { p: "The <strong>Coase theorem</strong> says that if property rights are clear and bargaining is cheap, the people involved can reach an efficient deal themselves. When many people are affected, bargaining usually costs too much." },
    ] },
    { id: "s63", num: "6.3", title: "The Commons and Property", blocks: [
      { p: "The <strong>tragedy of the commons</strong>: when anyone can use a shared resource, each person gets the full benefit of taking more but pays only a small part of the damage. So it gets overused. Overfishing is the classic case." },
      { p: "Solutions include <strong>private property</strong> (an owner has a reason to protect it), government limits, and <strong>communal rules</strong> made by a small group that knows and trusts each other." },
      { trap: "Shared does not always mean ruined. The tragedy comes from open access with no rules, not from sharing itself." },
    ] },
  ],
  practice: [
    ["Is getting a flu shot a positive or negative externality for your classmates?", "Positive. They are less likely to get sick, and they paid nothing."],
    ["Why might a salesperson be paid by commission instead of by the hour?", "It lines up the agent's goal (pay) with the principal's goal (sales) when effort is hard to watch."],
  ],
  cards: [
    ["Principal-agent problem", "The person hired may not act in the hirer's best interest"],
    ["Asymmetric information", "One side of a deal knows more than the other"],
    ["Externality", "A cost or benefit that falls on a bystander"],
    ["Negative externality", "Cost to bystanders; the market makes too much"],
    ["Positive externality", "Benefit to bystanders; the market makes too little"],
    ["Coase theorem", "With clear rights and cheap bargaining, people can settle externalities themselves"],
    ["Tragedy of the commons", "Open-access resources get overused"],
  ],
  questions: [
    ["6.1 Agents and Hidden Information", "A repair shop recommends work the car does not need. Which problem is this?", ["Principal-agent problem", "Tragedy of the commons", "Positive externality", "Price ceiling"], "Correct: Principal-agent problem. The shop acts for the owner but has its own goal, and it knows more about the car than the owner does."],
    ["6.1 Agents and Hidden Information", "How does a warranty help a seller of good used cars?", ["It signals quality the buyer can't see", "It lowers the cost of making cars", "It removes all risk for the seller", "It guarantees that the car will sell quickly"], "Correct: It signals quality the buyer can't see. A warranty is expensive to offer on a bad car, so offering one is believable evidence."],
    ["6.2 Externalities", "A factory's smoke harms nearby families, and it pays nothing for this. Compared with the best amount for society, how much does it produce?", ["Too much", "Too little", "Exactly the right amount", "None"], "Correct: Too much. The factory ignores the cost to its neighbors, so its product looks cheaper to make than it really is."],
    ["6.2 Externalities", "When is private bargaining most likely to solve an externality?", ["Few people and clear rights", "Millions of people affected", "No one owns the shared resource", "Bargaining is very expensive"], "Correct: Few people and clear rights. This is the Coase theorem's condition: low transaction costs and well-defined property rights."],
    ["6.3 The Commons and Property", "Why do fishers overfish an open ocean even though it hurts them all later?", ["Each gains fully but shares the damage", "They do not know how to fish without nets", "Fish have no market price", "Each one owns the fish in the sea"], "Correct: Each gains fully but shares the damage. A fisher who holds back mostly leaves more fish for others."],
  ],
};
