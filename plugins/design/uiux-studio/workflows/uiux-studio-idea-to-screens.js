export const meta = {
  name: "uiux-studio-idea-to-screens",
  description: "Take an idea to a checked brief, flows, three blind directions, built screens and an audit whose findings survive a three-verifier vote, using the ui-ux agents",
  phases: [{ title: "Brief" }, { title: "Flows" }, { title: "Directions" }, { title: "Screens" }, { title: "Audit" }, { title: "Report" }],
};

const input = typeof args === "string" ? { idea: args } : args || {};
const idea = String(input.idea || input.task || "").trim();
if (!idea) throw new Error("Missing input: idea (the product in one or two sentences)");

const MOST_ROUNDS = 3;
const TOOL = "mcp__plugin_uiux-studio_uiux-studio-tools__";
const BRIEF_ANGLES = [
  ["user", "ui-ux:ux-architect", "the first user, the job they finish in the first minute, and the one moment that must feel alive"],
  ["market", "ui-ux:market-scout", "two products live today in this field, with links, and what each does badly"],
  ["limits", "ui-ux:ui-scanner", "platform, language and direction, stack, brand assets, deadline and the success measure, read from the repo when one exists"],
];
const DIRECTION_ANGLES = [
  ["A", "restrained: quiet color, strong grayscale hierarchy, fewest elements"],
  ["B", "expressive: a strong Arabic and Latin type pairing and one part the person can touch or drive"],
  ["C", "system: semantic tokens, calm density, every state designed the same way"],
];
const CHECKERS = ["first-look-judge", "access-checker", "arabic-checker", "states-checker"];
const LENSES = ["open the code line it names", "open the screenshot or the report row it names", "re-run the measurement it rests on"];
const LANGUAGES = { ar: "short Saudi Arabic", en: "plain English", both: "short Saudi Arabic, then the same in plain English" };
const designDir = input.design_dir || "docs/design";
const reportDir = input.report_dir || "ui-reports";
const about = [
  `Idea: ${idea}`,
  `Platform: ${input.platform || "web"}`,
  `Project folder: ${input.workdir || "."}`,
  `Design files: ${designDir}`,
  `Page address: ${input.live_url || "start the project to get one"}`,
  `Report folder: ${reportDir}`,
  `His conditions: ${input.user_constraints || "none"}`,
].join("\n");

const text = { type: "string" };
const texts = { type: "array", items: text };
const level = { type: "string", enum: ["P0", "P1", "P2"] };
const partShape = { type: "object", properties: { lines: texts, links: texts, unknown: texts }, required: ["lines", "links", "unknown"] };
const briefShape = { type: "object", properties: { brief_md: text, missing: texts, product_line: text }, required: ["brief_md", "missing", "product_line"] };
const screen = { type: "object", properties: { name: text, job: text, states: texts }, required: ["name", "job", "states"] };
const flowsShape = { type: "object", properties: { flows_text: text, screens: { type: "array", items: screen }, end_only_fixed: text }, required: ["flows_text", "screens", "end_only_fixed"] };
const directionKeys = ["name", "skeleton", "typography", "palette", "signature_move", "cost_on_phone"];
const directionShape = { type: "object", properties: { ...Object.fromEntries(directionKeys.map((key) => [key, text])), live_products: texts }, required: [...directionKeys, "live_products"] };
const pickShape = { type: "object", properties: { order: { type: "array", items: { type: "string", enum: ["A", "B", "C"] } }, first_read: text }, required: ["order", "first_read"] };
const contractShape = { type: "object", properties: { design_md: text, tokens_css: text, contrast_pairs_checked: { type: "integer" } }, required: ["design_md", "tokens_css", "contrast_pairs_checked"] };
const builtShape = { type: "object", properties: { files_changed: texts, not_done: text }, required: ["files_changed", "not_done"] };
const finding = { type: "object", properties: { level, where: text, detail: text, change: text }, required: ["level", "where", "detail", "change"] };
const findingShape = { type: "object", properties: { findings: { type: "array", items: finding } }, required: ["findings"] };
const vote = { type: "object", properties: { number: { type: "integer" }, real: { type: "boolean" } }, required: ["number", "real"] };
const voteShape = { type: "object", properties: { votes: { type: "array", items: vote } }, required: ["votes"] };
const pageVerdict = { type: "object", properties: { page: text, verdict: { type: "string", enum: ["ship", "fix"] } }, required: ["page", "verdict"] };
const verdictShape = { type: "object", properties: { pages: { type: "array", items: pageVerdict } }, required: ["pages"] };
const reportShape = { type: "object", properties: { report_md: text, summary: text }, required: ["report_md", "summary"] };

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${about}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

