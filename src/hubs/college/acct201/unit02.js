export default {
  id: 2, name: "Transactions to Financial Statements",
  intro: "Every sale, purchase and payment changes the accounting equation. Add those changes up and you get the financial statements.",
  sections: [
    { id: "s21", num: "2.1", title: "Analyzing Transactions", blocks: [
      { p: "A <strong>transaction</strong> is an event that changes the business's finances and can be measured in dollars. Each one touches at least two accounts, and the equation stays balanced every time." },
      { table: { headers: ["Transaction", "Assets", "Liabilities", "Equity"], rows: [["Owners invest $10,000 cash", "+10,000", "", "+10,000"], ["Borrow $5,000 from a bank", "+5,000", "+5,000", ""], ["Buy $3,000 of equipment with cash", "+3,000 and −3,000", "", ""], ["Earn $2,000 cash from customers", "+2,000", "", "+2,000 (revenue)"], ["Pay $800 of wages", "−800", "", "−800 (expense)"], ["<strong>Total</strong>", "<strong>16,200</strong>", "<strong>5,000</strong>", "<strong>11,200</strong>"]] } },
      { worked: { q: "A business buys $400 of supplies on credit. What changes?", a: "<strong>Step 1.</strong> What did it get? Supplies: assets go up $400.<br><strong>Step 2.</strong> How did it pay? It hasn't yet, so accounts payable goes up $400.<br><strong>Step 3.</strong> Check: +400 = +400 + 0. Balanced." } },
      { p: "<strong>A look ahead: debits and credits.</strong> Accountants record these changes with two columns. A <strong>debit</strong> is the left side and a <strong>credit</strong> is the right side. Debits increase assets and expenses. Credits increase liabilities, equity and revenue. Total debits always equal total credits." },
    ] },
    { id: "s22", num: "2.2", title: "The Four Financial Statements", blocks: [
      { table: { headers: ["Statement", "Question it answers", "Time covered"], rows: [["Income statement", "Did we make a profit? Revenues − expenses = net income", "A period"], ["Statement of retained earnings", "How much profit have we kept?", "A period"], ["Balance sheet", "What do we have and owe?", "One date"], ["Statement of cash flows", "Where did cash come from and go?", "A period"]] } },
      { key: "They connect in order. Net income goes into retained earnings, and ending retained earnings goes onto the balance sheet." },
      { p: "Ending retained earnings = beginning retained earnings + net income − <strong>dividends</strong> (profit paid out to stockholders)." },
      { trap: "Dividends are not an expense. They never appear on the income statement; they reduce retained earnings." },
      { skill: { label: "Do It in Excel", text: "List revenues in B2:B3 and expenses in B6:B8. Net income is <strong>=SUM(B2:B3)-SUM(B6:B8)</strong>. Link that cell into your retained earnings statement instead of retyping it." } },
    ] },
  ],
  practice: [
    ["A company collects $600 that a customer already owed. What happens to total assets?", "Nothing. Cash rises $600 and accounts receivable falls $600."],
    ["Beginning retained earnings are $4,000, net income is $3,500, and dividends are $1,000. Find ending retained earnings.", "$4,000 + $3,500 − $1,000 = $6,500."],
  ],
  cards: [
    ["Net income", "Revenues − expenses"],
    ["Income statement", "Shows revenues, expenses and profit over a period"],
    ["Balance sheet", "Shows assets, liabilities and equity on one date"],
    ["Statement of cash flows", "Shows cash from operating, investing and financing activities"],
    ["Ending retained earnings", "Beginning balance + net income − dividends"],
    ["Dividends", "Profit paid out to stockholders; not an expense"],
    ["Debit", "Left side of an account; increases assets and expenses"],
    ["Credit", "Right side of an account; increases liabilities, equity and revenue"],
  ],
  questions: [
    ["2.1 Analyzing Transactions", "A company borrows $8,000 cash from a bank. What is the effect?", ["Assets and liabilities both rise", "Assets and equity both rise", "Assets rise and liabilities fall", "Equity rises and liabilities fall"], "Correct: Assets and liabilities both rise. Cash goes up $8,000 and so does the loan. Borrowed money is not earned, so equity does not change."],
    ["2.1 Analyzing Transactions", "A company pays $2,000 cash for equipment. What happens to total assets?", ["No change", "Up $2,000", "Down $2,000", "Up $4,000"], "Correct: No change. Equipment rises $2,000 and cash falls $2,000, so one asset is swapped for another."],
    ["2.2 The Four Financial Statements", "Which statement reports amounts on a single date?", ["Balance sheet", "Income statement", "Statement of cash flows", "Statement of retained earnings"], "Correct: Balance sheet. It is a snapshot of one moment. The other three describe what happened over a period such as a month or year."],
    ["2.2 The Four Financial Statements", "Revenue is $30,000, wages are $12,000, rent is $6,000, and dividends are $2,000. What is net income?", ["$12,000", "$10,000", "$18,000", "$20,000"], "Correct: $12,000. Net income = $30,000 − $12,000 − $6,000. Subtracting the dividends too gives $10,000, but dividends are not an expense."],
    ["2.2 The Four Financial Statements", "Which number is carried from the income statement to the statement of retained earnings?", ["Net income", "Total assets", "Ending cash", "Accounts payable"], "Correct: Net income. It increases retained earnings, and the ending balance then moves to the balance sheet."],
  ],
};
