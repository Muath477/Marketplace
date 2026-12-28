export const meta = {
  name: "research-refresh",
  description: "Open the sources of an older report again and say which claims still hold, which changed and what is new",
  phases: [{ title: "List claims" }, { title: "Look again" }, { title: "What is new" }],
};

const input = typeof args === "string" ? { report_path: args } : args || {};
if (!input.report_path) throw new Error("Missing input: report_path");
if (!input.today) throw new Error("Missing input: today, as YYYY-MM-DD");

const text = { type: "string" };

phase("List claims");
const listed = await agent(
  `Read ${input.report_path}${input.ledger_path ? ` and ${input.ledger_path}` : ""}. List the claims that can go out of date: prices, versions, dates, rankings, rules, names of people in roles. At most 24, most important first, each with its link.`,
  {
    label: "list claims",
    phase: "List claims",
    schema: {
      type: "object",
      required: ["question", "claims"],
      properties: { question: text, claims: { type: "array", items: { type: "object", required: ["claim", "link"], properties: { claim: text, link: text } } } },
    },
  },
);
if (!listed || listed.claims.length === 0) throw new Error("No claim in this report can go out of date.");

const claims = listed.claims.slice(0, 24);
const looked = await pipeline(claims, (one) =>
  agent(`Today is ${input.today}. Open the link and check the claim. If the page is gone, find the official page that replaced it. Claim: ${JSON.stringify(one)}`, {
    label: one.claim.slice(0, 40),
    phase: "Look again",
    agentType: "research-flow:claim-verifier",
    schema: {
      type: "object",
      required: ["state", "now", "link"],
      properties: { state: { type: "string", enum: ["holds", "changed", "cannot tell"] }, now: text, link: text },
    },
  }),
);
const results = claims.map((one, number) => ({ ...one, result: looked[number] ?? { state: "cannot tell", now: "the check did not finish", link: one.link } }));

phase("What is new");
const news = await agent(
  `Today is ${input.today}. Question of the report: ${listed.question}. Find what appeared since the report was written that would change its answer. Open the pages. Return nothing rather than something weak.`,
  {
    label: "what is new",
    phase: "What is new",
    agentType: "research-flow:angle-researcher",
    schema: { type: "object", required: ["items"], properties: { items: { type: "array", items: { type: "object", required: ["what", "link", "date"], properties: { what: text, link: text, date: text } } } } },
  },
);
return {
  changed: results.filter((one) => one.result.state === "changed"),
  holds: results.filter((one) => one.result.state === "holds").length,
  cannot_tell: results.filter((one) => one.result.state === "cannot tell"),
  new_items: news ? news.items : [],
};
