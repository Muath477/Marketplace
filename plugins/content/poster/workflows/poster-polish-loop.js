export const meta = {
  name: "poster-polish-loop",
  description: "Check a finished poster, fix what blocks it, and check again with a fresh reviewer, up to three rounds",
  phases: [{ title: "Check" }, { title: "Fix" }],
};

const input = typeof args === "string" ? { poster_html: args } : args || {};
if (!input.poster_html) throw new Error("Missing input: poster_html");
if (!input.brief_path) throw new Error("Missing input: brief_path");

const longest = Math.min(input.max_rounds ?? 3, 4);
const verdictShape = {
  type: "object",
  required: ["ship", "problems"],
  properties: {
    ship: { type: "boolean" },
    problems: {
      type: "array",
      items: {
        type: "object",
        required: ["what", "where", "fix"],
        properties: { what: { type: "string" }, where: { type: "string" }, fix: { type: "string" } },
      },
    },
  },
};

const history = [];
let current = input.poster_html;
let verdict = null;

for (let round = 1; round <= longest; round += 1) {
  phase("Check");
  verdict = await agent(
    `Review the poster. Its preview is export/preview.png beside the page at ${current}. Brief: ${input.brief_path}. Measure, do not guess. ship is true only when nothing blocks publishing.`,
    { label: `check ${round}`, phase: "Check", agentType: "poster:poster-reviewer", schema: verdictShape },
  );
  if (!verdict) throw new Error(`The check in round ${round} did not finish, so nothing is approved.`);
  history.push({ round, file: current, ship: verdict.ship, problems: verdict.problems });
  if (verdict.ship || round === longest) break;

  phase("Fix");
  const fixed = await agent(
    `Fix only these problems and nothing else, from the source files, never by patching the finished file. Change poster.json, then build, check and export the preview. Problems: ${JSON.stringify(verdict.problems)}. Finished file: ${current}. Brief: ${input.brief_path}. Write a new file and keep the old one.`,
    {
      label: `fix ${round}`,
      phase: "Fix",
      agentType: "poster:poster-builder",
      schema: {
        type: "object",
        required: ["new_file", "changed"],
        properties: { new_file: { type: "string" }, changed: { type: "string" } },
      },
    },
  );
  if (!fixed) throw new Error(`The fix in round ${round} did not finish. Last checked file: ${current}`);
  current = fixed.new_file;
}

log(verdict.ship ? `ready after ${history.length} checks` : `still not ready after ${history.length} checks`);
return { ship: verdict.ship, file: current, open_problems: verdict.ship ? [] : verdict.problems, history };
