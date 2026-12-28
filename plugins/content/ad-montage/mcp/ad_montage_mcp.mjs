#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const HEADINGS = {
  round1: ["## Position", "## Reasons", "## Risks"],
  round2: ["## Strongest rival", "## Attack", "## Changed my mind", "## Revised position"],
  round3: ["## Final position", "## Still disagree"],
};
const DECISION_HEADINGS = ["## Decision", "## Scores", "## Dissent", "## Needs Muath"];
const LABELS = "ABCDEFGH";
const FLATTERY_PHRASES = [
  "great point",
  "well reasoned",
  "excellent point",
  "no major flaws",
  "nothing wrong",
  "i agree with",
  "fully agree",
];

function loadState(folder) {
  const sp = path.join(folder, "state.json");
  if (!fs.existsSync(sp)) throw new Error(`No room at ${folder}; run action 'init' first.`);
  return JSON.parse(fs.readFileSync(sp, "utf8"));
}

function saveState(folder, state) {
  fs.writeFileSync(path.join(folder, "state.json"), JSON.stringify(state, null, 2), "utf8");
}

function missingHeadings(filePath, headings) {
  if (!fs.existsSync(filePath)) return ["file missing"];
  const text = fs.readFileSync(filePath, "utf8");
  return headings.filter((h) => !text.includes(h));
}

function extractSection(text, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = text.match(new RegExp(`^${escaped}\\s*\\r?\\n([\\s\\S]*?)(?=^##\\s|$)`, "m"));
  return m ? m[1].trim() : "";
}

function analyzeRound2Convergence(folder, state) {
  const warnings = [];
  const changedTargets = [];
  for (const member of state.members) {
    const text = fs.readFileSync(path.join(folder, "round2", `${member}.md`), "utf8");
    const attack = extractSection(text, "## Attack");
    const changed = extractSection(text, "## Changed my mind");
    if (attack.length < 50) warnings.push(`${member}: Attack section too brief (${attack.length} chars)`);
    const lowerAttack = attack.toLowerCase();
    for (const phrase of FLATTERY_PHRASES) {
      if (lowerAttack.includes(phrase) && attack.length < 180) {
        warnings.push(`${member}: Possible sycophancy phrase '${phrase}' in Attack`);
        break;
      }
    }
    if (!changed.toLowerCase().includes("nothing")) {
      const m = changed.match(/\b(?:Member\s+)?([A-H])\b/);
      if (m) changedTargets.push(m[1]);
    }
  }
  const threshold = Math.max(2, Math.floor((state.members.length + 1) / 2));
  if (changedTargets.length >= threshold && new Set(changedTargets).size === 1) {
    warnings.push(`Premature consensus: ${changedTargets.length}/${state.members.length} members pivoted to Member ${changedTargets[0]}`);
  }
  return warnings;
}

