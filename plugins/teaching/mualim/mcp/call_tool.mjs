#!/usr/bin/env node
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const PLUGIN_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [wantedTool, givenText = "{}"] = process.argv.slice(2);

function localServers() {
  const { mcpServers } = JSON.parse(fs.readFileSync(path.join(PLUGIN_ROOT, ".mcp.json"), "utf8"));
  return Object.values(mcpServers)
    .filter((server) => server.command === "node")
    .map((server) => server.args[0].replace("${CLAUDE_PLUGIN_ROOT}", PLUGIN_ROOT));
}

function openServer(file) {
  const child = spawn(process.execPath, [file], { stdio: ["pipe", "pipe", "inherit"] });
  const waiting = new Map();
  let lastId = 0;
  readline.createInterface({ input: child.stdout }).on("line", (line) => {
    const reply = JSON.parse(line);
    waiting.get(reply.id)?.(reply);
  });
  child.on("close", () => {
    for (const finish of waiting.values()) finish({ error: { message: "the tool server closed" } });
  });
  const request = (method, params = {}) =>
    new Promise((resolve) => {
      lastId += 1;
      waiting.set(lastId, resolve);
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: lastId, method, params }) + "\n");
    });
  return { request, close: () => child.kill() };
}

async function main() {
  const given = JSON.parse(givenText);
  for (const file of localServers()) {
    const server = openServer(file);
    await server.request("initialize");
    const { result: menu } = await server.request("tools/list");
    if (!wantedTool) {
      for (const tool of menu.tools) {
        console.log(`${tool.name}(${Object.keys(tool.inputSchema.properties).join(", ")})\n  ${tool.description}`);
      }
    }
    if (menu.tools.some((tool) => tool.name === wantedTool)) {
      const { result, error } = await server.request("tools/call", { name: wantedTool, arguments: given });
      server.close();
      console.log(result ? result.content.map((part) => part.text).join("\n") : error.message);
      process.exit(!result || result.isError ? 1 : 0);
    }
    server.close();
  }
  if (wantedTool) {
    console.error(`no tool named ${wantedTool}, run without a name to list them`);
    process.exit(1);
  }
}

main();
