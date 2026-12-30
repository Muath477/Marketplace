export const meta = {
  name: "idea-generator",
  description: "Search for ideas from five sides, check each one against the world, and rank the ones that survive",
  phases: [{ title: "Search" }, { title: "Merge" }, { title: "Reality check" }, { title: "Judge" }],
};

const input = typeof args === "string" ? { about_him: args } : args || {};
if (!input.about_him) throw new Error("Missing input: about_him, his answers on who he can reach, what he can build, what he refuses");

const sides = ["repeated pain", "something changed in the last year", "moved from another country or field", "leftovers of what he already built", "the opposite of what the field believes"];
const text = { type: "string" };
const ideaShape = {
  type: "object",
  required: ["title", "who", "pain", "link", "first_week", "killer"],
  properties: { title: text, who: text, pain: text, link: text, first_week: text, killer: text },
};
const listShape = { type: "object", required: ["ideas"], properties: { ideas: { type: "array", items: ideaShape } } };

phase("Search");
const found = await parallel(
  sides.map((side) => () =>
    agent(`About him: ${input.about_him}. Your side: ${side}. Already in his bank, do not repeat: ${input.known_ideas ?? "none"}.`, {
      label: side,
      phase: "Search",
      agentType: "id:idea-generator",
      schema: listShape,
    }),
  ),
);
const raw = found.filter(Boolean).flatMap((one) => one.ideas);
if (raw.length === 0) throw new Error("No idea came back with a real page. Ask him better first questions.");

phase("Merge");
const merged = await agent(
  `Merge ideas that solve the same problem for the same person. Keep every link. Drop an idea with no named person. Return at most eight. Ideas: ${JSON.stringify(raw)}`,
  { label: "merge", phase: "Merge", schema: listShape },
);
if (!merged || merged.ideas.length === 0) throw new Error("Nothing was left after merging.");
const shortList = merged.ideas.slice(0, 8);

phase("Reality check");
const checks = await parallel(
  shortList.map((idea) => () =>
    agent(`Idea: ${JSON.stringify(idea)}. About him: ${input.about_him}.`, {
      label: idea.title,
      phase: "Reality check",
      agentType: "id:idea-reality-checker",
      schema: {
        type: "object",
        required: ["exists", "allowed", "first_five", "verdict", "reason"],
        properties: {
          exists: text,
          allowed: text,
          first_five: text,
          verdict: { type: "string", enum: ["open", "bank", "drop"] },
          reason: text,
        },
      },
    }),
  ),
);
const known = shortList.map((idea, number) => ({ ...idea, check: checks[number] })).filter((idea) => idea.check);
const open = known.filter((idea) => idea.check.verdict === "open");
const bank = known.filter((idea) => idea.check.verdict === "bank");
log(`${raw.length} found, ${shortList.length} after merging, ${open.length} worth opening`);
if (open.length === 0) return { top: [], bank, note: "None is worth opening now. Say so plainly." };

phase("Judge");
const judges = ["the person who has the pain", "the builder with one week", "someone who lost money on a similar idea"];
const votes = await parallel(
  judges.map((judge) => () =>
    agent(
      `Judge as ${judge}. Score each idea from 1 to 10 with one concrete reason. No praise. Use the exact titles. Ideas: ${JSON.stringify(open)}`,
      {
        label: judge,
        phase: "Judge",
        schema: {
          type: "object",
          required: ["scores"],
          properties: {
            scores: {
              type: "array",
              items: { type: "object", required: ["title", "score", "reason"], properties: { title: text, score: { type: "number" }, reason: text } },
            },
          },
        },
      },
    ),
  ),
);
const scores = votes.filter(Boolean).flatMap((vote) => vote.scores);
const ranked = open
  .map((idea) => {
    const mine = scores.filter((one) => one.title === idea.title);
    return { ...idea, total: mine.reduce((sum, one) => sum + one.score, 0), reasons: mine.map((one) => one.reason) };
  })
  .sort((a, b) => b.total - a.total);
return { top: ranked.slice(0, 3), others: ranked.slice(3), bank };
