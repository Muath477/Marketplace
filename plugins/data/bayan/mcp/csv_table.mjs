import fs from "node:fs";

function pickDelimiter(firstLine) {
  const counts = [",", ";", "\t"].map((mark) => ({ mark, count: firstLine.split(mark).length }));
  return counts.sort((first, second) => second.count - first.count)[0].mark;
}

function splitRecords(text, delimiter) {
  const records = [];
  let cells = [];
  let cell = "";
  let quoted = false;
  let line = 1;
  let startLine = 1;
  for (let index = 0; index < text.length; index += 1) {
    const letter = text[index];
    if (quoted && letter === '"' && text[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (letter === '"') {
      quoted = !quoted;
    } else if (letter === delimiter && !quoted) {
      cells.push(cell.trim());
      cell = "";
    } else if (letter === "\n" && !quoted) {
      cells.push(cell.replace(/\r$/, "").trim());
      records.push({ line: startLine, cells });
      cells = [];
      cell = "";
      line += 1;
      startLine = line;
    } else {
      if (letter === "\n") line += 1;
      cell += letter;
    }
  }
  if (cell !== "" || cells.length > 0) {
    cells.push(cell.trim());
    records.push({ line: startLine, cells });
  }
  return records.filter((record) => record.cells.some((value) => value !== ""));
}

export function readTable(filePath, maxRows = 200000) {
  if (!filePath || !fs.existsSync(filePath)) throw new Error(`file not found: ${filePath}`);
  if (!Number.isInteger(maxRows) || maxRows < 1) throw new Error("max_rows must be a whole number of at least 1");
  const text = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  const delimiter = pickDelimiter(text.split(/\r?\n/, 1)[0]);
  const records = splitRecords(text, delimiter);
  if (records.length < 2) throw new Error("the file needs a header row and at least one data row");
  const data = records.slice(1, maxRows + 1);
  return {
    headers: records[0].cells,
    rows: data.map((record) => record.cells),
    lines: data.map((record) => record.line),
    delimiter,
    decimalComma: delimiter === ";",
    truncated: records.length - 1 > maxRows,
  };
}

export function columnValues(table, columnName) {
  const position = table.headers.indexOf(columnName);
  if (position === -1) throw new Error(`no column named ${columnName}; columns: ${table.headers.join(", ")}`);
  return table.rows.map((row) => row[position] ?? "");
}

export function asNumber(value, decimalComma = false) {
  let text = String(value).replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit)).replace(/\s/g, "").replace("٫", ".");
  if (decimalComma) text = text.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d{1,3}([,٬]\d{3})+(\.\d+)?$/.test(text)) text = text.replace(/[,٬]/g, "");
  if (text === "" || !/^-?\d+(\.\d+)?$/.test(text)) return null;
  return Number(text);
}

export function sortedNumbers(values, decimalComma = false) {
  return values.map((value) => asNumber(value, decimalComma)).filter((number) => number !== null).sort((first, second) => first - second);
}

export function quantile(sorted, share) {
  const position = (sorted.length - 1) * share;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower);
}

export function mean(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0) / numbers.length;
}

export function standardDeviation(numbers) {
  if (numbers.length < 2) return 0;
  const average = mean(numbers);
  const squares = numbers.reduce((sum, number) => sum + (number - average) ** 2, 0);
  return Math.sqrt(squares / (numbers.length - 1));
}
