export const meta = {
  name: "research-run",
  description:
    "Research a question from several angles at once, check every claim against its page, then write a cited answer.",
  phases: [{ title: "Angles" }, { title: "Search and check" }, { title: "Report" }],
};

const input = typeof args === "string" ? { question: args } : args || {};
if (!input.question) throw new Error("Missing input: question");

const textList = { type: "array", items: { type: "string" } };
const claimSchema = {
  type: "object",
  properties: {
    claim: { type: "string" },
    link: { type: "string" },
    page_date: { type: "string" },
    tier: { type: "string" },
  },
  required: ["claim", "link", "page_date", "tier"],
};
const angleSchema = {
  type: "object",
  properties: { name: { type: "string" }, questions: textList, where: { type: "string" } },
  required: ["name", "questions", "where"],
};

async function pickAngles() {
  if (input.angles) return input.angles.map((name) => ({ name, questions: [input.question], where: "any" }));
  const plan = await agent(
    `Split this research question into 3 to 5 independent angles that can be searched at the same time.
Question: ${input.question}
The decision it feeds: ${input.decision || "(not given)"}
Allowed places: ${input.channels || "web, GitHub, public posts"}
One angle must look for evidence against the expected answer.`,
    {
      label: "Plan angles",
      schema: {
        type: "object",
        properties: { angles: { type: "array", items: angleSchema } },
        required: ["angles"],
      },
    },
  );
  if (!plan) throw new Error("The plan step returned nothing. Run the workflow again.");
  return plan.angles.slice(0, 5);
}

async function searchAngle(angle) {
  return agent(
    `Main question: ${input.question}
Your angle: ${angle.name}
Answer these: ${angle.questions.join(" | ")}
Look in: ${angle.where}
Return at most 8 claims, only from pages you opened.`,
    {
      label: `Search: ${angle.name}`,
      phase: "Search and check",
      agentType: "research-flow:angle-researcher",
      schema: {
        type: "object",
        properties: { claims: { type: "array", items: claimSchema }, gaps: textList },
        required: ["claims", "gaps"],
      },
    },
  );
}

async function checkAngle(found, angle) {
  if (!found)
    return { angle: angle.name, claims: [], checks: [], gaps: ["The search for this angle failed."] };
  if (found.claims.length === 0) return { angle: angle.name, claims: [], checks: [], gaps: found.gaps };
  const numbered = found.claims.map((item, index) => `${index + 1}. ${item.claim} | ${item.link}`);
  const review = await agent(`Check each claim against its link.\n${numbered.join("\n")}`, {
    label: `Check: ${angle.name}`,
    phase: "Search and check",
    agentType: "research-flow:claim-verifier",
    schema: {
      type: "object",
      properties: {
        checks: {
          type: "array",
          items: {
            type: "object",
            properties: {
              number: { type: "integer" },
              result: { type: "string", enum: ["supported", "partly", "not supported", "unreachable"] },
              reason: { type: "string" },
            },
            required: ["number", "result", "reason"],
          },
        },
      },
      required: ["checks"],
    },
  });
  return { angle: angle.name, claims: found.claims, checks: review ? review.checks : [], gaps: found.gaps };
}

function labelClaims(result) {
  return result.claims.map((item, index) => {
    const check = result.checks.find((entry) => entry.number === index + 1);
    return { ...item, angle: result.angle, result: check ? check.result : "unchecked" };
  });
}

phase("Angles");
const angles = await pickAngles();
log(`${angles.length} angles: ${angles.map((angle) => angle.name).join(", ")}`);

phase("Search and check");
const results = (await pipeline(angles, searchAngle, checkAngle)).filter(Boolean);
const claims = results.flatMap(labelClaims);
const usable = claims.filter((item) => item.result !== "not supported");
const dropped = claims.length - usable.length;
const gaps = results.flatMap((result) => result.gaps);
log(`${usable.length} claims kept, ${dropped} dropped`);
if (usable.length === 0) return { report: "", claims: [], dropped, gaps };

phase("Report");
const report = await agent(
  `Write the answer in ${input.language || "the language of the question"}. The answer comes in the first two lines.
Question: ${input.question}
Use only these claims and put the link after each one. Call a claim uncertain when its result is "partly", "unreachable" or "unchecked".
Show both sides when claims disagree. End with what is still unknown.
Claims: ${JSON.stringify(usable)}
Gaps: ${JSON.stringify(gaps)}`,
  { label: "Write report" },
);

return { report, claims: usable, dropped, gaps };
