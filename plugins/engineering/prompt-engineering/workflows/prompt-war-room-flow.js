export const meta = {
  name: "prompt-war-room-flow",
  description:
    "Three writers compete on one prompt, a red-teamer attacks the drafts and a judge picks the winner",
  phases: [
    { title: "1. Blind Parallel Prompt Drafts" },
    { title: "2. Red-Team Adversarial Critique" },
    { title: "3. Neutral Judge Selection + Plain Arabic Walkthrough" },
  ],
};

const input = typeof args === "string" ? { goal: args } : args || {};

if (!input.goal) throw new Error("Missing input: goal");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const goal = input.goal;
const testCases = input.test_cases ?? ["typical input", "edge/missing input", "Arabic/mixed input"];
const outputDir = input.output_dir ?? "prompt-war-room-out";
const stances = [
  ["minimalist", "Keep the prompt ultra-short, direct, positive, with zero wasted words."],
  ["example-driven", "Lean on 3 crisp varied examples + short rules with reasons."],
  ["structured-guard", "Focus on airtight formatting, grounding, and explicit 'I don't know' safety."],
];
phase("1. Blind Parallel Prompt Drafts");
const drafts = (
  await parallel(
    stances.map(
      (s) => () =>
        ask(
          `Draft a complete prompt for goal: ${goal}
Your stance (${s[0]}): ${s[1]}
Test with prompt_lint_run so 0 ERRORs occur.`,
          {
            label: `Drafter: ${s[0]}`,
            agentType: "prompt-engineering:prompt-builder",
            schema: {
              type: "object",
              properties: {
                stance: { type: "string" },
                prompt_text: { type: "string" },
                key_idea: { type: "string" },
              },
              required: ["stance", "prompt_text", "key_idea"],
            },
          },
        ),
    ),
  )
).filter(Boolean);
phase("2. Red-Team Adversarial Critique");
const redCritique = await ask(
  `Attack all 3 blind drafts for weakest failure modes across test cases ${JSON.stringify(testCases)} without politeness:
${JSON.stringify(drafts)}`,
  {
    label: "Red-Teamer",
    agentType: "prompt-engineering:prompt-auditor-agent",
    schema: {
      type: "object",
      properties: {
        weaknesses_per_draft: { type: "array", items: { type: "string" } },
        hardest_edge_case: { type: "string" },
      },
      required: ["weaknesses_per_draft", "hardest_edge_case"],
    },
  },
);
phase("3. Neutral Judge Selection + Plain Arabic Walkthrough");
const judge = await ask(
  `Pick or cleanly merge the strongest prompt from ${JSON.stringify(drafts)} considering red-team findings ${JSON.stringify(redCritique)}.
Save winner to ${outputDir}/winning-prompt.txt, verify with prompt_lint_run, and explain why it won in friendly Human-GPT White Arabic for a beginner.`,
  {
    label: "Judge",
    agentType: "prompt-engineering:prompt-coach",
    schema: {
      type: "object",
      properties: { winning_prompt: { type: "string" }, arabic_summary: { type: "string" } },
      required: ["winning_prompt", "arabic_summary"],
    },
  },
);
log(judge.arabic_summary);
return { drafts: drafts, red_team: redCritique, winner: judge };
