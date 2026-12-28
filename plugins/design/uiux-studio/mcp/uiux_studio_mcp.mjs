#!/usr/bin/env node
import readline from "node:readline";

const SERVER = { name: "uiux-studio-tools", version: "1.1.0" };

const BRIEF_FIELDS = [
  { field: "product", words: ["product", "المنتج", "الفكرة"] },
  { field: "first_user", words: ["first user", "user", "المستخدم", "الجمهور"] },
  { field: "platform", words: ["platform", "screen size", "المنصة", "الجهاز"] },
  { field: "language", words: ["language", "direction", "اللغة", "الاتجاه"] },
  { field: "live_products", words: ["live product", "competitor", "منافس", "منتجات"] },
  { field: "alive_moment", words: ["alive", "moment", "اللحظة", "تفاعل"] },
  { field: "success_measure", words: ["success", "measure", "metric", "النجاح", "مقياس"] },
  { field: "hard_limits", words: ["limit", "constraint", "deadline", "stack", "حدود", "قيود"] },
  { field: "open_questions", words: ["open question", "question", "أسئلة", "سؤال"] },
];

const ARROWS = /\s*(?:->|=>|→|←|⟶|>)\s*/;
const ARABIC_LETTER = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN_LETTER = /[A-Za-z]/;

const TOOLS = [
  {
    name: "check_brief",
    description: "Check a design brief for the nine fields the expert brief needs, and say which are missing or empty and how many live product links it names.",
    inputSchema: { type: "object", properties: { brief: { type: "string", description: "The brief text, markdown or plain" } }, required: ["brief"] },
    run: checkBrief,
  },
  {
    name: "list_screens",
    description: "Turn flows written as arrows (one flow per line, e.g. 'Home -> Search -> Booking') into a screen inventory: each screen once, how many flows pass through it, and where flows start and end.",
    inputSchema: { type: "object", properties: { flows: { type: "string", description: "One flow per line, screens joined by ->, =>, →, ← or >" } }, required: ["flows"] },
    run: listScreens,
  },
  {
    name: "contrast_ratio",
    description: "WCAG contrast ratio of a text color on a background color, both in hex (#rgb or #rrggbb), with pass or fail for normal text, large text, UI parts and AAA.",
    inputSchema: { type: "object", properties: { text_color: { type: "string" }, background_color: { type: "string" } }, required: ["text_color", "background_color"] },
    run: contrastRatio,
  },
  {
    name: "text_direction_hint",
    description: "Read a piece of interface text and say its base direction from its first strong letter (rtl or ltr), whether Arabic and Latin are mixed, and which Latin runs should be wrapped in <bdi> inside Arabic text.",
    inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] },
    run: textDirectionHint,
  },
];

