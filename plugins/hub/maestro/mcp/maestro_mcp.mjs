#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const SERVER = { name: "maestro-tools", version: "1.0.0" };
const CATALOG = JSON.parse(fs.readFileSync(new URL("./catalog.json", import.meta.url), "utf8"));
const TEXT_FILES = [".md", ".txt", ".html", ".json", ".csv"];

const DELIVERABLES = {
  "research": { stage: 1, plugin: "research-flow", start: "/research-flow", about: "Market and source research with checked claims" },
  "idea-test": { stage: 1, plugin: "wazifa", start: "/wazifa:id", about: "Idea score out of 50 and the cheapest test" },
  "spec": { stage: 2, plugin: "product-management", start: "product-management write-spec", about: "Feature spec and roadmap" },
  "screens": { stage: 3, plugin: "ui-ux", start: "/ui-ux", about: "Interface screens and visual identity" },
  "landing-copy": { stage: 4, plugin: "marketing", start: "marketing draft-content", about: "Landing page copy" },
  "poster": { stage: 4, plugin: "poster", start: "/poster", about: "Launch poster" },
  "deck": { stage: 5, plugin: "presentation", start: "/presentation", about: "Pitch or demo deck" },
  "ad": { stage: 5, plugin: "ad-montage", start: "/ad-montage", about: "Short video ad script and storyboard" },
  "data-report": { stage: 5, plugin: "data", start: "data analyze", about: "Numbers and charts" },
  "finance-plan": { stage: 5, plugin: "finance", start: "finance financial-statements", about: "Costs, revenue and statements" },
  "contract": { stage: 5, plugin: "legal", start: "legal review-contract", about: "Terms or contract review" },
  "linkedin-post": { stage: 6, plugin: "wazifa", start: "/wazifa:post-writer", about: "LinkedIn launch post" },
  "cv-line": { stage: 6, plugin: "wazifa", start: "/wazifa", about: "Project line for the CV" },
  "defense": { stage: 6, plugin: "project-mentor", start: "/project-mentor", about: "Defense questions and answers" },
};

const TOOLS = [
  {
    name: "maestro_find_plugin",
    description: "Find the plugins in the muath-all marketplace that fit a request written in Arabic or English, with the start command and the install line.",
    inputSchema: {
      type: "object",
      properties: {
        request: { type: "string", description: "What the user wants, in their own words" },
        limit: { type: "number", description: "How many plugins to return, default 3" },
      },
      required: ["request"],
    },
    run: findPlugins,
  },
  {
    name: "maestro_plan_route",
    description: "Order a set of deliverables into stages and name the plugin, start command and handoff file for each.",
    inputSchema: {
      type: "object",
      properties: {
        goal: { type: "string", description: "The overall goal in one sentence" },
        deliverables: { type: "array", items: { type: "string", enum: Object.keys(DELIVERABLES) }, description: "Deliverables to produce" },
      },
      required: ["goal", "deliverables"],
    },
    run: planRoute,
  },
  {
    name: "maestro_brief",
    description: "Save or read the project brief (facts every deliverable must repeat exactly) in the output folder.",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["save", "read"], description: "save or read" },
        brief: { type: "object", description: "The brief to save: name, one_liner, audience, facts" },
      },
      required: ["action"],
    },
    run: handleBrief,
  },
  {
    name: "maestro_pack_check",
    description: "Check every text deliverable in the output folder repeats the brief facts exactly and uses no other link.",
    inputSchema: {
      type: "object",
      properties: {
        facts: { type: "object", description: "Facts to check, such as { \"link\": \"https://...\" }. Defaults to the saved brief facts" },
      },
    },
    run: checkPack,
  },
];

function wordsOf(text) {
  return text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 1);
}

function scorePlugin(plugin, requestWords) {
  const haystack = `${plugin.name} ${plugin.words_ar} ${plugin.words_en} ${plugin.about}`.toLowerCase();
  let score = 0;
  for (const word of requestWords) {
    if (word.length < 3) continue;
    if (haystack.includes(word)) score += 2;
    else if (haystack.includes(word.slice(0, 4))) score += 1;
  }
  return score;
}

