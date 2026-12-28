import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const AI_NAMES = 'claude|anthropic|chatgpt|openai|copilot|gemini|codex|cursor ai|devin';
const BOT_IDENTITY = new RegExp(`${AI_NAMES}|\\bbot\\b|\\[bot\\]|github-actions|noreply@anthropic`, 'i');
const NAME_MENTION = new RegExp(`\\b(${AI_NAMES})\\b|\\bAI[- ]generated\\b`, 'i');

const ATTRIBUTION = [
  ['Co-Authored-By trailer', /^\s*co-authored-by\s*:/im],
  ['Generated-with line', new RegExp(`generated\\s+(with|by|using)\\s+[\\[(]?\\s*(${AI_NAMES})`, 'i')],
  ['robot emoji', /\u{1F916}/u],
  ['AI session link', /claude\.ai\/(code|chat)\/\S+|chatgpt\.com\/(share|c)\/\S+|chat\.openai\.com\/(share|c)\/\S+/i],
  ['AI sign-off', new RegExp(`^\\s*(signed-off-by|reviewed-by|assisted-by|authored-by)\\s*:.*(${AI_NAMES})`, 'im')],
  ['AI badge or credit', new RegExp(`(built|written|made|created|assisted)\\s+(with|by)\\s+(${AI_NAMES})|shields\\.io\\/badge\\/[^\\s)]*(${AI_NAMES})`, 'i')]
];

const GENERATED_LINE = /^\W*generated\s+(with|by|using)\b/i;
const INSTRUCTION_FILES = /(^|\/)(AGENTS\.md|CLAUDE\.md|GEMINI\.md|\.cursorrules|\.windsurfrules|copilot-instructions\.md)$|(^|\/)(\.claude|\.agents)\//i;
const IGNORE_ENTRIES = ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md', '.cursorrules', '.windsurfrules', '.github/copilot-instructions.md', '.claude/', '.agents/'];
const ENV_OVERRIDES = ['GIT_AUTHOR_NAME', 'GIT_AUTHOR_EMAIL', 'GIT_COMMITTER_NAME', 'GIT_COMMITTER_EMAIL'];
const CONFIG_OVERRIDES = ['author.name', 'author.email', 'committer.name', 'committer.email'];
const EMOJI = /[\u{1F300}-\u{1F915}\u{1F917}-\u{1FAFF}\u2600-\u27BF]/u;

class Report {
  constructor() {
    this.blockers = [];
    this.warnings = [];
    this.info = [];
  }
  block(msg) { this.blockers.push(msg); }
  warn(msg) { this.warnings.push(msg); }
  note(msg) { this.info.push(msg); }
  merge(other) {
    this.blockers.push(...other.blockers);
    this.warnings.push(...other.warnings);
    this.info.push(...other.info);
  }
  printAndExit() {
    for (const l of this.info) console.log(`[info] ${l}`);
    for (const l of this.blockers) console.log(`[BLOCKER] ${l}`);
    for (const l of this.warnings) console.log(`[warn] ${l}`);
    const verdict = this.blockers.length ? 'FAIL' : 'PASS';
    console.log(`${verdict}: ${this.blockers.length} blockers, ${this.warnings.length} warnings`);
    process.exit(this.blockers.length ? 1 : 0);
  }
}

function runGit(args, allowFail = true) {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (err) {
    if (!allowFail) {
      console.error(err.stderr?.toString().trim() || 'git failed');
      process.exit(2);
    }
    return '';
  }
}

function checkIdentity() {
  const report = new Report();
  const name = runGit(['config', 'user.name']).trim();
  const email = runGit(['config', 'user.email']).trim();
  if (!name || !email) {
    report.block('git user.name or user.email is empty; stop and ask for real values instead of inventing them');
  }
  report.note(`configured identity: ${name || '(empty)'} <${email || '(empty)'}>`);
  if (BOT_IDENTITY.test(name) || BOT_IDENTITY.test(email)) {
    report.block(`configured identity looks like an AI or bot (${name} <${email}>)`);
  }
  const expected = { GIT_AUTHOR_NAME: name, GIT_COMMITTER_NAME: name, GIT_AUTHOR_EMAIL: email, GIT_COMMITTER_EMAIL: email };
  for (const key of ENV_OVERRIDES) {
    if (process.env[key] && process.env[key] !== expected[key]) {
      report.block(`${key} is set to '${process.env[key]}', overriding configured identity`);
    }
  }
  for (const key of CONFIG_OVERRIDES) {
    const val = runGit(['config', '--get', key]).trim();
    if (val) report.block(`git config ${key} is set to '${val}'; remove it so git uses configured identity`);
  }
  return report;
}