function manageRoom({ action, folder, question, members, stage, member }) {
  if (!folder) throw new Error("folder is required");
  if (action === "init") {
    const list = (members || []).map((m) => String(m).trim()).filter(Boolean);
    if (list.length < 3 || list.length > LABELS.length) throw new Error(`A room requires 3 to ${LABELS.length} members`);
    if (!question) throw new Error("question is required for init");
    for (const sub of Object.keys(HEADINGS)) fs.mkdirSync(path.join(folder, sub), { recursive: true });
    const st = { question, members: list, labels: {}, done: [], convergence_warnings: [] };
    saveState(folder, st);
    return { ok: true, message: `Room initialized at ${folder}`, state: st };
  }
  const state = loadState(folder);
  if (action === "status") return { ok: true, state };
  if (action === "letter") {
    if (!member || !state.labels[member]) throw new Error("No letter assigned yet; run anonymize round1 first.");
    return { ok: true, member, letter: state.labels[member] };
  }
  if (action === "check") {
    if (!["round1", "round2", "round3", "decision"].includes(stage)) throw new Error("Invalid stage");
    const problems = [];
    if (stage === "decision") {
      for (const h of missingHeadings(path.join(folder, "decision.md"), DECISION_HEADINGS)) problems.push(`decision.md: ${h}`);
    } else {
      for (const m of state.members) {
        for (const h of missingHeadings(path.join(folder, stage, `${m}.md`), HEADINGS[stage])) problems.push(`${stage}/${m}.md: ${h}`);
      }
    }
    if (problems.length > 0) return { ok: false, stage, problems };
    if (stage === "round2") state.convergence_warnings = analyzeRound2Convergence(folder, state);
    if (!state.done.includes(stage)) state.done.push(stage);
    saveState(folder, state);
    return { ok: true, stage, convergence_warnings: state.convergence_warnings };
  }
  if (action === "anonymize") {
    if (!["round1", "round2", "round3"].includes(stage)) throw new Error("Invalid stage");
    const problems = [];
    for (const m of state.members) {
      for (const h of missingHeadings(path.join(folder, stage, `${m}.md`), HEADINGS[stage])) problems.push(`${stage}/${m}.md: ${h}`);
    }
    if (problems.length > 0) return { ok: false, stage, problems };
    if (Object.keys(state.labels).length === 0) {
      const shuffled = [...state.members];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      shuffled.forEach((m, idx) => { state.labels[m] = LABELS[idx]; });
      saveState(folder, state);
    }
    const entries = Object.entries(state.labels).sort((a, b) => a[1].localeCompare(b[1]));
    const parts = entries.map(([m, lbl]) => {
      const raw = fs.readFileSync(path.join(folder, stage, `${m}.md`), "utf8");
      const escaped = m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return `# Member ${lbl}\n\n${raw.replace(new RegExp(`\\b${escaped}\\b`, "g"), "this member")}`;
    });
    const outPath = path.join(folder, `${stage}-anon.md`);
    fs.writeFileSync(outPath, parts.join("\n\n---\n\n"), "utf8");
    return { ok: true, output_file: outPath, labels: state.labels };
  }
  throw new Error(`Unsupported action: ${action}`);
}

const ZONES = JSON.parse(fs.readFileSync(new URL("../studio/data/safe_zones.json", import.meta.url), "utf8"));

const WIDE_PLATFORMS = {
  "feed-4x5": { size: [1080, 1350], ratio: "4:5", zone: { top: 60, bottom: 80, left: 60, right: 60 } },
  "youtube-16x9": { size: [1920, 1080], ratio: "16:9", zone: { top: 60, bottom: 100, left: 80, right: 80 } },
};
const PLATFORMS = [...Object.keys(ZONES.platforms), ...Object.keys(WIDE_PLATFORMS)];

function platformSpec(platform, use) {
  const tall = ZONES.platforms[platform];
  if (tall) return { size: ZONES.frame, ratio: "9:16", zone: tall[use], column: tall.column, source: tall.source };
  const wide = WIDE_PLATFORMS[platform];
  if (!wide) throw new Error(`Unknown platform '${platform}'. Valid: ${PLATFORMS.join(", ")}`);
  return { ...wide, column: null, source: "working estimate" };
}

function columnProblem(spec, box) {
  if (!spec.column || box.y + box.height <= spec.column.from_y) return null;
  const right = box.x + box.width > spec.size[0] - spec.column.width;
  const left = box.x < spec.column.width;
  return right || left ? `below y=${spec.column.from_y} the button column covers ${spec.column.width}px on one side, and it mirrors for right-to-left ads` : null;
}

function boxProblems(safeBox, spec, box) {
  const problems = [];
  if (box.x < safeBox.x_min) problems.push(`left edge x=${box.x} < ${safeBox.x_min}`);
  if (box.y < safeBox.y_min) problems.push(`top edge y=${box.y} < ${safeBox.y_min}`);
  if (box.x + box.width > safeBox.x_max) problems.push(`right edge ${box.x + box.width} > ${safeBox.x_max}`);
  if (box.y + box.height > safeBox.y_max) problems.push(`bottom edge ${box.y + box.height} > ${safeBox.y_max}`);
  return problems;
}

