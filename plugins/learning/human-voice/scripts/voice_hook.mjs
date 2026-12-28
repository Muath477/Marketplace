#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

let raw = "";
try {
  raw = fs.readFileSync(0, "utf8");
} catch {
  raw = "";
}

let cwd = process.cwd();
if (raw && raw.trim()) {
  try {
    const payload = JSON.parse(raw);
    if (payload.cwd && typeof payload.cwd === "string") {
      cwd = payload.cwd;
    }
  } catch {}
}

const pluginRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const projectDnaPath = path.join(cwd, "voice-dna.json");
const globalDnaPath = path.join(pluginRoot, "voice-dna.json");
const dnaPath = fs.existsSync(projectDnaPath) ? projectDnaPath : globalDnaPath;
const profilePath = path.join(cwd, "voice-profile.json");

let ownerName = "The user";
if (dnaPath === projectDnaPath) {
  try {
    ownerName = JSON.parse(fs.readFileSync(dnaPath, "utf8")).author_name || ownerName;
  } catch {}
}

const lines = [
  `User writing preferences: ${ownerName} prefers conversational White Arabic that opens directly with the answer on line 1, uses active Arabic verbs, explains why through short real-world examples, varies sentence lengths naturally, and gives honest recommendations without flattery or filler.`,
];

if (fs.existsSync(dnaPath)) {
  try {
    const dna = JSON.parse(fs.readFileSync(dnaPath, "utf8"));
    const avg = dna.avg_sentence_words ?? "?";
    const std = dna.sentence_length_std ?? "?";
    const who = ownerName;
    const sourceTag = dnaPath === projectDnaPath ? "project" : "bundled";
    const d = dna.style_dials || { warm: "medium", enthusiastic: "low", headers_and_lists: "balanced", emojis: "none" };
    lines.push(
      `Active Voice DNA (${who}, ${sourceTag}): dialect=${dna.dialect || "auto"}, avgSentence=${avg}w, std=${std}, dials(warm=${d.warm}, enthusiastic=${d.enthusiastic}, headers_and_lists=${d.headers_and_lists}, emojis=${d.emojis}).`
    );
  } catch {}
} else if (fs.existsSync(profilePath)) {
  try {
    const prof = JSON.parse(fs.readFileSync(profilePath, "utf8"));
    const d = prof.style_dials || { warm: "medium", enthusiastic: "low", headers_and_lists: "balanced", emojis: "none" };
    lines.push(
      `Active Voice Profile: tone=${prof.tone || "chatgpt-human"}, dialect=${prof.dialect_hint || "white-arabic"}, dials(warm=${d.warm}, enthusiastic=${d.enthusiastic}, headers_and_lists=${d.headers_and_lists}, emojis=${d.emojis}).`
    );
  } catch {}
}

process.stdout.write(lines.join("\n") + "\n");
process.exit(0);
