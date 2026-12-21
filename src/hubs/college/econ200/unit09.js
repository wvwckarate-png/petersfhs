export default {
  id: 9, name: "Economic Policy",
  intro: "When the economy slumps or overheats, what can government do? This unit covers the two main tools, one model that ties them together, and why politics doesn't always choose well.",
  sections: [
    { id: "s91", num: "9.1", title: "Aggregate Demand and Aggregate Supply", blocks: [
      { p: "<strong>Aggregate demand (AD)</strong> is total spending in the economy: C + I + G + (X − M). <strong>Aggregate supply (AS)</strong> is the total output businesses produce. The model works like supply and demand, but with the overall price level and real GDP." },
      { table: { headers: ["Short-run change", "Price level", "Real GDP"], rows: [["AD rises (consumers feel confident)", "Up", "Up"], ["AD falls (spending drops)", "Down", "Down"], ["Short-run AS falls (oil price spike)", "Up", "Down"]] } },
      { p: "A <strong>recession</strong> is a significant drop in activity across the economy. <strong>Stagflation</strong> is rising prices with falling output, caused by a drop in AS. In the long run, growth comes from more workers, more capital, and better technology and institutions." },
    ] },
    { id: "s92", num: "9.2", title: "Fiscal and Monetary Policy", blocks: [
      { table: { headers: ["", "Fiscal policy", "Monetary policy"], rows: [["Who", "Congress and the president", "The Federal Reserve"], ["Tools", "Taxes and government spending", "Interest rates and the money supply"], ["To fight a recession", "Spend more or cut taxes", "Lower interest rates"], ["To fight inflation", "Spend less or raise taxes", "Raise interest rates"]] } },
      { worked: { q: "Inflation is too high. What does the Fed do, and how does it work?", a: "<strong>Step 1.</strong> Raise interest rates.<br><strong>Step 2.</strong> Borrowing costs more, so people and businesses spend less.<br><strong>Step 3.</strong> AD falls, which slows the rise in prices. The risk is that output falls too." } },
      { trap: "A <strong>deficit</strong> is one year's shortfall. The <strong>debt</strong> is the total still owed from all the years." },
      { p: "Critics of government spending point to <strong>crowding out</strong>: government borrowing can push up interest rates and reduce private investment." },
    ] },
    { id: "s93", num: "9.3", title: "Public Choice and Corruption", blocks: [
      { p: "<strong>Public choice</strong> applies economic thinking to politics: voters, politicians and officials respond to incentives too. When a policy's benefits go to a few and its costs are spread across many, the few have more reason to organize." },
      { p: "<strong>Rent seeking</strong> is spending resources to win special favors instead of creating value, such as lobbying for a rule that blocks competitors. <strong>\"Bootleggers and Baptists\"</strong> describes odd allies: one group supports a rule for moral reasons while another quietly profits from it." },
    ] },
  ],
  practice: [
    ["Congress cuts taxes in a recession. Which policy is it, and which way does AD move?", "Fiscal policy. AD rises, because people have more to spend."],
    ["Why might a sugar tariff survive even though most people lose from it?", "Each consumer loses a little and barely notices, while a few producers gain a lot and lobby for it."],
  ],
  cards: [
    ["Aggregate demand", "Total spending in the economy: C + I + G + (X − M)"],
    ["Fiscal policy", "Taxes and government spending, set by Congress and the president"],
    ["Monetary policy", "Interest rates and the money supply, managed by the Federal Reserve"],
    ["Stagflation", "Rising prices with falling output"],
    ["Deficit vs. debt", "One year's shortfall vs. the total owed"],
    ["Crowding out", "Government borrowing raises interest rates and reduces private investment"],
    ["Rent seeking", "Spending resources to win favors instead of creating value"],
    ["Bootleggers and Baptists", "Two groups back the same rule: one for moral reasons, one for profit"],
  ],
  questions: [
    ["9.2 Fiscal and Monetary Policy", "Which is an example of monetary policy?", ["The Fed raises interest rates", "Congress cuts income taxes", "A state builds a highway", "Congress raises military spending"], "Correct: The Fed raises interest rates. Taxes and government spending are fiscal policy, decided by elected officials."],
    ["9.2 Fiscal and Monetary Policy", "The economy is in a recession. Which pair of policies would both raise aggregate demand?", ["Tax cuts and lower interest rates", "Tax increases and lower interest rates", "Tax cuts and higher interest rates", "Spending cuts and higher interest rates"], "Correct: Tax cuts and lower interest rates. Tax cuts leave people more to spend, and cheaper borrowing encourages buying and investing."],
    ["9.1 Aggregate Demand and Supply", "Oil prices suddenly double, raising costs for most businesses. What happens in the short run?", ["Prices rise and output falls", "Prices fall and output rises", "Prices and output both rise", "Prices and output both fall"], "Correct: Prices rise and output falls. Higher costs reduce short-run aggregate supply. This combination is called stagflation."],
    ["9.3 Public Choice and Corruption", "Taxi companies spend millions lobbying to ban a new competitor. What is this called?", ["Rent seeking", "Crowding out", "Fiscal policy", "Comparative advantage"], "Correct: Rent seeking. The money goes toward winning protection, not toward better or cheaper rides."],
    ["9.2 Fiscal and Monetary Policy", "A government spends $500 billion and collects $450 billion this year. What is the $50 billion gap?", ["The budget deficit", "The national debt", "A trade deficit", "A budget surplus"], "Correct: The budget deficit. It is one year's shortfall. The national debt is the total owed from past deficits."],
  ],
};