function checkSafeZone({ platform, use = "paid", x, y, width, height }) {
  const spec = platformSpec(platform, use);
  const [frameWidth, frameHeight] = spec.size;
  const safeBox = {
    x_min: spec.zone.left,
    y_min: spec.zone.top,
    x_max: frameWidth - spec.zone.right,
    y_max: frameHeight - spec.zone.bottom,
  };
  let overlay = null;
  if ([x, y, width, height].every((value) => typeof value === "number")) {
    const box = { x, y, width, height };
    const violations = boxProblems(safeBox, spec, box);
    const warning = use === "paid" ? columnProblem(spec, box) : null;
    overlay = { ok: violations.length === 0, violations, warnings: warning ? [warning] : [] };
  }
  return {
    platform,
    use,
    resolution: `${frameWidth}x${frameHeight}`,
    ratio: spec.ratio,
    safe_box: safeBox,
    button_column: spec.column,
    overlay_check: overlay,
    checked_on: ZONES.checked,
    source: use === "paid" ? spec.source : "working estimate, no platform publishes numbers for normal posts",
    audio_target: "-14 LUFS integrated (+/-1), -1 dBTP true peak",
    export_target: "H.264 High, yuv420p, 30fps, AAC 48kHz stereo, MP4 +faststart",
  };
}

function scaffoldProject({ folder, slug, title = "", overwrite = false }) {
  const base = path.join(folder, slug);
  for (const sub of ["crew/task-cards", "crew/handoffs", "assets", "renders", "exports", "captions", "sound", "shots", "samples", "versions", "check"]) {
    fs.mkdirSync(path.join(base, sub), { recursive: true });
  }
  const files = {
    "brief.md": `# Ad Brief: ${title || slug}\n\n- Product / Offer:\n- Target Audience (KSA / MENA):\n- Placements: tiktok, reels, snapchat\n- Verified Claims Only:\n- Required CTA:\n`,
    "state.json": JSON.stringify({ project: slug, title: title || slug, stage: "brief", approved_gates: [] }, null, 2) + "\n",
  };
  const written = [];
  for (const [name, content] of Object.entries(files)) {
    const fp = path.join(base, name);
    if (overwrite || !fs.existsSync(fp)) {
      fs.writeFileSync(fp, content, "utf8");
      written.push(fp);
    }
  }
  return { ok: true, project_dir: base, files_written: written };
}