function findPlugins(input) {
  const requestWords = wordsOf(input.request);
  const limit = Number(input.limit ?? 3);
  const ranked = CATALOG.plugins
    .map((plugin) => ({ plugin, score: scorePlugin(plugin, requestWords) }))
    .filter((row) => row.score > 0)
    .sort((first, second) => second.score - first.score)
    .slice(0, limit);
  const matches = ranked.map(({ plugin, score }) => ({
    name: plugin.name, field: plugin.field, score, about: plugin.about, start: plugin.start, install: plugin.install,
  }));
  return { request: input.request, marketplace: CATALOG.source, matches };
}

function planRoute(input) {
  const unknown = input.deliverables.filter((name) => !DELIVERABLES[name]);
  if (unknown.length) throw new Error(`unknown deliverables: ${unknown.join(", ")}`);
  const folder = outputFolder();
  const ordered = [...new Set(input.deliverables)].sort((first, second) => DELIVERABLES[first].stage - DELIVERABLES[second].stage);
  const steps = ordered.map((name, index) => ({
    step: index + 1, stage: DELIVERABLES[name].stage, deliverable: name, plugin: DELIVERABLES[name].plugin,
    start: DELIVERABLES[name].start, about: DELIVERABLES[name].about,
    handoff_file: `${folder}/${String(index + 1).padStart(2, "0")}-${name}.md`,
  }));
  return { goal: input.goal, brief_file: `${folder}/brief.json`, steps };
}

function projectRoot() {
  return process.env.CLAUDE_PROJECT_DIR || process.cwd();
}

function outputFolder() {
  const chosen = (process.env.MAESTRO_OUTPUT_FOLDER || "maestro-out").trim();
  if (path.isAbsolute(chosen) || chosen.split(/[\\/]/).includes("..")) throw new Error("output folder must stay inside the project");
  return chosen || "maestro-out";
}

function briefPath() {
  return path.join(projectRoot(), outputFolder(), "brief.json");
}

function saveBrief(brief) {
  if (!brief || !brief.name) throw new Error("brief.name is required");
  fs.mkdirSync(path.dirname(briefPath()), { recursive: true });
  fs.writeFileSync(briefPath(), JSON.stringify(brief, null, 2));
  const stateFolder = path.join(projectRoot(), ".maestro");
  fs.mkdirSync(stateFolder, { recursive: true });
  fs.writeFileSync(path.join(stateFolder, "state.json"), JSON.stringify({ output_folder: outputFolder() }, null, 2));
  return { saved: briefPath(), facts: Object.keys(brief.facts ?? {}) };
}

function readBrief() {
  if (!fs.existsSync(briefPath())) return { found: false, path: briefPath() };
  return { found: true, path: briefPath(), brief: JSON.parse(fs.readFileSync(briefPath(), "utf8")) };
}

function handleBrief(input) {
  if (input.action === "save") return saveBrief(input.brief);
  return readBrief();
}

function listDeliverables(folder) {
  if (!fs.existsSync(folder)) return [];
  return fs.readdirSync(folder)
    .filter((file) => TEXT_FILES.includes(path.extname(file)) && file !== "brief.json")
    .map((file) => path.join(folder, file));
}

function linksIn(text) {
  return text.match(/https?:\/\/[^\s)"'<>\]]+|github\.com\/[^\s)"'<>\]]+/g) ?? [];
}

function checkOneFile(file, facts) {
  const text = fs.readFileSync(file, "utf8");
  const missing = Object.entries(facts).filter(([, value]) => !text.includes(String(value))).map(([key]) => key);
  const factLinks = Object.values(facts).map(String).filter((value) => /https?:\/\/|github\.com\//.test(value));
  const strayLinks = linksIn(text).filter((link) => !factLinks.some((fact) => fact.includes(link) || link.includes(fact)));
  return { file: path.basename(file), missing_facts: missing, stray_links: [...new Set(strayLinks)] };
}

function checkPack(input) {
  const saved = readBrief();
  const facts = input.facts ?? saved.brief?.facts ?? {};
  if (!Object.keys(facts).length) throw new Error("no facts given and no saved brief with facts");
  const folder = path.dirname(briefPath());
  const files = listDeliverables(folder).map((file) => checkOneFile(file, facts));
  const problems = files.filter((row) => row.missing_facts.length || row.stray_links.length);
  return { folder, checked: files.length, passed: files.length > 0 && problems.length === 0, problems, files };
}

function send(message) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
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
  if (request.method === "tools/list") {
    return { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) };
  }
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
