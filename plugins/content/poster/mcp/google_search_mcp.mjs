#!/usr/bin/env node
import readline from "node:readline";

const POSTER_GALLERIES = [
  "typographicposters.com",
  "behance.net",
  "dribbble.com",
  "pinterest.com",
  "fontsinuse.com",
  "awwwards.com",
];

function clampNum(val, fallback = 5) {
  const n = Number(val);
  if (Number.isNaN(n)) return fallback;
  return Math.max(1, Math.min(10, Math.round(n)));
}

async function runSerperSearch(query, num, gl, hl) {
  const res = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: { "X-API-KEY": process.env.SERPER_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ q: query, num, gl, hl }),
  });
  if (!res.ok) throw new Error(`Serper API HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return {
    provider: "serper-google-search",
    results: (data.organic || []).slice(0, num).map((item, idx) => ({
      rank: idx + 1,
      title: item.title || "",
      url: item.link || "",
      snippet: item.snippet || "",
    })),
  };
}

async function runGoogleCseSearch(query, num, gl, hl) {
  const params = new URLSearchParams({
    key: process.env.GOOGLE_API_KEY,
    cx: process.env.GOOGLE_CSE_ID,
    q: query,
    num: String(num),
    gl,
    hl,
  });
  const res = await fetch(`https://www.googleapis.com/customsearch/v1?${params.toString()}`);
  if (!res.ok) throw new Error(`Google CSE HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return {
    provider: "google-custom-search",
    results: (data.items || []).slice(0, num).map((item, idx) => ({
      rank: idx + 1,
      title: item.title || "",
      url: item.link || "",
      snippet: item.snippet || "",
    })),
  };
}

async function executeGoogleQuery({ query, num = 5, gl = "sa", hl = "ar", site = "" }) {
  const clean = String(query || "").trim();
  if (!clean) throw new Error("query is required");
  const finalQuery = site ? `site:${String(site).trim()} ${clean}` : clean;
  const count = clampNum(num, 5);
  const hasCse = Boolean(process.env.GOOGLE_API_KEY && process.env.GOOGLE_CSE_ID);
  const hasSerper = Boolean(process.env.SERPER_API_KEY);
  if (!hasCse && !hasSerper) {
    return {
      ok: false,
      fallback: "WebSearch",
      query: finalQuery,
      gl,
      hl,
      setup_hint: "Set GOOGLE_API_KEY + GOOGLE_CSE_ID or SERPER_API_KEY in the environment; falling back to WebSearch.",
      results: [],
    };
  }
  const out = hasCse
    ? await runGoogleCseSearch(finalQuery, count, gl, hl)
    : await runSerperSearch(finalQuery, count, gl, hl);
  return { ok: true, provider: out.provider, query: finalQuery, gl, hl, count: out.results.length, results: out.results };
}

async function googlePosterInspiration({ topic, style = "arabic editorial typography", galleries = POSTER_GALLERIES, num = 6 }) {
  if (!topic) throw new Error("topic is required");
  const list = Array.isArray(galleries) && galleries.length ? galleries : POSTER_GALLERIES;
  const siteFilter = list.map((g) => `site:${String(g).trim()}`).join(" OR ");
  return executeGoogleQuery({ query: `(${siteFilter}) ${topic} ${style} poster`.trim(), num, gl: "us", hl: "en" });
}

async function googleCompetitorCampaigns({ topic, region = "Saudi Arabia", language = "ar", num = 6 }) {
  if (!topic) throw new Error("topic is required");
  const gl = /saudi|ksa|gulf|riyadh|السعودية/i.test(region) ? "sa" : "us";
  return executeGoogleQuery({ query: `${topic} ${region} poster campaign announcement event flyer`.trim(), num, gl, hl: language || "ar" });
}

const TOOLS = [
  {
    name: "google_search",
    description: "Search Google via Google Custom Search API or Serper API with clean WebSearch fallback when keys are unset.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string" }, num: { type: "number" }, gl: { type: "string" }, hl: { type: "string" }, site: { type: "string" } },
      required: ["query"],
    },
  },
  {
    name: "google_poster_inspiration",
    description: "Search Google across typographic and editorial poster galleries for visual hierarchy and Arabic/bilingual layout patterns.",
    inputSchema: {
      type: "object",
      properties: { topic: { type: "string" }, style: { type: "string" }, galleries: { type: "array", items: { type: "string" } }, num: { type: "number" } },
      required: ["topic"],
    },
  },
  {
    name: "google_competitor_campaigns",
    description: "Search Google for competing event/product poster campaigns in Saudi Arabia/MENA or globally to spot visual cliches and differentiation gaps.",
    inputSchema: {
      type: "object",
      properties: { topic: { type: "string" }, region: { type: "string" }, language: { type: "string" }, num: { type: "number" } },
      required: ["topic"],
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

async function handleRequest(req) {
  const { id, method, params } = req;
  if (id === undefined || id === null) return;
  try {
    if (method === "initialize") {
      send({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "google-search", version: "2.0.0" } } });
      return;
    }
    if (method === "ping") { send({ jsonrpc: "2.0", id, result: {} }); return; }
    if (method === "tools/list") { send({ jsonrpc: "2.0", id, result: { tools: TOOLS } }); return; }
    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      let out;
      if (name === "google_search") out = await executeGoogleQuery(args);
      else if (name === "google_poster_inspiration") out = await googlePosterInspiration(args);
      else if (name === "google_competitor_campaigns") out = await googleCompetitorCampaigns(args);
      else throw new Error(`Unknown tool: ${name}`);
      send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }], isError: false } });
      return;
    }
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (err) {
    send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify({ ok: false, error: err.message }) }], isError: true } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("Content-Length:")) return;
  try { handleRequest(JSON.parse(trimmed)); } catch {}
});
