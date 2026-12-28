#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { checkPair } from "../skills/ui-ux/scripts/color.mjs";
import { slopLint } from "../skills/ui-ux/scripts/slop-lint.mjs";
import { themeLock } from "../skills/ui-ux/scripts/theme-lock-check.mjs";

const HEADINGS = {
  round1: ["## Position", "## Reasons", "## Risks"],
  round2: ["## Strongest rival", "## Attack", "## Changed my mind", "## Revised position"],
  round3: ["## Final position", "## Still disagree"],
};
const DECISION_HEADINGS = ["## Decision", "## Scores", "## Dissent", "## Needs Muath"];
const LABELS = "ABCDEFGH";
const FLATTERY_PHRASES = [
  "great point",
  "well reasoned",
  "excellent point",
  "no major flaws",
  "nothing wrong",
  "i agree with",
  "fully agree",
];

function statePath(folder) {
  return path.join(folder, "state.json");
}

function loadState(folder) {
  const sp = statePath(folder);
  if (!fs.existsSync(sp)) throw new Error(`No room at ${folder}; run action 'init' first.`);
  return JSON.parse(fs.readFileSync(sp, "utf8"));
}

function saveState(folder, state) {
  fs.writeFileSync(statePath(folder), JSON.stringify(state, null, 2), "utf8");
}

function missingHeadings(filePath, headings) {
  if (!fs.existsSync(filePath)) return ["file missing"];
  const text = fs.readFileSync(filePath, "utf8");
  return headings.filter((h) => !text.includes(h));
}

function extractSection(text, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = text.match(new RegExp(`^${escaped}\\s*\\r?\\n([\\s\\S]*?)(?=^##\\s|$)`, "m"));
  return m ? m[1].trim() : "";
}

function analyzeRound2Convergence(folder, state) {
  const warnings = [];
  const changedTargets = [];
  for (const member of state.members) {
    const text = fs.readFileSync(path.join(folder, "round2", `${member}.md`), "utf8");
    const attack = extractSection(text, "## Attack");
    const changed = extractSection(text, "## Changed my mind");
    if (attack.length < 50) warnings.push(`${member}: Attack section too brief (${attack.length} chars)`);
    const lowerAttack = attack.toLowerCase();
    for (const phrase of FLATTERY_PHRASES) {
      if (lowerAttack.includes(phrase) && attack.length < 180) {
        warnings.push(`${member}: Possible sycophancy phrase '${phrase}' in Attack`);
        break;
      }
    }
    if (!changed.toLowerCase().includes("nothing")) {
      const m = changed.match(/\b(?:Member\s+)?([A-H])\b/);
      if (m) changedTargets.push(m[1]);
    }
  }
  const threshold = Math.max(2, Math.floor((state.members.length + 1) / 2));
  if (changedTargets.length >= threshold && new Set(changedTargets).size === 1) {
    warnings.push(`Premature consensus: ${changedTargets.length}/${state.members.length} members pivoted to Member ${changedTargets[0]}`);
  }
  return warnings;
}

