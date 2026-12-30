export const meta = {
  name: "audit-and-upgrade",
  description: "Audits an existing portfolio (browser and market in parallel, then a recruiter test), ranks the fixes, applies them on request, and measures before and after",
  phases: [{ title: "1. Browser, market and recruiter checks" }, { title: "2. Ranked fixes" }, { title: "3. Apply and measure" }],
};

const input = typeof args === "string" ? { site_dir: args } : args || {};
if (!input.site_dir) throw new Error("Missing input: site_dir");

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const list = (items) => ({ type: "array", items });
const text = { type: "string" };
const browserSchema = { type: "object", properties: { verdict: text, audit: text, findings: list(text), screenshots: list(text) }, required: ["verdict", "findings"] };

phase("1. Browser, market and recruiter checks");
const [before, market] = await parallel([
  () => ask(`Check the site in ${input.site_dir}.`, { label: "Browser", agentType: "portfolio-studio:browser-auditor", schema: browserSchema }),
  () => ask("Angle: what strong developer portfolios do this year on the first screen and in project sections.", { label: "Market", agentType: "portfolio-studio:trend-scout", schema: { type: "object", properties: { counts: list(text), rows: list({ type: "object" }) }, required: ["counts"] } }),
]);
const recruiter = await ask(`First-screen screenshots: ${JSON.stringify(before.screenshots ?? [])}`, {
  label: "Recruiter",
  agentType: "portfolio-studio:recruiter-reader",
  schema: { type: "object", properties: { who: text, score: { type: "number" }, hesitation: text }, required: ["who", "score"] },
});

phase("2. Ranked fixes");
const plan = await ask(
  `Rank at most seven fixes for ${input.site_dir} by effect on a recruiter in 30 seconds, using: browser ${JSON.stringify(before.findings)}, recruiter ${JSON.stringify(recruiter)}, market ${JSON.stringify(market.counts)}. Keep his current look unless a fix needs it to change.`,
  { label: "Design", agentType: "portfolio-studio:design-director", schema: { type: "object", properties: { fixes: list(text) }, required: ["fixes"] } },
);

if (!input.apply) {
  log("هذي الإصلاحات بالترتيب. شغّل مرة ثانية مع apply: true لتطبيقها");
  return { before, recruiter, market, fixes: plan.fixes };
}

phase("3. Apply and measure");
await ask(`Apply these fixes in ${input.site_dir}: ${JSON.stringify(plan.fixes)}`, { label: "Builder", agentType: "portfolio-studio:frontend-builder", schema: { type: "object", properties: { fixed: list(text) } } });
const after = await ask(`Check the site in ${input.site_dir} again.`, { label: "Browser after", agentType: "portfolio-studio:browser-auditor", schema: browserSchema });

log(`قبل: ${before.audit ?? ""} | بعد: ${after.audit ?? ""}`);
return { before, after, fixes: plan.fixes, recruiter };