function countReal(voters, number) {
  let real = 0;
  for (const voter of voters) {
    const found = voter.votes.find((one) => one.number === number);
    if (found && found.real) real += 1;
  }
  return real;
}

async function keepByVote(open, round) {
  if (!open.length) return [];
  const numbered = open.map((item, index) => ({ number: index + 1, ...item }));
  const answers = await parallel(LENSES.map((lens) => () =>
    agent(`Try to prove each finding wrong. Your way of checking: ${lens}. real is true only when you could not prove it wrong. Answer every number.\n${JSON.stringify(numbered)}\n\n${about}`, { label: `Verify (${lens.split(" ")[1]}), round ${round}`, phase: "Audit", agentType: "ui-ux:finding-verifier", schema: voteShape }),
  ));
  const voters = answers.filter(Boolean);
  if (!voters.length) throw new Error("no verifier answered, so no finding can be trusted");
  return numbered.filter((item) => countReal(voters, item.number) * 2 > voters.length);
}

async function auditScreens(names, changed, round) {
  const measured = await ask(`Measure each screen with the live-check commands and return every P0 and P1 row. Change no code.\nScreens: ${JSON.stringify(names)}`, { label: `Measure, round ${round}`, phase: "Audit", agentType: "ui-ux:ui-auditor", schema: findingShape });
  const looks = await parallel(CHECKERS.map((checker) => () =>
    agent(`Check these files and their reports: ${JSON.stringify([...changed])}\n\n${about}`, { label: `${checker}, round ${round}`, phase: "Audit", agentType: `ui-ux:${checker}`, schema: findingShape }),
  ));
  const open = [measured, ...looks.filter(Boolean)].flatMap((one) => one.findings).filter((item) => item.level !== "P2");
  return keepByVote(open, round);
}

phase("Brief");
const parts = await parallel(BRIEF_ANGLES.map(([angle, type, focus]) => () =>
  agent(`You see only your own angle: ${focus}. Return short brief lines, the live product links you opened, and what you could not find. Never guess; put guesses under unknown.\n\n${about}`, { label: `Brief: ${angle}`, phase: "Brief", agentType: type, schema: partShape }),
));
const answered = parts.filter(Boolean);
if (!answered.length) throw new Error("no brief angle answered");
const brief = await ask(`Join these blind parts into one BRIEF.md with the nine parts of the expert brief (product, first user, platform, language and direction, two live products with links, the alive moment, success measure, hard limits, open questions). Then run the ${TOOL}check_brief tool on it and list what it reports missing or empty. Unknowns go under Open questions.\n${JSON.stringify(answered)}`, { label: "Brief join", phase: "Brief", agentType: "uiux-studio:studio-lead", schema: briefShape });
if (!brief.product_line.trim()) throw new Error("the brief has no product line, so there is nothing to design yet");
const files = [{ path: `${designDir}/BRIEF.md`, content: `${brief.brief_md.trim()}\n` }];
log(`brief missing: ${brief.missing.join(", ") || "nothing"}`);

phase("Flows");
const flows = await ask(`From this brief, write the flows, one per line with screens joined by ->, including the failure paths. Run ${TOOL}list_screens on them, then give every end-only screen a next action or a way back. List each screen once with its job and its states (loading, empty, error, success).\n${brief.brief_md}`, { label: "Flows", phase: "Flows", agentType: "ui-ux:ux-architect", schema: flowsShape });
const screens = [input.screens || []].flat().length ? [input.screens].flat().map((name) => ({ name, job: "", states: [] })) : flows.screens;
if (!screens.length) throw new Error("the flows gave no screens");
files.push({ path: `${designDir}/flows.md`, content: `# Flows\n\n${flows.flows_text.trim()}\n` });