function medianOf(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function calculateConceptScorecard({ scores }) {
  const keys = ["hook_stop", "pain_proof", "ksa_cultural_fit", "production_feasibility", "cta_conversion"];
  const list = Array.isArray(scores) ? scores : [scores];
  if (!list.length) throw new Error("scores object or array is required");
  const criteria = {};
  const disagreements = [];
  let total = 0;

  for (const k of keys) {
    const vals = list.map((j) => Number(j[k] ?? 0));
    const med = Number(medianOf(vals).toFixed(2));
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const spread = Number((max - min).toFixed(2));
    criteria[k] = { median: med, min, max, spread, raw: vals };
    total += med;
    if (spread >= 4) disagreements.push({ criterion: k, spread, min, max, raw: vals });
  }

  const roundedTotal = Number(total.toFixed(2));
  const verdict = roundedTotal >= 38 ? "produce" : (roundedTotal >= 28 ? "adjust" : "drop");
  return { ok: true, criteria, total_out_of_50: roundedTotal, verdict, disagreements, has_disagreements: disagreements.length > 0 };
}

function wordCount(text) {
  return String(text || "").trim().split(/\s+/).filter(Boolean).length;
}

function checkScriptPacing({ hook_text = "", script_text = "", target_seconds = 15 }) {
  const hookWords = wordCount(hook_text);
  const scriptWords = wordCount(script_text);
  const wordsPerSec = 2.3;
  const estimatedSeconds = Number((scriptWords / wordsPerSec).toFixed(1));
  const target = Math.max(3, Number(target_seconds) || 15);
  const issues = [];
  if (hookWords > 8) issues.push(`hook_text=${hookWords} words (must fit <= 8 words for <2.5s scroll-stop)`);
  if (estimatedSeconds > target * 1.15) issues.push(`estimated ${estimatedSeconds}s exceeds ${target}s target`);

  const combined = `${hook_text} ${script_text}`;
  const clicheRe = /اكتشف قوة|ارتقِ ب|بكل سلاسة|ثورة في|تجربة لا مثيل لها|unlock the power|seamless|revolutionize|game-changer/i;
  if (clicheRe.test(combined)) issues.push("Contains banned AI ad-copy cliche");

  const pacingVerdict = issues.length > 0 ? "too_long" : (estimatedSeconds < target * 0.5 ? "tight" : "good");
  return { ok: issues.length === 0, hook_words: hookWords, script_words: scriptWords, estimated_seconds: estimatedSeconds, target_seconds: target, pacing_verdict: pacingVerdict, issues };
}

function captionLines(text) {
  return String(text || "").split("\n").map((line) => line.trim()).filter(Boolean);
}

function cueProblems(cue, number, maxLineChars) {
  const problems = [];
  const lines = captionLines(cue.text);
  if (lines.length === 0) problems.push(`cue ${number}: empty text`);
  if (lines.length > 2) problems.push(`cue ${number}: ${lines.length} lines, two at most`);
  for (const line of lines) {
    if (line.length > maxLineChars) problems.push(`cue ${number}: line of ${line.length} characters, ${maxLineChars} at most: ${line}`);
  }
  if (typeof cue.start === "number" && typeof cue.end === "number" && cue.end <= cue.start) problems.push(`cue ${number}: ends at ${cue.end}s before it starts at ${cue.start}s`);
  return problems;
}

function overlapProblems(captions) {
  const problems = [];
  for (let index = 1; index < captions.length; index += 1) {
    const before = captions[index - 1];
    const now = captions[index];
    if (typeof before.end === "number" && typeof now.start === "number" && now.start < before.end) {
      problems.push(`cue ${index + 1}: starts at ${now.start}s while cue ${index} runs until ${before.end}s`);
    }
  }
  return problems;
}

function numeralProblems(captions) {
  const all = captions.map((cue) => String(cue.text || "")).join(" ");
  const western = /[0-9]/.test(all);
  const arabicIndic = /[\u0660-\u0669]/.test(all);
  return western && arabicIndic ? ["numerals mix 0-9 and \u0660-\u0669; pick one style for the whole ad"] : [];
}

function checkCaptions({ captions = [], max_line_chars = 28 }) {
  if (!Array.isArray(captions) || captions.length === 0) throw new Error("captions must be a non-empty array of { text, start, end }");
  const maxLineChars = Number(max_line_chars) || 28;
  let issues = [];
  for (let index = 0; index < captions.length; index += 1) {
    issues = issues.concat(cueProblems(captions[index], index + 1, maxLineChars));
  }
  issues = issues.concat(overlapProblems(captions), numeralProblems(captions));
  return { ok: issues.length === 0, cues: captions.length, max_line_chars: maxLineChars, rule_source: "skills/ad-production/references/arabic-video.md", issues };
}

function normalizeHex(hex) {
  const clean = String(hex).trim().replace(/^#/, "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error(`Invalid hex color: ${hex}`);
  return `#${full.toUpperCase()}`;
}

function parseHex(hex) {
  const full = normalizeHex(hex).slice(1);
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

function hexToAssColor(hex) {
  const [r, g, b] = parseHex(hex).map((v) => v.toString(16).padStart(2, "0").toUpperCase());
  return `&H00${b}${g}${r}`;
}

function relLuminance([r, g, b]) {
  const lin = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrastRatioHex(c1, c2) {
  const l1 = relLuminance(parseHex(c1));
  const l2 = relLuminance(parseHex(c2));
  return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
}

function readableTextOn(bgHex) {
  return contrastRatioHex("#0F172A", bgHex) >= contrastRatioHex("#FFFFFF", bgHex) ? "#0F172A" : "#FFFFFF";
}

const SKIP_DIRS = new Set(["node_modules", ".git", "__pycache__", "dist", "build", ".next", ".venv", "venv"]);
const THEME_FILE_RE = /(tokens|theme|tailwind\.config|design-lock|theme-lock|package\.json)|\.(css|scss)$/i;

function collectThemeFiles(sourcePath) {
  if (!fs.existsSync(sourcePath)) throw new Error(`Source path not found: ${sourcePath}`);
  const stat = fs.statSync(sourcePath);
  if (stat.isFile()) return [sourcePath];
  const out = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) walk(p);
      } else if (THEME_FILE_RE.test(entry.name)) {
        out.push(p);
      }
    }
  }
  walk(sourcePath);
  return out;
}

