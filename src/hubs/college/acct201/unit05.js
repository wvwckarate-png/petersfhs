export default {
  id: 5, name: "Managerial Accounting and Costs",
  intro: "The first half of the course was for people outside the business. Now the focus moves inside: what does it cost to make something?",
  sections: [
    { id: "s51", num: "5.1", title: "Financial vs. Managerial Accounting", blocks: [
      { table: { headers: ["", "Financial", "Managerial"], rows: [["Who uses it", "Investors, lenders, regulators", "Managers inside the business"], ["Rules", "Must follow GAAP", "No required format"], ["Focus", "The past, whole company", "The future, any department or product"], ["Main test", "Accurate and comparable", "Useful for the decision"]] } },
      { key: "Financial accounting reports to outsiders. Managerial accounting helps insiders plan, control and decide." },
    ] },
    { id: "s52", num: "5.2", title: "Sorting Costs and Finding Total Cost", blocks: [
      { p: "<strong>Product costs</strong> are the costs of making a product: <strong>direct materials</strong>, <strong>direct labor</strong>, and <strong>manufacturing overhead</strong> (every other factory cost). <strong>Period costs</strong> are selling and administrative costs, expensed in the period they happen." },
      { p: "A <strong>cost object</strong> is anything you want to know the cost of: a chair, a job, a department. A <strong>direct cost</strong> can be traced to it easily. An <strong>indirect cost</strong> is shared, so it has to be spread out, or <strong>allocated</strong>." },
      { worked: { q: "A job uses $500 of direct materials and 20 labor hours at $25 per hour. Overhead is applied at $10 per labor hour. What is its total cost?", a: "<strong>Step 1.</strong> Direct materials: $500.<br><strong>Step 2.</strong> Direct labor: 20 × $25 = $500.<br><strong>Step 3.</strong> Overhead: 20 × $10 = $200.<br><strong>Step 4.</strong> Add: $500 + $500 + $200 = <strong>$1,200</strong>." } },
      { trap: "Ask where the cost happens. Electricity in the factory is a product cost (overhead). Electricity in the sales office is a period cost." },
      { skill: { label: "Do It in Excel", text: "With materials in B1, hours in B2, wage in B3 and overhead rate in B4, total cost is <strong>=B1+B2*B3+B2*B4</strong>." } },
    ] },
  ],
  practice: [
    ["Product or period cost: factory supervisor's salary, TV advertising, wood for tables?", "Supervisor: product (overhead). Advertising: period. Wood: product (direct materials)."],
    ["Overhead of $60,000 is expected over 3,000 labor hours. Find the overhead rate, then the overhead on a 15-hour job.", "$60,000 ÷ 3,000 = $20 per hour. 15 × $20 = $300."],
  ],
  cards: [
    ["Managerial accounting", "Information for managers inside the business; no GAAP requirement"],
    ["Product costs", "Direct materials + direct labor + manufacturing overhead"],
    ["Period costs", "Selling and administrative costs, expensed when they happen"],
    ["Manufacturing overhead", "All factory costs except direct materials and direct labor"],
    ["Cost object", "Anything whose cost you want to know"],
    ["Direct cost", "A cost easily traced to the cost object"],
    ["Indirect cost", "A shared cost that must be allocated"],
  ],
  questions: [
    ["5.1 Financial vs. Managerial Accounting", "Which report is an example of managerial accounting?", ["A sales forecast by store", "A 10-K filed with the SEC", "An audited balance sheet", "A yearly report to stockholders"], "Correct: A sales forecast by store. It is for managers, looks forward, and covers part of the company. The others go to people outside the business."],
    ["5.2 Sorting Costs and Finding Total Cost", "Which is a period cost?", ["Sales commissions", "Factory rent", "Assembly-line wages", "Raw materials"], "Correct: Sales commissions. Selling costs are expensed when they happen. The other three are part of making the product."],
    ["5.2 Sorting Costs and Finding Total Cost", "A furniture factory makes many products. Which cost is indirect for one particular table?", ["Factory insurance", "The table's wood", "The table's glass top", "Wages of the worker who builds it"], "Correct: Factory insurance. It covers every product, so it must be allocated. The wood, glass and builder's time can be traced to that table."],
    ["5.2 Sorting Costs and Finding Total Cost", "A job uses $300 of materials and 10 labor hours at $20. Overhead is $8 per labor hour. What is its total cost?", ["$580", "$500", "$380", "$328"], "Correct: $580. Materials $300 + labor $200 + overhead $80. Leaving out the overhead gives $500."],
    ["5.2 Sorting Costs and Finding Total Cost", "Glue used in small amounts on every product is usually treated as what?", ["Manufacturing overhead", "Direct materials", "Direct labor", "A period cost"], "Correct: Manufacturing overhead. It is part of making the product, but tracing a few cents of glue to each item is not worth the effort."],
  ],
};
