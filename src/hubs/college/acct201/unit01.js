// Starter unit (small on purpose). Append new cards and questions at the end; see builders.js.
export default {
  id: 1, name: "Businesses and the Accounting Equation",
  intro: "Accounting is how a business keeps score. This unit covers who owns a business, what it does with money, and the one equation everything else rests on.",
  sections: [
    { id: "s11", num: "1.1", title: "Types of Businesses and What They Do", blocks: [
      { p: "Businesses earn money in three basic ways. A <strong>service</strong> business sells work (a barber). A <strong>merchandiser</strong> buys finished goods and resells them (a grocery store). A <strong>manufacturer</strong> turns raw materials into products (a furniture maker)." },
      { table: { headers: ["Ownership", "Owners", "Who pays if the business can't?"], rows: [["Sole proprietorship", "One person", "The owner, personally"], ["Partnership", "Two or more people", "In a general partnership, the partners personally"], ["Corporation", "Stockholders", "The corporation; stockholders can lose only what they invested"]] } },
      { p: "Everything a business does with money is one of three activities. <strong>Financing</strong> is raising money (borrowing, selling stock). <strong>Investing</strong> is buying long-term things it needs (a truck). <strong>Operating</strong> is the day-to-day work (sales, wages, rent)." },
      { stick: "Get the money (financing), buy the equipment (investing), run the business (operating)." },
    ] },
    { id: "s12", num: "1.2", title: "The Accounting Equation", blocks: [
      { key: "Assets = Liabilities + Equity. What the business has always equals who has a claim on it." },
      { p: "<strong>Assets</strong> are resources the business controls: cash, supplies, equipment, and <strong>accounts receivable</strong> (money customers owe it). <strong>Liabilities</strong> are debts, such as loans and <strong>accounts payable</strong> (money it owes suppliers). <strong>Equity</strong> is what is left for the owners." },
      { worked: { q: "A shop has $50,000 of assets and owes $20,000. What is its equity?", a: "<strong>Step 1.</strong> Write the equation: Assets = Liabilities + Equity.<br><strong>Step 2.</strong> Fill in what you know: $50,000 = $20,000 + Equity.<br><strong>Step 3.</strong> Subtract: Equity = $50,000 − $20,000 = <strong>$30,000</strong>." } },
      { trap: "Receivable and payable sound alike. You <em>receive</em> a receivable (asset). You <em>pay</em> a payable (liability)." },
      { skill: { label: "Do It in Excel", text: "Put assets in B1 and liabilities in B2. In B3 type <strong>=B1-B2</strong> to get equity. Change B1 and watch B3 update." } },
    ] },
  ],
  practice: [
    ["Sort these into financing, investing, or operating: taking out a bank loan, paying wages, buying a delivery van.", "Loan: financing. Wages: operating. Van: investing."],
    ["Equity is $18,000 and liabilities are $7,000. Find assets.", "Assets = $7,000 + $18,000 = $25,000."],
  ],
  cards: [
    ["Accounting equation", "Assets = Liabilities + Equity"],
    ["Asset", "A resource the business controls that should bring future benefit", "Cash, supplies, equipment"],
    ["Liability", "A debt the business owes", "Loans, accounts payable"],
    ["Equity", "The owners' claim: assets minus liabilities"],
    ["Accounts receivable", "Money customers owe the business (an asset)"],
    ["Accounts payable", "Money the business owes suppliers (a liability)"],
    ["Three business activities", "Financing, investing, operating"],
  ],
  questions: [
    ["1.1 Types of Businesses", "A store buys finished shoes and sells them to customers. What type of business is it?", ["Merchandiser", "Manufacturer", "Service business", "Sole proprietorship"], "Correct: Merchandiser. It resells finished goods without making them. A sole proprietorship describes who owns a business, not how it earns money."],
    ["1.1 Types of Businesses", "Which owner normally risks personal savings if the business cannot pay its debts?", ["A sole proprietor", "A corporate stockholder", "A corporation's customer", "An employee of a corporation"], "Correct: A sole proprietor. The law does not separate the owner's debts from the business's debts. A stockholder can normally lose only the amount invested."],
    ["1.1 Types of Businesses", "A bakery buys a new oven. Which activity is this?", ["Investing", "Financing", "Operating", "Budgeting"], "Correct: Investing. The oven is a long-term asset. Paying for it with a bank loan would add a separate financing activity."],
    ["1.2 The Accounting Equation", "A company has assets of $90,000 and equity of $55,000. What are its liabilities?", ["$35,000", "$55,000", "$90,000", "$145,000"], "Correct: $35,000. Liabilities = assets − equity = $90,000 − $55,000. Adding the two gives $145,000, which breaks the equation."],
    ["1.2 The Accounting Equation", "A customer will pay for a completed job next month. What does the business record today?", ["Accounts receivable", "Accounts payable", "A bank loan", "Cash"], "Correct: Accounts receivable. The customer owes the business, so it is an asset. No cash has arrived yet."],
  ],
};
