export const meta = {
  name: "hr-plan",
  description: "Plan a CV in the order HR reads it, before it is written: order, what to write in each part, gaps and questions.",
  phases: [{ title: "Plan" }, { title: "Three readers" }, { title: "Final plan" }, { title: "Check" }],
};

const input = typeof args === "string" ? JSON.parse(args) : args || {};

for (const name of ["cv_path", "role", "years", "plan_path", "plugin_dir"]) {
  if (input[name] === undefined || input[name] === "") throw new Error(`Missing input: ${name}`);
}

const files = [
  `Plugin folder: ${input.plugin_dir}`,
  `Full CV: ${input.cv_path}`,
  `Plan file: ${input.plan_path}`,
  `Target role: ${input.role}`,
  `Full-time years: ${input.years}`,
  `Employer: ${input.employer || "company"}`,
  `New field: ${input.switching ? "yes" : "no"}`,
  `Job post: ${input.post_path || "none"}`,
  `Keywords: ${input.keywords_path || "none"}`,
].join("\n");

const text = { type: "string" };
const texts = { type: "array", items: text };

const planShape = {
  type: "object",
  properties: { order: texts, why: texts, gaps: texts, questions: texts },
  required: ["order", "why", "gaps", "questions"],
};

const readerShape = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["continue", "stop"] },
    problems: {
      type: "array",
      items: {
        type: "object",
        properties: { section: text, problem: text, change: text },
        required: ["section", "problem", "change"],
      },
    },
  },
  required: ["verdict", "problems"],
};

const checkShape = {
  type: "object",
  properties: { passed: { type: "boolean" }, output: text },
  required: ["passed", "output"],
};

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${files}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("Plan");
const firstPlan = await ask("Write the HR plan for this CV and save it in the plan file.", {
  label: "HR planner",
  phase: "Plan",
  agentType: "wazifa:hr-planner",
  schema: planShape,
});

phase("Three readers");
const roles = ["recruiter", "system", "hiring-manager"];
const readings = await parallel(
  roles.map((role) => async () => {
    const reading = await ask(`Your role is ${role}. Read the plan file and say what would make you stop.`, {
      label: role,
      phase: "Three readers",
      agentType: "wazifa:hr-reader",
      schema: readerShape,
    });
    return { role, ...reading };
  }),
);
const answered = readings.filter(Boolean);
if (!answered.length) throw new Error("No reader answered, so the plan was not checked");
const missing = roles.filter((role) => !answered.some((reading) => reading.role === role));
const problems = answered.flatMap((reading) => reading.problems.map((problem) => ({ from: reading.role, ...problem })));
log(`${problems.length} problems from ${answered.length} readers`);

phase("Final plan");
let finalPlan = firstPlan;
if (problems.length) {
  finalPlan = await ask(
    `Three readers looked at your plan. Fix what is right in the plan file and leave what is wrong, with the reason in "why". Add no fact. Problems: ${JSON.stringify(problems)}`,
    { label: "HR planner, second pass", phase: "Final plan", agentType: "wazifa:hr-planner", schema: planShape },
  );
}

phase("Check");
const check = await ask(
  "Run hr_check.py from the plugin folder on the plan file and the full CV with --plan-only. Change nothing. Return its exact output and whether it passed.",
  { label: "Plan check", phase: "Check", agentType: "wazifa:hr-reader", schema: checkShape },
);

return { plan_path: input.plan_path, passed: check.passed, check: check.output, ...finalPlan, problems, readers_missing: missing };
