export const meta = {
  name: "ad-scenario-options",
  description: "After the mood is agreed, write several different scenarios blind and rank them, before any production",
  phases: [{ title: "Write blind" }, { title: "Judge" }],
};

const input = typeof args === "string" ? { mood_path: args } : args || {};
if (!input.mood_path) throw new Error("Missing input: mood_path. Run ad-montage:montage-mood first.");

const facts = input.facts ?? "the brief beside mood.md";
const shapes = input.shapes ?? ["المشكلة تنحل", "شي واحد يتحول", "سؤال معلّق", "بدون ولا كلمة"];

const scenarioShape = {
  type: "object",
  required: ["one_sentence", "first_seconds", "middle", "turn", "last_picture", "needs", "weakest_second"],
  properties: {
    one_sentence: { type: "string" },
    first_seconds: { type: "string" },
    middle: { type: "string" },
    turn: { type: "string" },
    last_picture: { type: "string" },
    needs: { type: "string" },
    weakest_second: { type: "string" },
  },
};

phase("Write blind");
const written = await parallel(
  shapes.map((shape) => () =>
    agent(`Mood card: ${input.mood_path}. Facts: ${facts}. Your scenario shape: ${shape}.`, {
      label: shape,
      phase: "Write blind",
      agentType: "ad-montage:scenario-writer",
      schema: scenarioShape,
    }),
  ),
);
const scenarios = written.filter(Boolean).map((scenario, number) => ({ letter: "ABCDEFGH"[number], ...scenario }));
if (scenarios.length < 2) throw new Error("Fewer than two scenarios came back. Run again.");

phase("Judge");
const views = [
  "a tired person scrolling with the sound off who wants to leave",
  "the owner who must film this week with what he has",
  "a creative director who has seen every template",
];
const votes = await parallel(
  views.map((view, number) => () =>
    agent(
      `Judge as ${view}. Read ${input.mood_path}. Give each scenario a whole number from 1 to 10 and one concrete reason. Do not praise. Scenarios: ${JSON.stringify(scenarios)}`,
      {
        label: `judge ${number + 1}`,
        phase: "Judge",
        schema: {
          type: "object",
          required: ["scores"],
          properties: {
            scores: {
              type: "array",
              items: {
                type: "object",
                required: ["letter", "score", "reason"],
                properties: { letter: { type: "string" }, score: { type: "number" }, reason: { type: "string" } },
              },
            },
          },
        },
      },
    ),
  ),
);
const allScores = votes.filter(Boolean).flatMap((vote) => vote.scores);
if (allScores.length === 0) throw new Error("No judge answered. Run again.");

const ranked = scenarios
  .map((scenario) => {
    const mine = allScores.filter((one) => one.letter === scenario.letter);
    const total = mine.reduce((sum, one) => sum + one.score, 0);
    return { ...scenario, total, reasons: mine.map((one) => one.reason) };
  })
  .sort((a, b) => b.total - a.total);
return { ranked, note: "Show him the first three as A, B, C in plain words. The choice is his." };
