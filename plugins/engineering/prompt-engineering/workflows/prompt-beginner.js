export const meta = {
  name: "prompt-beginner",
  description: "Build a prompt from a plain goal, audit it independently and explain it simply",
  phases: [
    { title: "1. Beginner Coach & Positive Prompt Draft" },
    { title: "2. Independent Fresh-Context Audit" },
    { title: "3. Final Human-GPT White Arabic Handover" },
  ],
};

const input = typeof args === "string" ? { user_goal: args } : args || {};

if (!input.user_goal) throw new Error("Missing input: user_goal");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const userGoal = input.user_goal;
const contextNotes = input.context_notes ?? "";
const outputDir = input.output_dir ?? "prompt-output";
phase("1. Beginner Coach & Positive Prompt Draft");
const draftRes = await ask(
  `You are helping a beginner build a clean prompt for: ${userGoal}.
Extra context: ${contextNotes || "(none — choose the safest sensible defaults)"}.
Follow prompt-beginner-coach and references/human-gpt-voice.md:
1) Build a positive, clear prompt with task, rules-with-reasons, 2 concrete examples, and exact output format.
2) Run prompt_lint_run and fix all errors.
3) Save draft to ${outputDir}/prompt.txt and write a 3-point plain White Arabic explanation.`,
  {
    label: "Prompt Coach",
    agentType: "prompt-engineering:prompt-coach",
    schema: {
      type: "object",
      properties: {
        prompt_path: { type: "string" },
        prompt_text: { type: "string" },
        arabic_walkthrough: { type: "string" },
      },
      required: ["prompt_path", "prompt_text", "arabic_walkthrough"],
    },
  },
);
phase("2. Independent Fresh-Context Audit");
const auditRes = await ask(
  `Independently audit ${draftRes.prompt_path} without editing it.
Run prompt_lint_run and mentally test typical, hard, and missing-input cases.
Return plain beginner-friendly Arabic fixes and literal verdict ('ship', 'ship after fixes', or 'do not ship').`,
  {
    label: "Prompt Auditor",
    agentType: "prompt-engineering:prompt-auditor-agent",
    schema: {
      type: "object",
      properties: {
        verdict: { type: "string" },
        top_fixes: { type: "array", items: { type: "string" } },
        arabic_summary: { type: "string" },
      },
      required: ["verdict", "top_fixes", "arabic_summary"],
    },
  },
);
phase("3. Final Human-GPT White Arabic Handover");
const final = await ask(
  `Combine draft walkthrough (${draftRes.arabic_walkthrough}) and audit (${auditRes.arabic_summary}) into a crisp, warm, Human-GPT White Arabic message for a beginner (line 1 = direct answer, everyday analogies for any term, ready-to-copy prompt summary, score via prompt_voice_scorecard >= 35).`,
  {
    label: "Human-GPT Coach",
    agentType: "prompt-engineering:prompt-coach",
    schema: { type: "object", properties: { arabic_reply: { type: "string" } }, required: ["arabic_reply"] },
  },
);
log(final.arabic_reply);
return { draft: draftRes, audit: auditRes, reply: final.arabic_reply };