function manageRoom({ action, folder, question, members, stage, member }) {
  if (!folder) throw new Error("folder is required");
  if (action === "init") {
    const list = (members || []).map((m) => String(m).trim()).filter(Boolean);
    if (list.length < 3 || list.length > LABELS.length) throw new Error(`A room requires 3 to ${LABELS.length} members`);
    if (!question) throw new Error("question is required for init");
    for (const sub of Object.keys(HEADINGS)) fs.mkdirSync(path.join(folder, sub), { recursive: true });
    const st = { question, members: list, labels: {}, done: [], convergence_warnings: [] };
    saveState(folder, st);
    return { ok: true, message: `Room initialized at ${folder}`, state: st };
  }
  const state = loadState(folder);
  if (action === "status") return { ok: true, state };
  if (action === "letter") {
    if (!member || !state.labels[member]) throw new Error("No letter assigned yet; run anonymize round1 first.");
    return { ok: true, member, letter: state.labels[member] };
  }
  if (action === "check") {
    if (!["round1", "round2", "round3", "decision"].includes(stage)) throw new Error("stage must be round1, round2, round3, or decision");
    const problems = [];
    if (stage === "decision") {
      for (const h of missingHeadings(path.join(folder, "decision.md"), DECISION_HEADINGS)) problems.push(`decision.md: ${h}`);
    } else {
      for (const m of state.members) {
        for (const h of missingHeadings(path.join(folder, stage, `${m}.md`), HEADINGS[stage])) problems.push(`${stage}/${m}.md: ${h}`);
      }
    }
    if (problems.length > 0) return { ok: false, stage, problems };
    if (stage === "round2") state.convergence_warnings = analyzeRound2Convergence(folder, state);
    if (!state.done.includes(stage)) state.done.push(stage);
    saveState(folder, state);
    return { ok: true, stage, convergence_warnings: state.convergence_warnings };
  }
  if (action === "anonymize") {
    if (!["round1", "round2", "round3"].includes(stage)) throw new Error("stage must be round1, round2, or round3");
    const problems = [];
    for (const m of state.members) {
      for (const h of missingHeadings(path.join(folder, stage, `${m}.md`), HEADINGS[stage])) problems.push(`${stage}/${m}.md: ${h}`);
    }
    if (problems.length > 0) return { ok: false, stage, problems };
    if (Object.keys(state.labels).length === 0) {
      const shuffled = [...state.members];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      shuffled.forEach((m, idx) => {
        state.labels[m] = LABELS[idx];
      });
      saveState(folder, state);
    }
    const entries = Object.entries(state.labels).sort((a, b) => a[1].localeCompare(b[1]));
    const parts = entries.map(([m, lbl]) => {
      const raw = fs.readFileSync(path.join(folder, stage, `${m}.md`), "utf8");
      const escaped = m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const cleaned = raw.replace(new RegExp(`\\b${escaped}\\b`, "g"), "this member");
      return `# Member ${lbl}\n\n${cleaned}`;
    });
    const outPath = path.join(folder, `${stage}-anon.md`);
    fs.writeFileSync(outPath, parts.join("\n\n---\n\n"), "utf8");
    return { ok: true, output_file: outPath, labels: state.labels };
  }
  throw new Error(`Unsupported action: ${action}`);
}

function contrastCheck(pairs = []) {
  if (!pairs.length) throw new Error("pairs array is required");
  const results = pairs.map(checkPair);
  return { ok: results.every((result) => result.pass_aa), results };
}

const TOOLS = [
  {
    name: "ui_ux_room_manage",
    description: "Manage UI/UX multi-agent debate rooms (init, check with anti-sycophancy detection, anonymize, status, letter).",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["init", "check", "anonymize", "status", "letter"] },
        folder: { type: "string" },
        question: { type: "string" },
        members: { type: "array", items: { type: "string" } },
        stage: { type: "string", enum: ["round1", "round2", "round3", "decision"] },
        member: { type: "string" },
      },
      required: ["action", "folder"],
    },
  },
  {
    name: "ui_ux_slop_lint",
    description: "Read UI files for template signs (R1-R4), physical direction CSS, tiny text and filler copy. Returns hits with file and line, counts and a score.",
    inputSchema: {
      type: "object",
      properties: { target_path: { type: "string" } },
      required: ["target_path"],
    },
  },
  {
    name: "ui_ux_contrast_check",
    description: "Compute WCAG 2.2 AA and AAA contrast ratios for text and background color pairs in hex, rgb() or oklch().",
    inputSchema: {
      type: "object",
      properties: {
        pairs: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              fg: { type: "string" },
              bg: { type: "string" },
              is_large_text: { type: "boolean" },
            },
            required: ["fg", "bg"],
          },
        },
      },
      required: ["pairs"],
    },
  },
  {
    name: "ui_ux_theme_lock_check",
    description: "Read every changed, staged and new file and list raw colors, fonts, gradients or blur added outside the token files.",
    inputSchema: {
      type: "object",
      properties: {
        repo_dir: { type: "string" },
        from: { type: "string", description: "commit to compare with, the last commit when empty" },
        extra_excludes: { type: "array", items: { type: "string" } },
      },
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function handleRequest(req) {
  const { id, method, params } = req;
  if (id === undefined || id === null) return;
  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "ui-ux-tools", version: "3.0.0" } },
      });
      return;
    }
    if (method === "ping") {
      send({ jsonrpc: "2.0", id, result: {} });
      return;
    }
    if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
      return;
    }
    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      let out;
      if (name === "ui_ux_room_manage") out = manageRoom(args);
      else if (name === "ui_ux_slop_lint") out = slopLint(args.target_path ?? ".");
      else if (name === "ui_ux_contrast_check") out = contrastCheck(args.pairs);
      else if (name === "ui_ux_theme_lock_check") out = themeLock(args.repo_dir, args.from, args.extra_excludes);
      else throw new Error(`Unknown tool: ${name}`);

      send({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }], isError: false },
      });
      return;
    }
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (err) {
    send({
      jsonrpc: "2.0",
      id,
      result: { content: [{ type: "text", text: JSON.stringify({ error: err.message }) }], isError: true },
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("Content-Length:")) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "that line is not JSON" } });
  }
});
