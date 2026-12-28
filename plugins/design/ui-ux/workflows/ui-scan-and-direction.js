export const meta = {
  name: "ui-scan-and-direction",
  description:
    "Scan a project and its market, plan the screens, debate directions and write the design files",
  phases: [
    { title: "1. Project Scan & Google Design Research (ui-scanner)" },
    { title: "Market now" },
    { title: "2. Platform Plan, IA & Grayscale Wireframes (ux-architect)" },
    { title: "3. 4-Way Direction Room Debate" },
    { title: "4. Visual Identity Contract, Tokens & Independent Audit" },
  ],
};

const input = typeof args === "string" ? { target: args } : args || {};

const files = [];

function agentType(name) {
  return name === "self" ? "general-purpose" : `ui-ux:${name}`;
}

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const target = input.target ?? ".";
const designDir = input.design_dir ?? "docs/design";
const platform = input.platform ?? "web-app";
const mode = input.mode ?? "build";
const userConstraints = input.user_constraints ?? "";
const constraintsText = Array.isArray(userConstraints)
  ? userConstraints.map((c) => `- ${c}`).join("\n")
  : String(userConstraints).trim() || "- (none)";
phase("1. Project Scan & Google Design Research (ui-scanner)");
const scan = await ask(
  `Scan ${target} (mode: ${mode}, platform: ${platform}).
1) Read repo, stack, existing screens, fonts, and brand assets; run ui_ux_slop_lint if UI files exist.
2) Use google-search MCP (google_competitor_ui_search + google_design_inspiration + google_search, with WebSearch fallback) to research 3 comparable products and 3-5 curated design gallery patterns.
3) Output project_profile.md (and immediate DESIGN-LOCK.md if mode=='polish') plus a 5-line Arabic summary.
Constraints: ${constraintsText}`,
  {
    label: "Google Design Scanner",
    agentType: "ui-ux:ui-scanner",
    schema: {
      type: "object",
      properties: {
        profile_md: { type: "string" },
        design_lock_md: { type: "string" },
        arabic_5_lines: { type: "string" },
      },
      required: ["profile_md", "design_lock_md", "arabic_5_lines"],
    },
  },
);
files.push({ path: `${designDir}/project_profile.md`, content: scan.profile_md.trim() + "\n" });
if (mode === "polish" && scan.design_lock_md.trim()) {
  files.push({ path: `${designDir}/DESIGN-LOCK.md`, content: scan.design_lock_md.trim() + "\n" });
}
const marketSchema = {
  type: "object",
  properties: { rows_md: { type: "string" }, opened: { type: "integer" } },
  required: ["rows_md", "opened"],
};
let marketMd = "";
if (mode !== "polish") {
  phase("Market now");
  const sides = await parallel(
    ["direct", "local", "best"].map((side) => async () => {
      const found = await ask(`Your side is ${side}. Open products that are live today for this project and return the rows and lists.\n${scan.profile_md}`, {
        label: `Market: ${side}`,
        phase: "Market now",
        agentType: "ui-ux:market-scout",
        schema: marketSchema,
      });
      return { side, ...found };
    }),
  );
  const seen = sides.filter((side) => side && side.opened > 0);
  if (!seen.length) throw new Error("no live product was opened, so no direction can be built on the market");
  marketMd = seen.map((side) => `## ${side.side}, ${side.opened} opened\n\n${side.rows_md.trim()}`).join("\n\n");
  files.push({ path: `${designDir}/market.md`, content: `# Market\n\n${marketMd}\n` });
}
phase("2. Platform Plan, IA & Grayscale Wireframes (ux-architect)");
const ia = await ask(
  `Using project_profile.md below, build PLATFORM-PLAN.md and ia-and-flows.md for '${platform}':
- Surface modes (Persuade/Operate/Read/Experience), navigation, 320/768/1440px breakpoints, 44px touch targets.
- Shallow sitemap (<=3), happy + empty/loading/error flows, 1-file-per-page screen inventory, and 390/1440px low-fi wireframes passing C2.
Profile:
${scan.profile_md}`,
  {
    label: "UX Architect",
    agentType: "ui-ux:ux-architect",
    schema: {
      type: "object",
      properties: { platform_plan_md: { type: "string" }, ia_and_flows_md: { type: "string" } },
      required: ["platform_plan_md", "ia_and_flows_md"],
    },
  },
);
files.push({ path: `${designDir}/PLATFORM-PLAN.md`, content: ia.platform_plan_md.trim() + "\n" });
files.push({ path: `${designDir}/ia-and-flows.md`, content: ia.ia_and_flows_md.trim() + "\n" });
let chosen = {
  summary: "Locked existing theme (Polish mode)",
  taste_question_ar: "هل نعتمد خطة التحسين بدون تغيير الهوية؟",
};
if (mode !== "polish") {
  phase("3. 4-Way Direction Room Debate");
  const members = [
    ["restrained-minimalist", "brand-director", "Quiet color, strong grayscale hierarchy, fewest elements."],
    [
      "expressive-maker",
      "brand-director",
      "A strong type pairing and one part of the page the visitor can touch or drive.",
    ],
    ["system-thinker", "ux-architect", "Semantic OKLCH tokens and 8-state consistency across all screens."],
    [
      "usability-skeptic",
      "ui-auditor",
      "Attacks anything harming primary CTA clarity, Arabic RTL, or AA contrast.",
    ],
  ];
  const r1 = (
    await parallel(
      members.map(
        (m) => () =>
          ask(
            `You are ${m[0]} (${m[2]}). Propose one distinct direction (NOT Inter/indigo/3-cards), built on two live products from the market rows and possible with this project's stack, for:
${scan.profile_md}
Market:
${marketMd}
Constraints: ${constraintsText}`,
            {
              label: `Dir R1: ${m[0]}`,
              agentType: agentType(m[1]),
              schema: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  live_products: { type: "string" },
                  cost_on_phone: { type: "string" },
                  skeleton: { type: "string" },
                  typography: { type: "string" },
                  palette: { type: "string" },
                  signature_move: { type: "string" },
                },
                required: ["name", "live_products", "cost_on_phone", "skeleton", "typography", "palette", "signature_move"],
              },
            },
          ),
      ),
    )
  ).filter(Boolean);
  const r2 = (
    await parallel(
      members.map(
        (m) => () =>
          ask(
            `You are ${m[0]} (${m[2]}). Attack concrete flaws (R1-R4, RTL, contrast, C2) in rival directions:
${JSON.stringify(r1)}`,
            {
              label: `Dir R2: ${m[0]}`,
              agentType: agentType(m[1]),
              schema: {
                type: "object",
                properties: { attack: { type: "string" }, strongest: { type: "string" } },
                required: ["attack", "strongest"],
              },
            },
          ),
      ),
    )
  ).filter(Boolean);
  chosen = await ask(
    `Art Director Judge: select strongest direction honoring constraints (${constraintsText}), list 2 alternatives, and ask 1 Arabic taste question.
R1: ${JSON.stringify(r1)}
R2: ${JSON.stringify(r2)}`,
    {
      label: "Art Director Judge",
      schema: {
        type: "object",
        properties: { summary: { type: "string" }, taste_question_ar: { type: "string" } },
        required: ["summary", "taste_question_ar"],
      },
    },
  );
}
phase("4. Visual Identity Contract, Tokens & Independent Audit");
const contract = await ask(
  `Write DESIGN.md, DESIGN-LOCK.md, and light/dark OKLCH tokens.css (Arabic+Latin typography, line-height 1.7-1.9, zero Arabic letter-spacing, max 2 radii, motion tokens). Verify every token pair with tokens_check.py.
Direction: ${JSON.stringify(chosen)}
Profile:
${scan.profile_md}
Market:
${marketMd}
Platform:
${ia.platform_plan_md}`,
  {
    label: "Brand Director",
    agentType: "ui-ux:brand-director",
    schema: {
      type: "object",
      properties: {
        design_md: { type: "string" },
        design_lock_md: { type: "string" },
        tokens_css: { type: "string" },
      },
      required: ["design_md", "design_lock_md", "tokens_css"],
    },
  },
);
files.push({ path: `${designDir}/DESIGN.md`, content: contract.design_md.trim() + "\n" });
files.push({ path: `${designDir}/DESIGN-LOCK.md`, content: contract.design_lock_md.trim() + "\n" });
files.push({ path: `${designDir}/tokens.css`, content: contract.tokens_css.trim() + "\n" });
const audit = await ask(
  `Independently audit ${designDir} (DESIGN.md, tokens.css, PLATFORM-PLAN.md, ia-and-flows.md) against R1-R5, WCAG 2.2 AA contrast, and RTL. Write <=7 crisp Saudi Arabic lines summarizing the design gate and the single question (${chosen.taste_question_ar}).`,
  {
    label: "Independent UI Auditor",
    agentType: "ui-ux:ui-auditor",
    schema: {
      type: "object",
      properties: { approved: { type: "boolean" }, arabic_gate_summary: { type: "string" } },
      required: ["approved", "arabic_gate_summary"],
    },
  },
);
log(audit.arabic_gate_summary);
return {
  design_dir: designDir,
  mode: mode,
  approved: audit.approved,
  arabic_gate_summary: audit.arabic_gate_summary,
  files,
};
