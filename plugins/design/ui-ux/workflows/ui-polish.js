export const meta = {
  name: "ui-polish",
  description: "Improve an existing interface without changing its colors, fonts or identity, with measurements before and after",
  phases: [{ title: "Lock" }, { title: "Before" }, { title: "Fix" }, { title: "After" }],
};

const input = typeof args === "string" ? { target_dir: args } : args || {};
const target = input.target_dir || ".";
const designDir = input.design_dir || "docs/design";
const about = [
  `Plugin folder: ${input.plugin_dir || "the folder of the ui-ux plugin"}`,
  `Target: ${target}`,
  `Page address: ${input.live_url || "start the project to get one"}`,
  `Report folder: ${input.report_dir || "ui-reports"}`,
  `His conditions: ${input.user_constraints || "none"}`,
].join("\n");

const CHECKERS = ["first-look-judge", "arabic-checker", "access-checker", "states-checker", "motion-checker"];
const text = { type: "string" };
const texts = { type: "array", items: text };
const lockShape = { type: "object", properties: { design_lock_md: text, start_commit: text }, required: ["design_lock_md", "start_commit"] };
const problems = {
  type: "array",
  items: { type: "object", properties: { level: { type: "string", enum: ["P0", "P1", "P2"] }, where: text, detail: text, change: text }, required: ["level", "where", "detail", "change"] },
};
const checkShape = { type: "object", properties: { findings: problems, counts: text }, required: ["findings", "counts"] };
const fixShape = { type: "object", properties: { files_changed: texts, theme_lock_output: text, not_done: text }, required: ["files_changed", "theme_lock_output", "not_done"] };
const afterShape = {
  type: "object",
  properties: { theme_kept: { type: "boolean" }, counts: text, still_open: problems, new_problems: problems, arabic_report: text },
  required: ["theme_kept", "counts", "still_open", "new_problems", "arabic_report"],
};

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${about}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("Lock");
const lock = await ask("Write DESIGN-LOCK.md from the code: colors, fonts, sizes, corners, shadows, logo. Return the commit the work starts from, or an empty text when there is no git.", {
  label: "Lock the theme",
  phase: "Lock",
  agentType: "ui-ux:ui-scanner",
  schema: lockShape,
});

phase("Before");
const before = await ask("Measure: run every command of the live-check skill into a folder that ends with -before. Return each P0 and P1 row and the counts. Change no code.", {
  label: "Measure before",
  phase: "Before",
  agentType: "ui-ux:ui-auditor",
  schema: checkShape,
});
const looks = (
  await parallel(
    CHECKERS.map((checker) => () =>
      ask(`Check the target and its -before reports. The theme is locked, so its colors and fonts are not findings.\n${lock.design_lock_md}`, { label: checker, phase: "Before", agentType: `ui-ux:${checker}`, schema: checkShape }),
    ),
  )
).filter(Boolean);
const open = [before, ...looks].flatMap((one) => one.findings).filter((item) => item.level !== "P2");
const files = [{ path: `${designDir}/DESIGN-LOCK.md`, content: `${lock.design_lock_md.trim()}\n` }];
if (!open.length) return { before: before.counts, message: "nothing to fix was found", files };
log(`${open.length} to fix`);

phase("Fix");
const lockCommand = lock.start_commit ? `theme-lock-check.mjs --from ${lock.start_commit}` : "a comparison by hand, since there is no git";
const fixed = await ask(`Open the evidence of each problem, then fix the real ones with tokens that exist. No new color, font, corner, gradient or blur. Then run ${lockCommand} and return its exact output.\nLocked theme:\n${lock.design_lock_md}\nProblems:\n${JSON.stringify(open)}`, {
  label: "Fix inside the theme",
  phase: "Fix",
  agentType: "ui-ux:ui-builder",
  schema: fixShape,
});

phase("After");
const after = await ask(
  `You did not make these changes. Measure again into a folder that ends with -after, run ${lockCommand} yourself, and compare. Files: ${JSON.stringify(fixed.files_changed)}. Before: ${before.counts}. Problems that were sent: ${JSON.stringify(open)}. List what is still open and anything that was fine before and broke. Write a short Saudi Arabic report that ties each change to its problem.`,
  { label: "Measure after", phase: "After", agentType: "ui-ux:ui-auditor", schema: afterShape },
);
log(after.arabic_report);
return { before: before.counts, after: after.counts, theme_kept: after.theme_kept, files_changed: fixed.files_changed, still_open: after.still_open, new_problems: after.new_problems, not_done: fixed.not_done, arabic_report: after.arabic_report, files };
