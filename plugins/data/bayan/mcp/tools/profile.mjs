import { readTable, asNumber, sortedNumbers, quantile, mean } from "../csv_table.mjs";
import { rounded, wholeNumber } from "../checks.mjs";

function looksLikeDate(value) {
  return /^\d{4}-\d{1,2}-\d{1,2}/.test(value) || /^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(value);
}

function dateOrder(first, second) {
  return Date.parse(first) - Date.parse(second);
}

function describeColumn(table, position) {
  const name = table.headers[position];
  const values = table.rows.map((row) => row[position] ?? "");
  const filled = values.filter((value) => value !== "");
  const numbers = sortedNumbers(filled, table.decimalComma);
  const unique = new Set(filled).size;
  const column = { name, filled: filled.length, missing: values.length - filled.length, unique };
  if (filled.length > 0 && numbers.length / filled.length >= 0.9) {
    return { ...column, type: "number", not_numbers: filled.length - numbers.length, min: numbers[0], max: numbers.at(-1), mean: rounded(mean(numbers)), median: rounded(quantile(numbers, 0.5)) };
  }
  if (filled.length > 0 && filled.filter(looksLikeDate).length / filled.length >= 0.9) {
    const dates = filled.filter((value) => !Number.isNaN(Date.parse(value))).sort(dateOrder);
    const unread = filled.length - dates.length;
    return { ...column, type: "date", first: dates[0] ?? null, last: dates.at(-1) ?? null, dates_not_read: unread };
  }
  const counts = new Map();
  for (const value of filled) counts.set(value, (counts.get(value) || 0) + 1);
  const top = [...counts.entries()].sort((first, second) => second[1] - first[1]).slice(0, 5);
  return { ...column, type: "text", top_values: top.map(([value, count]) => ({ value, count })) };
}

function profile(input) {
  const maxRows = input.max_rows === undefined ? 200000 : wholeNumber(input.max_rows, "max_rows");
  const table = readTable(input.path, maxRows);
  const seen = new Set();
  let duplicates = 0;
  for (const row of table.rows) {
    const key = row.join("\u0001");
    if (seen.has(key)) duplicates += 1;
    seen.add(key);
  }
  return {
    rows: table.rows.length,
    columns: table.headers.length,
    delimiter: table.delimiter === "\t" ? "tab" : table.delimiter,
    duplicate_rows: duplicates,
    read_only_first_rows: table.truncated,
    column_details: table.headers.map((_, position) => describeColumn(table, position)),
  };
}

export default {
  name: "bayan_profile",
  description: "Reads a CSV (comma, semicolon or tab; quoted cells may hold new lines) and describes every column: type, filled, missing, unique, range and top values, plus duplicate rows. Arabic digits are read as numbers.",
  inputSchema: {
    type: "object",
    properties: { path: { type: "string" }, max_rows: { type: "number" } },
    required: ["path"],
  },
  run: profile,
};
