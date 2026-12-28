export const meta = {
  name: "poster-campaign-pack",
  description: "Turn one approved poster into a campaign pack: blind copy options judged by viewers, every size built, checks attacked by refuters, a bounded fix loop and a pack list",
  phases: [{ title: "Read master" }, { title: "Draft copy blind" }, { title: "Viewer panel" }, { title: "Build sizes" }, { title: "Refute" }, { title: "Fix loop" }, { title: "Pack" }],
};

const input = typeof args === "string" ? { poster_dir: args } : args || {};
if (!input.poster_dir) throw new Error("Missing input: poster_dir (the folder of the approved master poster)");

const posterDir = input.poster_dir;
const sizes = input.sizes ?? ["instagram-story", "instagram-post", "A3"];
const checkPreset = { "instagram-story": "story-9x16", "instagram-post": "instagram-4x5", square: "square-1x1", A2: "A2", A3: "A3", A4: "A4" };
const text = { type: "string" };
const copyShape = { type: "object", required: ["headline", "subhead", "cta"], properties: { headline: text, subhead: text, cta: text } };
const draftShape = { type: "object", required: ["headline", "subhead", "cta", "budget_ok"], properties: { headline: text, subhead: text, cta: text, budget_ok: { type: "boolean" } } };
const rankShape = { type: "object", required: ["ranking", "why"], properties: { ranking: { type: "array", items: text }, why: text } };
const buildShape = { type: "object", required: ["size", "html", "preview", "check_report"], properties: { size: text, html: text, preview: text, check_report: text } };
const checkNames = ["contrast", "type_size", "word_budget", "facts", "qr", "safe_zone", "arabic_line_height"];
const problemItem = { type: "object", required: ["check", "detail", "fix"], properties: { check: { type: "string", enum: checkNames }, detail: text, fix: text } };
const problemShape = { type: "object", required: ["problems"], properties: { problems: { type: "array", items: problemItem } } };
const voteItem = { type: "object", required: ["id", "real"], properties: { id: { type: "integer" }, real: { type: "boolean" }, evidence: text } };
const voteShape = { type: "object", required: ["votes"], properties: { votes: { type: "array", items: voteItem } } };

phase("Read master");
const master = await agent(
  `Poster folder: ${posterDir}. Run poster_flow.py status on it and read brief.md and poster.json. approved is true only when the review stage is approved. List every fact (date, place, price, link) exactly as written in brief.md.`,
  {
    label: "read master",
    phase: "Read master",
    schema: {
      type: "object",
      required: ["approved", "lang", "facts", "copy", "has_qr"],
      properties: { approved: { type: "boolean" }, lang: text, facts: { type: "array", items: text }, copy: copyShape, has_qr: { type: "boolean" } },
    },
  },
);
if (!master) throw new Error("Could not read the master poster.");
if (!master.approved) return { verdict: "blocked", files: [], summary_ar: "البوستر الأساسي ما انعتمد بعد. نكمّل مراحله أولًا ثم نطلع منه الحملة." };

function blindView(option) {
  return { letter: option.letter, headline: option.headline, subhead: option.subhead, cta: option.cta };
}

function rotate(list, steps) {
  const start = steps % list.length;
  return list.slice(start).concat(list.slice(0, start));
}

function bordaPoints(options, votes) {
  const points = {};
  for (const option of options) points[option.letter] = 0;
  for (const vote of votes) {
    for (let place = 0; place < vote.ranking.length; place += 1) {
      const letter = vote.ranking[place];
      if (points[letter] !== undefined) points[letter] += options.length - place;
    }
  }
  return points;
}

async function draftCopyOptions() {
  phase("Draft copy blind");
  const angles = ["keep the master promise and sharpen the verb", "answer the question the viewer already has", "lead with the single strongest fact in the brief"];
  const drafts = await parallel(
    angles.map((angle) => () =>
      agent(
        `Read ${posterDir}/brief.md. Write one poster copy set from this angle: ${angle}. Language: ${master.lang}. Use only these facts, verbatim: ${JSON.stringify(master.facts)}. Run poster_word_budget_check on it before you answer.`,
        { label: angle.slice(0, 40), phase: "Draft copy blind", agentType: "poster:poster-copywriter", schema: draftShape },
      ),
    ),
  );
  const options = [{ ...master.copy, angle: "master" }];
  for (let number = 0; number < drafts.length; number += 1) {
    if (drafts[number] && drafts[number].budget_ok) options.push({ ...drafts[number], angle: angles[number] });
  }
  return options.map((one, number) => ({ letter: "ABCDEFG"[number], headline: one.headline, subhead: one.subhead, cta: one.cta, angle: one.angle }));
}

async function rankCopyOptions(options) {
  phase("Viewer panel");
  const viewers = ["a passerby who gives a phone story three seconds", "the exact target viewer described in brief.md", "a skeptic who checks every word against the brief facts"];
  const votes = await parallel(
    viewers.map((viewer, seat) => () =>
      agent(
        `You are ${viewer}. Rank these poster copy options best first by letter. You do not know who wrote them. Put any option that bends a fact last. Options: ${JSON.stringify(rotate(options.map(blindView), seat))}`,
        { label: viewer.slice(0, 40), phase: "Viewer panel", schema: rankShape },
      ),
    ),
  );
  const answers = votes.filter(Boolean);
  const points = bordaPoints(options, answers);
  const ranked = options.map((one) => ({ ...one, points: points[one.letter] })).sort((a, b) => b.points - a.points);
  return { ranked, notes: answers.map((vote) => vote.why) };
}

