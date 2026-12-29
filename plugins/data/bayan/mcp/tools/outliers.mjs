import { readTable, columnValues, asNumber, sortedNumbers, quantile } from "../csv_table.mjs";
import { rounded } from "../checks.mjs";

function outliers(input) {
  const table = readTable(input.path);
  const values = columnValues(table, input.column);
  const sorted = sortedNumbers(values, table.decimalComma);
  if (sorted.length < 8) throw new Error("need at least 8 numbers to judge outliers");
  const lowerQuarter = quantile(sorted, 0.25);
  const upperQuarter = quantile(sorted, 0.75);
  const spread = upperQuarter - lowerQuarter;
  const low = lowerQuarter - 1.5 * spread;
  const high = upperQuarter + 1.5 * spread;
  const found = [];
  values.forEach((value, index) => {
    const number = asNumber(value, table.decimalComma);
    if (number !== null && (number < low || number > high)) found.push({ row: table.lines[index], value: number });
  });
  return { column: input.column, low_limit: rounded(low), high_limit: rounded(high), count: found.length, examples: found.slice(0, 15), rule: "1.5 times the middle half (IQR)", row_means: "line number in the file" };
}

export default {
  name: "bayan_outliers",
  description: "Finds unusual numbers in one column with the IQR rule and gives their file row numbers. It flags; it never deletes.",
  inputSchema: {
    type: "object",
    properties: { path: { type: "string" }, column: { type: "string" } },
    required: ["path", "column"],
  },
  run: outliers,
};
