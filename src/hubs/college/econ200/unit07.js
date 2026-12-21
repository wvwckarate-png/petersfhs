export default {
  id: 7, name: "Market Power and Trade Policy",
  intro: "Competition keeps prices close to costs. This unit looks at what happens with less of it, at the border and inside a market, and asks whether some things should be sold at all.",
  sections: [
    { id: "s71", num: "7.1", title: "Types of Competition", blocks: [
      { table: { headers: ["Market type", "Sellers", "Control over price", "Example"], rows: [["Perfect competition", "Very many, same product", "None", "Wheat"], ["Monopolistic competition", "Many, slightly different products", "Some", "Restaurants"], ["Oligopoly", "A few large ones", "Some; they watch each other", "Airlines"], ["Monopoly", "One", "The most", "A town's only water utility"]] } },
      { p: "<strong>Market power</strong> is the ability to set price above what competition would allow. Compared with a competitive market, a <strong>monopoly</strong> sells less at a higher price, which creates deadweight loss. It lasts only if <strong>barriers to entry</strong> keep rivals out." },
      { p: "<strong>Monopsony</strong> is the mirror image: one dominant <em>buyer</em>. A town's only employer can pay lower wages because workers have few other choices." },
      { trap: "A monopolist can't charge any price it wants. Buyers still follow the demand curve, so a higher price means fewer sales." },
    ] },
    { id: "s72", num: "7.2", title: "Trade Protection and the Limits of Markets", blocks: [
      { p: "A <strong>tariff</strong> is a tax on imports. A <strong>quota</strong> is a limit on how many come in. Both raise the price at home." },
      { table: { headers: ["Who", "Effect of a tariff"], rows: [["Domestic producers", "Gain: higher prices, less competition"], ["Government", "Gains tariff revenue"], ["Domestic consumers", "Lose: they pay more and buy less"], ["The country overall", "Usually loses: consumers lose more than the others gain"]] } },
      { p: "Some people argue certain things should not be for sale, such as votes or kidneys. Common objections are that poor sellers may be pressured, or that selling changes what the thing means. Others answer that a ban also has costs, such as patients who wait for a transplant." },
    ] },
  ],
  practice: [
    ["Name the market type: four companies sell nearly all of a country's cell service.", "Oligopoly."],
    ["Why does a tariff on steel hurt carmakers at home?", "Steel is an input. A higher steel price raises their costs."],
  ],
  cards: [
    ["Perfect competition", "Many sellers of the same product; none controls price"],
    ["Oligopoly", "A few large sellers who watch each other"],
    ["Monopoly", "One seller; higher price and lower quantity than under competition"],
    ["Monopsony", "One dominant buyer, such as a town's only employer"],
    ["Barriers to entry", "Anything that keeps new competitors out: patents, licenses, high startup cost"],
    ["Tariff", "A tax on imports"],
    ["Quota", "A limit on the quantity of imports"],
  ],
  questions: [
    ["7.1 Types of Competition", "Compared with a competitive market, a monopoly usually has which result?", ["Higher price, lower quantity", "Lower price, higher quantity", "Higher price, higher quantity", "Lower price, lower quantity"], "Correct: Higher price, lower quantity. The monopolist holds back output to keep the price up, so some beneficial trades never happen."],
    ["7.1 Types of Competition", "One hospital employs nearly every nurse in a region. What kind of market power is this?", ["Monopsony", "Monopoly", "Oligopoly", "Perfect competition"], "Correct: Monopsony. The hospital is the dominant buyer of nursing labor. A monopoly is a dominant seller."],
    ["7.1 Types of Competition", "Which market is closest to perfect competition?", ["Corn farming", "Smartphones", "Local restaurants", "Passenger airlines"], "Correct: Corn farming. Many farms sell nearly identical corn at the market price. Restaurants sell products that differ from each other."],
    ["7.2 Trade Protection", "Who loses most directly from a tariff on imported shoes?", ["Domestic shoe buyers", "Domestic shoe makers", "The government", "Domestic shoe workers"], "Correct: Domestic shoe buyers. They pay more, both for imports and for shoes made at home. Domestic makers gain from the higher price."],
    ["7.2 Trade Protection", "How does a quota differ from a tariff?", ["It limits quantity directly", "It lowers prices at home", "It taxes exports", "It helps foreign consumers"], "Correct: It limits quantity directly. A tariff is a tax that discourages imports. Both end up raising prices at home."],
  ],
};
