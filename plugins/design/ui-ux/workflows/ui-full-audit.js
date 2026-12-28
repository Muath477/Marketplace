export const meta = {
  name: "ui-full-audit",
  description: "Measure a page in a real browser, send six specialist checkers, prove their findings, then give one verdict. Changes nothing.",
  phases: [{ title: "Measure" }, { title: "Check" }, { title: "Verify" }, { title: "Join" }],
};

const input = typeof args === "string" ? { target_dir: args } : args || {};
const source = input.target_dir || ".";
const pageName = input.page_name || "page";
const reports = `${input.report_dir || "ui-reports"}/${pageName}`;
const plugin = input.plugin_dir || "the folder of the ui-ux plugin";

const about = [
  `Plugin folder: ${plugin}`,
  `Source folder: ${source}`,
  `Page address: ${input.live_url || "none given, start the project to get one"}`,
  `Report folder: ${reports}`,
  `Surface: ${input.surface || "persuade"}`,
  `Design files: ${input.design_dir || "docs/design"}`,
].join("\n");

const CHECKERS = ["first-look-judge", "access-checker", "arabic-checker", "states-checker", "motion-checker", "contract-checker"];

const text = { type: "string" };
const finding = {
  type: "object",
  properties: { rule: text, level: { type: "string", enum: ["P0", "P1", "P2"] }, where: text, detail: text, change: text },
  required: ["rule", "level", "where", "detail", "change"],
};
const measureShape = {
  type: "object",
  properties: { opened: { type: "boolean" }, address: text, counts: text, failed: { type: "array", items: text } },
  required: ["opened", "address", "counts", "failed"],
};
const checkShape = {
  type: "object",
  properties: { verdict: { type: "string", enum: ["continue", "stop"] }, findings: { type: "array", items: finding }, keep: text, not_checked: text },
  required: ["verdict", "findings", "keep", "not_checked"],
};
const proofShape = {
  type: "object",
  properties: {
    rows: {
      type: "array",
      items: {
        type: "object",
        properties: { number: { type: "integer" }, answer: { type: "string", enum: ["real", "wrong", "not proven"] }, level: { type: "string", enum: ["P0", "P1", "P2"] }, opened: text },
        required: ["number", "answer", "level", "opened"],
      },
    },
  },
  required: ["rows"],
};
const joinShape = {
  type: "object",
  properties: { report_md: text, arabic_summary: text },
  required: ["report_md", "arabic_summary"],
};

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${about}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

phase("Measure");
const measured = await ask("Measure: run every command of the live-check skill for this page into the report folder. Change no code.", {
  label: "Measure the page",
  phase: "Measure",
  agentType: "ui-ux:ui-auditor",
  schema: measureShape,
});
log(measured.opened ? `measured: ${measured.counts}` : "the page did not open, so the checkers read the code only");

async function check(checker) {
  const result = await ask(`Check this page. Page opened: ${measured.opened}. Counts: ${measured.counts}`, {
    label: checker,
    phase: "Check",
    agentType: `ui-ux:${checker}`,
    schema: checkShape,
  });
  return { checker, ...result };
}

async function prove(result) {
  const serious = result.findings.filter((item) => item.level !== "P2");
  if (!serious.length) return { ...result, real: [], dropped: [] };
  const numbered = serious.map((item, index) => ({ number: index + 1, ...item }));
  const proof = await ask(`Try to prove these findings wrong. Answer every number.\n${JSON.stringify(numbered)}`, {
    label: `Verify ${result.checker}`,
    phase: "Verify",
    agentType: "ui-ux:finding-verifier",
    schema: proofShape,
  });
  const answerOf = (number) => proof.rows.find((row) => row.number === number) ?? { answer: "not proven", opened: "no answer" };
  const judged = numbered.map((item) => ({ ...item, ...answerOf(item.number), checker: result.checker }));
  return { ...result, real: judged.filter((item) => item.answer === "real"), dropped: judged.filter((item) => item.answer !== "real") };
}

const lookers = measured.opened ? CHECKERS : CHECKERS.filter((checker) => checker !== "first-look-judge");
const results = (await pipeline(lookers, check, prove)).filter(Boolean);
if (!results.length) throw new Error("no checker answered, so nothing was audited");
const silent = CHECKERS.filter((checker) => !results.some((result) => result.checker === checker));
const real = results.flatMap((result) => result.real);
const dropped = results.flatMap((result) => result.dropped);
log(`${real.length} real, ${dropped.length} dropped, no answer from: ${silent.join(", ") || "nobody"}`);

phase("Join");
const joined = await ask(
  `Join these into one report: the verdict table, the real problems worst first with the change for each, what must not change, what was dropped, and what nobody checked. Then at most seven short Saudi Arabic lines.
Real: ${JSON.stringify(real)}
Dropped: ${JSON.stringify(dropped)}
Must stay: ${JSON.stringify(results.map((result) => result.keep))}
Not checked: ${JSON.stringify(results.map((result) => result.not_checked))}
Did not answer: ${JSON.stringify(silent)}
Failed commands: ${JSON.stringify(measured.failed)}`,
  { label: "Join the audit", phase: "Join", agentType: "ui-ux:ui-auditor", schema: joinShape },
);
log(joined.arabic_summary);

const findings = real.map(({ rule, level, where, detail, change, checker }) => ({ rule, level, where, detail: `${detail} | ${change}`, checker, sizes: [] }));
const complete = measured.opened && !silent.length;
const files = [{ path: `${reports}/audit.md`, content: `${joined.report_md.trim()}\n` }];
if (complete) files.push({ path: `${reports}/auditors.json`, content: `${JSON.stringify({ check: "auditors", findings }, null, 2)}\n` });
return { complete, findings, dropped, silent, arabic_summary: joined.arabic_summary, files, next: `write the files, then run verdict.py ${reports} --source ${source}` };