function scanText(text, label, strictNames = false) {
  const report = new Report();
  const lines = text.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const num = idx + 1;
    let blocked = false;
    for (const [kind, re] of ATTRIBUTION) {
      if (re.test(line)) {
        report.block(`${label} line ${num}: ${kind}`);
        blocked = true;
      }
    }
    if (!blocked) {
      if (GENERATED_LINE.test(line) && !NAME_MENTION.test(line)) {
        report.warn(`${label} line ${num}: starts with 'Generated with'; verify it is not an AI credit`);
      }
      if (NAME_MENTION.test(line)) {
        const msg = `${label} line ${num}: mentions an AI name; verify it is real product code and not attribution`;
        if (strictNames) report.block(msg);
        else report.warn(msg);
      }
    }
  });
  return report;
}

function checkMessage(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  const report = scanText(text, 'commit message', true);
  if (EMOJI.test(text)) report.block('commit message contains an emoji');
  const firstLine = text.split(/\r?\n/)[0] || '';
  if (firstLine.length > 72) report.warn(`commit subject is ${firstLine.length} chars (keep <= 72)`);
  return report;
}

function checkStaged() {
  const report = new Report();
  const files = runGit(['diff', '--cached', '--name-only']).split(/\r?\n/).filter(Boolean);
  for (const f of files) {
    if (INSTRUCTION_FILES.test(f)) report.block(`AI instruction file staged: ${f}`);
  }
  const diff = runGit(['diff', '--cached', '-U0']);
  const added = diff.split(/\r?\n/).filter((l) => l.startsWith('+') && !l.startsWith('+++')).map((l) => l.slice(1)).join('\n');
  report.merge(scanText(added, 'staged diff', false));
  return report;
}

function checkTree() {
  const report = new Report();
  const tracked = runGit(['ls-files']).split(/\r?\n/).filter(Boolean);
  for (const f of tracked) {
    if (INSTRUCTION_FILES.test(f)) report.block(`AI instruction file tracked in repo: ${f}`);
  }
  report.note(`checked ${tracked.length} tracked files`);
  return report;
}

function checkLog(range = 'HEAD') {
  const report = new Report();
  const raw = runGit(['log', range, '--format=%H%x1f%an%x1f%ae%x1f%cn%x1f%ce%x1f%B%x1e']);
  const entries = raw.split('\x1e').map((s) => s.trim()).filter(Boolean);
  for (const entry of entries) {
    const [hash, an, ae, cn, ce, body = ''] = entry.split('\x1f');
    const short = hash.slice(0, 8);
    if (BOT_IDENTITY.test(`${an} ${ae} ${cn} ${ce}`)) {
      report.block(`commit ${short}: AI/bot author or committer (${an} <${ae}>)`);
    }
    report.merge(scanText(body, `commit ${short}`, true));
  }
  report.note(`audited ${entries.length} commits`);
  return report;
}

function checkIgnore(apply = false) {
  const report = new Report();
  const root = runGit(['rev-parse', '--show-toplevel'], false).trim();
  const giPath = path.join(root, '.gitignore');
  const current = fs.existsSync(giPath) ? fs.readFileSync(giPath, 'utf8') : '';
  const existing = new Set(current.split(/\r?\n/).map((l) => l.trim()));
  const missing = IGNORE_ENTRIES.filter((e) => !existing.has(e));
  if (missing.length === 0) {
    report.note('.gitignore already covers all AI instruction files');
  } else if (apply) {
    const prefix = current && !current.endsWith('\n') ? '\n' : '';
    fs.writeFileSync(giPath, current + prefix + missing.join('\n') + '\n', 'utf8');
    report.note(`added to .gitignore: ${missing.join(', ')}`);
  } else {
    report.warn(`missing from .gitignore: ${missing.join(', ')} (pass --apply to add)`);
  }
  return report;
}

const [cmd, arg] = process.argv.slice(2);
switch (cmd) {
  case 'identity': checkIdentity().printAndExit(); break;
  case 'staged': checkStaged().printAndExit(); break;
  case 'message': checkMessage(arg).printAndExit(); break;
  case 'text': scanText(fs.readFileSync(arg, 'utf8'), arg, false).printAndExit(); break;
  case 'log': checkLog(arg || 'HEAD').printAndExit(); break;
  case 'tree': checkTree().printAndExit(); break;
  case 'ignore': checkIgnore(arg === '--apply').printAndExit(); break;
  default:
    console.error('Usage: node git-guard.mjs <identity|staged|message FILE|text FILE|log [RANGE]|tree|ignore [--apply]>');
    process.exit(2);
}
