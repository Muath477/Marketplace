export const meta = {
  name: "ui-build",
  description: "Agree the Arabic wording, build the screens inside the design tokens, then measure, check and fix them in at most two rounds",
  phases: [{ title: "Wording" }, { title: "Build" }, { title: "Check" }, { title: "Fix" }],
};

const input = typeof args === "string" ? { screens: [args] } : args || {};
const screens = [input.screens ?? []].flat();
if (!screens.length) throw new Error("Missing input: screens");

const MOST_ROUNDS = 2;
const CHECKERS = ["first-look-judge", "arabic-checker", "access-checker", "states-checker", "motion-checker"];
const about = [
  `Plugin folder: ${input.plugin_dir || "the folder of the ui-ux plugin"}`,
  `Project folder: ${input.workdir || "."}`,
  `Design files: ${input.design_dir || "docs/design"} (DESIGN.md, tokens.css, market.md). Open and read them.`,
  `Page address: ${input.live_url || "start the project to get one"}`,
  `Report folder: ${input.report_dir || "ui-reports"}`,
  `His conditions: ${input.user_constraints || "none"}`,
].join("\n");

const text = { type: "string" };
const texts = { type: "array", items: text };
const builtShape = { type: "object", properties: { files_changed: texts, not_done: text }, required: ["files_changed", "not_done"] };
const problems = {
  type: "array",
  items: { type: "object", properties: { level: { type: "string", enum: ["P0", "P1", "P2"] }, where: text, detail: text, change: text }, required: ["level", "where", "detail", "change"] },
};
const checkShape = { type: "object", properties: { findings: problems, not_checked: text }, required: ["findings", "not_checked"] };

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${about}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("Wording");
const wording = await ask(`Write the Arabic text of these screens: buttons that start with a verb, labels, empty states with the next step, errors with the way out. Screens: ${JSON.stringify(screens)}`, {
  label: "Arabic wording",
  phase: "Wording",
  agentType: "ui-ux:arabic-ux-writer",
  schema: { type: "object", properties: { glossary: text }, required: ["glossary"] },
});

phase("Build");
const files = new Set();
const undone = [];
for (const screen of screens) {
  const name = typeof screen === "string" ? screen : screen.name;
  const built = await ask(`Build only this screen, with nothing outside the request: ${JSON.stringify(screen)}\nWording:\n${wording.glossary}`, {
    label: `Build ${name}`,
    phase: "Build",
    agentType: "ui-ux:ui-builder",
    schema: builtShape,
  });
  built.files_changed.forEach((file) => files.add(file));
  if (built.not_done.trim()) undone.push(`${name}: ${built.not_done}`);
}

async function lookAt(round) {
  const measured = await ask(`Measure: run every command of the live-check skill for ${JSON.stringify(screens)} and return each P0 and P1 row of the reports. Change no code.`, {
    label: `Measure, round ${round}`,
    phase: "Check",
    agentType: "ui-ux:ui-auditor",
    schema: checkShape,
  });
  const looks = await parallel(
    CHECKERS.map((checker) => () =>
      ask(`Check these files and their reports: ${JSON.stringify([...files])}`, { label: `${checker}, round ${round}`, phase: "Check", agentType: `ui-ux:${checker}`, schema: checkShape }),
    ),
  );
  const answered = looks.filter(Boolean);
  const all = [measured, ...answered];
  return { open: all.flatMap((one) => one.findings).filter((item) => item.level !== "P2"), silent: CHECKERS.length - answered.length, not_checked: all.map((one) => one.not_checked) };
}

let state = await lookAt(1);
for (let round = 1; round <= MOST_ROUNDS && state.open.length; round += 1) {
  log(`round ${round}: ${state.open.length} open`);
  const fixed = await ask(`Open the evidence of each problem. Fix the real ones with tokens that exist, and say in not_done which ones are wrong and why. Add nothing else.\n${JSON.stringify(state.open)}`, {
    label: `Fix, round ${round}`,
    phase: "Fix",
    agentType: "ui-ux:ui-builder",
    schema: builtShape,
  });
  fixed.files_changed.forEach((file) => files.add(file));
  if (fixed.not_done.trim()) undone.push(`round ${round}: ${fixed.not_done}`);
  state = await lookAt(round + 1);
}

log(state.open.length ? `${state.open.length} still open after ${MOST_ROUNDS} rounds` : "nothing open");
return { files_changed: [...files].sort(), still_open: state.open, checkers_without_answer: state.silent, not_checked: state.not_checked, not_done: undone, next: "run the code gate, then /ui-ux:ui-full-audit for the final verdict" };
