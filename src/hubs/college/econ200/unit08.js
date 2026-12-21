export default {
  id: 8, name: "Money and Measuring the Economy",
  intro: "Now zoom out to the whole economy. This unit covers how banks create money and the three numbers in every news report: GDP, inflation and unemployment.",
  sections: [
    { id: "s81", num: "8.1", title: "Banks and Money Creation", blocks: [
      { p: "Money is a <strong>medium of exchange</strong>, a <strong>store of value</strong> and a <strong>unit of account</strong>. Banks take deposits, keep part as <strong>reserves</strong>, and lend the rest. This is <strong>fractional reserve banking</strong>." },
      { p: "When a loan is spent and deposited again, the new bank can lend part of that too. So lending creates money. The <strong>money multiplier</strong> is 1 ÷ reserve ratio." },
      { worked: { q: "Banks hold 10% in reserve. What is the most deposits can grow to from a new $1,000 deposit?", a: "<strong>Step 1.</strong> Multiplier: 1 ÷ 0.10 = 10.<br><strong>Step 2.</strong> 10 × $1,000 = <strong>$10,000</strong> in total deposits, including the first $1,000. Real growth is smaller, because banks hold extra reserves and people keep some cash." } },
      { p: "The <strong>Federal Reserve</strong> (the Fed) is the U.S. central bank. In 2020 it set the required reserve ratio to zero, so the multiplier is a teaching model more than a description of today's banks." },
    ] },
    { id: "s82", num: "8.2", title: "GDP", blocks: [
      { key: "GDP is the market value of all final goods and services produced in a country in a period of time. GDP = C + I + G + (X − M)." },
      { table: { headers: ["Letter", "Meaning"], rows: [["C", "Consumption by households"], ["I", "Investment: business equipment and buildings, new homes, added inventory"], ["G", "Government purchases"], ["X − M", "Exports minus imports"]] } },
      { p: "<strong>Nominal GDP</strong> uses current prices. <strong>Real GDP</strong> removes the effect of price changes, so it shows whether more was actually produced." },
      { trap: "GDP leaves out used goods, stock purchases, unpaid work at home, and payments like Social Security. In GDP, \"investment\" does not mean buying stocks." },
    ] },
    { id: "s83", num: "8.3", title: "Inflation and Unemployment", blocks: [
      { p: "<strong>Inflation</strong> is a general rise in prices. The <strong>Consumer Price Index (CPI)</strong> tracks the cost of a typical basket of goods. Inflation rate = (new CPI − old CPI) ÷ old CPI." },
      { p: "<strong>Real interest rate</strong> ≈ nominal interest rate − inflation. If savings earn 5% and inflation is 3%, buying power grows about 2%." },
      { p: "<strong>Unemployment rate</strong> = unemployed ÷ labor force. The <strong>labor force</strong> is people working plus people looking for work. Types: <strong>frictional</strong> (between jobs), <strong>structural</strong> (skills don't match the jobs), <strong>cyclical</strong> (a weak economy)." },
      { worked: { q: "A town has 190 people working, 10 looking for work, and 50 retired. Find the unemployment rate.", a: "<strong>Step 1.</strong> Labor force: 190 + 10 = 200. Leave out the retired.<br><strong>Step 2.</strong> 10 ÷ 200 = <strong>5%</strong>." } },
    ] },
  ],
  practice: [
    ["CPI rises from 200 to 210. Find the inflation rate.", "(210 − 200) ÷ 200 = 5%."],
    ["C = 700, I = 150, G = 200, X = 100, M = 120. Find GDP.", "700 + 150 + 200 + (100 − 120) = 1,030."],
  ],
  cards: [
    ["GDP", "Market value of all final goods and services produced in a country in a period"],
    ["GDP formula", "C + I + G + (X − M)"],
    ["Real vs. nominal", "Real removes the effect of price changes; nominal does not"],
    ["Inflation rate", "(New CPI − old CPI) ÷ old CPI"],
    ["Real interest rate", "About nominal rate − inflation"],
    ["Unemployment rate", "Unemployed ÷ labor force"],
    ["Labor force", "People working + people looking for work"],
    ["Money multiplier", "1 ÷ reserve ratio"],
  ],
  questions: [
    ["8.1 Banks and Money Creation", "In the simple model with a 20% reserve ratio, what is the money multiplier?", ["5", "20", "2", "0.8"], "Correct: 5. The multiplier is 1 ÷ 0.20. A higher reserve ratio means less lending and a smaller multiplier."],
    ["8.2 GDP", "Which purchase counts in this year's U.S. GDP?", ["A new house built in Ohio", "A used car from a neighbor", "Shares of a U.S. company", "A phone made in South Korea"], "Correct: A new house built in Ohio. It was produced here this year. Used goods and stocks are not new production, and the phone was produced abroad."],
    ["8.2 GDP", "Nominal GDP rose 6% while prices rose 6%. What happened to real GDP?", ["About no change", "It rose about 6%", "It rose about 12%", "It fell about 6%"], "Correct: About no change. The whole increase came from higher prices, not from more production."],
    ["8.3 Inflation and Unemployment", "A town has 460 people working and 40 looking for work. Another 100 are not looking. What is the unemployment rate?", ["8%", "8.7%", "6.7%", "23%"], "Correct: 8%. The labor force is 460 + 40 = 500, and 40 ÷ 500 = 8%. People who are not looking are left out."],
    ["8.3 Inflation and Unemployment", "A savings account pays 2% and inflation is 5%. What is the approximate real interest rate?", ["−3%", "3%", "7%", "2%"], "Correct: −3%. Real ≈ nominal − inflation = 2% − 5%. The balance grows, but it buys less than before."],
  ],
};
