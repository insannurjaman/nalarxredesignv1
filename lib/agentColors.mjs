// A pair per role, for paper and charcoal respectively.
export const agentInks = [
  ["#ec420c", "#ff7747"], // Sales
  ["#7850df", "#ac92ff"], // Pricing
  ["#d51379", "#ff75bc"], // Marketing
  ["#00896b", "#41e3b3"], // Collections
  ["#193fe0", "#809cff"], // Accounting
  ["#bb7700", "#ffbf32"], // Delivery
  ["#598513", "#b3df5e"], // Field team
  ["#0085ab", "#46cffd"], // Reporting
  ["#e12840", "#ff6676"], // Inventory
  ["#9740b6", "#e592ff"], // Procurement
  ["#007d87", "#40d5dc"], // Payroll
  ["#a04a23", "#f3a078"], // Recruiting
];
export const agentRGB = agentInks.map((pair) =>
  pair.map((hex) =>
    [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255),
  ),
);
