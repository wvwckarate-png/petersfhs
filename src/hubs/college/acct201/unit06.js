export default {
  id: 6, name: "Cost-Volume-Profit Analysis",
  intro: "How many do we have to sell before we stop losing money? Split costs into fixed and variable and the answer is one division problem.",
  sections: [
    { id: "s61", num: "6.1", title: "Fixed Costs, Variable Costs, and Contribution Margin", blocks: [
      { p: "<strong>Variable costs</strong> rise in total with each unit sold (ingredients). <strong>Fixed costs</strong> stay the same in total within a normal range of activity (rent)." },
      { trap: "Per unit, they behave the opposite way. Variable cost per unit stays the same, while fixed cost per unit falls as you sell more." },
      { key: "Contribution margin = sales − variable costs. It is what each sale contributes toward fixed costs, and then toward profit." },
      { p: "A <strong>contribution margin income statement</strong> uses that split: sales − variable costs = contribution margin, then − fixed costs = operating income. The <strong>contribution margin ratio</strong> is contribution margin ÷ sales." },
    ] },
    { id: "s62", num: "6.2", title: "Break-Even, Target Profit, and Operating Leverage", blocks: [
      { table: { headers: ["To find", "Formula"], rows: [["Break-even units", "Fixed costs ÷ contribution margin per unit"], ["Units for a target profit", "(Fixed costs + target profit) ÷ contribution margin per unit"], ["Break-even sales dollars", "Fixed costs ÷ contribution margin ratio"], ["Margin of safety", "Actual sales − break-even sales"], ["Degree of operating leverage", "Contribution margin ÷ operating income"]] } },
      { worked: { q: "A shirt sells for $20 and has $12 of variable cost. Fixed costs are $4,000. How many shirts must be sold to break even, and to earn $2,000?", a: "<strong>Step 1.</strong> Contribution margin per shirt: $20 − $12 = $8.<br><strong>Step 2.</strong> Break-even: $4,000 ÷ $8 = <strong>500 shirts</strong>.<br><strong>Step 3.</strong> Target: ($4,000 + $2,000) ÷ $8 = <strong>750 shirts</strong>." } },
      { p: "<strong>Operating leverage</strong> measures how strongly profit reacts to sales. With leverage of 4, a 10% rise in sales raises operating income 40%. A 10% drop cuts it 40%. High fixed costs mean high leverage." },
      { skill: { label: "Do It in Excel", text: "With price in B1, variable cost in B2, fixed costs in B3 and target profit in B4, units needed are <strong>=ROUNDUP((B3+B4)/(B1-B2),0)</strong>. Set B4 to 0 for break-even." } },
    ] },
  ],
  practice: [
    ["Price is $50, variable cost is $30, and fixed costs are $10,000. Find break-even units.", "$10,000 ÷ ($50 − $30) = 500 units."],
    ["Contribution margin is $60,000 and operating income is $20,000. If sales rise 5%, how much does operating income rise?", "Leverage = $60,000 ÷ $20,000 = 3. Income rises 3 × 5% = 15%."],
  ],
  cards: [
    ["Variable cost", "Changes in total with volume; stays the same per unit"],
    ["Fixed cost", "Stays the same in total; falls per unit as volume rises"],
    ["Contribution margin", "Sales − variable costs"],
    ["Contribution margin ratio", "Contribution margin ÷ sales"],
    ["Break-even units", "Fixed costs ÷ contribution margin per unit"],
    ["Units for a target profit", "(Fixed costs + target profit) ÷ contribution margin per unit"],
    ["Margin of safety", "Actual sales − break-even sales"],
    ["Degree of operating leverage", "Contribution margin ÷ operating income"],
  ],
  questions: [
    ["6.1 Fixed Costs, Variable Costs", "Production doubles within the normal range. What happens to fixed cost per unit?", ["It is cut in half", "It doubles", "It stays the same", "It falls to zero"], "Correct: It is cut in half. Total fixed cost does not change, so it is spread over twice as many units."],
    ["6.1 Fixed Costs, Variable Costs", "A product sells for $40 with variable costs of $28. What is its contribution margin ratio?", ["30%", "70%", "12%", "43%"], "Correct: 30%. Contribution margin is $40 − $28 = $12, and $12 ÷ $40 = 0.30. The 70% figure is the variable cost share."],
    ["6.2 Break-Even and Leverage", "Fixed costs are $9,000, price is $25, and variable cost is $10. How many units are needed to break even?", ["600", "360", "900", "257"], "Correct: 600. $9,000 ÷ ($25 − $10) = 600. Dividing by the full $25 price gives 360 and ignores variable costs."],
    ["6.2 Break-Even and Leverage", "Fixed costs are $12,000 and contribution margin is $6 per unit. How many units earn a $3,000 profit?", ["2,500", "2,000", "1,500", "500"], "Correct: 2,500. ($12,000 + $3,000) ÷ $6. Selling 2,000 units only breaks even."],
    ["6.2 Break-Even and Leverage", "A company has operating leverage of 5. Sales fall 10%. What happens to operating income?", ["Falls about 50%", "Falls about 10%", "Falls about 2%", "Rises about 50%"], "Correct: Falls about 50%. Multiply the sales change by the leverage: 10% × 5. Leverage magnifies losses as well as gains."],
  ],
};
