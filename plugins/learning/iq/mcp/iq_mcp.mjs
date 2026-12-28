#!/usr/bin/env node
import readline from "node:readline";

const SERVER = { name: "iq-tools", version: "0.3.0" };
const STOP_WORDS = ["في", "من", "على", "عن", "الى", "او", "ان", "هو", "هي", "مع", "the", "a", "an", "of", "to", "in", "is", "are", "and", "or", "for", "on", "with"];
const TRACKING_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref", "fbclid", "gclid"];

const TOOLS = [
  {
    name: "format_source_list",
    description: "Number and merge a study page's sources: drops duplicate links, flags missing fields and bad dates, and returns sources.json rows plus the HTML list for the «المصادر» section.",
    inputSchema: {
      type: "object",
      properties: {
        sources: {
          type: "array",
          description: "Sources in the order they are first cited",
          items: { type: "object", properties: { title: { type: "string" }, url: { type: "string" }, read: { type: "string" }, what: { type: "string" } }, required: ["url"] },
        },
      },
      required: ["sources"],
    },
    run: formatSourceList,
  },
  {
    name: "find_duplicate_claims",
    description: "Find research claims that say the same thing in different words, so one stays and the others merge into it. Works on Arabic and English.",
    inputSchema: {
      type: "object",
      properties: {
        claims: { type: "array", items: { type: "string" }, description: "The claims, one per item" },
        threshold: { type: "number", description: "Word overlap from 0 to 1 that counts as the same claim, default 0.6" },
      },
      required: ["claims"],
    },
    run: findDuplicateClaims,
  },
  {
    name: "estimate_reading_level",
    description: "Estimate how hard an Arabic or English text is to read: sentence length, long words, and paragraphs over the four-sentence ceiling.",
    inputSchema: {
      type: "object",
      properties: {
        text: { type: "string", description: "The text to measure" },
        max_sentences_per_paragraph: { type: "number", description: "Paragraph ceiling, default 4" },
      },
      required: ["text"],
    },
    run: estimateReadingLevel,
  },
];

function cleanUrl(url) {
  const parsed = new URL(url.trim());
  for (const name of TRACKING_PARAMS) parsed.searchParams.delete(name);
  parsed.hash = "";
  const host = parsed.hostname.replace(/^www\./, "");
  const path = parsed.pathname.replace(/\/+$/, "");
  return `${host}${path}${parsed.search}`.toLowerCase();
}

function sourceProblems(source, number) {
  const problems = [];
  if (!source.title) problems.push(`source ${number}: no title`);
  if (!source.what) problems.push(`source ${number}: does not say what it supports`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(source.read || "")) problems.push(`source ${number}: read date is not YYYY-MM-DD`);
  return problems;
}

function escapeHtml(text) {
  return String(text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function sourceHtml(row) {
  return `<li id="src-${row.n}"><a href="${escapeHtml(row.url)}">${escapeHtml(row.title)}</a> <span class="src-what">ما يدعمه: ${escapeHtml(row.what)}</span> <span class="src-when">فُتح: ${escapeHtml(row.read)}</span></li>`;
}

function addSource(rows, merged, source) {
  const key = cleanUrl(source.url);
  const same = rows.find((row) => row.key === key);
  if (!same) {
    rows.push({ key, n: rows.length + 1, title: source.title || "", url: source.url.trim(), read: source.read || "", what: source.what || "" });
    return;
  }
  merged.push(source.url);
  if (source.what && !same.what.includes(source.what)) {
    same.what = [same.what, source.what].filter(Boolean).join("، ");
  }
}

function formatSourceList(input) {
  const rows = [];
  const merged = [];
  const problems = [];
  for (const source of input.sources || []) {
    if (/^https?:\/\//.test(source.url || "")) addSource(rows, merged, source);
    else problems.push(`skipped, not an http or https link: ${source.url || "(empty)"}`);
  }
  for (const row of rows) problems.push(...sourceProblems(row, row.n));
  const sourcesJson = rows.map(({ n, title, url, read, what }) => ({ n, title, url, read, what }));
  const html = `<ol class="src">\n${rows.map(sourceHtml).join("\n")}\n</ol>`;
  return { count: sourcesJson.length, merged_duplicates: merged, problems, sources_json: sourcesJson, html };
}

function normalizeWords(text) {
  const plain = String(text).toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ");
  const words = plain.split(/\s+/).map((word) => word.replace(/^ال(?=\p{L}{3})/u, ""));
  return new Set(words.filter((word) => word.length > 1 && !STOP_WORDS.includes(word)));
}

function overlap(first, second) {
  let shared = 0;
  for (const word of first) if (second.has(word)) shared += 1;
  const total = first.size + second.size - shared;
  return total === 0 ? 0 : shared / total;
}

function findDuplicateClaims(input) {
  const claims = input.claims || [];
  const threshold = Number(input.threshold || 0.6);
  const wordSets = claims.map(normalizeWords);
  const grouped = new Set();
  const groups = [];
  for (let first = 0; first < claims.length; first += 1) {
    if (grouped.has(first)) continue;
    const members = [{ number: first + 1, claim: claims[first], overlap: 1 }];
    for (let second = first + 1; second < claims.length; second += 1) {
      const score = overlap(wordSets[first], wordSets[second]);
      if (grouped.has(second) || score < threshold) continue;
      grouped.add(second);
      members.push({ number: second + 1, claim: claims[second], overlap: Math.round(score * 100) / 100 });
    }
    if (members.length > 1) groups.push({ keep: first + 1, members });
  }
  return { claims: claims.length, threshold, duplicate_groups: groups, unique_after_merge: claims.length - grouped.size };
}

function splitSentences(paragraph) {
  return paragraph.split(/[.!?؟]+/).map((sentence) => sentence.trim()).filter(Boolean);
}

function pickLevel(averageWords, longWordShare) {
  if (averageWords <= 14 && longWordShare < 0.1) return "easy";
  if (averageWords > 22 || longWordShare > 0.2) return "hard";
  return "medium";
}

function estimateReadingLevel(input) {
  const text = String(input.text || "");
  const ceiling = Number(input.max_sentences_per_paragraph || 4);
  const arabic = (text.match(/[\u0600-\u06FF]/g) || []).length >= (text.match(/[A-Za-z]/g) || []).length;
  const longWordSize = arabic ? 9 : 12;
  const paragraphs = text.split(/\n\s*\n/).map((one) => one.trim()).filter(Boolean);
  const sentences = paragraphs.flatMap(splitSentences);
  if (!sentences.length) throw new Error("the text has no sentences");
  const words = sentences.flatMap((sentence) => sentence.split(/\s+/).filter(Boolean));
  const averageWords = Math.round((words.length / sentences.length) * 10) / 10;
  const longWordShare = Math.round((words.filter((word) => word.length >= longWordSize).length / words.length) * 100) / 100;
  const longSentences = sentences.filter((sentence) => sentence.split(/\s+/).length > 25).map((sentence) => sentence.slice(0, 60));
  const longParagraphs = paragraphs.map((one, index) => ({ paragraph: index + 1, sentences: splitSentences(one).length })).filter((one) => one.sentences > ceiling);
  return { language: arabic ? "ar" : "en", paragraphs: paragraphs.length, sentences: sentences.length, words: words.length, average_words_per_sentence: averageWords, long_word_share: longWordShare, level: pickLevel(averageWords, longWordShare), long_sentences: longSentences, paragraphs_over_ceiling: longParagraphs };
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
