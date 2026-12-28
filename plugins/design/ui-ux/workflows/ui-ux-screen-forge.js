export const meta = {
  name: "ui-ux-screen-forge",
  description: "Open live products in the field, draft three blind directions, let a stranger judge and three checkers refute, build the screens, then fix them until contrast, RTL and accessibility pass",
  phases: [{ title: "Market scan" }, { title: "Blind directions" }, { title: "Judge and refute" }, { title: "Contract and screens" }, { title: "Check and fix" }, { title: "Verdict" }],
};

const input = typeof args === "string" ? { idea: args } : args || {};
const idea = String(input.idea || input.task || "").trim();
if (!idea) throw new Error("Missing input: idea (what the product is and who opens it first)");

const MOST_ROUNDS = 3;
const SIDES = ["direct", "local", "best"];
const REFUTERS = ["access-checker", "arabic-checker", "states-checker"];
const CHECKERS = ["access-checker", "arabic-checker", "states-checker", "contract-checker"];
const ANGLES = [
  ["A", "restrained", "Quiet color, a strong grayscale hierarchy and the fewest elements."],
  ["B", "expressive", "A strong Arabic and Latin type pairing and one part of the screen the person can touch or drive."],
  ["C", "system", "Semantic tokens, calm density, and every state designed the same way on every screen."],
];
const LANGUAGES = { ar: "short Saudi Arabic", en: "plain English", both: "short Saudi Arabic, then the same in plain English" };
const designDir = input.design_dir || "docs/design";
const replyIn = LANGUAGES[input.reply_language] || LANGUAGES.ar;
const about = [
  `Idea: ${idea}`,
  `Platform: ${input.platform || "web"}`,
  `Plugin folder: ${input.plugin_dir || "the folder of the ui-ux plugin"}`,
  `Project folder: ${input.workdir || "."}`,
  `Design files: ${designDir}`,
  `Page address: ${input.live_url || "start the project to get one"}`,
  `Report folder: ${input.report_dir || "ui-reports"}`,
  `His conditions: ${input.user_constraints || "none"}`,
].join("\n");

const text = { type: "string" };
const texts = { type: "array", items: text };
const level = { type: "string", enum: ["P0", "P1", "P2"] };
const product = { type: "object", properties: { name: text, url: text, side: text }, required: ["name", "url", "side"] };
const listShape = { type: "object", properties: { products: { type: "array", items: product } }, required: ["products"] };
const rowKeys = ["name", "url", "side", "opened", "checked_on", "layout", "type_and_color", "signature", "weak_spot"];
const rowShape = { type: "object", properties: { ...Object.fromEntries(rowKeys.map((key) => [key, text])), opened: { type: "boolean" } }, required: rowKeys };
const directionKeys = ["name", "skeleton", "typography", "palette", "signature_move"];
const directionShape = { type: "object", properties: { ...Object.fromEntries(directionKeys.map((key) => [key, text])), live_products: texts, claims: texts }, required: [...directionKeys, "live_products", "claims"] };
const letter = { type: "string", enum: ["A", "B", "C"] };
const pickShape = { type: "object", properties: { order: { type: "array", items: letter }, first_read: text }, required: ["order", "first_read"] };
const vote = { type: "object", properties: { number: { type: "integer" }, holds: { type: "boolean" }, why: text }, required: ["number", "holds", "why"] };
const voteShape = { type: "object", properties: { votes: { type: "array", items: vote } }, required: ["votes"] };
const contractShape = { type: "object", properties: { design_md: text, tokens_css: text, screens: texts }, required: ["design_md", "tokens_css", "screens"] };
const builtShape = { type: "object", properties: { files_changed: texts, not_done: text }, required: ["files_changed", "not_done"] };
const finding = { type: "object", properties: { level, where: text, detail: text, change: text }, required: ["level", "where", "detail", "change"] };
const findingShape = { type: "object", properties: { findings: { type: "array", items: finding }, not_checked: text }, required: ["findings", "not_checked"] };
const answer = { type: "string", enum: ["real", "wrong", "not proven"] };
const proofShape = { type: "object", properties: { rows: { type: "array", items: { type: "object", properties: { number: { type: "integer" }, answer }, required: ["number", "answer"] } } }, required: ["rows"] };
const pageVerdict = { type: "object", properties: { page: text, verdict: { type: "string", enum: ["ship", "fix"] }, reason: text }, required: ["page", "verdict", "reason"] };
const verdictShape = { type: "object", properties: { pages: { type: "array", items: pageVerdict }, summary: text }, required: ["pages", "summary"] };