if (!input.chosen_copy) {
  const panel = await rankCopyOptions(await draftCopyOptions());
  const best = panel.ranked[0];
  log(`top copy option: ${best.letter} with ${best.points} points`);
  return {
    verdict: "needs_choice",
    options: panel.ranked,
    viewer_notes: panel.notes,
    files: [],
    summary_ar: `جهزت ${panel.ranked.length} خيارات للنص وقيّمها ثلاثة مشاهدين بدون ما يعرفون مين كتبها. الأعلى: ${best.headline}. اختر واحد وأشغّل الحملة عليه بكل المقاسات.`,
  };
}
const chosenCopy = input.chosen_copy === "master" ? master.copy : input.chosen_copy;

async function buildSize(size) {
  return agent(
    `Build the ${size} variant of ${posterDir}/poster.json with poster_build.py variant --name ${size} --size ${size}. Then set its copy to ${JSON.stringify(chosenCopy)}, cut words if the size needs it but keep every fact, rebuild, run poster_check.py and export the preview.`,
    { label: `build ${size}`, phase: "Build sizes", agentType: "poster:poster-builder", schema: buildShape },
  );
}

function lensesFor(build) {
  const qrNote = master.has_qr ? " and confirm the QR scans at this size" : "";
  return [
    `contrast and type size: run poster_contrast_check on every text and background pair and compare type with poster_size_spec preset ${checkPreset[build.size] ?? build.size}`,
    `words and facts: run poster_word_budget_check on the copy and compare every fact with ${JSON.stringify(master.facts)}`,
    `QR, safe zone and Arabic line height: read ${build.check_report}${qrNote}`,
  ];
}

async function findProblems(build) {
  const found = await parallel(
    lensesFor(build).map((lens) => () =>
      agent(`Try to prove that the ${build.size} poster at ${build.html} is NOT ready. Lens: ${lens}. Report only problems you measured.`, { label: `${build.size}: ${lens.slice(0, 24)}`, phase: "Refute", schema: problemShape }),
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

async function confirmedProblems(build) {
  const problems = await findProblems(build);
  if (problems.length === 0) return [];
  const judges = await parallel(
    [1, 2, 3].map((seat) => () =>
      agent(`Look at ${build.preview}, ${build.check_report} and ${posterDir}/brief.md. For each claimed problem, say real only if you can see or measure it yourself. Problems: ${JSON.stringify(problems)}`, { label: `${build.size} refuter ${seat}`, phase: "Refute", agentType: "poster:poster-reviewer", schema: voteShape }),
    ),
  );
  return keepMajority(problems, judges.filter(Boolean));
}

async function polishSize(build) {
  let current = build;
  let open = build.open;
  const rounds = [];
  for (let round = 1; round <= 3 && open.length > 0; round += 1) {
    const fixed = await agent(
      `Fix only these problems on the ${current.size} poster from its poster.json, never by patching the HTML. Keep every fact. Rebuild, run poster_check.py, export the preview. Problems: ${JSON.stringify(open)}. Page: ${current.html}`,
      { label: `fix ${current.size} ${round}`, phase: "Fix loop", agentType: "poster:poster-builder", schema: buildShape },
    );
    if (!fixed) break;
    current = { ...current, ...fixed, size: current.size };
    const next = await confirmedProblems(current);
    rounds.push({ round, before: open.length, after: next.length });
    const stuck = next.length >= open.length;
    open = next;
    if (stuck) break;
  }
  return { ...current, open, rounds, ready: open.length === 0 };
}

phase("Build sizes");
const builds = (await pipeline(sizes, (size) => buildSize(size))).filter(Boolean);
if (builds.length === 0) throw new Error("No size was built. Check the master poster.json and run again.");

phase("Refute");
const checked = (await pipeline(builds, async (build) => ({ ...build, open: await confirmedProblems(build) }))).filter(Boolean);

phase("Fix loop");
const polished = (await pipeline(checked, (build) => polishSize(build))).filter(Boolean);

phase("Pack");
const ready = polished.filter((one) => one.ready);
const lines = ["# Campaign pack", "", `Copy: ${chosenCopy.headline} / ${chosenCopy.subhead} / ${chosenCopy.cta}`, "", "| Size | Page | Preview | Ready | Open problems |", "|---|---|---|---|---|"];
for (const one of polished) lines.push(`| ${one.size} | ${one.html} | ${one.preview} | ${one.ready ? "yes" : "no"} | ${one.open.map((problem) => problem.check).join(", ") || "none"} |`);
log(`${ready.length} of ${polished.length} sizes ready`);
return {
  verdict: ready.length === polished.length ? "ship" : "fix",
  sizes: polished.map((one) => ({ size: one.size, html: one.html, preview: one.preview, ready: one.ready, open: one.open, rounds: one.rounds })),
  files: [{ path: `${posterDir}/campaign-pack.md`, content: lines.join("\n") + "\n" }],
  summary_ar: `جاهز ${ready.length} من ${polished.length} مقاسات. كل مقاس انفحص، وثلاثة مراجعين أكدوا كل مشكلة قبل إصلاحها. شوف المعاينات وقل لي إذا أصدّرها.`,
};
