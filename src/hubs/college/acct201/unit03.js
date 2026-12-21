export default {
  id: 3, name: "Accounting Principles and Accrual Accounting",
  intro: "Investors can only compare companies that follow the same rules. This unit covers those rules and the biggest one in practice: record revenue when it is earned, not when the cash shows up.",
  sections: [
    { id: "s31", num: "3.1", title: "The Rules Behind the Numbers", blocks: [
      { p: "<strong>GAAP</strong> (generally accepted accounting principles) is the U.S. rulebook. The <strong>FASB</strong> writes it. The <strong>SEC</strong> is the government agency that oversees reporting by public companies. Many other countries use <strong>IFRS</strong>, written by the IASB." },
      { p: "Useful information has two main qualities. It is <strong>relevant</strong> (it could change a decision) and a <strong>faithful representation</strong> (complete, neutral, and free from error)." },
      { table: { headers: ["Assumption or principle", "Meaning"], rows: [["Economic entity", "Keep the owner's money separate from the business's"], ["Going concern", "Assume the business will keep operating"], ["Time period", "Split its life into months, quarters and years"], ["Monetary unit", "Record only what can be measured in money"], ["Historical cost", "Record most assets at what was paid"], ["Full disclosure", "Report anything that would matter to a reader"]] } },
    ] },
    { id: "s32", num: "3.2", title: "Cash Basis vs. Accrual Basis", blocks: [
      { key: "Accrual accounting records revenue when it is earned and expenses when they are used up, no matter when cash moves. GAAP requires it." },
      { p: "The <strong>matching principle</strong> puts expenses in the same period as the revenue they helped earn. At the end of a period, <strong>adjusting entries</strong> catch what has not been recorded yet." },
      { table: { headers: ["Situation", "What it is", "Type"], rows: [["You paid 12 months of insurance ahead", "Prepaid insurance", "Asset, used up monthly"], ["A customer paid you ahead", "Unearned revenue", "Liability until you do the work"], ["Employees worked but aren't paid yet", "Wages payable", "Liability"], ["You did the work but aren't paid yet", "Accounts receivable", "Asset"]] } },
      { worked: { q: "On October 1 a company pays $1,200 for 12 months of insurance. How much insurance expense belongs to this year, ending December 31?", a: "<strong>Step 1.</strong> Cost per month: $1,200 ÷ 12 = $100.<br><strong>Step 2.</strong> Months used: October, November, December = 3.<br><strong>Step 3.</strong> Expense: 3 × $100 = <strong>$300</strong>. The other $900 is still an asset." } },
      { trap: "Unearned revenue has \"revenue\" in its name, but it is a liability. The business still owes the work." },
      { skill: { label: "Do It in Excel", text: "With cost in B1, total months in B2 and months used in B3, expense is <strong>=B1/B2*B3</strong> and what remains is <strong>=B1-B4</strong>." } },
    ] },
  ],
  practice: [
    ["A gym collects $600 in December for a January to June membership. How much revenue does it record in December on the accrual basis?", "None. The gym has not provided any service yet, so the $600 is unearned revenue."],
    ["A company does $900 of work in May and is paid in June. In which month is it revenue under each method?", "Accrual basis: May, when it was earned. Cash basis: June, when cash arrived."],
  ],
  cards: [
    ["GAAP", "Generally accepted accounting principles: the U.S. accounting rulebook"],
    ["FASB", "Financial Accounting Standards Board; writes GAAP"],
    ["Accrual basis", "Record revenue when earned and expenses when incurred"],
    ["Cash basis", "Record revenue and expenses only when cash moves"],
    ["Matching principle", "Expenses go in the same period as the revenue they helped earn"],
    ["Unearned revenue", "Cash received before the work is done (a liability)"],
    ["Prepaid expense", "A cost paid before it is used (an asset)"],
    ["Going concern", "Assume the business will keep operating"],
  ],
  questions: [
    ["3.1 The Rules Behind the Numbers", "Who writes U.S. GAAP?", ["The FASB", "The IRS", "The IASB", "The Federal Reserve Board"], "Correct: The FASB. The IASB writes IFRS, which many other countries use. The IRS collects taxes and has its own rules."],
    ["3.1 The Rules Behind the Numbers", "An owner pays for a family vacation from the business account and records it as a business expense. Which assumption is violated?", ["Economic entity", "Going concern", "Time period", "Historical cost principle"], "Correct: Economic entity. The owner's personal spending must stay separate from the business's records."],
    ["3.2 Cash Basis vs. Accrual Basis", "A lawyer finishes a $5,000 job in March and is paid in April. When is revenue recorded under accrual accounting?", ["March", "April", "Half in each month", "At the end of the year"], "Correct: March. Accrual accounting records revenue when it is earned. April would be right under the cash basis."],
    ["3.2 Cash Basis vs. Accrual Basis", "A magazine receives cash for a one-year subscription. At that moment, what does it record besides cash?", ["A liability", "An expense", "Revenue", "A dividend"], "Correct: A liability. This is unearned revenue: the magazine owes a year of issues. It becomes revenue as issues are delivered."],
    ["3.2 Cash Basis vs. Accrual Basis", "On November 1 a company pays $2,400 for 12 months of rent. How much rent expense belongs to the year ending December 31?", ["$400", "$200", "$2,000", "$2,400"], "Correct: $400. Rent is $2,400 ÷ 12 = $200 per month, and two months were used. The remaining $2,000 is prepaid rent, an asset."],
  ],
};
