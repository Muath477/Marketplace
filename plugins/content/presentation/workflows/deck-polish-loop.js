export const meta = {
  name: "deck-polish-loop",
  description: "Review a built deck, fix the named slides, and review again with a fresh reviewer, up to three rounds",
  phases: [{ title: "Review" }, { title: "Fix" }],
};

const input = typeof args === "string" ? { deck_dir: args } : args || {};
if (!input.deck_dir) throw new Error("Missing input: deck_dir");

const longest = Math.min(input.max_rounds ?? 3, 4);
const text = { type: "string" };
const history = [];
let review = null;

for (let round = 1; round <= longest; round += 1) {
  phase("Review");
  review = await agent(
    `Deck folder: ${input.deck_dir}. First make fresh pictures with deck_export.py png and sheet, then look at them. Audience: read it in brief.md.`,
    {
      label: `review ${round}`,
      phase: "Review",
      agentType: "presentation:deck-reviewer",
      schema: {
        type: "object",
        required: ["ship", "findings"],
        properties: {
          ship: { type: "boolean" },
          findings: { type: "array", items: { type: "object", required: ["slide", "problem", "change"], properties: { slide: { type: "integer" }, problem: text, change: text } } },
        },
      },
    },
  );
  if (!review) throw new Error(`Review ${round} did not finish, so the deck is not approved.`);
  history.push({ round, ...review });
  if (review.ship || round === longest) break;

  phase("Fix");
  const fixed = await agent(`Deck folder: ${input.deck_dir}. Repair only these findings: ${JSON.stringify(review.findings)}`, {
    label: `fix ${round}`,
    phase: "Fix",
    agentType: "presentation:deck-writer",
  });
  if (!fixed) throw new Error(`Fix ${round} did not finish.`);
}
return { ship: review.ship, open_findings: review.ship ? [] : review.findings, history };
