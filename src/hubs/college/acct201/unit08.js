export default {
  id: 8, name: "Budgeting",
  intro: "A budget is a plan written in numbers. This unit builds one from the sales forecast down, then uses it to judge how things went.",
  sections: [
    { id: "s81", num: "8.1", title: "The Master Budget", blocks: [
      { p: "Budgets help a business plan ahead, coordinate departments, and measure results. The <strong>master budget</strong> is the full set, and it is built in order because each piece feeds the next." },
      { table: { headers: ["Step", "Budget", "Depends on"], rows: [["1", "Sales", "The forecast"], ["2", "Production", "Sales and inventory goals"], ["3", "Materials, labor, overhead", "Production"], ["4", "Selling and administrative", "Sales"], ["5", "Cash, then budgeted statements", "Everything above"]] } },
      { key: "The sales budget always comes first. If the forecast is wrong, everything after it is wrong too." },
      { worked: { q: "A company expects to sell 1,000 units. It wants 200 units left at the end and starts with 150. How many must it produce?", a: "<strong>Step 1.</strong> Units needed: 1,000 to sell + 200 to keep = 1,200.<br><strong>Step 2.</strong> Subtract what it already has: 1,200 − 150 = <strong>1,050 units</strong>." } },
      { p: "The <strong>cash budget</strong> is beginning cash + receipts − payments. It shows ahead of time when the business will need to borrow." },
      { skill: { label: "Do It in Excel", text: "With sales in B1, desired ending inventory in B2 and beginning inventory in B3, production is <strong>=B1+B2-B3</strong>. Next month's beginning inventory should link to this month's ending inventory." } },
    ] },
    { id: "s82", num: "8.2", title: "Flexible Budgets and Variances", blocks: [
      { p: "A <strong>static budget</strong> is built for one level of activity. A <strong>flexible budget</strong> is recalculated for the level that actually happened: variable costs adjust with volume and fixed costs stay put." },
      { p: "A <strong>variance</strong> is the difference between actual and budget. It is <strong>favorable</strong> if it raises profit and <strong>unfavorable</strong> if it lowers profit." },
      { worked: { q: "The budget is $5 of variable cost per unit plus $10,000 fixed. The company made 2,200 units and spent $20,500. How did it do?", a: "<strong>Step 1.</strong> Flexible budget: (2,200 × $5) + $10,000 = $21,000.<br><strong>Step 2.</strong> Compare: $20,500 − $21,000 = −$500.<br><strong>Step 3.</strong> It spent $500 less than expected: <strong>$500 favorable</strong>." } },
      { trap: "Don't compare actual costs with a static budget built for a different volume. Making more units should cost more; that alone is not overspending." },
    ] },
  ],
  practice: [
    ["Beginning cash is $5,000, receipts are $42,000, and payments are $45,000. Find ending cash.", "$5,000 + $42,000 − $45,000 = $2,000."],
    ["Actual revenue is $3,000 above budget. Favorable or unfavorable?", "Favorable, because it raises profit."],
  ],
  cards: [
    ["Master budget", "The full set of connected budgets, ending in budgeted financial statements"],
    ["First budget prepared", "The sales budget"],
    ["Units to produce", "Expected sales + desired ending inventory − beginning inventory"],
    ["Ending cash (budget)", "Beginning cash + receipts − payments"],
    ["Static budget", "Built for one level of activity"],
    ["Flexible budget", "Recalculated for the actual level of activity"],
    ["Favorable variance", "A difference from budget that raises profit"],
  ],
  questions: [
    ["8.1 The Master Budget", "Which budget is prepared first?", ["Sales", "Cash", "Production", "Direct labor"], "Correct: Sales. Production depends on how much will be sold, and labor and cash depend on production."],
    ["8.1 The Master Budget", "Expected sales are 5,000 units, desired ending inventory is 600, and beginning inventory is 400. How many units should be produced?", ["5,200", "4,800", "5,600", "6,000"], "Correct: 5,200. 5,000 + 600 − 400. Switching the two inventory numbers gives 4,800."],
    ["8.2 Flexible Budgets and Variances", "Variable cost is $4 per unit and fixed cost is $6,000. What is the flexible budget at 1,500 units?", ["$12,000", "$6,000", "$10,000", "$15,000"], "Correct: $12,000. (1,500 × $4) + $6,000. Only the variable part changes with volume."],
    ["8.2 Flexible Budgets and Variances", "The flexible budget for wages is $18,000 and actual wages are $19,200. What is the variance?", ["$1,200 unfavorable", "$1,200 favorable", "$18,000 favorable", "$37,200 unfavorable"], "Correct: $1,200 unfavorable. The company spent more than expected for its actual volume, which lowers profit."],
    ["8.2 Flexible Budgets and Variances", "Why is a flexible budget fairer than a static one for judging a manager?", ["It adjusts for the actual volume", "It leaves out all fixed costs", "It always shows a favorable result", "It uses last year's actual costs"], "Correct: It adjusts for the actual volume. Actual costs are then compared with what that much activity should have cost."],
  ],
};
