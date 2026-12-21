import { ppf } from "./graphs";
export default {
  id: 2, name: "Progress",
  intro: "For most of history nearly everyone was poor. This unit asks what changed, starting with Adam Smith, and gives you a graph of what an economy can produce.",
  sections: [
    { id: "s21", num: "2.1", title: "Adam Smith and Transaction Costs", blocks: [
      { p: "In <em>The Wealth of Nations</em> (1776), <strong>Adam Smith</strong> argued that a nation's wealth is the goods and services its people can enjoy, not its pile of gold. People pursuing their own interests through trade often end up helping others, as if guided by an <strong>invisible hand</strong>." },
      { p: "<strong>Transaction costs</strong> are the costs of making a trade happen: finding a partner, bargaining, and making sure the deal is kept. Lower them and more trades happen. Money helps, because without it you need a <strong>double coincidence of wants</strong>: each side must have exactly what the other wants." },
    ] },
    { id: "s22", num: "2.2", title: "The Production Possibilities Frontier", blocks: [
      { p: "A <strong>production possibilities frontier (PPF)</strong> shows the most an economy can make of two goods with its current resources and technology." },
      { html: ppf },
      { key: "Moving along the curve is a trade-off. Moving the whole curve outward is growth, from more resources or better technology." },
      { p: "It bows outward because resources are not equally good at everything. As you make more of one good, each extra unit costs more of the other." },
    ] },
    { id: "s23", num: "2.3", title: "The Seen and the Unseen", blocks: [
      { p: "<strong>Frédéric Bastiat</strong> told of a boy who breaks a shop window. Onlookers say it is good for business, because the glazier gets paid. That is what is <em>seen</em>. What is <em>unseen</em> is what the shopkeeper would have bought instead." },
      { trap: "Rebuilding after a disaster creates visible jobs, but the community is still poorer by what was destroyed." },
    ] },
  ],
  practice: [
    ["On a PPF, what does a point inside the curve tell you?", "Resources are being wasted or left idle. The economy could make more of both goods."],
    ["An online marketplace makes it easier to find buyers. What cost did it lower?", "Transaction costs, specifically the cost of searching for a trading partner."],
  ],
  cards: [
    ["Adam Smith", "Author of The Wealth of Nations (1776); wealth is what people can enjoy, not gold"],
    ["Invisible hand", "People seeking their own gain in markets often benefit others too"],
    ["Transaction costs", "The costs of finding, bargaining over, and enforcing a trade"],
    ["Double coincidence of wants", "In barter, each side must have exactly what the other wants"],
    ["PPF", "The most an economy can produce of two goods with its current resources and technology"],
    ["Broken window fallacy", "Counting the spending after destruction but ignoring what it replaced (Bastiat)"],
  ],
  questions: [
    ["2.1 Adam Smith and Transaction Costs", "According to Adam Smith, what makes a nation wealthy?", ["The goods and services its people enjoy", "The amount of gold its government holds", "The size of its army and its colonies", "Selling abroad while buying nothing"], "Correct: The goods and services its people enjoy. Smith was arguing against the view that hoarding gold and avoiding imports makes a nation rich."],
    ["2.1 Adam Smith and Transaction Costs", "Which change lowers transaction costs?", ["Reviews that show which sellers are honest", "A new tax collected on each sale that is made", "A shortage of raw materials", "A rise in workers' wages"], "Correct: Reviews that show which sellers are honest. They make it cheaper to find a partner you can trust. Wages and materials are production costs."],
    ["2.2 The Production Possibilities Frontier", "Which event shifts a country's PPF outward?", ["A better farming technology", "Hiring idle workers", "Making more food and fewer computers", "A rise in the price of food"], "Correct: A better farming technology. It raises what is possible. Hiring idle workers moves the economy from inside the curve toward it."],
    ["2.2 The Production Possibilities Frontier", "Moving along a PPF from 10 to 12 cars means giving up 6 tons of wheat. What is the opportunity cost of each extra car?", ["3 tons of wheat", "6 tons of wheat", "2 tons of wheat", "12 tons of wheat"], "Correct: 3 tons of wheat. Six tons are given up for two cars, and 6 ÷ 2 = 3."],
    ["2.3 The Seen and the Unseen", "A storm destroys a bridge, and rebuilding it creates 200 jobs. What would Bastiat point out?", ["The money and labor had other uses", "The storm made the town richer", "The jobs were never really filled", "Bridges should be built privately"], "Correct: The money and labor had other uses. Those lost uses are unseen. After rebuilding, the town only has back what it already had."],
  ],
};
