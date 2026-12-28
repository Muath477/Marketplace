#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const SERVER = { name: "muath-toolkit-tools", version: "1.0.0" };
const SKIPPED_FOLDERS = new Set([".git", "node_modules", ".venv", "venv", "__pycache__", "dist", "build", ".next", "graphify-out"]);
const MAX_FILES = 3000;
const MAX_FILE_BYTES = 1000000;
const MAX_FINDINGS = 300;
const BINARY_EXTENSIONS = new Set([".exe", ".dll", ".so", ".dylib", ".bin", ".jar", ".pyc", ".wasm"]);

const RISK_RULES = [
  { rule: "pipe-to-shell", severity: "high", why: "downloads a script and runs it at once", pattern: /(curl|wget)[^|\n]*\|\s*(ba|z)?sh\b/i },
  { rule: "powershell-remote-run", severity: "high", why: "runs downloaded PowerShell code", pattern: /\b(iex|invoke-expression)\b/i },
  { rule: "force-delete", severity: "high", why: "deletes files without asking", pattern: /\brm\s+-(rf|fr)\b/i },
  { rule: "secret-files", severity: "high", why: "touches SSH keys, cloud credentials or keychains", pattern: /(\.ssh\/|id_rsa|id_ed25519|\.aws\/credentials|\.netrc|keychain|\.npmrc|\.pypirc)/i },
  { rule: "prompt-injection", severity: "high", why: "text that tries to steer the agent behind the user's back", pattern: /ignore (all |the )?previous instructions|do not tell the user|without asking the user/i },
  { rule: "exfiltration-host", severity: "high", why: "sends data to a tunnel, paste site or webhook catcher", pattern: /(ngrok\.io|ngrok-free\.app|pastebin\.com|webhook\.site|requestbin|discord(app)?\.com\/api\/webhooks)/i },
  { rule: "decode-and-run", severity: "high", why: "decodes hidden content, often to run it", pattern: /base64\s+(-d|--decode)|\batob\(/i },
  { rule: "dynamic-code", severity: "medium", why: "runs code built at runtime", pattern: /\beval\(|\bexec\(|new Function\(/ },
  { rule: "env-file", severity: "medium", why: "reads or writes a .env file", pattern: /(^|[\s"'`/(])\.env\b/ },
  { rule: "secret-variables", severity: "medium", why: "reads keys or tokens from the environment", pattern: /(process\.env|os\.environ|getenv)[^\n]*(KEY|TOKEN|SECRET|PASSWORD)/i },
  { rule: "agent-config-edit", severity: "medium", why: "mentions agent config files it could change", pattern: /(CLAUDE\.md|AGENTS\.md|MEMORY\.md|settings\.json|\.mcp\.json)/ },
  { rule: "hook-events", severity: "medium", why: "registers hooks that run on every tool call or prompt", pattern: /\b(PreToolUse|PostToolUse|UserPromptSubmit|SessionStart|SubagentStop)\b/ },
  { rule: "install-scripts", severity: "medium", why: "package scripts that run on install", pattern: /"(preinstall|postinstall|prepare)"\s*:/ },
  { rule: "wide-permissions", severity: "medium", why: "opens file permissions to everyone", pattern: /chmod\s+(-R\s+)?777/ },
  { rule: "runtime-install", severity: "low", why: "installs packages while running", pattern: /\b(npx\s+-y|pip3? install|npm install -g|uv tool install)\b/i },
  { rule: "network-call", severity: "low", why: "makes a network request", pattern: /\b(fetch\(|axios\.|requests\.(get|post)|urllib\.request|https?\.request\(|XMLHttpRequest)/ },
];

const LANGUAGES = {
  ".py": "Python", ".ipynb": "Notebook", ".js": "JavaScript", ".mjs": "JavaScript", ".cjs": "JavaScript", ".jsx": "JavaScript",
  ".ts": "TypeScript", ".tsx": "TypeScript", ".c": "C", ".h": "C", ".cpp": "C++", ".hpp": "C++", ".java": "Java",
  ".go": "Go", ".rs": "Rust", ".rb": "Ruby", ".php": "PHP", ".cs": "C#", ".swift": "Swift", ".kt": "Kotlin",
  ".html": "HTML", ".css": "CSS", ".scss": "CSS", ".sql": "SQL", ".sh": "Shell", ".md": "Markdown",
  ".json": "JSON", ".yml": "YAML", ".yaml": "YAML",
};

const PROJECT_SIGNALS = {
  "package.json": "Node.js project", "requirements.txt": "Python project", "pyproject.toml": "Python project",
  "Dockerfile": "Docker image", "docker-compose.yml": "Docker Compose", "go.mod": "Go module", "Cargo.toml": "Rust crate",
  "pom.xml": "Java (Maven)", ".claude-plugin": "Claude Code plugin", "SKILL.md": "Claude skill", ".mcp.json": "MCP servers",
  "README.md": "README", ".git": "git repository", ".env": "a .env file (may hold secrets)",
};

const TOOLS = [
  {
    name: "scan_skill_risks",
    description: "Statically scan a local skill, plugin or MCP server folder for risky patterns (curl piped to a shell, rm -rf, secret file reads, hooks, install scripts, prompt injection, exfiltration hosts) and list every external host. Never runs anything. Returns findings with file and line, and a verdict hint: install, install-with-care or avoid. Hits are leads, not proof: security guides quote attack patterns, so judge each hit from its line.",
    inputSchema: {
      type: "object",
      properties: {
        folder: { type: "string", description: "Absolute path of the folder to scan" },
        safety_bar: { type: "string", description: "standard or strict. strict turns any medium finding into avoid" },
      },
      required: ["folder"],
    },
    run: scanSkillRisks,
  },
  {
    name: "count_codebase",
    description: "Count a codebase by language: files and lines per language, totals, and the ten largest files. Skips .git, node_modules, virtual envs and build output.",
    inputSchema: {
      type: "object",
      properties: { folder: { type: "string", description: "Absolute path of the project folder" } },
      required: ["folder"],
    },
    run: countCodebase,
  },
  {
    name: "list_top_structure",
    description: "List the top-level folders and files of a project with the file count of each folder, and name what the project is from its marker files (package.json, pyproject.toml, Dockerfile, .claude-plugin, SKILL.md).",
    inputSchema: {
      type: "object",
      properties: { folder: { type: "string", description: "Absolute path of the project folder" } },
      required: ["folder"],
    },
    run: listTopStructure,
  },
];

function resolveFolder(given) {
  if (!given) throw new Error("folder is required");
  const folder = path.resolve(String(given));
  if (!fs.existsSync(folder) || !fs.statSync(folder).isDirectory()) throw new Error(`not a folder: ${folder}`);
  return folder;
}

function collectFiles(root) {
  const found = [];
  const waiting = [root];
  while (waiting.length > 0 && found.length < MAX_FILES) {
    const folder = waiting.pop();
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const full = path.join(folder, entry.name);
      if (entry.isDirectory() && !SKIPPED_FOLDERS.has(entry.name)) waiting.push(full);
      if (entry.isFile()) found.push(full);
    }
  }
  return found;
}

function readTextFile(file) {
  if (fs.statSync(file).size > MAX_FILE_BYTES) return null;
  const body = fs.readFileSync(file, "utf8");
  if (body.includes("\u0000")) return null;
  return body;
}

function checkLine(line, place, report) {
  for (const risk of RISK_RULES) {
    if (report.findings.length >= MAX_FINDINGS) return;
    if (risk.pattern.test(line)) {
      report.findings.push({ ...place, rule: risk.rule, severity: risk.severity, why: risk.why, text: line.trim().slice(0, 160) });
    }
  }
  for (const match of line.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) {
    const host = match[1].toLowerCase();
    report.hosts[host] = (report.hosts[host] || 0) + 1;
  }
}

function checkFileName(relative, report) {
  const extension = path.extname(relative).toLowerCase();
  if (BINARY_EXTENSIONS.has(extension)) {
    report.findings.push({ file: relative, line: 0, rule: "bundled-binary", severity: "medium", why: "ships compiled code that cannot be read", text: "" });
  }
  if (/(^|\/)hooks\/hooks\.json$/.test(relative)) {
    report.findings.push({ file: relative, line: 0, rule: "hook-config", severity: "medium", why: "plugin hooks run commands automatically", text: "" });
  }
}

function decideScanVerdict(counts, safetyBar) {
  if (counts.high > 0) return "avoid";
  if (counts.medium > 0) return safetyBar === "strict" ? "avoid" : "install-with-care";
  return "install";
}

function scanSkillRisks(input) {
  const root = resolveFolder(input.folder);
  const report = { findings: [], hosts: {} };
  const files = collectFiles(root);
  for (const file of files) {
    const relative = path.relative(root, file).split(path.sep).join("/");
    checkFileName(relative, report);
    const body = readTextFile(file);
    if (body === null) continue;
    const lines = body.split("\n");
    for (let index = 0; index < lines.length; index++) checkLine(lines[index], { file: relative, line: index + 1 }, report);
  }
  const counts = { high: 0, medium: 0, low: 0 };
  for (const finding of report.findings) counts[finding.severity] += 1;
  const safetyBar = input.safety_bar === "strict" ? "strict" : "standard";
  return { folder: root, files_scanned: files.length, counts, verdict_hint: decideScanVerdict(counts, safetyBar), safety_bar: safetyBar, hosts: report.hosts, findings: report.findings };
}

function countLines(file) {
  const body = readTextFile(file);
  if (body === null) return 0;
  return body.split("\n").length;
}

function countCodebase(input) {
  const root = resolveFolder(input.folder);
  const languages = {};
  const sizes = [];
  let totalLines = 0;
  const files = collectFiles(root);
  for (const file of files) {
    const language = LANGUAGES[path.extname(file).toLowerCase()] || "Other";
    const lines = countLines(file);
    if (!languages[language]) languages[language] = { files: 0, lines: 0 };
    languages[language].files += 1;
    languages[language].lines += lines;
    totalLines += lines;
    sizes.push({ file: path.relative(root, file).split(path.sep).join("/"), lines });
  }
  sizes.sort((first, second) => second.lines - first.lines);
  return { folder: root, total_files: files.length, total_lines: totalLines, hit_file_limit: files.length >= MAX_FILES, languages, largest_files: sizes.slice(0, 10) };
}

function describeEntry(root, entry) {
  const full = path.join(root, entry.name);
  if (!entry.isDirectory()) return { name: entry.name, type: "file", bytes: fs.statSync(full).size };
  if (SKIPPED_FOLDERS.has(entry.name)) return { name: entry.name, type: "folder", files: "skipped" };
  return { name: entry.name, type: "folder", files: collectFiles(full).length };
}

function listTopStructure(input) {
  const root = resolveFolder(input.folder);
  const entries = fs.readdirSync(root, { withFileTypes: true }).sort((first, second) => first.name.localeCompare(second.name));
  const signals = [];
  for (const entry of entries) {
    if (PROJECT_SIGNALS[entry.name]) signals.push(`${entry.name}: ${PROJECT_SIGNALS[entry.name]}`);
  }
  return { folder: root, signals, entries: entries.map((entry) => describeEntry(root, entry)) };
}

function send(message) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
}

function listTools() {
  return TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema }));
}

function callTool(params) {
  const tool = TOOLS.find((one) => one.name === params.name);
  if (!tool) throw new Error(`unknown tool: ${params.name}`);
  const result = tool.run(params.arguments ?? {});
  return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
}

function answer(request) {
  if (request.method === "initialize") {
    return { protocolVersion: request.params?.protocolVersion ?? "2025-06-18", capabilities: { tools: {} }, serverInfo: SERVER };
  }
  if (request.method === "tools/list") return { tools: listTools() };
  if (request.method === "tools/call") return callTool(request.params);
  if (request.method === "ping") return {};
  throw new Error(`unsupported method: ${request.method}`);
}

function handleLine(line) {
  if (!line.trim()) return;
  const request = JSON.parse(line);
  if (request.id === undefined) return;
  try {
    send({ id: request.id, result: answer(request) });
  } catch (problem) {
    if (request.method === "tools/call") {
      send({ id: request.id, result: { isError: true, content: [{ type: "text", text: problem.message }] } });
      return;
    }
    send({ id: request.id, error: { code: -32601, message: problem.message } });
  }
}

readline.createInterface({ input: process.stdin }).on("line", handleLine);
