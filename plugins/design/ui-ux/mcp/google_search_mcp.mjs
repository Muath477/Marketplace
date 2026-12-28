#!/usr/bin/env node
import readline from "node:readline";

const DEFAULT_GALLERIES = [
  "land-book.com",
  "godly.website",
  "60fps.design",
  "mobbin.com",
  "awwwards.com",
  "refero.design",
  "fontsinuse.com",
];

function clampNum(val, fallback = 5) {
  const n = Number(val);
  if (Number.isNaN(n)) return fallback;
  return Math.max(1, Math.min(10, Math.round(n)));
}

async function runSerperSearch(query, num, gl, hl) {
  const res = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: {
      "X-API-KEY": process.env.SERPER_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ q: query, num, gl, hl }),
  });
  if (!res.ok) {
    throw new Error(`Serper API HTTP ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  return {
    provider: "serper-google-search",
    results: (data.organic || []).slice(0, num).map((item, idx) => ({
      rank: idx + 1,
      title: item.title || "",
      url: item.link || "",
      snippet: item.snippet || "",
      source_domain: (() => {
        try {
          return new URL(item.link).hostname;
        } catch {
          return "";
        }
      })(),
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
  if (!res.ok) {
    throw new Error(`Google CSE HTTP ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  return {
    provider: "google-custom-search",
    results: (data.items || []).slice(0, num).map((item, idx) => ({
      rank: idx + 1,
      title: item.title || "",
      url: item.link || "",
      snippet: item.snippet || "",
      source_domain: item.displayLink || "",
    })),
  };
}

async function executeGoogleQuery({ query, num = 5, gl = "sa", hl = "ar", site = "" }) {
  const cleanQuery = String(query || "").trim();
  if (!cleanQuery) throw new Error("query is required");
  const finalQuery = site ? `site:${String(site).trim()} ${cleanQuery}` : cleanQuery;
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
      setup_hint:
        "Configure either GOOGLE_API_KEY + GOOGLE_CSE_ID (Google Custom Search JSON API) or SERPER_API_KEY (Serper Google Search) in your environment or .env. Falling back cleanly to built-in WebSearch.",
      results: [],
    };
  }

  const out = hasCse
    ? await runGoogleCseSearch(finalQuery, count, gl, hl)
    : await runSerperSearch(finalQuery, count, gl, hl);

  return {
    ok: true,
    provider: out.provider,
    query: finalQuery,
    gl,
    hl,
    count: out.results.length,
    results: out.results,
  };
}

async function googleDesignInspiration({ category, pattern = "", galleries = DEFAULT_GALLERIES, num = 6 }) {
  if (!category) throw new Error("category is required");
  const list = Array.isArray(galleries) && galleries.length ? galleries : DEFAULT_GALLERIES;
  const siteFilter = list.map((g) => `site:${String(g).trim()}`).join(" OR ");
  const query = `(${siteFilter}) ${category} ${pattern}`.trim();
  return executeGoogleQuery({ query, num, gl: "us", hl: "en" });
}

async function googleCompetitorUiSearch({ product_type, region = "Saudi Arabia", language = "ar", num = 6 }) {
  if (!product_type) throw new Error("product_type is required");
  const query = `${product_type} ${region} pricing onboarding dashboard landing UI`.trim();
  const gl = /saudi|ksa|gulf|riyadh|السعودية/i.test(region) ? "sa" : "us";
  return executeGoogleQuery({ query, num, gl, hl: language || "ar" });
}

const TOOLS = [
  {
    name: "google_search",
    description:
      "Search Google via Google Custom Search JSON API (GOOGLE_API_KEY + GOOGLE_CSE_ID) or Serper (SERPER_API_KEY). Returns ranked URLs, titles, and snippets with graceful fallback hints when keys are unset.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        num: { type: "number", minimum: 1, maximum: 10 },
        gl: { type: "string" },
        hl: { type: "string" },
        site: { type: "string" },
      },
      required: ["query"],
    },
  },
  {
    name: "google_design_inspiration",
    description:
      "Search Google across curated UI/UX design galleries (land-book.com, godly.website, 60fps.design, mobbin.com, awwwards.com, refero.design, fontsinuse.com) for layout, motion, or Arabic typography patterns.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string" },
        pattern: { type: "string" },
        galleries: { type: "array", items: { type: "string" } },
        num: { type: "number", minimum: 1, maximum: 10 },
      },
      required: ["category"],
    },
  },
  {
    name: "google_competitor_ui_search",
    description:
      "Search Google for comparable products' live landing pages, pricing pages, and onboarding flows in Saudi Arabia/MENA or globally.",
    inputSchema: {
      type: "object",
      properties: {
        product_type: { type: "string" },
        region: { type: "string" },
        language: { type: "string" },
        num: { type: "number", minimum: 1, maximum: 10 },
      },
      required: ["product_type"],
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
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "google-search", version: "2.0.0" },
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
      if (name === "google_search") out = await executeGoogleQuery(args);
      else if (name === "google_design_inspiration") out = await googleDesignInspiration(args);
      else if (name === "google_competitor_ui_search") out = await googleCompetitorUiSearch(args);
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
      result: { content: [{ type: "text", text: JSON.stringify({ ok: false, error: err.message }) }], isError: true },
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
    // ignore malformed lines
  }
});
