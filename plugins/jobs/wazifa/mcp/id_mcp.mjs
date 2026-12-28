#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const HEADINGS = {
  round1: ["## Position", "## Reasons", "## Risks"],
  round2: ["## Strongest rival", "## Attack", "## Changed my mind", "## Revised position"],
  round3: ["## Final position", "## Still disagree"],
};
const DECISION_HEADINGS = ["## Decision", "## Scores", "## Dissent", "## Needs the person"];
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

function loadState(folder) {
  const sp = path.join(folder, "state.json");
  if (!fs.existsSync(sp)) throw new Error(`No room at ${folder}; run action 'init' first.`);
  return JSON.parse(fs.readFileSync(sp, "utf8"));
}

function saveState(folder, state) {
  fs.writeFileSync(path.join(folder, "state.json"), JSON.stringify(state, null, 2), "utf8");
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
    if (!["round1", "round2", "round3", "decision"].includes(stage)) throw new Error("Invalid stage");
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
    if (!["round1", "round2", "round3"].includes(stage)) throw new Error("Invalid stage");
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
      shuffled.forEach((m, idx) => { state.labels[m] = LABELS[idx]; });
      saveState(folder, state);
    }
    const entries = Object.entries(state.labels).sort((a, b) => a[1].localeCompare(b[1]));
    const parts = entries.map(([m, lbl]) => {
      const raw = fs.readFileSync(path.join(folder, stage, `${m}.md`), "utf8");
      const escaped = m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return `# Member ${lbl}\n\n${raw.replace(new RegExp(`\\b${escaped}\\b`, "g"), "this member")}`;
    });
    const outPath = path.join(folder, `${stage}-anon.md`);
    fs.writeFileSync(outPath, parts.join("\n\n---\n\n"), "utf8");
    return { ok: true, output_file: outPath, labels: state.labels };
  }
  throw new Error(`Unsupported action: ${action}`);
}

function calculateScorecard({ idea_name = "Idea", pain, market, edge, feasibility, value }) {
  const axes = { pain, market, edge, feasibility, value };
  for (const [k, v] of Object.entries(axes)) {
    if (typeof v !== "number" || Number.isNaN(v) || v < 0 || v > 10) {
      throw new Error(`${k} must be a number between 0 and 10`);
    }
  }
  const total = Number((pain + market + edge + feasibility + value).toFixed(2));
  const sorted = Object.entries(axes).sort((a, b) => a[1] - b[1]);
  const weakest = sorted[0];
  let verdict = "drop";
  let arabic_verdict = "أوقف الفكرة أو بدّل المسار: الألم أو الميزة أو التوزيع أضعف من أن يبرر البناء الآن.";
  if (total >= 38 && weakest[1] >= 5) {
    verdict = "build";
    arabic_verdict = "ابنِ التجربة الأرخص (7 أيام) ثم انتقل للبناء التدريجي عبر project.";
  } else if (total >= 28) {
    verdict = "adjust";
    arabic_verdict = `عدّل الفكرة قبل البناء — ركّز أولاً على تقوية أضعف محور (${weakest[0]}: ${weakest[1]}/10).`;
  }
  return {
    idea_name,
    scores: axes,
    total_out_of_50: total,
    verdict,
    weakest_axis: { axis: weakest[0], score: weakest[1] },
    arabic_verdict,
  };
}

function scaffoldIdeaWorkspace({ folder, slug, title = "", overwrite = false }) {
  const dir = path.join(folder, slug);
  fs.mkdirSync(dir, { recursive: true });
  const templates = {
    "state.md": `# Idea State: ${title || slug}\n\n- Current Stage: 1 (think-together)\n- Approvals: pending\n- Open Gaps: none recorded yet\n`,
    "idea-card.md": `# Idea Card: ${title || slug}\n\n- Problem:\n- Target User:\n- Distribution Channel (How first 20 users find it):\n- Unfair Edge:\n- 7-Day Cheapest Experiment:\n- Open Assumptions:\n`,
    "sources.md": `# Market Sources Ledger: ${title || slug}\n\n| Angle | Competitor / Signal | Price / Model | Source URL | Verified |\n|---|---|---|---|---|\n`,
    "scorecard.md": `# Stress-Test Scorecard: ${title || slug}\n\n- Pain (/10):\n- Market (/10):\n- Edge (/10):\n- Feasibility (/10):\n- Value (/10):\n- Verdict: pending\n`,
  };
  const created = [];
  for (const [fname, content] of Object.entries(templates)) {
    const fp = path.join(dir, fname);
    if (overwrite || !fs.existsSync(fp)) {
      fs.writeFileSync(fp, content, "utf8");
      created.push(fp);
    }
  }
  return { ok: true, workspace_dir: dir, files_written: created };
}

const TOOLS = [
  {
    name: "id_room_manage",
    description: "Manage an id debate room (idea-council, idea-court, pivot-room, mvp-cut-room) with anti-sycophancy detection.",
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
    name: "id_scorecard_calculate",
    description: "Deterministically calculate the 50-point id scorecard (Pain, Market, Edge, Feasibility, Value) and return build/adjust/drop verdict.",
    inputSchema: {
      type: "object",
      properties: {
        idea_name: { type: "string" },
        pain: { type: "number" },
        market: { type: "number" },
        edge: { type: "number" },
        feasibility: { type: "number" },
        value: { type: "number" },
      },
      required: ["pain", "market", "edge", "feasibility", "value"],
    },
  },
  {
    name: "id_scaffold_workspace",
    description: "Scaffold clean ideas/<slug>/ tracking files (state.md, idea-card.md, sources.md, scorecard.md).",
    inputSchema: {
      type: "object",
      properties: {
        folder: { type: "string" },
        slug: { type: "string" },
        title: { type: "string" },
        overwrite: { type: "boolean" },
      },
      required: ["folder", "slug"],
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
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "id-tools", version: "1.3.0" },
        },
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
      if (name === "id_room_manage") out = manageRoom(args);
      else if (name === "id_scorecard_calculate") out = calculateScorecard(args);
      else if (name === "id_scaffold_workspace") out = scaffoldIdeaWorkspace(args);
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
    // ignore
  }
});
