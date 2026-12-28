export const meta = {
  name: "ad-montage-campaign-sprint",
  description: "Run a campaign sprint for a video ad: a blind hooks tournament judged by viewers, then (after his pick) a script and storyboard per platform cut, a claims and captions audit by refuters, and a bounded fix loop",
  phases: [{ title: "Hooks blind" }, { title: "Judge hooks" }, { title: "Script and storyboard" }, { title: "Claims and captions audit" }, { title: "Fix loop" }],
};

const input = typeof args === "string" ? { brief_path: args } : args || {};
if (!input.brief_path) throw new Error("Missing input: brief_path");
if (!input.mood_path) throw new Error("Missing input: mood_path. Settle the mood with him through ad-montage:montage-mood first.");

const briefPath = input.brief_path;
const outputDir = input.output_dir ?? "ad-output";
const platforms = input.platforms ?? ["tiktok", "reels", "snapchat"];
const targetSeconds = Number(input.target_seconds ?? 15);
const text = { type: "string" };
const hookItem = { type: "object", required: ["first_frame", "spoken_line", "on_screen_text"], properties: { first_frame: text, spoken_line: text, on_screen_text: text } };
const hookShape = { type: "object", required: ["hooks"], properties: { hooks: { type: "array", items: hookItem } } };
const judgeShape = { type: "object", required: ["ranking", "bait"], properties: { ranking: { type: "array", items: text }, bait: { type: "array", items: text }, why: text } };
const cutShape = { type: "object", required: ["platform", "script_path", "storyboard_path"], properties: { platform: text, script_path: text, storyboard_path: text, seconds: { type: "number" } } };
const checkNames = ["unverified_claim", "caption_lines", "safe_zone", "pacing", "bait_hook", "cliche"];
const problemItem = { type: "object", required: ["check", "detail", "fix"], properties: { check: { type: "string", enum: checkNames }, detail: text, fix: text } };
const problemShape = { type: "object", required: ["problems"], properties: { problems: { type: "array", items: problemItem } } };
const voteItem = { type: "object", required: ["id", "real"], properties: { id: { type: "integer" }, real: { type: "boolean" } } };
const voteShape = { type: "object", required: ["votes"], properties: { votes: { type: "array", items: voteItem } } };

function bordaPoints(letters, rankings) {
  const points = {};
  for (const letter of letters) points[letter] = 0;
  for (const ranking of rankings) {
    for (let place = 0; place < ranking.length; place += 1) {
      if (points[ranking[place]] !== undefined) points[ranking[place]] += letters.length - place;
    }
  }
  return points;
}

function baitVotes(judges) {
  const counts = {};
  for (const judge of judges) {
    for (const letter of judge.bait) counts[letter] = (counts[letter] ?? 0) + 1;
  }
  return counts;
}

async function writeHooks() {
  phase("Hooks blind");
  const angles = ["a question the viewer already asks", "the boldest claim the proof list allows", "a pattern break in the first frame", "a relatable moment from the viewer's day"];
  const sets = await parallel(
    angles.map((angle) => () =>
      agent(`Read ${briefPath} and the agreed mood ${input.mood_path}. Write two three-second openings from this angle: ${angle}. Each works with the sound off, has at most eight spoken words (check with montage_script_pacing_check), and promises only what the ad shows.`, { label: angle.slice(0, 40), phase: "Hooks blind", agentType: "ad-montage:hook-strategist", schema: hookShape }),
    ),
  );
  const hooks = [];
  for (let number = 0; number < sets.length; number += 1) {
    if (!sets[number]) continue;
    for (const hook of sets[number].hooks.slice(0, 2)) hooks.push({ letter: "ABCDEFGH"[hooks.length], angle: angles[number], ...hook });
  }
  return hooks;
}

async function judgeHooks(hooks) {
  phase("Judge hooks");
  const viewers = ["a Snapchat viewer scrolling fast with the sound off", "a Reels viewer scrolling with the sound on", "a media buyer who picks by the likely reason to stop"];
  const blind = hooks.map((hook) => ({ letter: hook.letter, first_frame: hook.first_frame, spoken_line: hook.spoken_line, on_screen_text: hook.on_screen_text }));
  const votes = await parallel(
    viewers.map((viewer) => () =>
      agent(`You are ${viewer}. Brief: ${briefPath}. Rank these openings best first by letter; you do not know who wrote them. List as bait any opening that promises something the brief cannot show. Openings: ${JSON.stringify(blind)}`, { label: viewer.slice(0, 40), phase: "Judge hooks", schema: judgeShape }),
    ),
  );
  const judges = votes.filter(Boolean);
  const points = bordaPoints(hooks.map((hook) => hook.letter), judges.map((judge) => judge.ranking));
  const bait = baitVotes(judges);
  const fair = hooks.filter((hook) => (bait[hook.letter] ?? 0) < 2);
  return fair.map((hook) => ({ ...hook, points: points[hook.letter] })).sort((a, b) => b.points - a.points);
}

