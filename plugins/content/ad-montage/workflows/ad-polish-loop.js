export const meta = {
  name: "ad-polish-loop",
  description: "Check a rendered video, fix what blocks it, and check again with a fresh auditor, up to three rounds",
  phases: [{ title: "Check" }, { title: "Fix" }],
};

const input = typeof args === "string" ? { render_path: args } : args || {};
if (!input.render_path) throw new Error("Missing input: render_path");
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
let current = input.render_path;
let verdict = null;

for (let round = 1; round <= longest; round += 1) {
  phase("Check");
  verdict = await agent(
    `Audit the video at ${current}. Brief: ${input.brief_path}. Measure, do not guess. ship is true only when nothing blocks publishing.`,
    { label: `check ${round}`, phase: "Check", agentType: "ad-montage:ad-auditor", schema: verdictShape },
  );
  if (!verdict) throw new Error(`The check in round ${round} did not finish, so nothing is approved.`);
  history.push({ round, file: current, ship: verdict.ship, problems: verdict.problems });
  if (verdict.ship || round === longest) break;

  phase("Fix");
  const fixed = await agent(
    `Fix only these problems and nothing else, from the source files, never by patching the finished file. Change timeline.json, then render. Problems: ${JSON.stringify(verdict.problems)}. Finished file: ${current}. Brief: ${input.brief_path}. Write a new file and keep the old one.`,
    {
      label: `fix ${round}`,
      phase: "Fix",
      agentType: "ad-montage:montage-crew-worker",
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