function splitLabel(line) {
  const colon = line.search(/[:：]/);
  if (colon === -1) return { label: line, value: "" };
  return { label: line.slice(0, colon), value: line.slice(colon + 1).replace(/[*_`]/g, "").trim() };
}

function findBriefField(lines, entry) {
  for (let index = 0; index < lines.length; index += 1) {
    const { label, value } = splitLabel(lines[index]);
    const named = entry.words.some((word) => label.toLowerCase().includes(word));
    if (!named) continue;
    const next = (lines[index + 1] || "").trim();
    const isHeading = label.trim().startsWith("#");
    if (value.length > 1) return "filled";
    if (isHeading && next && !next.startsWith("#")) return "filled";
    return "empty";
  }
  return "missing";
}

function checkBrief(input) {
  const lines = String(input.brief || "").split("\n").filter((line) => line.trim());
  const found = [];
  const empty = [];
  const missing = [];
  for (const entry of BRIEF_FIELDS) {
    const state = findBriefField(lines, entry);
    if (state === "filled") found.push(entry.field);
    else if (state === "empty") empty.push(entry.field);
    else missing.push(entry.field);
  }
  const links = (String(input.brief || "").match(/https?:\/\/[^\s)>\]]+/g) || []).length;
  const complete = missing.length === 0 && empty.length === 0 && links >= 2;
  return { complete, score: `${found.length}/${BRIEF_FIELDS.length}`, found, empty, missing, live_product_links: links, needs_two_links: links < 2 };
}

function addScreen(screens, name, place) {
  if (!screens.has(name)) screens.set(name, { name, flows: 0, starts: 0, ends: 0 });
  const screen = screens.get(name);
  screen.flows += 1;
  if (place === "start") screen.starts += 1;
  if (place === "end") screen.ends += 1;
}

function placeInFlow(index, length) {
  if (index === 0) return "start";
  if (index === length - 1) return "end";
  return "middle";
}

function splitFlow(line) {
  const cleaned = line.replace(/^\s*(?:[-*]|\d+[.)])\s+/, "");
  return cleaned.split(ARROWS).map((step) => step.trim()).filter(Boolean);
}

function listScreens(input) {
  const screens = new Map();
  let flowCount = 0;
  for (const line of String(input.flows || "").split("\n")) {
    const steps = splitFlow(line);
    if (steps.length < 2) continue;
    flowCount += 1;
    steps.forEach((step, index) => addScreen(screens, step, placeInFlow(index, steps.length)));
  }
  const list = [...screens.values()];
  const entryScreens = list.filter((screen) => screen.starts > 0).map((screen) => screen.name);
  const endOnly = list.filter((screen) => screen.ends === screen.flows).map((screen) => screen.name);
  return { flow_count: flowCount, screen_count: list.length, screens: list, entry_screens: entryScreens, end_only_screens: endOnly, note: "every end-only screen needs a next action or a way back" };
}

function hexToChannels(hex) {
  const clean = String(hex).trim().replace(/^#/, "");
  const full = clean.length === 3 ? clean.split("").map((part) => part + part).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error(`not a hex color: ${hex}`);
  return [0, 2, 4].map((start) => parseInt(full.slice(start, start + 2), 16) / 255);
}

function relativeLuminance(hex) {
  const linear = hexToChannels(hex).map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(input) {
  const text = relativeLuminance(input.text_color);
  const background = relativeLuminance(input.background_color);
  const ratio = (Math.max(text, background) + 0.05) / (Math.min(text, background) + 0.05);
  const rounded = Math.round(ratio * 100) / 100;
  return { ratio: rounded, normal_text_aa: rounded >= 4.5, large_text_aa: rounded >= 3, ui_parts_aa: rounded >= 3, normal_text_aaa: rounded >= 7 };
}

function firstStrongDirection(text) {
  for (const letter of text) {
    if (ARABIC_LETTER.test(letter)) return "rtl";
    if (LATIN_LETTER.test(letter)) return "ltr";
  }
  return "neutral";
}

function latinRunsInside(text) {
  const runs = text.match(/[A-Za-z0-9@#&+._\-/:]*[A-Za-z][A-Za-z0-9@#&+._\-/: ]*/g) || [];
  return [...new Set(runs.map((run) => run.trim()).filter(Boolean))];
}

function textDirectionHint(input) {
  const text = String(input.text || "");
  const arabic = [...text].filter((letter) => ARABIC_LETTER.test(letter)).length;
  const latin = [...text].filter((letter) => LATIN_LETTER.test(letter)).length;
  const base = firstStrongDirection(text);
  const runs = base === "rtl" ? latinRunsInside(text) : [];
  const advice = [];
  if (base === "rtl") advice.push('set dir="rtl" and lang="ar" on the element');
  if (runs.length) advice.push("wrap each Latin run in <bdi> so punctuation and numbers stay in place");
  if (base === "ltr" && arabic > 0) advice.push('text starts with a Latin letter inside Arabic UI, so set dir="rtl" explicitly instead of dir="auto"');
  return { base_direction: base, arabic_letters: arabic, latin_letters: latin, mixed: arabic > 0 && latin > 0, wrap_in_bdi: runs, advice };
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
