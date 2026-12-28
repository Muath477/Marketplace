export const meta = {
  name: "post-factory",
  description:
    "Write three competing LinkedIn drafts, merge the best one and audit it before publishing. Drafts only",
  phases: [
    { title: "1. Competing Draft Angles" },
    { title: "2. Select & Polish Best Draft" },
    { title: "3. Independent Pre-Publish Audit Gate" },
  ],
};

const input = typeof args === "string" ? { topic: args } : args || {};

if (!input.topic) throw new Error("Missing input: topic");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const topic = input.topic;
const audience = input.audience ?? "Saudi tech founders & engineering leaders";
const language = input.language ?? "Arabic (Saudi professional)";
const voiceProfile = input.voice_profile_path ?? "";
phase("1. Competing Draft Angles");
const stances = [
  {
    angle: "contrarian-thesis",
    rule: "Start with a sharp counter-intuitive B2B observation backed by concrete experience.",
  },
  {
    angle: "lesson-story",
    rule: "Open in-scene with a specific turning point, failure, or number (<= 210 char hook).",
  },
  {
    angle: "framework-breakdown",
    rule: "Actionable 3-5 step playbook optimized for saves and dwell time; zero links in body.",
  },
];
const draftSchema = {
  type: "object",
  properties: {
    hook: { type: "string" },
    body: { type: "string" },
    first_comment_link_or_cta: { type: "string" },
  },
  required: ["hook", "body", "first_comment_link_or_cta"],
};
const drafts = (
  await parallel(
    stances.map(
      (s) => () =>
        ask(
          `Draft a LinkedIn post in ${language} for ${audience} on '${topic}'. Angle: ${s.angle} — ${s.rule}. Voice profile path: ${voiceProfile || "(none)"}. Follow wazifa:post-writer and wazifa:arabic-posts rules. Draft only; never publish.`,
          { label: `Draft: ${s.angle}`, agentType: "wazifa:linkedin-writer", schema: draftSchema },
        ),
    ),
  )
).filter(Boolean);
phase("2. Select & Polish Best Draft");
const merged = await ask(
  `Compare these 3 drafts: ${JSON.stringify(drafts)}. Pick the strongest hook + body (or merge best parts) for Depth Score, dwell time, and natural human tone.`,
  { label: "Voice Editor", agentType: "wazifa:linkedin-writer", schema: draftSchema },
);
phase("3. Independent Pre-Publish Audit Gate");
const audit = await ask(
  `Audit this LinkedIn draft independently (detection only, no rewrite): Hook: ${merged.hook}

Body:
${merged.body}. Check 210-char hook, AI tells, Arabic RTL/punctuation, link placement, and claims.`,
  {
    label: "LinkedIn Auditor",
    agentType: "wazifa:linkedin-auditor",
    schema: {
      type: "object",
      properties: { verdict: { type: "string" }, issues: { type: "array", items: { type: "string" } } },
      required: ["verdict", "issues"],
    },
  },
);
log(`Audit verdict: ${audit.verdict}`);
return { final_draft: merged, audit: audit };
