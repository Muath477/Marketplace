#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";

const SERVER_NAME = "qudurat-tools";
const toolsFolder = path.join(path.dirname(fileURLToPath(import.meta.url)), "tools");

async function loadTools() {
  const files = fs.readdirSync(toolsFolder).filter((file) => file.endsWith(".mjs")).sort();
  const tools = [];
  for (const file of files) {
    const loaded = await import(pathToFileURL(path.join(toolsFolder, file)).href);
    tools.push(loaded.default);
  }
  return tools;
}

function send(message) {
  process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
}

function answerCall(tools, id, params) {
  const tool = tools.find((one) => one.name === params?.name);
  if (!tool) return send({ id, error: { code: -32601, message: `Unknown tool: ${params?.name}` } });
  try {
    const result = tool.run(params.arguments || {});
    send({ id, result: { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] } });
  } catch (problem) {
    send({ id, result: { isError: true, content: [{ type: "text", text: `Error: ${problem.message}` }] } });
  }
}

function toolMenu(tools) {
  return tools.map(({ name, description, inputSchema }) => ({ name, description, inputSchema }));
}

const tools = await loadTools();
readline.createInterface({ input: process.stdin }).on("line", (line) => {
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    return;
  }
  if (!request || typeof request !== "object") return;
  const { id, method, params } = request;
  if (method === "initialize") {
    const serverInfo = { name: SERVER_NAME, version: "1.0.0" };
    return send({ id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo } });
  }
  if (method === "ping") return send({ id, result: {} });
  if (method === "tools/list") return send({ id, result: { tools: toolMenu(tools) } });
  if (method === "tools/call") return answerCall(tools, id, params);
  if (id !== undefined) send({ id, error: { code: -32601, message: `Method not found: ${method}` } });
});
