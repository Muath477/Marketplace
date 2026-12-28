export const meta = {
  name: "second-opinion",
  description: "Send a built page to the installed partner design plugins, prove their findings, and keep only what survives",
  phases: [{ title: "Review" }, { title: "Verify" }, { title: "Join" }],
};

const input = typeof args === "string" ? { target: args } : args || {};
const reviewers = (input.reviewers || ["impeccable", "design"]).slice(0, 3);
const about = [
  `Page: ${input.target || "."}`,
  `Page address: ${input.live_url || "none given"}`,
  `Design files: ${input.design_dir || "docs/design"}`,
  `Partner list: ${input.plugin_dir || "the uiux-studio plugin folder"}/references/partners.md`,
].join("\n");

const text = { type: "string" };
const level = { type: "string", enum: ["P0", "P1", "P2"] };
const finding = {
  type: "object",
  properties: { level, where: text, detail: text, change: text, breaks_lock: { type: "boolean" } },
  required: ["level", "where", "detail", "change", "breaks_lock"],
};
const reviewShape = {
  type: "object",
  properties: { installed: { type: "boolean" }, findings: { type: "array", items: finding } },
  required: ["installed", "findings"],
};
const proofShape = {
  type: "object",
  properties: {
    rows: {
      type: "array",
      items: {
        type: "object",
        properties: { number: { type: "integer" }, answer: { type: "string", enum: ["real", "wrong", "not proven"] }, level, opened: text },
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

async function review(partner) {
  const reply = await agent(`Review this page with the partner plugin "${partner}". Read only.\n\n${about}`, {
    label: partner,
    phase: "Review",
    agentType: "uiux-studio:partner-reviewer",
    schema: reviewShape,
  });
  if (!reply || !reply.installed) return null;
  return { partner, findings: reply.findings.filter((item) => !item.breaks_lock) };
}

async function prove(result) {
  if (!result || !result.findings.length) return result && { ...result, real: [] };
  const numbered = result.findings.map((item, index) => ({ number: index + 1, ...item }));
  const proof = await agent(`Try to prove these findings wrong. Answer every number.\n${JSON.stringify(numbered)}\n\n${about}`, {
    label: `Verify ${result.partner}`,
    phase: "Verify",
    agentType: "ui-ux:finding-verifier",
    schema: proofShape,
  });
  if (!proof) throw new Error(`verifier gave no answer for ${result.partner}`);
  const rowOf = (item) => proof.rows.find((row) => row.number === item.number);
  const kept = numbered.filter((item) => rowOf(item)?.answer === "real");
  return { ...result, real: kept.map((item) => ({ ...item, level: rowOf(item).level, partner: result.partner })) };
}

const results = (await pipeline(reviewers, review, prove)).filter(Boolean);
const silent = reviewers.filter((name) => !results.some((result) => result.partner === name));
const real = results.flatMap((result) => result.real);
if (!results.length) throw new Error(`no partner answered: ${silent.join(", ")}`);
log(`${real.length} kept, not installed or no answer: ${silent.join(", ") || "none"}`);

phase("Join");
const joined = await agent(
  `Join these into one list, worst first, and within a level the ones raised by two partners first. Name the partners of each. Then at most five short Saudi Arabic lines.
Kept: ${JSON.stringify(real)}
Did not run: ${JSON.stringify(silent)}`,
  { label: "Join", phase: "Join", agentType: "ui-ux:ui-auditor", schema: joinShape },
);
if (!joined) throw new Error("Join returned nothing");
return { findings: real, silent, arabic_summary: joined.arabic_summary, files: [{ path: `${input.report_dir || "ui-reports"}/second-opinion.md`, content: `${joined.report_md.trim()}\n` }] };
