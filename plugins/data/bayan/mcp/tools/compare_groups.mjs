import { readTable, columnValues, asNumber, mean, standardDeviation } from "../csv_table.mjs";
import { rounded } from "../checks.mjs";

function numbersFor(groups, values, wanted, decimalComma) {
  return values.filter((_, index) => groups[index] === wanted).map((value) => asNumber(value, decimalComma)).filter((number) => number !== null);
}

function reading(t, smallestGroup, effect) {
  if (smallestGroup < 20) return "too few rows in a group to say anything";
  if (Math.abs(t) < 2) return "the gap could be chance";
  if (Math.abs(effect) < 0.2) return "probably real but small in practice";
  return "probably a real gap";
}

function compareGroups(input) {
  const table = readTable(input.path);
  const groups = columnValues(table, input.group_column);
  const values = columnValues(table, input.value_column);
  const first = numbersFor(groups, values, input.group_a, table.decimalComma);
  const second = numbersFor(groups, values, input.group_b, table.decimalComma);
  if (first.length < 2 || second.length < 2) throw new Error("each group needs at least 2 numbers");
  const meanFirst = mean(first);
  const meanSecond = mean(second);
  const spreadFirst = standardDeviation(first);
  const spreadSecond = standardDeviation(second);
  const errorSize = Math.sqrt(spreadFirst ** 2 / first.length + spreadSecond ** 2 / second.length);
  const pooled = Math.sqrt((spreadFirst ** 2 + spreadSecond ** 2) / 2);
  const noSpread = errorSize === 0;
  const t = noSpread ? null : (meanFirst - meanSecond) / errorSize;
  const effect = pooled === 0 ? null : (meanFirst - meanSecond) / pooled;
  const flatReading = meanFirst === meanSecond ? "no gap" : "no spread inside the groups, so the gap is exact";
  return {
    group_a: { name: input.group_a, rows: first.length, mean: rounded(meanFirst), sd: rounded(spreadFirst) },
    group_b: { name: input.group_b, rows: second.length, mean: rounded(meanSecond), sd: rounded(spreadSecond) },
    difference: rounded(meanFirst - meanSecond),
    welch_t: t === null ? null : rounded(t),
    cohens_d: effect === null ? null : rounded(effect),
    reading: noSpread ? flatReading : reading(t, Math.min(first.length, second.length), effect ?? 0),
    note: "A gap between groups does not show what caused it.",
  };
}

export default {
  name: "bayan_compare_groups",
  description: "Compares the mean of one number column between two groups: difference, Welch t, effect size and a careful plain reading.",
  inputSchema: {
    type: "object",
    properties: {
      path: { type: "string" },
      value_column: { type: "string" },
      group_column: { type: "string" },
      group_a: { type: "string" },
      group_b: { type: "string" },
    },
    required: ["path", "value_column", "group_column", "group_a", "group_b"],
  },
  run: compareGroups,
};