if (!input.chosen_hook) {
  const ranked = await judgeHooks(await writeHooks());
  if (ranked.length === 0) throw new Error("Every opening was judged bait. Check the proof list in the brief and run again.");
  log(`top hook: ${ranked[0].letter} with ${ranked[0].points} points`);
  return { verdict: "needs_choice", options: ranked.slice(0, 5), files: [], summary_ar: `كتب أربعة كتّاب ${ranked.length} افتتاحيات بدون ما يشوفون بعض، وقيّمها ثلاثة مشاهدين وشالوا أي هوك فيه طُعم. الأعلى: ${ranked[0].on_screen_text}. اختر الهوك وأكمل السكربت والستوري بورد لكل منصة.` };
}

async function scriptAndBoard(platform) {
  const folder = `${outputDir}/cuts/${platform}`;
  return agent(
    `Brief ${briefPath}, mood ${input.mood_path}. The approved opening is ${JSON.stringify(input.chosen_hook)}. For ${platform}, write ${folder}/script.md (${targetSeconds} seconds, checked with montage_script_pacing_check) and ${folder}/storyboard.md (second by second, every on-screen text box checked with montage_safe_zone_check for ${platform}, captions checked with montage_caption_check). Use only claims from the brief.`,
    { label: `cut ${platform}`, phase: "Script and storyboard", agentType: "ad-montage:ad-script-director", schema: cutShape },
  );
}

async function findProblems(cut) {
  const lenses = [`claims: every claim in the script and on screen must be in ${briefPath}`, `captions and safe zones: run montage_caption_check and montage_safe_zone_check for ${cut.platform}`, `pacing and bait: run montage_script_pacing_check with target ${targetSeconds} and confirm the ad delivers what the opening promises`];
  const found = await parallel(
    lenses.map((lens) => () =>
      agent(`Try to prove that the ${cut.platform} cut is NOT ready. Script ${cut.script_path}, storyboard ${cut.storyboard_path}. Lens: ${lens}. Report only problems you measured or can quote.`, { label: `${cut.platform}: ${lens.slice(0, 20)}`, phase: "Claims and captions audit", schema: problemShape }),
    ),
  );
  const pooled = [];
  for (const report of found.filter(Boolean)) pooled.push(...report.problems);
  return pooled.map((problem, number) => ({ id: number + 1, ...problem }));
}

function keepMajority(problems, judges) {
  const kept = [];
  for (const problem of problems) {
    let yes = 0;
    for (const judge of judges) {
      if (judge.votes.some((vote) => vote.id === problem.id && vote.real)) yes += 1;
    }
    if (yes >= 2) kept.push(problem);
  }
  return kept;
}

async function confirmedProblems(cut) {
  const problems = await findProblems(cut);
  if (problems.length === 0) return [];
  const judges = await parallel(
    [1, 2, 3].map((seat) => () =>
      agent(`Read ${cut.script_path}, ${cut.storyboard_path} and ${briefPath}. For each claimed problem, vote real only if you can quote or measure it yourself. Problems: ${JSON.stringify(problems)}`, { label: `${cut.platform} refuter ${seat}`, phase: "Claims and captions audit", agentType: "ad-montage:ad-concept-judge", schema: voteShape }),
    ),
  );
  return keepMajority(problems, judges.filter(Boolean));
}

async function polishCut(cut) {
  let open = cut.open;
  const rounds = [];
  for (let round = 1; round <= 3 && open.length > 0; round += 1) {
    const fixed = await agent(`Fix only these problems in ${cut.script_path} and ${cut.storyboard_path}, keep the approved opening and every true claim: ${JSON.stringify(open)}`, { label: `fix ${cut.platform} ${round}`, phase: "Fix loop", agentType: "ad-montage:ad-script-director", schema: cutShape });
    if (!fixed) break;
    const next = await confirmedProblems(cut);
    rounds.push({ round, before: open.length, after: next.length });
    const stuck = next.length >= open.length;
    open = next;
    if (stuck) break;
  }
  return { ...cut, open, rounds, ready: open.length === 0 };
}

phase("Script and storyboard");
const cuts = (await pipeline(platforms, (platform) => scriptAndBoard(platform))).filter(Boolean);
if (cuts.length === 0) throw new Error("No cut was written. Check the brief and run again.");

phase("Claims and captions audit");
const audited = (await pipeline(cuts, async (cut) => ({ ...cut, open: await confirmedProblems(cut) }))).filter(Boolean);

phase("Fix loop");
const polished = (await pipeline(audited, (cut) => polishCut(cut))).filter(Boolean);

const ready = polished.filter((cut) => cut.ready);
log(`${ready.length} of ${polished.length} cuts passed the audit`);
return {
  verdict: ready.length === polished.length ? "needs_approval" : "fix",
  cuts: polished.map((cut) => ({ platform: cut.platform, script: cut.script_path, storyboard: cut.storyboard_path, ready: cut.ready, open: cut.open, rounds: cut.rounds })),
  files: [],
  summary_ar: `جاهز ${ready.length} من ${polished.length} نسخ (سكربت وستوري بورد لكل منصة)، وكل مشكلة أكدها مراجعان من ثلاثة قبل إصلاحها. اعتمد السكربت والمشاهد قبل ما نبدأ الإنتاج.`,
};
