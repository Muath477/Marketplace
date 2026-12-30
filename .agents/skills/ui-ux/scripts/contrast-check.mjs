import fs from "node:fs";
import { checkPair } from "./color.mjs";

const [first, second] = process.argv.slice(2);

if (!first || (!second && !first.endsWith(".json"))) {
  console.error('Usage: node contrast-check.mjs "<text color>" "<background color>" | <pairs.json>');
  process.exit(2);
}

const pairs = second ? [{ fg: first, bg: second }] : JSON.parse(fs.readFileSync(first, "utf8"));
const results = pairs.map(checkPair);
console.log(JSON.stringify(results, null, 2));
process.exit(results.every((result) => result.pass_aa) ? 0 : 1);
