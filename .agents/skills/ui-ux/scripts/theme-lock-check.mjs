import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAW_VALUE = /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(|font-family|linear-gradient|radial-gradient|backdrop-filter|backdrop-blur/;
const TOKEN_FILES = /(^|\/)(tokens[^/]*|globals\.css|tailwind\.config\.[^/]+|theme\.[^/]+)$/;
const EMPTY_TREE = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
const UI_FILE = /\.(html|css|scss|jsx|tsx|vue|svelte|astro|js|ts)$/;

function git(repo, ...words) {
  return execFileSync("git", words, { cwd: repo, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 });
}

function startingPoint(repo) {
  try {
    return git(repo, "rev-parse", "HEAD").trim();
  } catch {
    return EMPTY_TREE;
  }
}

function changedLines(repo, start) {
  let file = "";
  return git(repo, "diff", "-U0", "--relative", start).split(/\r?\n/).flatMap((line) => {
    if (line.startsWith("+++ ")) file = line.slice(6);
    return line.startsWith("+") && !line.startsWith("+++") ? [{ file, text: line.slice(1) }] : [];
  });
}

function newFileLines(repo) {
  const files = git(repo, "ls-files", "--others", "--exclude-standard").split("\n").filter((file) => UI_FILE.test(file));
  return files.flatMap((file) => fs.readFileSync(path.join(repo, file), "utf8").split(/\r?\n/).map((text) => ({ file, text })));
}

export function themeLock(repo = ".", start = "", alsoTokens = []) {
  try {
    git(repo, "rev-parse", "--is-inside-work-tree");
  } catch {
    return { ok: false, checked: false, reason: "this folder is not a git repository, so nothing was compared" };
  }
  const lines = [...changedLines(repo, start || startingPoint(repo)), ...newFileLines(repo)];
  const added = lines.filter(({ file, text }) => {
    const isToken = TOKEN_FILES.test(file) || alsoTokens.some((one) => file.endsWith(one));
    return UI_FILE.test(file) && !isToken && RAW_VALUE.test(text);
  });
  return { ok: added.length === 0, checked: true, lines_read: lines.length, violations: added.map(({ file, text }) => `${file}: ${text.trim().slice(0, 140)}`) };
}

function main() {
  const words = process.argv.slice(2);
  const start = words.includes("--from") ? words.splice(words.indexOf("--from"), 2)[1] : "";
  const result = themeLock(".", start, words);
  if (!result.checked) {
    console.log(`NOT CHECKED: ${result.reason}`);
    process.exit(2);
  }
  result.violations.forEach((line) => console.log(line));
  console.log(result.ok ? `theme lock ok, ${result.lines_read} new lines read` : "THEME LOCK: replace the raw values above with tokens that exist");
  process.exit(result.ok ? 0 : 1);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