phase("Directions");
const drafts = await parallel(DIRECTION_ANGLES.map(([mark, angle]) => () =>
  agent(`You work alone and see no other direction. Angle: ${angle}. Build it on the two live products in the brief, workable at 390 px, no Inter, no indigo, no three equal cards.\n${brief.brief_md}\nScreens: ${JSON.stringify(screens.map((one) => one.name))}`, { label: `Direction ${mark}`, phase: "Directions", agentType: "ui-ux:brand-director", schema: directionShape }),
));
const directions = DIRECTION_ANGLES.map(([mark], index) => drafts[index] && { letter: mark, ...drafts[index] }).filter(Boolean);
if (!directions.length) throw new Error("no direction came back");
const pick = await ask(`You are a stranger and do not know who wrote these. Rank them by what a first-time visitor would understand and remember.\n${JSON.stringify(directions.map(({ letter, skeleton, typography, palette, signature_move }) => ({ letter, skeleton, typography, palette, signature_move })))}`, { label: "Stranger judge", phase: "Directions", agentType: "ui-ux:first-look-judge", schema: pickShape });
const chosen = directions.find((one) => one.letter === (input.direction || pick.order[0])) || directions[0];
const contract = await ask(`Write DESIGN.md and tokens.css for this direction, light and dark, Arabic first. Check every text and background pair with ${TOOL}contrast_ratio and keep only pairs that pass. Write both into ${designDir}, then return them.\n${JSON.stringify(chosen)}\n${brief.brief_md}`, { label: "Design contract", phase: "Directions", agentType: "ui-ux:brand-director", schema: contractShape });
files.push({ path: `${designDir}/DESIGN.md`, content: `${contract.design_md.trim()}\n` });
files.push({ path: `${designDir}/tokens.css`, content: `${contract.tokens_css.trim()}\n` });

phase("Screens");
const built = await pipeline(screens, (one) =>
  agent(`Build only this screen inside ${designDir}/DESIGN.md and tokens.css, one file for the page, every state it lists, nothing outside the request. Check mixed Arabic and Latin labels with ${TOOL}text_direction_hint.\n${JSON.stringify(one)}\n\n${about}`, { label: `Build ${one.name}`, phase: "Screens", agentType: "ui-ux:ui-builder", schema: builtShape }),
);
const changed = new Set(built.filter(Boolean).flatMap((one) => one.files_changed));
const names = screens.map((one) => one.name);

phase("Audit");
let open = await auditScreens(names, changed, 1);
for (let round = 1; round <= MOST_ROUNDS && open.length; round += 1) {
  log(`round ${round}: ${open.length} findings survived the vote`);
  const fixed = await ask(`Fix these findings with tokens that exist. Add nothing else.\n${JSON.stringify(open)}`, { label: `Fix, round ${round}`, phase: "Audit", agentType: "ui-ux:ui-builder", schema: builtShape });
  fixed.files_changed.forEach((file) => changed.add(file));
  const next = await auditScreens(names, changed, round + 1);
  const progress = next.length < open.length;
  open = next;
  if (!progress) {
    log(`round ${round} made no progress, stopping`);
    break;
  }
}

phase("Report");
const verdict = await ask(`Run verdict.py with --source on the report folder of each screen and say ship or fix per page.\nScreens: ${JSON.stringify(names)}`, { label: "Verdict", phase: "Report", agentType: "ui-ux:ui-auditor", schema: verdictShape });
const report = await ask(`Write the studio report in expert mode: the decision first, the brief gaps, the direction and the products behind it, the screens, the findings still open. Then a summary in ${LANGUAGES[input.reply_language] || LANGUAGES.ar}, five lines at most.\nMissing in brief: ${JSON.stringify(brief.missing)}\nDirection: ${chosen.name} (stranger read: ${pick.first_read})\nPages: ${JSON.stringify(verdict.pages)}\nStill open: ${JSON.stringify(open)}`, { label: "Studio report", phase: "Report", agentType: "uiux-studio:studio-lead", schema: reportShape });
files.push({ path: `${reportDir}/idea-to-screens.md`, content: `${report.report_md.trim()}\n` });
const ships = verdict.pages.length > 0 && !open.length && verdict.pages.every((page) => page.verdict === "ship");
return { verdict: ships ? "ship" : "fix", pages: verdict.pages, brief_missing: brief.missing, direction: { letter: chosen.letter, name: chosen.name }, screens: names, files_changed: [...changed].sort(), still_open: open, files, summary: report.summary };
