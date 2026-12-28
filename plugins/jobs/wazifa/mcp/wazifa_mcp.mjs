#!/usr/bin/env node
import readline from "node:readline";

const SERVER = { name: "wazifa-tools", version: "1.0.0" };

const words = { type: "array", items: { type: "string" } };

const TOOLS = [
  {
    name: "wazifa_ats_match",
    description: "Check which must-have and nice-to-have words of a job post appear in a CV text, as an application system reads it. Returns coverage, the missing words and a pass flag.",
    inputSchema: {
      type: "object",
      properties: {
        cv_text: { type: "string", description: "The CV as plain text" },
        must_have: { ...words, description: "Required words, written as the post writes them" },
        nice_to_have: { ...words, description: "Preferred words, written as the post writes them" },
      },
      required: ["cv_text", "must_have"],
    },
    run: matchCvToPost,
  },
  {
    name: "wazifa_rank_jobs",
    description: "Rank tailored jobs by which to apply to first, from fit score, ATS coverage, gaps and blockers. A job with a blocker goes last as skip.",
    inputSchema: {
      type: "object",
      properties: {
        jobs: {
          type: "array",
          items: {
            type: "object",
            properties: {
              key: { type: "string" },
              fit_score: { type: "number" },
              ats_coverage: { type: "number" },
              gaps: words,
              blockers: words,
            },
            required: ["key", "fit_score"],
          },
        },
      },
      required: ["jobs"],
    },
    run: rankJobs,
  },
];

function normalizeText(value) {
  return String(value).toLowerCase().replace(/\s+/g, " ").trim();
}

function hasWord(cvText, word) {
  const wanted = normalizeText(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!wanted) return false;
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])${wanted}(?![\\p{L}\\p{N}])`, "u");
  return pattern.test(cvText);
}

function splitWords(cvText, list) {
  const found = [];
  const missing = [];
  for (const word of list || []) {
    if (hasWord(cvText, word)) found.push(word);
    else missing.push(word);
  }
  return { found, missing };
}

function percentOf(part, whole) {
  if (whole === 0) return 100;
  return Math.round((part / whole) * 100);
}

function matchCvToPost(input) {
  const cvText = normalizeText(input.cv_text || "");
  const must = splitWords(cvText, input.must_have);
  const nice = splitWords(cvText, input.nice_to_have);
  const mustCoverage = percentOf(must.found.length, must.found.length + must.missing.length);
  const niceCoverage = percentOf(nice.found.length, nice.found.length + nice.missing.length);
  const hasNice = nice.found.length + nice.missing.length > 0;
  const score = hasNice ? Math.round(mustCoverage * 0.8 + niceCoverage * 0.2) : mustCoverage;
  return {
    coverage: mustCoverage,
    score,
    passed: mustCoverage >= 80,
    must_found: must.found,
    must_missing: must.missing,
    nice_found: nice.found,
    nice_missing: nice.missing,
  };
}

function priorityOf(job) {
  const fit = Number(job.fit_score || 0);
  const ats = Number(job.ats_coverage ?? fit);
  const gapCount = (job.gaps || []).length;
  return Math.round(fit * 0.6 + ats * 0.4 - gapCount * 5);
}

function rankJobs(input) {
  const rows = [];
  for (const job of input.jobs || []) {
    const blocked = (job.blockers || []).length > 0;
    rows.push({ key: job.key, priority: blocked ? -1 : priorityOf(job), decision: blocked ? "skip" : "apply", blockers: job.blockers || [] });
  }
  rows.sort((first, second) => second.priority - first.priority || String(first.key).localeCompare(String(second.key)));
  for (let place = 0; place < rows.length; place++) rows[place].rank = place + 1;
  return { order: rows.map((row) => row.key), jobs: rows };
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
