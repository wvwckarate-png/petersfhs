import { supplyDemand, demandShift } from "./graphs";
export default {
  id: 4, name: "Supply and Demand",
  intro: "This is the most important graph in the course. Learn to answer three questions: which curve moved, which way, and what happened to price and quantity.",
  sections: [
    { id: "s41", num: "4.1", title: "Buyers, Sellers, and Equilibrium", blocks: [
      { p: "<strong>Law of demand:</strong> when price rises, people buy less. <strong>Law of supply:</strong> when price rises, sellers offer more. (Both assume nothing else changes.)" },
      { html: supplyDemand },
      { p: "Above the equilibrium price, sellers offer more than buyers want: a <strong>surplus</strong>, which pushes price down. Below it, buyers want more than is offered: a <strong>shortage</strong>, which pushes price up." },
    ] },
    { id: "s42", num: "4.2", title: "Shifting the Curves", blocks: [
      { trap: "A change in the good's own price moves you <em>along</em> a curve (a change in quantity demanded or supplied). Anything else <em>shifts</em> the whole curve (a change in demand or supply)." },
      { table: { headers: ["Demand shifts when these change", "Supply shifts when these change"], rows: [["Income", "Cost of inputs"], ["Tastes", "Technology"], ["Prices of substitutes and complements", "Number of sellers"], ["Number of buyers", "Taxes and subsidies on producers"], ["Expectations", "Expectations"]] } },
      { html: demandShift },
      { table: { headers: ["Shift", "Price", "Quantity"], rows: [["Demand increases", "Up", "Up"], ["Demand decreases", "Down", "Down"], ["Supply increases", "Down", "Up"], ["Supply decreases", "Up", "Down"]] } },
      { worked: { q: "A frost destroys part of the orange crop. What happens to the price and quantity of oranges?", a: "<strong>Step 1.</strong> Which curve? Growers are affected, so supply.<br><strong>Step 2.</strong> Which way? Fewer oranges, so it shifts left.<br><strong>Step 3.</strong> Result: <strong>price rises and quantity falls.</strong>" } },
    ] },
  ],
  practice: [
    ["Coffee gets more expensive. What happens in the market for tea, a substitute?", "Demand for tea shifts right, so its price and quantity both rise."],
    ["The price is held above equilibrium. Shortage or surplus?", "Surplus: sellers offer more than buyers want at that price."],
  ],
  cards: [
    ["Law of demand", "Higher price, lower quantity demanded"],
    ["Law of supply", "Higher price, higher quantity supplied"],
    ["Equilibrium", "The price where quantity demanded equals quantity supplied"],
    ["Shortage", "Quantity demanded exceeds quantity supplied; price is below equilibrium"],
    ["Surplus (of goods)", "Quantity supplied exceeds quantity demanded; price is above equilibrium"],
    ["Substitutes", "Goods used in place of each other; one's price rise raises demand for the other"],
    ["Complements", "Goods used together; one's price rise lowers demand for the other"],
    ["Movement along vs. shift", "Own price: movement along. Anything else: shift"],
  ],
  questions: [
    ["4.1 Buyers, Sellers, and Equilibrium", "At a price of $8, buyers want 100 units and sellers offer 160. What is true?", ["There is a surplus of 60", "There is a shortage of 60", "The market is in equilibrium", "The price will rise"], "Correct: There is a surplus of 60. Sellers offer more than buyers want, so the price is above equilibrium and tends to fall."],
    ["4.2 Shifting the Curves", "The price of pizza falls and people buy more pizza. What is this?", ["A movement along the demand curve", "An increase in demand", "A decrease in demand", "An increase in supply"], "Correct: A movement along the demand curve. The good's own price changed, so quantity demanded changed. The curve itself did not move."],
    ["4.2 Shifting the Curves", "New technology makes solar panels cheaper to produce. What happens?", ["Price falls and quantity rises", "Price rises and quantity falls", "Price and quantity both rise", "Price and quantity both fall"], "Correct: Price falls and quantity rises. Lower production cost shifts supply to the right."],
    ["4.2 Shifting the Curves", "Hot dog prices rise. What happens to demand for hot dog buns?", ["It falls, because they are complements", "It rises, because they are substitutes", "It falls, because they are substitutes", "It does not change at all"], "Correct: It falls, because they are complements. They are used together, so when people buy fewer hot dogs they need fewer buns."],
    ["4.2 Shifting the Curves", "Both the price and the quantity of bicycles rose. Which single shift explains this?", ["Demand increased", "Demand decreased", "Supply increased", "Supply decreased"], "Correct: Demand increased. It is the only single shift that raises both. A decrease in supply raises price but lowers quantity."],
  ],
};
