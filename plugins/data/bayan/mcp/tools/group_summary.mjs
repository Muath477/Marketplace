import { readTable, columnValues, asNumber, mean } from "../csv_table.mjs";
import { rounded } from "../checks.mjs";

const STATS = {
  count: (numbers) => numbers.length,
  sum: (numbers) => numbers.reduce((total, number) => total + number, 0),
  mean: (numbers) => (numbers.length ? mean(numbers) : 0),
};

function groupSummary(input) {
  const stat = input.stat || "sum";
  if (!Object.hasOwn(STATS, stat)) throw new Error("stat must be count, sum or mean");
  const table = readTable(input.path);
  const groups = columnValues(table, input.group_column);
  const values = input.value_column ? columnValues(table, input.value_column) : groups.map(() => "1");
  const buckets = new Map();
  groups.forEach((group, index) => {
    const number = asNumber(values[index], table.decimalComma);
    if (number === null) return;
    const name = group === "" ? "(empty)" : group;
    if (!buckets.has(name)) buckets.set(name, []);
    buckets.get(name).push(number);
  });
  const rows = [...buckets.entries()].map(([group, numbers]) => ({ group, value: rounded(STATS[stat](numbers)), rows: numbers.length }));
  rows.sort((first, second) => second.value - first.value);
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  return { stat, groups: rows.length, rows: rows.map((row) => ({ ...row, share_of_total: stat === "mean" ? null : rounded(row.value / total, 4) })) };
}

export default {
  name: "bayan_group_summary",
  description: "Pivot one column by another: count, sum or mean per group, sorted, with each group's share of the total.",
  inputSchema: {
    type: "object",
    properties: {
      path: { type: "string" },
      group_column: { type: "string" },
      value_column: { type: "string", description: "leave out to count rows" },
      stat: { type: "string", enum: ["count", "sum", "mean"] },
    },
    required: ["path", "group_column"],
  },
  run: groupSummary,
};
