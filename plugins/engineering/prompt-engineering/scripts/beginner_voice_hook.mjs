#!/usr/bin/env node
import fs from "node:fs";

const PROMPT_WORDS = /برومبت|برومنت|سيستم برومبت|system prompt|\bprompts?\b|few-shot/i;

function readMessage() {
  try {
    return JSON.parse(fs.readFileSync(0, "utf8")).prompt || "";
  } catch {
    return "";
  }
}

const explainLevel = process.argv[2] || "beginner";

if (explainLevel !== "expert" && PROMPT_WORDS.test(readMessage())) {
  console.log(
    "For prompt writing, the user is a beginner. Explain each technical term with one short everyday example, ask at most two easy questions with a recommended answer, and give the finished prompt in one block that is ready to copy.",
  );
}
