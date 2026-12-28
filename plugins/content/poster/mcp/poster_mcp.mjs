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

function mixHex(firstHex, secondHex, weightFirst) {
  const a = parseHex(firstHex);
  const b = parseHex(secondHex);
  const out = a.map((v, i) => Math.round(v * weightFirst + b[i] * (1 - weightFirst)));
  return "#" + out.map((n) => n.toString(16).padStart(2, "0").toUpperCase()).join("");
}

function checkContrast({ fg_hex, bg_hex, font_size_pt = 16 }) {
  const ratio = contrastRatioHex(fg_hex, bg_hex);
  const aaNormal = ratio >= 4.5;
  const aaLarge = ratio >= 3.0;
  const arabicPrintSafe = ratio >= 5.5;
  const isLarge = font_size_pt >= 18;
  const verdict = (isLarge ? aaLarge : aaNormal) && arabicPrintSafe ? "pass" : (isLarge ? aaLarge : aaNormal) ? "warn_print_margin" : "fail";
  return {
    fg_hex,
    bg_hex,
    font_size_pt,
    contrast_ratio: ratio,
    passes_wcag_aa_normal: aaNormal,
    passes_wcag_aa_large: aaLarge,
    passes_arabic_cmyk_margin: arabicPrintSafe,
    verdict,
    advice:
      verdict === "pass"
        ? "Strong contrast for both screen and CMYK print Arabic strokes."
        : verdict === "warn_print_margin"
        ? "Passes digital WCAG AA, but raise contrast >= 5.5:1 for thin Arabic strokes in print."
        : "Contrast too low: darken foreground or lighten background before export.",
  };
}

const SIZE_SPECS = {
  A4: { kind: "print", width_mm: 210, height_mm: 297, bleed_mm: 3, safe_margin_mm: 10, px_300dpi: "2480x3508", min_body_pt: 14 },
  A3: { kind: "print", width_mm: 297, height_mm: 420, bleed_mm: 3, safe_margin_mm: 12, px_300dpi: "3508x4961", min_body_pt: 16 },
  A2: { kind: "print", width_mm: 420, height_mm: 594, bleed_mm: 3, safe_margin_mm: 15, px_300dpi: "4961x7016", min_body_pt: 18 },
  A1: { kind: "print", width_mm: 594, height_mm: 841, bleed_mm: 5, safe_margin_mm: 20, px_300dpi: "7016x9933", min_body_pt: 22 },
  "instagram-4x5": { kind: "social", width_px: 1080, height_px: 1350, bleed_px: 0, safe_margin_px: 64, min_body_pt: 18 },
  "story-9x16": { kind: "social", width_px: 1080, height_px: 1920, bleed_px: 0, safe_margin_px: 96, bottom_dead_px: 300, min_body_pt: 20 },
  "square-1x1": { kind: "social", width_px: 1080, height_px: 1080, bleed_px: 0, safe_margin_px: 64, min_body_pt: 18 },
  "linkedin-16x9": { kind: "social", width_px: 1920, height_px: 1080, bleed_px: 0, safe_margin_px: 80, min_body_pt: 18 },
};

function getSizeSpec({ preset }) {
  const spec = SIZE_SPECS[preset];
  if (!spec) throw new Error(`Unknown preset '${preset}'. Valid: ${Object.keys(SIZE_SPECS).join(", ")}`);
  return { preset, ...spec };
}

