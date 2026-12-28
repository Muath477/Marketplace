import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { RULES } from "./slop-rules.mjs";

const UI_FILES = new Set([".html", ".css", ".scss", ".jsx", ".tsx", ".vue", ".svelte", ".astro", ".js", ".ts"]);
const SKIPPED = new Set(["node_modules", ".next", "dist", "build", ".git", "coverage", "vendor"]);
const WORTH = { P0: 8, P1: 3, P2: 1 };
const MOST_PER_RULE = 5;
const TEMPLATE_SIGNS = 5;

function uiFiles(place) {
  if (fs.statSync(place).isFile()) return [place];
  return fs.readdirSync(place, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(place, entry.name);
    if (entry.isDirectory()) return SKIPPED.has(entry.name) ? [] : uiFiles(full);
    return UI_FILES.has(path.extname(entry.name).toLowerCase()) && !entry.name.includes(".min.") ? [full] : [];
  });
}

function hitsOf(rule, sources) {
  const hits = sources.filter(({ text }) => !rule.unless?.test(text)).flatMap(({ file, lines }) =>
    lines.flatMap((line, index) => (rule.find.test(line) ? [{ file, line: index + 1, snippet: line.trim().slice(0, 120) }] : [])),
  );
  return hits.length >= (rule.atLeast ?? 1) ? hits : [];
}

export function slopLint(target) {
  if (!fs.existsSync(target)) throw new Error(`${target} was not found`);
  const files = uiFiles(target);
  const sources = files.map((file) => ({ file, text: fs.readFileSync(file, "utf8") })).map((one) => ({ ...one, lines: one.text.split(/\r?\n/) }));
  const found = RULES.map((rule) => ({ level: rule.level, rule: rule.rule, hits: hitsOf(rule, sources) })).filter(({ hits }) => hits.length);
  const counts = { P0: 0, P1: 0, P2: 0 };
  found.forEach(({ level, hits }) => (counts[level] += hits.length));
  const lost = found.reduce((total, { level, hits }) => total + WORTH[level] * Math.min(hits.length, MOST_PER_RULE), 0);
  const signs = found.filter(({ rule }) => /^R[12]/.test(rule)).length;
  return { ok: counts.P0 === 0, scanned_files: files.length, score: Math.max(0, 100 - lost), counts, signs, reads_as_template: signs >= TEMPLATE_SIGNS, found };
}

function saveReport(folder, target, result) {
  const findings = result.found.map(({ level, rule, hits }) => ({
    rule, level, where: hits.slice(0, 3).map((hit) => `${hit.file}:${hit.line}`).join(", "), detail: `${hits.length} places: ${hits[0].snippet}`, sizes: [],
  }));
  fs.mkdirSync(folder, { recursive: true });
  const report = { check: "lint", page: target, counts: result.counts, findings, score: result.score };
  fs.writeFileSync(path.join(folder, "lint.json"), JSON.stringify(report, null, 2) + "\n");
}

function main() {
  const words = process.argv.slice(2);
  const out = words.includes("--out") ? words.splice(words.indexOf("--out"), 2)[1] : "";
  const target = words[0] ?? ".";
  const result = slopLint(target);
  for (const { level, rule, hits } of result.found) {
    console.log(`\n[${level}] ${rule} (${hits.length})`);
    hits.slice(0, 5).forEach((hit) => console.log(`${hit.file}:${hit.line}: ${hit.snippet}`));
  }
  const { P0, P1, P2 } = result.counts;
  console.log(`\nP0=${P0} P1=${P1} P2=${P2}  score=${result.score}/100  files=${result.scanned_files}  template signs=${result.signs}`);
  if (result.reads_as_template) console.log("many different signs together: it reads as a template, look at the layout before the colors");
  if (!result.scanned_files) console.log("no UI file was read, so this says nothing");
  if (out) saveReport(out, target, result);
  process.exit(result.ok && result.scanned_files ? 0 : 1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
