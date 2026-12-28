#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const AI_FILES = ["AGENTS.md", "CLAUDE.md", "GEMINI.md", ".cursorrules", ".windsurfrules", ".claude/"];
const CREDIT_PATTERNS = [
  /co.authored.by\s*:/i,
  /generated\s+(with|by)\s+(claude|ai|chatgpt|copilot|gemini)/i,
  /(made|written|built)\s+(with|by)\s+(claude|chatgpt|copilot|gemini)\b/i,
  /claude\.ai\/code/i,
  /\u{1F916}/u,
];
const TOPIC_SHAPE = /^[a-z0-9][a-z0-9-]{0,49}$/;
const report = { lines: [], blockers: 0 };

function note(level, text) {
  report.lines.push(`[${level}] ${text}`);
  if (level === "blocker") report.blockers += 1;
}

function findFile(folder, wantedName) {
  const names = fs.readdirSync(folder);
  const found = names.find((name) => name.toLowerCase() === wantedName.toLowerCase());
  return found ? path.join(folder, found) : "";
}

function creditHits(text) {
  return CREDIT_PATTERNS.filter((pattern) => pattern.test(text)).map(String);
}

function checkReadme(folder) {
  const readmePath = findFile(folder, "README.md");
  if (!readmePath) return note("warn", "no README.md");
  const text = fs.readFileSync(readmePath, "utf8");
  const headings = text.split("\n").filter((line) => line.startsWith("#"));
  note("ok", `README.md: ${text.split("\n").length} lines, ${headings.length} headings`);
  for (const heading of headings.slice(0, 12)) note("info", `heading: ${heading.trim()}`);
  if (!/install|setup|run|usage|تشغيل|تثبيت/i.test(text)) note("warn", "README does not say how to run or install");
  for (const hit of creditHits(text)) note("blocker", `README has an AI credit matching ${hit}`);
}

function checkLicense(folder) {
  const licensePath = findFile(folder, "LICENSE") || findFile(folder, "LICENSE.md");
  if (!licensePath) return note("warn", "no LICENSE file");
  const firstLines = fs.readFileSync(licensePath, "utf8").split("\n").slice(0, 5);
  const holder = firstLines.find((line) => /copyright/i.test(line));
  note("ok", `LICENSE: ${firstLines[0].trim()}`);
  if (holder) note("info", `holder line: ${holder.trim()}`);
}

function checkIgnore(folder) {
  const ignorePath = findFile(folder, ".gitignore");
  const text = ignorePath ? fs.readFileSync(ignorePath, "utf8") : "";
  if (!ignorePath) note("warn", "no .gitignore");
  const missing = AI_FILES.filter((name) => !text.includes(name.replace("/", "")));
  if (missing.length) note("warn", `.gitignore does not list: ${missing.join(", ")}`);
  for (const name of AI_FILES) {
    if (fs.existsSync(path.join(folder, name))) note("warn", `${name} exists here; keep it untracked`);
  }
}

function readFlags(words) {
  const flags = { description: "", topic: [] };
  for (const word of words) {
    const [key, ...rest] = word.replace(/^--/, "").split("=");
    const value = rest.join("=");
    if (key === "topic") flags.topic.push(value);
    if (key === "description") flags.description = value;
  }
  return flags;
}

function checkDescription(description) {
  if (!description) return note("warn", "description is empty");
  note("ok", `description: ${description.length} characters`);
  if (description.length > 350) note("blocker", "description is over GitHub's 350 characters");
  for (const hit of creditHits(description)) note("blocker", `description has an AI credit matching ${hit}`);
}

function checkTopics(topics) {
  if (topics.length > 20) note("blocker", `${topics.length} topics; GitHub allows 20`);
  const seen = new Set();
  for (const topic of topics) {
    if (!TOPIC_SHAPE.test(topic)) note("blocker", `topic "${topic}" must be lowercase letters, digits and hyphens, 50 at most`);
    if (seen.has(topic)) note("warn", `topic "${topic}" is repeated`);
    seen.add(topic);
  }
  note("ok", `${topics.length} topics checked`);
}

function runCheck(command, words) {
  if (command === "files") {
    const folder = process.cwd();
    checkReadme(folder);
    checkLicense(folder);
    checkIgnore(folder);
    return;
  }
  if (command === "meta") {
    const flags = readFlags(words);
    checkDescription(flags.description);
    checkTopics(flags.topic);
    return;
  }
  throw new Error("use: repo-face.mjs files | meta --description=TEXT --topic=NAME");
}

runCheck(process.argv[2], process.argv.slice(3));
console.log(report.lines.join("\n"));
console.log(report.blockers ? `FAIL: ${report.blockers} blocker(s)` : "PASS");
process.exit(report.blockers ? 1 : 0);
