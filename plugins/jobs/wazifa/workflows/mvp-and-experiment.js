export const meta = {
  name: "mvp-and-experiment",
  description: "Cut an idea to its smallest seven-day version and have a critic attack the experiment",
  phases: [{ title: "1. Ruthless 7-Day Scope Cut" }, { title: "2. Independent Experiment Critic" }],
};

const input = typeof args === "string" ? { idea_card: args } : args || {};

if (!input.idea_card) throw new Error("Missing input: idea_card");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const ideaCard = input.idea_card;
const weakestAssumption = input.weakest_assumption ?? "";
phase("1. Ruthless 7-Day Scope Cut");
const cut = await ask(
  `Idea card:
${ideaCard}
Weakest assumption: ${weakestAssumption || "(identify the riskiest distribution/demand assumption)"}. Cut all non-essential features and produce Kill/Keep/Fake-Manually table + 7-day experiment.`,
  {
    label: "MVP Cutter",
    agentType: "wazifa:mvp-cutter",
    schema: {
      type: "object",
      properties: {
        weakest_assumption: { type: "string" },
        keep_only: { type: "array", items: { type: "string" } },
        cut_features: { type: "array", items: { type: "string" } },
        experiment_plan: { type: "string" },
        success_threshold: { type: "string" },
      },
      required: ["weakest_assumption", "keep_only", "cut_features", "experiment_plan", "success_threshold"],
    },
  },
);
phase("2. Independent Experiment Critic");
const critique = await ask(
  `Role: Experiment Critic. Attack this 7-day experiment for false positives, bias, or weak sample threshold: ${JSON.stringify(cut)}`,
  {
    label: "Experiment Critic",
    agentType: "wazifa:idea-judge",
    schema: {
      type: "object",
      properties: {
        passes_rigor: { type: "boolean" },
        flaws: { type: "array", items: { type: "string" } },
        tightened_experiment_arabic: { type: "string" },
      },
      required: ["passes_rigor", "flaws", "tightened_experiment_arabic"],
    },
  },
);
log(critique.tightened_experiment_arabic);
return { mvp_cut: cut, critic: critique };