function extractThemeTokens({ source_path }) {
  const files = collectThemeFiles(source_path);
  const cssVars = {};
  const hexCounts = new Map();
  const fonts = new Set();

  for (const fp of files) {
    const raw = fs.readFileSync(fp, "utf8");
    let m;
    const varRe = /(--[a-z0-9_-]+)\s*:\s*([^;\n}]+)/gi;
    while ((m = varRe.exec(raw)) !== null) cssVars[m[1]] = m[2].trim();
    const hexRe = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
    while ((m = hexRe.exec(raw)) !== null) {
      const norm = normalizeHex(m[0]);
      hexCounts.set(norm, (hexCounts.get(norm) || 0) + 1);
    }
    const fontRe = /font-family\s*:\s*([^;\n}]+)/gi;
    while ((m = fontRe.exec(raw)) !== null) {
      for (const f of m[1].split(",")) {
        const clean = f.trim().replace(/^['"]|['"]$/g, "");
        if (clean && !/^(sans-serif|serif|monospace|system-ui|inherit|var\()/i.test(clean)) fonts.add(clean);
      }
    }
  }

  const pickHexVar = (keys) => {
    for (const k of keys) {
      const val = cssVars[k];
      if (val && /^#[0-9a-f]{3,6}$/i.test(val)) return normalizeHex(val);
    }
    return null;
  };
  const topHexes = [...hexCounts.entries()].sort((a, b) => b[1] - a[1]).map(([hex, count]) => ({ hex, count }));
  const bg = pickHexVar(["--bg", "--background", "--bg-primary"]) || topHexes[0]?.hex || "#0B1020";
  const fg = pickHexVar(["--fg", "--foreground", "--text", "--ink"]) || readableTextOn(bg);
  const accent = pickHexVar(["--accent", "--primary", "--brand", "--cta"]) || topHexes.find((x) => x.hex !== bg && x.hex !== fg)?.hex || "#F59E0B";
  const polarity = relLuminance(parseHex(bg)) < 0.25 ? "dark" : "light";

  return {
    ok: true,
    scanned_files: files.length,
    polarity,
    candidate_theme: { background: bg, foreground: fg, accent, caption_bg: bg, caption_fg: fg },
    candidate_fonts: [...fonts],
    top_hexes: topHexes.slice(0, 12),
  };
}

function lockTheme({
  folder,
  mode = "idea-born",
  idea_core,
  visual_metaphor,
  energy = "sharp-punchy",
  background,
  foreground,
  accent,
  caption_bg = "",
  caption_fg = "",
  display_font = "IBM Plex Sans Arabic",
  body_font = "IBM Plex Sans Arabic",
  cuts_per_5s = 3,
  color_grade_mood = "clean natural contrast",
  sound_texture = "crisp Arabic VO + light percussive pulse",
  rationale = "",
}) {
  if (!folder) throw new Error("folder is required");
  if (!idea_core || !visual_metaphor) throw new Error("idea_core and visual_metaphor are required");

  const bg = normalizeHex(background);
  const fg = normalizeHex(foreground);
  const acc = normalizeHex(accent);
  const capBg = caption_bg ? normalizeHex(caption_bg) : bg;
  const capFg = caption_fg ? normalizeHex(caption_fg) : readableTextOn(capBg);

  const cardContrast = contrastRatioHex(fg, bg);
  const capContrast = contrastRatioHex(capFg, capBg);
  if (cardContrast < 4.5) throw new Error(`Card contrast failure: ${fg} on ${bg} is ${cardContrast}:1 (must be >= 4.5:1)`);
  if (capContrast < 4.5) throw new Error(`Caption contrast failure: ${capFg} on ${capBg} is ${capContrast}:1 (must be >= 4.5:1)`);

  fs.mkdirSync(folder, { recursive: true });
  const polarity = relLuminance(parseHex(bg)) < 0.25 ? "dark" : "light";
  const assTokens = {
    primary_colour: hexToAssColor(capFg),
    accent_colour: hexToAssColor(acc),
    back_colour: hexToAssColor(capBg),
  };

  const lockData = {
    version: "4.0.0",
    mode,
    idea_core: String(idea_core).trim(),
    visual_metaphor: String(visual_metaphor).trim(),
    energy: String(energy).trim(),
    polarity,
    palette: { background: bg, foreground: fg, accent: acc, on_accent: readableTextOn(acc), caption_bg: capBg, caption_fg: capFg },
    ass_colors: assTokens,
    fonts: { display: display_font, body: body_font },
    motion: { cuts_per_5s: Number(cuts_per_5s) || 3, color_grade_mood, sound_texture },
    contrast: { endcard_ratio: cardContrast, caption_ratio: capContrast },
    rationale: String(rationale || "").trim(),
  };

  const lockPath = path.join(folder, "theme-lock.json");
  fs.writeFileSync(lockPath, JSON.stringify(lockData, null, 2) + "\n", "utf8");

  const dirPath = path.join(folder, "visual-direction.md");
  fs.writeFileSync(
    dirPath,
    `# Visual & Motion Direction (${mode})\n\n## Idea Core & Visual Metaphor\n- **Core Idea:** ${lockData.idea_core}\n- **Visual Metaphor (Silent 3s Rule):** ${lockData.visual_metaphor}\n- **Energy & Polarity:** ${lockData.energy} (${polarity})\n\n## Locked Palette & Mobile Caption Tokens\n- End-card BG: \`${bg}\` | FG: \`${fg}\` (**${cardContrast}:1**)\n- Accent: \`${acc}\` (text on accent: \`${lockData.palette.on_accent}\`)\n- Caption pill BG: \`${capBg}\` | Text: \`${capFg}\` (**${capContrast}:1**)\n- ASS Subtitle Hex (\`&H00BBGGRR\`): primary \`${assTokens.primary_colour}\`, accent \`${assTokens.accent_colour}\`, back \`${assTokens.back_colour}\`\n\n## Motion Tempo, Grade & Sound Texture\n- Display font: \`${display_font}\` | Body/Captions: \`${body_font}\`\n- Target pacing: **${lockData.motion.cuts_per_5s} cuts / 5s**\n- Color grade: ${color_grade_mood}\n- Sound texture: ${sound_texture}\n\n## Idea-to-Scene Rationale\n${lockData.rationale || "Framing, caption colors, cut rhythm, and sound directly amplify the visual metaphor."}\n`,
    "utf8"
  );

  return { ok: true, theme_lock_path: lockPath, visual_direction_path: dirPath, lock: lockData };
}

function auditTheme({ project_dir, theme_lock_path = "", platform = "tiktok" }) {
  const lockPath = theme_lock_path || path.join(project_dir, "theme-lock.json");
  if (!fs.existsSync(lockPath)) {
    return { ok: false, blockers: [`Missing theme-lock.json at ${lockPath}`], warnings: [], checked_files: [] };
  }
  const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
  const blockers = [];
  const warnings = [];
  const checkedFiles = [lockPath];

  const allowedHexes = new Set([
    normalizeHex(lock.palette.background),
    normalizeHex(lock.palette.foreground),
    normalizeHex(lock.palette.accent),
    normalizeHex(lock.palette.on_accent),
    normalizeHex(lock.palette.caption_bg),
    normalizeHex(lock.palette.caption_fg),
    "#FFFFFF",
    "#000000",
  ]);

  if (contrastRatioHex(lock.palette.caption_fg, lock.palette.caption_bg) < 4.5) {
    blockers.push("Caption contrast is below 4.5:1");
  }
  if (contrastRatioHex(lock.palette.foreground, lock.palette.background) < 4.5) {
    blockers.push("End-card foreground contrast is below 4.5:1");
  }

  for (const rel of ["visual-direction.md", "storyboard.md", "theme-overlay.json"]) {
    const fp = path.join(project_dir, rel);
    if (!fs.existsSync(fp)) {
      if (rel === "visual-direction.md") warnings.push("visual-direction.md missing");
      continue;
    }
    checkedFiles.push(fp);
    const raw = fs.readFileSync(fp, "utf8");
    const hexRe = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
    let m;
    while ((m = hexRe.exec(raw)) !== null) {
      const n = normalizeHex(m[0]);
      if (!allowedHexes.has(n)) {
        warnings.push(`${rel} uses off-palette color ${n} outside theme-lock.json`);
      }
    }
  }

  const capDir = path.join(project_dir, "captions");
  if (fs.existsSync(capDir)) {
    for (const f of fs.readdirSync(capDir)) {
      if (!f.endsWith(".ass") && !f.endsWith(".json")) continue;
      const fp = path.join(capDir, f);
      checkedFiles.push(fp);
      const raw = fs.readFileSync(fp, "utf8");
      if (f.endsWith(".ass") && !raw.includes(lock.ass_colors.primary_colour) && !raw.includes(lock.ass_colors.accent_colour)) {
        warnings.push(`captions/${f} does not reference locked ASS colors (${lock.ass_colors.primary_colour})`);
      }
    }
  }

  const safe = checkSafeZone({ platform });
  return {
    ok: blockers.length === 0,
    blockers,
    warnings,
    checked_files: checkedFiles,
    locked_palette: lock.palette,
    platform_safe_box: safe.safe_box,
  };
}

const TOOLS = [
  {
    name: "montage_room_manage",
    description: "Manage an ad-montage debate room (montage-writers-room, montage-hook-lab, montage-cut-review-room, montage-premiere-panel).",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["init", "check", "anonymize", "status", "letter"] },
        folder: { type: "string" },
        question: { type: "string" },
        members: { type: "array", items: { type: "string" } },
        stage: { type: "string", enum: ["round1", "round2", "round3", "decision"] },
        member: { type: "string" },
      },
      required: ["action", "folder"],
    },
  },
  {
    name: "montage_safe_zone_check",
    description: "Verify platform resolution, dead UI zones (TikTok, Reels, Snapchat, Shorts), optional caption/CTA bounding box, and -14 LUFS export specs.",
    inputSchema: {
      type: "object",
      properties: {
        platform: { type: "string", enum: PLATFORMS },
        use: { type: "string", enum: ["paid", "organic"], description: "paid = published ad guidance (default), organic = estimate for normal posts" },
        x: { type: "number" },
        y: { type: "number" },
        width: { type: "number" },
        height: { type: "number" },
      },
      required: ["platform"],
    },
  },
  {
    name: "montage_project_scaffold",
    description: "Scaffold projects/{slug}/ directory layout for ad-montage crew task cards, handoffs, assets, renders, captions, and exports.",
    inputSchema: {
      type: "object",
      properties: {
        folder: { type: "string" },
        slug: { type: "string" },
        title: { type: "string" },
        overwrite: { type: "boolean" },
      },
      required: ["folder", "slug"],
    },
  },
  {
    name: "montage_concept_scorecard",
    description: "Calculate deterministic 50-point ad concept scorecard across hook_stop, pain_proof, ksa_cultural_fit, production_feasibility, and cta_conversion (median + spread >= 4 detection).",
    inputSchema: {
      type: "object",
      properties: {
        scores: {
          oneOf: [
            { type: "object" },
            { type: "array", items: { type: "object" } },
          ],
        },
      },
      required: ["scores"],
    },
  },
  {
    name: "montage_script_pacing_check",
    description: "Verify 3-second hook word budget (<=8 words), spoken Arabic pacing (~2.3 words/sec) against target_seconds, and flag banned AI cliches.",
    inputSchema: {
      type: "object",
      properties: {
        hook_text: { type: "string" },
        script_text: { type: "string" },
        target_seconds: { type: "number" },
      },
      required: ["script_text"],
    },
  },
  {
    name: "montage_caption_check",
    description: "Check caption cues before burn-in: two lines at most, about 28 characters per line, cues that end after they start and do not overlap, and one numeral style for the whole ad.",
    inputSchema: {
      type: "object",
      properties: {
        captions: {
          type: "array",
          items: {
            type: "object",
            properties: { text: { type: "string" }, start: { type: "number" }, end: { type: "number" } },
            required: ["text"],
          },
        },
        max_line_chars: { type: "number" },
      },
      required: ["captions"],
    },
  },
  {
    name: "montage_theme_extract",
    description: "Scan a product repo or stylesheet folder to extract brand colors, fonts, dark/light polarity, and caption token defaults.",
    inputSchema: {
      type: "object",
      properties: {
        source_path: { type: "string" },
      },
      required: ["source_path"],
    },
  },
  {
    name: "montage_theme_lock",
    description: "Lock brand-extracted or idea-born video ad theme (palette, ASS caption colors, font stack, cut tempo, color grade, sound texture) into theme-lock.json and visual-direction.md.",
    inputSchema: {
      type: "object",
      properties: {
        folder: { type: "string" },
        mode: { type: "string", enum: ["brand-lock", "idea-born"] },
        idea_core: { type: "string" },
        visual_metaphor: { type: "string" },
        energy: { type: "string" },
        background: { type: "string" },
        foreground: { type: "string" },
        accent: { type: "string" },
        caption_bg: { type: "string" },
        caption_fg: { type: "string" },
        display_font: { type: "string" },
        body_font: { type: "string" },
        cuts_per_5s: { type: "number" },
        color_grade_mood: { type: "string" },
        sound_texture: { type: "string" },
        rationale: { type: "string" },
      },
      required: ["folder", "idea_core", "visual_metaphor", "background", "foreground", "accent"],
    },
  },
  {
    name: "montage_theme_audit",
    description: "Audit theme-lock.json, visual-direction.md, storyboard.md, and ASS/overlay caption files for mobile contrast, off-palette drift, and platform safe zones.",
    inputSchema: {
      type: "object",
      properties: {
        project_dir: { type: "string" },
        theme_lock_path: { type: "string" },
        platform: { type: "string", enum: PLATFORMS },
      },
      required: ["project_dir"],
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function handleRequest(req) {
  const { id, method, params } = req;
  if (id === undefined || id === null) return;
  try {
    if (method === "initialize") {
      send({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "ad-montage-tools", version: "4.0.0" } } });
      return;
    }
    if (method === "ping") { send({ jsonrpc: "2.0", id, result: {} }); return; }
    if (method === "tools/list") { send({ jsonrpc: "2.0", id, result: { tools: TOOLS } }); return; }
    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      let out;
      if (name === "montage_room_manage") out = manageRoom(args);
      else if (name === "montage_safe_zone_check") out = checkSafeZone(args);
      else if (name === "montage_project_scaffold") out = scaffoldProject(args);
      else if (name === "montage_concept_scorecard") out = calculateConceptScorecard(args);
      else if (name === "montage_script_pacing_check") out = checkScriptPacing(args);
      else if (name === "montage_caption_check") out = checkCaptions(args);
      else if (name === "montage_theme_extract") out = extractThemeTokens(args);
      else if (name === "montage_theme_lock") out = lockTheme(args);
      else if (name === "montage_theme_audit") out = auditTheme(args);
      else throw new Error(`Unknown tool: ${name}`);
      send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }], isError: false } });
      return;
    }
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (err) {
    send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify({ error: err.message }) }], isError: true } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("Content-Length:")) return;
  try { handleRequest(JSON.parse(trimmed)); } catch {}
});