async function ask(prompt, options) {
  const reply = await agent(`${prompt}\n\n${about}`, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

function uniqueByAddress(products) {
  const seen = new Set();
  const kept = [];
  for (const item of products) {
    const key = item.url.trim().toLowerCase().replace(/\/+$/, "");
    if (!seen.has(key)) {
      seen.add(key);
      kept.push(item);
    }
  }
  return kept;
}

function marketTable(rows) {
  const lines = ["| Product | Link | Side | Checked on | Layout | Type and color | Signature | Weak spot |", "|---|---|---|---|---|---|---|---|"];
  for (const row of rows) {
    lines.push(`| ${row.name} | ${row.url} | ${row.side} | ${row.checked_on} | ${row.layout} | ${row.type_and_color} | ${row.signature} | ${row.weak_spot} |`);
  }
  return lines.join("\n");
}

function countHolds(voters, number) {
  let holds = 0;
  for (const voter of voters) {
    const found = voter.votes.find((one) => one.number === number);
    if (found && found.holds) holds += 1;
  }
  return holds;
}

async function refuteDirection(direction) {
  const claims = direction.claims.map((claim, index) => ({ number: index + 1, claim }));
  const answers = await parallel(REFUTERS.map((checker) => () =>
    agent(`Try to break each claim of this design direction. holds is true only when you could not break it. Answer every number.\n${JSON.stringify({ direction, claims })}\n\n${about}`, { label: `${checker} on ${direction.letter}`, phase: "Judge and refute", agentType: `ui-ux:${checker}`, schema: voteShape }),
  ));
  const voters = answers.filter(Boolean);
  const kept = claims.filter((claim) => countHolds(voters, claim.number) * 2 > voters.length);
  return { ...direction, kept_claims: kept.map((claim) => claim.claim), voters: voters.length };
}

async function proveFindings(open, round) {
  if (!open.length) return [];
  const numbered = open.map((item, index) => ({ number: index + 1, ...item }));
  const proof = await ask(`Try to prove each finding wrong by opening its evidence. Answer every number.\n${JSON.stringify(numbered)}`, { label: `Verify, round ${round}`, phase: "Check and fix", agentType: "ui-ux:finding-verifier", schema: proofShape });
  const real = new Set(proof.rows.filter((row) => row.answer === "real").map((row) => row.number));
  return numbered.filter((item) => real.has(item.number));
}

async function checkScreens(screens, changed, round) {
  const measured = await ask(`Measure each screen with the live-check commands (live_check.py, keyboard_check.py, stress_check.py, tokens_check.py) and return every P0 and P1 row on contrast, RTL, accessibility and states. Change no code.\nScreens: ${JSON.stringify(screens)}`, { label: `Measure, round ${round}`, phase: "Check and fix", agentType: "ui-ux:ui-auditor", schema: findingShape });
  const looks = await parallel(CHECKERS.map((checker) => () =>
    agent(`Check these files and their reports: ${JSON.stringify([...changed])}\n\n${about}`, { label: `${checker}, round ${round}`, phase: "Check and fix", agentType: `ui-ux:${checker}`, schema: findingShape }),
  ));
  const open = [measured, ...looks.filter(Boolean)].flatMap((one) => one.findings).filter((item) => item.level !== "P2");
  return proveFindings(open, round);
}

phase("Market scan");
const lists = await parallel(SIDES.map((side) => () =>
  agent(`Your side is ${side}. Name four to six products that are live today for this idea, newest and most used first. Names and addresses only; do not open them yet.\n\n${about}`, { label: `Find: ${side}`, phase: "Market scan", agentType: "ui-ux:market-scout", schema: listShape }),
));
const given = [input.products || []].flat().map((url) => ({ name: url, url, side: "given" }));
const products = uniqueByAddress([...given, ...lists.filter(Boolean).flatMap((list) => list.products)]).slice(0, 12);
const opened = await pipeline(products, (item) =>
  agent(`Open only this product once and fill one row: ${JSON.stringify(item)}. Measure it with live_check.py --light-only when the browser reaches it. Set opened to false when it does not open, and never fill a row from memory.\n\n${about}`, { label: `Open ${item.name}`, phase: "Market scan", agentType: "ui-ux:market-scout", schema: rowShape }),
);
const rows = opened.filter(Boolean).filter((row) => row.opened);
if (rows.length < 2) throw new Error("fewer than two live products opened, so no direction can rest on the market");
const marketMd = marketTable(rows);
const files = [{ path: `${designDir}/market.md`, content: `# Market\n\n${marketMd}\n` }];
log(`${rows.length} of ${products.length} products opened`);

phase("Blind directions");
const drafts = await parallel(ANGLES.map(([mark, angle, stance]) => () =>
  agent(`You work alone and see no other direction. Your angle: ${angle}. ${stance}\nPropose one direction built on at least two products from these rows, workable at 390 px, with no Inter, no indigo and no three equal cards. Give three to five claims a checker can test: contrast, RTL, states, first read.\n${marketMd}\n\n${about}`, { label: `Direction ${mark}`, phase: "Blind directions", agentType: "ui-ux:brand-director", schema: directionShape }),
));
const directions = ANGLES.map(([mark], index) => drafts[index] && { letter: mark, ...drafts[index] }).filter(Boolean);
if (directions.length < 2) throw new Error("fewer than two directions came back, so there is nothing to judge");

phase("Judge and refute");
const blind = directions.map(({ letter: mark, skeleton, typography, palette, signature_move }) => ({ letter: mark, skeleton, typography, palette, signature_move }));
const pick = await ask(`You are a stranger with five seconds and you do not know who wrote these. Rank them by what a first-time visitor would understand and remember.\n${JSON.stringify(blind)}`, { label: "Stranger judge", phase: "Judge and refute", agentType: "ui-ux:first-look-judge", schema: pickShape });
const order = input.direction ? [input.direction] : pick.order;
const ranked = order.map((mark) => directions.find((one) => one.letter === mark)).filter(Boolean);
let chosen = null;
for (const direction of ranked.slice(0, 2)) {
  const tested = await refuteDirection(direction);
  log(`${direction.letter}: ${tested.kept_claims.length} of ${direction.claims.length} claims survived ${tested.voters} refuters`);
  if (tested.voters && tested.kept_claims.length * 2 >= direction.claims.length) {
    chosen = tested;
    break;
  }
}
if (!chosen) throw new Error("the top directions lost most of their claims to the refuters; run again with clearer conditions");

phase("Contract and screens");
const contract = await ask(`Write DESIGN.md and tokens.css for this direction: light and dark, Arabic and Latin type, Arabic line height 1.7 to 1.9, no letter spacing on Arabic, two radii at most. Promise only the claims that survived. Write both files into ${designDir}, then return them with the screens of the first version, one file each.\n${JSON.stringify(chosen)}\n${marketMd}`, { label: "Design contract", phase: "Contract and screens", agentType: "ui-ux:brand-director", schema: contractShape });
files.push({ path: `${designDir}/DESIGN.md`, content: `${contract.design_md.trim()}\n` });
files.push({ path: `${designDir}/tokens.css`, content: `${contract.tokens_css.trim()}\n` });
const askedScreens = [input.screens || []].flat();
const screens = askedScreens.length ? askedScreens : contract.screens;
const built = await pipeline(screens, (screen) =>
  agent(`Build only this screen inside ${designDir}/DESIGN.md and tokens.css, one file for the page, nothing outside the request: ${JSON.stringify(screen)}\n\n${about}`, { label: `Build ${typeof screen === "string" ? screen : screen.name}`, phase: "Contract and screens", agentType: "ui-ux:ui-builder", schema: builtShape }),
);
const changed = new Set(built.filter(Boolean).flatMap((one) => one.files_changed));
const notDone = built.filter(Boolean).map((one) => one.not_done.trim()).filter(Boolean);

phase("Check and fix");
let open = await checkScreens(screens, changed, 1);
for (let round = 1; round <= MOST_ROUNDS && open.length; round += 1) {
  log(`round ${round}: ${open.length} proven problems`);
  const fixed = await ask(`Fix these proven problems with tokens that exist. Add nothing else.\n${JSON.stringify(open)}`, { label: `Fix, round ${round}`, phase: "Check and fix", agentType: "ui-ux:ui-builder", schema: builtShape });
  fixed.files_changed.forEach((file) => changed.add(file));
  const next = await checkScreens(screens, changed, round + 1);
  const progress = next.length < open.length;
  open = next;
  if (!progress) {
    log(`round ${round} made no progress, stopping`);
    break;
  }
}

phase("Verdict");
const verdict = await ask(`Run verdict.py with --source on the report folder of each screen and say ship or fix per page. Then write the summary in ${replyIn}: which direction won and why, which products it rests on, what was built, and what is still open.\nDirection: ${chosen.name}\nStill open: ${JSON.stringify(open)}\nNot done: ${JSON.stringify(notDone)}`, { label: "Verdict", phase: "Verdict", agentType: "ui-ux:ui-auditor", schema: verdictShape });
const ships = verdict.pages.length > 0 && !open.length && verdict.pages.every((page) => page.verdict === "ship");
return {
  verdict: ships ? "ship" : "fix",
  pages: verdict.pages,
  direction: { letter: chosen.letter, name: chosen.name, kept_claims: chosen.kept_claims, stranger_read: pick.first_read },
  market: rows.map(({ name, url, checked_on }) => ({ name, url, checked_on })),
  files_changed: [...changed].sort(),
  still_open: open,
  not_done: notDone,
  files,
  summary: verdict.summary,
};
