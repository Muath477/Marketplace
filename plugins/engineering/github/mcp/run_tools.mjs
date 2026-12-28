#!/usr/bin/env node
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const PLUGIN_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MENU = JSON.parse(fs.readFileSync(new URL("./tools.json", import.meta.url), "utf8"));
const PYTHON = process.platform === "win32" ? "python" : "python3";
const LONGEST_REPLY = 40000;

function send(message) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
}

function describeTool(tool) {
  const properties = {};
  for (const input of tool.inputs) {
    properties[input.name] = { type: input.type ?? "string", description: input.about };
    if (input.type === "array") properties[input.name].items = { type: "string" };
    if (input.choices) properties[input.name].enum = input.choices;
  }
  const required = tool.inputs.filter((input) => input.required).map((input) => input.name);
  return { name: tool.name, description: tool.about, inputSchema: { type: "object", properties, required } };
}

function commandWords(tool, given) {
  const words = [];
  const flags = [];
  for (const input of tool.inputs.filter((one) => one.place !== "cwd")) {
    const value = given[input.name];
    if (value === undefined || value === "" || value === false) {
      if (input.required) throw new Error(`${input.name} is required`);
      continue;
    }
    if (input.choices && !input.choices.includes(value)) {
      throw new Error(`${input.name} must be one of: ${input.choices.join(", ")}`);
    }
    if (input.type === "boolean") flags.push(input.flag);
    else if (input.flag) flags.push(...[value].flat().map((one) => `${input.flag}=${one}`));
    else words.push(...[value].flat().map(String));
  }
  if (words.some((word) => word.startsWith("-"))) throw new Error("a value cannot start with a dash");
  return [...words, ...flags];
}

function runScript(tool, given) {
  const script = path.join(PLUGIN_ROOT, tool.script);
  const program = script.endsWith(".py") ? PYTHON : process.execPath;
  const words = [script, ...(tool.start ?? []), ...commandWords(tool, given)];
  const cwd = given.project_folder ? path.resolve(given.project_folder) : process.env.CLAUDE_PROJECT_DIR || process.cwd();
  return new Promise((resolve) => {
    const child = spawn(program, words, { cwd, env: { ...process.env, PYTHONUTF8: "1" } });
    let printed = "";
    child.stdout.on("data", (part) => (printed += part));
    child.stderr.on("data", (part) => (printed += part));
    child.on("error", (problem) => resolve({ code: 1, printed: `${program} did not start: ${problem.message}` }));
    child.on("close", (code) => resolve({ code, printed }));
  });
}

async function callTool({ name, arguments: given = {} }) {
  const tool = MENU.tools.find((one) => one.name === name);
  if (!tool) throw new Error(`unknown tool ${name}`);
  const { code, printed } = await runScript(tool, given);
  const text = printed.length > LONGEST_REPLY ? `${printed.slice(0, LONGEST_REPLY)}\n[cut]` : printed;
  return { content: [{ type: "text", text: text.trim() || "done, nothing printed" }], isError: code !== 0 };
}

async function answer({ id, method, params }) {
  if (id === undefined || id === null) return;
  if (method === "initialize") {
    const serverInfo = { name: MENU.server, version: MENU.version };
    const protocolVersion = params?.protocolVersion ?? "2025-06-18";
    return send({ id, result: { protocolVersion, capabilities: { tools: {} }, serverInfo } });
  }
  if (method === "ping") return send({ id, result: {} });
  if (method === "tools/list") return send({ id, result: { tools: MENU.tools.map(describeTool) } });
  if (method !== "tools/call") return send({ id, error: { code: -32601, message: `no method ${method}` } });
  try {
    send({ id, result: await callTool(params) });
  } catch (problem) {
    send({ id, result: { content: [{ type: "text", text: problem.message }], isError: true } });
  }
}

readline.createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return;
  try {
    answer(JSON.parse(line));
  } catch {
    send({ id: null, error: { code: -32700, message: "that line is not JSON" } });
  }
});
