export default {
  id: 7, name: "Management Decision Making",
  intro: "Should we take this order? Make it or buy it? Drop this product? Each answer comes from one habit: look only at what changes.",
  sections: [
    { id: "s71", num: "7.1", title: "Pricing and Relevant Costs", blocks: [
      { p: "Two common ways to set a price: <strong>Cost-plus pricing</strong> starts with cost and adds a markup. <strong>Target costing</strong> starts with the price customers will pay, subtracts the profit you want, and leaves the most you can spend." },
      { key: "A cost or revenue is relevant only if it is in the future and differs between the choices." },
      { p: "<strong>Sunk costs</strong> are already spent, so they never matter. <strong>Opportunity cost</strong>, the benefit you give up by choosing one option, always does. <strong>Incremental analysis</strong> compares only the differences." },
      { worked: { q: "An item costs $40 and the company uses a 25% markup on cost. What is the price?", a: "<strong>Step 1.</strong> Markup: 25% × $40 = $10.<br><strong>Step 2.</strong> Price: $40 + $10 = <strong>$50</strong>." } },
    ] },
    { id: "s72", num: "7.2", title: "Three Classic Decisions", blocks: [
      { table: { headers: ["Decision", "Compare", "Say yes when"], rows: [["Outsource (make or buy)", "Purchase price vs. costs you would avoid", "Buying costs less than the costs avoided"], ["Special order", "Order price vs. extra cost to fill it", "Price is higher and there is spare capacity"], ["Keep or drop a segment", "Lost contribution margin vs. fixed costs avoided", "Drop if avoided costs are larger"]] } },
      { worked: { q: "Making a part costs $9 variable plus $4 of fixed overhead that will continue either way. A supplier offers it for $11. Buy it?", a: "<strong>Step 1.</strong> Avoidable cost: only the $9. The $4 continues, so ignore it.<br><strong>Step 2.</strong> Compare: buy at $11 vs. avoid $9.<br><strong>Step 3.</strong> Buying costs $2 more per part. <strong>Keep making it.</strong>" } },
      { trap: "\"Full cost\" often includes fixed costs that will not go away. A segment that shows a loss can still be helping to cover them." },
      { skill: { label: "Do It in Excel", text: "Make three columns: Option A, Option B, and Difference (<strong>=C2-B2</strong>). Any row with a zero difference is irrelevant." } },
    ] },
  ],
  practice: [
    ["A segment has $30,000 of contribution margin and $45,000 of fixed costs, of which $20,000 could be avoided. Drop it?", "No. Dropping it loses $30,000 and saves only $20,000, so profit would fall $10,000."],
    ["Customers will pay $80 and the company wants $15 of profit per unit. What is the target cost?", "$80 − $15 = $65."],
  ],
  cards: [
    ["Relevant cost", "A future cost that differs between the choices"],
    ["Sunk cost", "Already spent and can't be recovered; ignore it"],
    ["Opportunity cost", "The benefit given up by choosing one option over another"],
    ["Incremental analysis", "Comparing only what changes between options"],
    ["Cost-plus pricing", "Price = cost + markup"],
    ["Target cost", "Market price − desired profit"],
    ["When to accept a special order", "Price exceeds the extra cost, and there is spare capacity"],
  ],
  questions: [
    ["7.1 Pricing and Relevant Costs", "A company is deciding whether to replace a machine it bought for $50,000 three years ago. The $50,000 is what?", ["A sunk cost", "A relevant cost", "An opportunity cost", "An avoidable cost"], "Correct: A sunk cost. It was spent in the past and is the same whichever option is chosen, so it should not affect the decision."],
    ["7.1 Pricing and Relevant Costs", "An item costs $60 and is priced with a 30% markup on cost. What is the price?", ["$78", "$90", "$63", "$18"], "Correct: $78. The markup is 30% × $60 = $18, and $60 + $18 = $78."],
    ["7.2 Three Classic Decisions", "A factory has spare capacity. A product has $7 of variable cost and $3 of fixed cost per unit. A one-time order offers $8 per unit and adds no fixed cost. What should it do?", ["Accept: it adds $1 per unit", "Reject: it loses $2 per unit", "Reject: it loses $3 per unit", "Accept: it adds $8 per unit"], "Correct: Accept: it adds $1 per unit. Fixed costs are the same either way, so compare $8 with the $7 variable cost. Including fixed cost makes it look like a $2 loss."],
    ["7.2 Three Classic Decisions", "A part costs $12 to make, including $5 of fixed cost that continues if the part is bought. What is the most the company should pay a supplier?", ["$7", "$12", "$5", "$17"], "Correct: $7. Only the $12 − $5 = $7 of avoidable cost is saved by buying. Paying more than that lowers profit."],
    ["7.2 Three Classic Decisions", "Dropping a product would lose $25,000 of contribution margin and avoid $32,000 of fixed costs. What happens to profit?", ["Rises $7,000", "Falls $7,000", "Falls $25,000", "Rises $32,000"], "Correct: Rises $7,000. The avoided $32,000 is larger than the lost $25,000, so dropping the product helps."],
  ],
};
