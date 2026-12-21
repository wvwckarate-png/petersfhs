export default {
  id: 4, name: "Reading Financial Statements",
  intro: "A single number says little. This unit turns statements into comparisons, and shows who stands behind the numbers.",
  sections: [
    { id: "s41", num: "4.1", title: "Analyzing the Statements", blocks: [
      { p: "<strong>Horizontal analysis</strong> compares one line across years. <strong>Vertical analysis</strong> shows each line as a percent of one base: net sales on the income statement, total assets on the balance sheet. <strong>Ratios</strong> compare two related numbers." },
      { table: { headers: ["Ratio", "Formula", "What it tells you"], rows: [["Current ratio", "Current assets ÷ current liabilities", "Can it pay bills due within a year?"], ["Debt to assets", "Total liabilities ÷ total assets", "How much is funded by debt?"], ["Profit margin", "Net income ÷ net sales", "Profit kept from each sales dollar"]] } },
      { worked: { q: "Sales went from $200,000 to $230,000. What is the percent change?", a: "<strong>Step 1.</strong> Change: $230,000 − $200,000 = $30,000.<br><strong>Step 2.</strong> Divide by the <em>earlier</em> year: $30,000 ÷ $200,000 = 0.15.<br><strong>Step 3.</strong> That is a <strong>15% increase</strong>." } },
      { trap: "Percent change always divides by the older number, not the newer one." },
      { skill: { label: "Do It in Excel", text: "With last year in B2 and this year in C2, use <strong>=(C2-B2)/B2</strong>. For vertical analysis, lock the base with dollar signs, as in <strong>=B5/B$2</strong>, then copy down." } },
    ] },
    { id: "s42", num: "4.2", title: "The 10-K, Management, and Auditors", blocks: [
      { p: "U.S. public companies file a yearly report called <strong>Form 10-K</strong> with the SEC. Besides the statements, it includes a description of the business, its risks, <strong>MD&A</strong> (management's own discussion of results), and <strong>notes</strong> that explain the numbers." },
      { p: "<strong>Management</strong> prepares the statements and is responsible for them, including <strong>internal controls</strong>, the procedures that prevent errors and fraud. The <strong>Sarbanes-Oxley Act</strong> of 2002 requires top executives of public companies to certify the reports." },
      { key: "Management prepares the statements. An independent auditor gives an opinion on whether they are fairly presented." },
      { trap: "A clean (unqualified) audit opinion means the statements are fairly presented. It does not mean the company is a good investment or that no fraud exists. Auditors give reasonable assurance, not a guarantee." },
    ] },
  ],
  practice: [
    ["Current assets are $60,000 and current liabilities are $40,000. Find the current ratio.", "$60,000 ÷ $40,000 = 1.5. The company has $1.50 of current assets for each $1 due within a year."],
    ["Net sales are $500,000 and net income is $40,000. Find the profit margin.", "$40,000 ÷ $500,000 = 0.08, or 8%."],
  ],
  cards: [
    ["Horizontal analysis", "Compares the same line across years"],
    ["Vertical analysis", "Shows each line as a percent of a base amount"],
    ["Percent change", "(New − old) ÷ old"],
    ["Current ratio", "Current assets ÷ current liabilities"],
    ["Debt to assets ratio", "Total liabilities ÷ total assets"],
    ["Profit margin", "Net income ÷ net sales"],
    ["Form 10-K", "The yearly report a U.S. public company files with the SEC"],
    ["Unqualified audit opinion", "The auditor concludes the statements are fairly presented"],
  ],
  questions: [
    ["4.1 Analyzing the Statements", "Net income rose from $40,000 to $50,000. What is the percent change?", ["25%", "20%", "10%", "80%"], "Correct: 25%. Divide the $10,000 change by the earlier year: $10,000 ÷ $40,000. Dividing by the newer number gives 20%, a common mistake."],
    ["4.1 Analyzing the Statements", "In a vertical analysis of an income statement, which number is set to 100%?", ["Net sales", "Net income", "Total assets", "Total expenses"], "Correct: Net sales. Every other line is shown as a percent of sales. Total assets is the base on the balance sheet."],
    ["4.1 Analyzing the Statements", "Which ratio best shows whether a company can pay its bills over the next year?", ["Current ratio", "Profit margin", "Debt to assets", "Percent change in sales"], "Correct: Current ratio. It compares assets that become cash within a year with debts due within a year. Debt to assets looks at the long-term picture."],
    ["4.2 The 10-K, Management, and Auditors", "Who is responsible for preparing a company's financial statements?", ["Its management", "Its external auditor", "The SEC", "The FASB"], "Correct: Its management. The auditor examines the statements and gives an opinion but does not prepare them."],
    ["4.2 The 10-K, Management, and Auditors", "What does an unqualified audit opinion mean?", ["The statements are fairly presented", "The company's stock is a good buy", "The auditor lacked qualifications", "The company has no fraud at all"], "Correct: The statements are fairly presented. An audit gives reasonable assurance. It does not rate the investment or promise that no fraud exists."],
  ],
};
