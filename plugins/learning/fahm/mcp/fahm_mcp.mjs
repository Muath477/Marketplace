#!/usr/bin/env node
import readline from "node:readline";

const SERVER = { name: "fahm-tools", version: "1.1.0" };

const ARABIC_OPENERS = ["اشرح لي", "فهمني", "وش هو", "وش هي", "ما هو", "ما هي", "من هو", "ليش", "لماذا", "كيف", "متى", "مين", "وين", "أين", "ايش", "إيش", "وش", "اشرح", "عن", "ما", "يشتغل", "تشتغل", "يعمل", "تعمل", "يعني"];
const ENGLISH_OPENERS = ["tell me about", "explain", "what is", "what are", "why does", "why do", "why is", "why are", "how does", "how do", "how is", "who uses", "how", "why", "what", "who", "when", "where", "about"];
const ENGLISH_ENDINGS = ["work", "works", "happen", "happens", "mean", "means"];

const ASKED_WORDS = {
  what: ["وش", "ما هو", "ما هي", "ايش", "إيش", "يعني", "what"],
  why: ["ليش", "لماذا", "why"],
  how: ["كيف", "how"],
  who: ["مين", "من هو", "who"],
  limits: ["متى", "وين", "أين", "when", "where"],
};

const LADDER_KINDS = ["what", "why", "how", "who", "limits"];
const ROUTE_OF_KIND = { what: "eli12", why: "eli12", how: "iq", who: "iq", limits: "iq" };

const RUNG_TEXT = {
  ar: {
    what: (subject) => `وش المقصود بـ«${subject}» بجملة وحدة؟`,
    why: (subject) => `ليش «${subject}»؟ وش السبب أو المشكلة اللي وراه؟`,
    how: (subject) => `كيف يصير «${subject}» خطوة بخطوة؟`,
    who: (subject) => `مين يهمه «${subject}»، ووين نشوفه اليوم؟`,
    limits: (subject) => `وين يغلط الناس في فهم «${subject}»؟`,
  },
  en: {
    what: (subject) => `What does "${subject}" mean, in one sentence?`,
    why: (subject) => `Why "${subject}"? What cause or problem is behind it?`,
    how: (subject) => `How does "${subject}" happen or work, step by step?`,
    who: (subject) => `Who cares about "${subject}", and where do we see it today?`,
    limits: (subject) => `Where do people get "${subject}" wrong?`,
  },
};

const TOOLS = [
  {
    name: "build_question_ladder",
    description: "Split one vague question into a ladder of what, why, how, who and limits sub-questions, simplest first, each routed to eli12 or iq.",
    inputSchema: {
      type: "object",
      properties: {
        question: { type: "string", description: "The question or topic as the user wrote it" },
        max_rungs: { type: "number", description: "Most rungs to return, 2 to 5, default 5" },
      },
      required: ["question"],
    },
    run: buildQuestionLadder,
  },
  {
    name: "check_gist_length",
    description: "Check that a gist is three short lines, followed by at most a few short points.",
    inputSchema: {
      type: "object",
      properties: {
        gist: { type: "string", description: "The gist text: three lines, then optional points starting with - or a number" },
        max_words_per_line: { type: "number", description: "Most words in one line, default 25" },
        max_points: { type: "number", description: "Most points under the three lines, default 5" },
      },
      required: ["gist"],
    },
    run: checkGistLength,
  },
];

function detectLanguage(text) {
  const arabic = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const latin = (text.match(/[A-Za-z]/g) || []).length;
  return arabic >= latin ? "ar" : "en";
}

function stripOpeners(text, openers) {
  let subject = text;
  for (let pass = 0; pass < 3; pass += 1) {
    const opener = openers.find((word) => subject.toLowerCase().startsWith(word + " "));
    if (!opener) break;
    subject = subject.slice(opener.length).trim();
  }
  return subject;
}

function stripEnding(text) {
  const words = text.split(" ");
  const last = words[words.length - 1].toLowerCase();
  if (words.length > 1 && ENGLISH_ENDINGS.includes(last)) words.pop();
  return words.join(" ");
}

function findSubject(question, language) {
  const cleaned = question.replace(/[?؟!.]+/g, " ").replace(/\s+/g, " ").trim();
  if (language === "en") return stripEnding(stripOpeners(cleaned, ENGLISH_OPENERS));
  return stripOpeners(cleaned, ARABIC_OPENERS);
}

function findAskedKinds(question) {
  const padded = ` ${question.toLowerCase().replace(/[?؟!.،,]+/g, " ")} `;
  const asked = [];
  for (const kind of LADDER_KINDS) {
    const words = ASKED_WORDS[kind];
    if (words.some((word) => padded.includes(` ${word} `))) asked.push(kind);
  }
  return asked;
}

function pickKinds(asked, maxRungs) {
  const picked = [...asked];
  for (const kind of LADDER_KINDS) {
    if (picked.length >= maxRungs) break;
    if (!picked.includes(kind)) picked.push(kind);
  }
  return LADDER_KINDS.filter((kind) => picked.includes(kind));
}

function buildQuestionLadder(input) {
  const question = String(input.question || "").trim();
  if (!question) throw new Error("question is empty");
  const language = detectLanguage(question);
  const subject = findSubject(question, language);
  if (!subject) throw new Error("could not find a subject in the question");
  const maxRungs = Math.min(5, Math.max(2, Number(input.max_rungs || 5)));
  const asked = findAskedKinds(question);
  const kinds = pickKinds(asked, maxRungs);
  const rungs = kinds.map((kind, index) => ({
    step: index + 1,
    kind,
    question: RUNG_TEXT[language][kind](subject),
    route: ROUTE_OF_KIND[kind],
    asked: asked.includes(kind),
  }));
  return { language, subject, asked_kinds: asked, rungs };
}

function isPoint(line) {
  return /^([-*•]|\d+[.)])\s/.test(line);
}

function countWords(line) {
  return line.split(/\s+/).filter(Boolean).length;
}

function checkGistLength(input) {
  const maxWords = Number(input.max_words_per_line || 25);
  const maxPoints = Number(input.max_points || 5);
  const lines = String(input.gist || "").split("\n").map((line) => line.trim()).filter(Boolean);
  const firstPoint = lines.findIndex(isPoint);
  const gistLines = firstPoint === -1 ? lines : lines.slice(0, firstPoint);
  const points = lines.filter(isPoint);
  const problems = [];
  if (gistLines.length !== 3) problems.push(`the gist has ${gistLines.length} lines before the points, it needs 3`);
  for (const line of [...gistLines, ...points]) {
    const words = countWords(line);
    if (words > maxWords) problems.push(`${words} words, over ${maxWords}: ${line.slice(0, 50)}`);
  }
  if (points.length > maxPoints) problems.push(`${points.length} points, the most is ${maxPoints}`);
  const measured = gistLines.map((line) => ({ line, words: countWords(line) }));
  return { pass: problems.length === 0, gist_lines: measured, points: points.length, problems };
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