function medianOf(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function calculateConceptScorecard({ scores }) {
  const keys = ["stop_power", "offer_clarity", "visual_edge", "audience_fit", "action_conversion"];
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
  const verdict = roundedTotal >= 38 ? "build" : (roundedTotal >= 28 ? "adjust" : "drop");
  return { ok: true, criteria, total_out_of_50: roundedTotal, verdict, disagreements, has_disagreements: disagreements.length > 0 };
}

function countWords(text) {
  return String(text || "").trim().split(/\s+/).filter(Boolean).length;
}

function checkWordBudget({ headline = "", subhead = "", details = "", cta = "" }) {
  const counts = {
    headline: countWords(headline),
    subhead: countWords(subhead),
    details: countWords(details),
    cta: countWords(cta),
  };
  const total = counts.headline + counts.subhead + counts.details + counts.cta;
  const issues = [];
  if (counts.headline < 2 || counts.headline > 7) issues.push(`headline=${counts.headline} words (target 3-7)`);
  if (counts.subhead > 14) issues.push(`subhead=${counts.subhead} words (max 14)`);
  if (counts.details > 35) issues.push(`details=${counts.details} words (max 35)`);
  if (counts.cta < 1 || counts.cta > 6) issues.push(`cta=${counts.cta} words (target 1-6)`);
  if (total > 65) issues.push(`total=${total} words (max 65)`);

  const combined = `${headline} ${subhead} ${details} ${cta}`;
  const fillerRe = /اكتشف قوة|ارتقِ ب|بكل سلاسة|ثورة في|تجربة لا مثيل لها|unlock the power|seamless|revolutionize|world-class/i;
  if (fillerRe.test(combined)) issues.push("Contains banned AI marketing filler phrase");

  return { ok: issues.length === 0, counts, total_words: total, issues };
}

const SKIP_DIRS = new Set(["node_modules", ".git", "__pycache__", "dist", "build", ".next", ".venv", "venv"]);
const THEME_FILE_RE = /(tokens|theme|tailwind\.config|design-lock|theme-lock|poster\.json|package\.json)|\.(css|scss)$/i;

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
    while ((m = varRe.exec(raw)) !== null) {
      cssVars[m[1]] = m[2].trim();
    }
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
    if (fp.endsWith(".json")) {
      try {
        const j = JSON.parse(raw);
        if (j.theme?.background) cssVars["--bg"] = j.theme.background;
        if (j.theme?.foreground) cssVars["--fg"] = j.theme.foreground;
        if (j.theme?.accent) cssVars["--accent"] = j.theme.accent;
        if (j.fonts?.display) fonts.add(j.fonts.display);
        if (j.fonts?.body) fonts.add(j.fonts.body);
      } catch {}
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
  const bg = pickHexVar(["--bg", "--background", "--bg-primary"]) || topHexes[0]?.hex || "#0F172A";
  const fg = pickHexVar(["--fg", "--foreground", "--text", "--ink"]) || readableTextOn(bg);
  const accent = pickHexVar(["--accent", "--primary", "--brand", "--cta"]) || topHexes.find((x) => x.hex !== bg && x.hex !== fg)?.hex || "#F59E0B";
  const surface = pickHexVar(["--surface", "--card"]) || mixHex(fg, bg, 0.08);
  const polarity = relLuminance(parseHex(bg)) < 0.25 ? "dark" : "light";

  return {
    ok: true,
    scanned_files: files.length,
    polarity,
    candidate_theme: { background: bg, foreground: fg, accent, surface },
    candidate_fonts: [...fonts],
    top_hexes: topHexes.slice(0, 12),
    css_vars_sample: Object.fromEntries(Object.entries(cssVars).slice(0, 20)),
  };
}

function lockTheme({
  folder,
  mode = "idea-born",
  idea_core,
  visual_metaphor,
  mood = "",
  background,
  foreground,
  accent,
  surface = "",
  display_font = "Noto Kufi Arabic",
  body_font = "IBM Plex Sans Arabic",
  layout = "split",
  pattern = "none",
  radius_mm = 1.2,
  rationale = "",
}) {
  if (!folder) throw new Error("folder is required");
  if (!idea_core || !visual_metaphor) throw new Error("idea_core and visual_metaphor are required");

  const bg = normalizeHex(background);
  const fg = normalizeHex(foreground);
  const acc = normalizeHex(accent);
  const surf = surface ? normalizeHex(surface) : mixHex(fg, bg, 0.08);
  const fgRatio = contrastRatioHex(fg, bg);
  const onAccent = readableTextOn(acc);
  const accRatio = contrastRatioHex(onAccent, acc);

  if (fgRatio < 4.5) {
    throw new Error(`Contrast failure: foreground ${fg} on background ${bg} is ${fgRatio}:1 (must be >= 4.5:1)`);
  }

  fs.mkdirSync(folder, { recursive: true });
  const polarity = relLuminance(parseHex(bg)) < 0.25 ? "dark" : "light";
  const lockData = {
    version: "4.0.0",
    mode,
    idea_core: String(idea_core).trim(),
    visual_metaphor: String(visual_metaphor).trim(),
    mood: String(mood || "").trim(),
    polarity,
    theme: { background: bg, foreground: fg, accent: acc, surface: surf, on_accent: onAccent, radius_mm: Number(radius_mm) || 1.2 },
    fonts: { display: display_font, body: body_font },
    layout,
    pattern,
    contrast: { fg_on_bg: fgRatio, on_accent: accRatio, passes_arabic_print: fgRatio >= 5.5 },
    rationale: String(rationale || "").trim(),
  };

  const lockPath = path.join(folder, "theme-lock.json");
  fs.writeFileSync(lockPath, JSON.stringify(lockData, null, 2) + "\n", "utf8");

  const briefPath = path.join(folder, "theme-brief.md");
  fs.writeFileSync(
    briefPath,
    `# Theme Brief (${mode})\n\n## Idea Core & Visual Metaphor\n- **Core Idea:** ${lockData.idea_core}\n- **Visual Metaphor:** ${lockData.visual_metaphor}\n- **Mood / Polarity:** ${lockData.mood || polarity} (${polarity})\n\n## Locked Palette & Print Contrast\n- Background: \`${bg}\`\n- Surface: \`${surf}\`\n- Foreground: \`${fg}\` (contrast **${fgRatio}:1**, print safe: ${fgRatio >= 5.5})\n- Accent: \`${acc}\` (text on accent: \`${onAccent}\`, **${accRatio}:1**)\n\n## Typography, Layout & Pattern\n- Display font: \`${display_font}\`\n- Body font: \`${body_font}\`\n- Layout: \`${layout}\` | Pattern: \`${pattern}\` | Radius: \`${lockData.theme.radius_mm}\`\n\n## Idea-to-Theme Rationale\n${lockData.rationale || "Colors, font contrast, and layout geometry explicitly reinforce the central metaphor."}\n`,
    "utf8"
  );

  return {
    ok: true,
    theme_lock_path: lockPath,
    theme_brief_path: briefPath,
    poster_json_snippet: {
      layout,
      pattern,
      theme: { background: bg, foreground: fg, accent: acc, surface: surf },
      fonts: { display: display_font, body: body_font },
    },
    contrast: lockData.contrast,
  };
}

function auditTheme({ poster_dir, theme_lock_path = "" }) {
  const lockPath = theme_lock_path || path.join(poster_dir, "theme-lock.json");
  if (!fs.existsSync(lockPath)) {
    return { ok: false, blockers: [`Missing theme-lock.json at ${lockPath}`], warnings: [] };
  }
  const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
  const blockers = [];
  const warnings = [];
  const allowedHexes = new Set([
    normalizeHex(lock.theme.background),
    normalizeHex(lock.theme.foreground),
    normalizeHex(lock.theme.accent),
    normalizeHex(lock.theme.surface || mixHex(lock.theme.foreground, lock.theme.background, 0.08)),
    normalizeHex(lock.theme.on_accent || readableTextOn(lock.theme.accent)),
    mixHex(lock.theme.foreground, lock.theme.background, 0.78),
    mixHex(lock.theme.foreground, lock.theme.background, 0.08),
    "#FFFFFF",
    "#000000",
  ]);

  const specPath = path.join(poster_dir, "poster.json");
  if (!fs.existsSync(specPath)) {
    blockers.push(`Missing poster.json in ${poster_dir}`);
  } else {
    const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
    const st = spec.theme || {};
    if (st.background && normalizeHex(st.background) !== normalizeHex(lock.theme.background)) {
      blockers.push(`poster.json theme.background (${st.background}) drifts from lock (${lock.theme.background})`);
    }
    if (st.foreground && normalizeHex(st.foreground) !== normalizeHex(lock.theme.foreground)) {
      blockers.push(`poster.json theme.foreground (${st.foreground}) drifts from lock (${lock.theme.foreground})`);
    }
    if (st.accent && normalizeHex(st.accent) !== normalizeHex(lock.theme.accent)) {
      blockers.push(`poster.json theme.accent (${st.accent}) drifts from lock (${lock.theme.accent})`);
    }
    const sf = spec.fonts || {};
    if (sf.display && sf.display !== lock.fonts.display) warnings.push(`Display font '${sf.display}' differs from lock '${lock.fonts.display}'`);
    if (sf.body && sf.body !== lock.fonts.body) warnings.push(`Body font '${sf.body}' differs from lock '${lock.fonts.body}'`);
    if (spec.layout && spec.layout !== lock.layout) warnings.push(`Layout '${spec.layout}' differs from lock '${lock.layout}'`);
  }

  const detectedHexes = new Set();
  for (const name of ["custom.css", "poster.html"]) {
    const fp = path.join(poster_dir, name);
    if (!fs.existsSync(fp)) continue;
    const raw = fs.readFileSync(fp, "utf8");
    const hexRe = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g;
    let m;
    while ((m = hexRe.exec(raw)) !== null) {
      const n = normalizeHex(m[0]);
      detectedHexes.add(n);
      if (name === "custom.css" && !allowedHexes.has(n)) {
        warnings.push(`custom.css introduces off-palette color ${n} outside theme-lock.json`);
      }
    }
  }

  const fgRatio = contrastRatioHex(lock.theme.foreground, lock.theme.background);
  if (fgRatio < 4.5) blockers.push(`Locked contrast ${fgRatio}:1 is below 4.5:1`);
  else if (fgRatio < 5.5) warnings.push(`Locked contrast ${fgRatio}:1 is under 5.5:1 Arabic print margin`);

  return {
    ok: blockers.length === 0,
    blockers,
    warnings,
    locked_theme: lock.theme,
    detected_hexes: [...detectedHexes],
  };
}

const TOOLS = [
  {
    name: "poster_room_manage",
    description: "Manage a poster plugin debate room (poster-design-room, poster-hook-room, poster-launch-panel) with anti-sycophancy detection.",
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
    name: "poster_contrast_check",
    description: "Calculate WCAG 2.2 luminance contrast ratio plus Arabic CMYK print-stroke headroom (>= 5.5:1) for foreground/background hex colors.",
    inputSchema: {
      type: "object",
      properties: {
        fg_hex: { type: "string" },
        bg_hex: { type: "string" },
        font_size_pt: { type: "number" },
      },
      required: ["fg_hex", "bg_hex"],
    },
  },
  {
    name: "poster_size_spec",
    description: "Return exact print or social poster dimensions, bleed, safe margins, 300 DPI pixel targets, and minimum viewing-distance font size.",
    inputSchema: {
      type: "object",
      properties: {
        preset: { type: "string", enum: Object.keys(SIZE_SPECS) },
      },
      required: ["preset"],
    },
  },
  {
    name: "poster_concept_scorecard",
    description: "Calculate deterministic 50-point poster concept scorecard across stop_power, offer_clarity, visual_edge, audience_fit, and action_conversion (with median & spread >= 4 disagreement check).",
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
    name: "poster_word_budget_check",
    description: "Verify poster copy word budgets (headline 3-7, subhead <=14, details <=35, cta <=6, total <=65 words) and flag banned Arabic/English AI filler.",
    inputSchema: {
      type: "object",
      properties: {
        headline: { type: "string" },
        subhead: { type: "string" },
        details: { type: "string" },
        cta: { type: "string" },
      },
    },
  },
  {
    name: "poster_theme_extract",
    description: "Scan a product repo or stylesheet folder to extract CSS variables, hex colors, fonts, and dark/light polarity into a candidate theme.",
    inputSchema: {
      type: "object",
      properties: {
        source_path: { type: "string" },
      },
      required: ["source_path"],
    },
  },
  {
    name: "poster_theme_lock",
    description: "Lock an idea-born or brand-extracted theme (palette, typography, layout, pattern, contrast) into theme-lock.json and theme-brief.md.",
    inputSchema: {
      type: "object",
      properties: {
        folder: { type: "string" },
        mode: { type: "string", enum: ["brand-lock", "idea-born"] },
        idea_core: { type: "string" },
        visual_metaphor: { type: "string" },
        mood: { type: "string" },
        background: { type: "string" },
        foreground: { type: "string" },
        accent: { type: "string" },
        surface: { type: "string" },
        display_font: { type: "string" },
        body_font: { type: "string" },
        layout: { type: "string", enum: ["bold", "editorial", "event", "split", "spotlight", "type", "index", "micro"] },
        pattern: { type: "string", enum: ["grid", "dots", "rays", "diagonal", "frame", "grain", "none"] },
        radius_mm: { type: "number" },
        rationale: { type: "string" },
      },
      required: ["folder", "idea_core", "visual_metaphor", "background", "foreground", "accent"],
    },
  },
  {
    name: "poster_theme_audit",
    description: "Audit poster.json, poster.html, and custom.css against theme-lock.json for color drift, font mismatch, and print contrast.",
    inputSchema: {
      type: "object",
      properties: {
        poster_dir: { type: "string" },
        theme_lock_path: { type: "string" },
      },
      required: ["poster_dir"],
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
      send({ jsonrpc: "2.0", id, result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "poster-tools", version: "4.0.0" } } });
      return;
    }
    if (method === "ping") { send({ jsonrpc: "2.0", id, result: {} }); return; }
    if (method === "tools/list") { send({ jsonrpc: "2.0", id, result: { tools: TOOLS } }); return; }
    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      let out;
      if (name === "poster_room_manage") out = manageRoom(args);
      else if (name === "poster_contrast_check") out = checkContrast(args);
      else if (name === "poster_size_spec") out = getSizeSpec(args);
      else if (name === "poster_concept_scorecard") out = calculateConceptScorecard(args);
      else if (name === "poster_word_budget_check") out = checkWordBudget(args);
      else if (name === "poster_theme_extract") out = extractThemeTokens(args);
      else if (name === "poster_theme_lock") out = lockTheme(args);
      else if (name === "poster_theme_audit") out = auditTheme(args);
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
