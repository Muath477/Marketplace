export const meta = {
  name: "maestro-plan-room",
  description: "Four planners draft a cross-field plan blind, critique each other anonymously, and a judge merges the best plan routed to plugins",
  phases: [
    { title: "1. Blind plans" },
    { title: "2. Anonymous critique" },
    { title: "3. Judge and merge" },
    { title: "4. Route every step" },
  ],
};

const input = typeof args === "string" ? { goal: args } : args || {};
if (!input.goal) throw new Error("Missing input: goal");

const weeks = Number(input.weeks ?? 4);
const constraints = input.constraints ?? "a student with evenings and weekends";

const planSchema = {
  type: "object",
  required: ["stance", "steps", "biggest_risk"],
  properties: {
    stance: { type: "string" },
    steps: {
      type: "array",
      items: {
        type: "object",
        required: ["week", "task", "deliverable", "done_when"],
        properties: { week: { type: "number" }, task: { type: "string" }, deliverable: { type: "string" }, done_when: { type: "string" } },
      },
    },
    biggest_risk: { type: "string" },
  },
};

const critiqueSchema = {
  type: "object",
  required: ["weaknesses", "steal"],
  properties: { weaknesses: { type: "array", items: { type: "string" } }, steal: { type: "array", items: { type: "string" } } },
};

const routeSchema = {
  type: "object",
  required: ["plugin", "start", "why"],
  properties: { plugin: { type: "string" }, start: { type: "string" }, why: { type: "string" }, install: { type: "string" } },
};

phase("1. Blind plans");
const stances = [
  "fastest: the first usable result in the shortest time",
  "cheapest: zero paid tools and the least effort",
  "highest quality: what an expert would be proud of",
  "lowest risk: test the riskiest assumption first",
];
const plans = (await parallel(stances.map((stance) => () => agent(
  `Plan this goal over ${weeks} weeks for ${constraints}, from one stance only: ${stance}.
Goal: ${input.goal}
Each step has a week, a task, one concrete deliverable and a "done when" test.`,
  { label: `Planner: ${stance.split(":")[0]}`, schema: planSchema },
)))).filter(Boolean);
if (plans.length < 2) throw new Error("Not enough plans came back to compare");

phase("2. Anonymous critique");
const letters = plans.map((_, index) => String.fromCharCode(65 + index));
const critiques = await parallel(plans.map((plan, index) => () => agent(
  `You are a reviewer. Here are anonymous plans ${letters.join(", ")} for the goal: ${input.goal}
${plans.map((other, otherIndex) => `Plan ${letters[otherIndex]}: ${JSON.stringify(other.steps)}`).join("\n")}
Critique every plan except plan ${letters[index]}: list real weaknesses, and the parts worth stealing.`,
  { label: `Critic ${letters[index]}`, agentType: "maestro:maestro-judge", schema: critiqueSchema },
)));
log(`Critiques received: ${critiques.filter(Boolean).length}`);

phase("3. Judge and merge");
const merged = await agent(
  `Merge one plan for the goal "${input.goal}" over ${weeks} weeks for ${constraints}.
Start from the strongest plan, fix the weaknesses the critics found, and take the parts they marked worth stealing.
Plans: ${JSON.stringify(plans)}
Critiques: ${JSON.stringify(critiques.filter(Boolean))}`,
  { label: "Judge", agentType: "maestro:maestro-judge", schema: planSchema },
);
if (!merged) throw new Error("The judge returned nothing");

phase("4. Route every step");
const routed = await pipeline(merged.steps, (step) => agent(
  `Route this step to one plugin in the muath-all marketplace. Call maestro_find_plugin with the task.
Step: ${JSON.stringify(step)}`,
  { label: `Route: ${step.task.slice(0, 40)}`, agentType: "maestro:maestro-router", schema: routeSchema },
));

const board = merged.steps.map((step, index) => ({ ...step, route: routed[index] ?? null }));

return {
  goal: input.goal,
  weeks,
  biggest_risk: merged.biggest_risk,
  board,
  plans_compared: plans.map((plan) => plan.stance),
};
