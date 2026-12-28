export const meta = {
  name: "presentation-talk-forge",
  description: "Forge a talk: three storylines drafted blind and attacked by an audience panel, then (after his pick) every slide written with speaker notes, timed against the minutes, refuted and fixed",
  phases: [{ title: "Draft storylines blind" }, { title: "Audience refute" }, { title: "Write slides" }, { title: "Assemble" }, { title: "Rehearse" }, { title: "Fix loop" }],
};

const input = typeof args === "string" ? { deck_dir: args } : args || {};
if (!input.deck_dir) throw new Error("Missing input: deck_dir (the deck folder with an approved brief.md)");

const deckDir = input.deck_dir;
const minutes = Number(input.minutes ?? 15);
const text = { type: "string" };
const storyShape = { type: "object", required: ["titles", "first_minute"], properties: { titles: { type: "array", items: text }, first_minute: text } };
const weakItem = { type: "object", required: ["letter", "slide", "problem"], properties: { letter: text, slide: { type: "integer" }, problem: text } };
const panelShape = { type: "object", required: ["ranking", "weak_points"], properties: { ranking: { type: "array", items: text }, weak_points: { type: "array", items: weakItem } } };
const slideShape = {
  type: "object",
  required: ["layout", "title", "points", "notes", "facts_used"],
  properties: { layout: text, title: text, points: { type: "array", items: text }, notes: text, facts_used: { type: "array", items: text } },
};
const buildShape = {
  type: "object",
  required: ["deck_html", "check_blockers", "timing_verdict", "spoken_minutes", "heavy_slides"],
  properties: { deck_html: text, check_blockers: { type: "integer" }, timing_verdict: text, spoken_minutes: { type: "number" }, heavy_slides: { type: "array", items: { type: "integer" } } },
};
const findingItem = { type: "object", required: ["slide", "problem", "change"], properties: { slide: { type: "integer" }, problem: text, change: text } };
const findingShape = { type: "object", required: ["findings"], properties: { findings: { type: "array", items: findingItem } } };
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

function sharedWeakPoints(panel) {
  const counts = {};
  const kept = [];
  for (const member of panel) {
    for (const weak of member.weak_points) {
      const key = `${weak.letter}-${weak.slide}`;
      counts[key] = (counts[key] ?? 0) + 1;
      if (counts[key] === 2) kept.push(weak);
    }
  }
  return kept;
}

async function draftStorylines() {
  phase("Draft storylines blind");
  const angles = ["open with a question the room already has", "open with the result, then show how", "open with one real story and return to it at the end"];
  const drafts = await parallel(
    angles.map((angle) => () =>
      agent(`Read ${deckDir}/brief.md. ${angle}. Write the slide titles in order, one full claim each, for a ${minutes} minute talk (about one slide per two minutes). Use only facts from the brief.`, { label: angle.slice(0, 40), phase: "Draft storylines blind", schema: storyShape }),
    ),
  );
  const stories = [];
  for (let number = 0; number < drafts.length; number += 1) {
    if (drafts[number]) stories.push({ letter: "ABC"[number], angle: angles[number], ...drafts[number] });
  }
  return stories;
}

async function attackStorylines(stories) {
  phase("Audience refute");
  const listeners = ["someone who knows nothing about the topic", "the expert who will ask the hardest question", "the person who decides and has five minutes"];
  const blind = stories.map((story) => ({ letter: story.letter, titles: story.titles, first_minute: story.first_minute }));
  const panel = await parallel(
    listeners.map((listener) => () =>
      agent(`You are ${listener}. Try to break each storyline: name the slide where you stop following, doubt a claim, or lose interest. Then rank them best first by letter. Storylines: ${JSON.stringify(blind)}`, { label: listener.slice(0, 40), phase: "Audience refute", schema: panelShape }),
    ),
  );
  const members = panel.filter(Boolean);
  const points = bordaPoints(stories.map((story) => story.letter), members.map((member) => member.ranking));
  const weak = sharedWeakPoints(members);
  return stories.map((story) => ({ ...story, points: points[story.letter], weak_points: weak.filter((one) => one.letter === story.letter) })).sort((a, b) => b.points - a.points);
}

if (!input.chosen_storyline) {
  const stories = await draftStorylines();
  if (stories.length < 2) throw new Error("Fewer than two storylines came back. Run again.");
  const ranked = await attackStorylines(stories);
  log(`top storyline: ${ranked[0].letter} with ${ranked[0].points} points`);
  return { verdict: "needs_choice", options: ranked, files: [], summary_ar: `كتبت ثلاث هياكل للعرض بدون ما يشوف أحدها الثاني، وهاجمها ثلاثة من الجمهور. الأعلى ${ranked[0].letter}. اختر واحد وأكمل الشرائح والملاحظات عليه.` };
}

const titles = input.chosen_storyline.titles ?? input.chosen_storyline;
const secondsPerSlide = Math.round((minutes * 60) / titles.length);

async function writeSlide({ title, number }) {
  return agent(
    `Deck folder: ${deckDir}. Write slide ${number + 1} of ${titles.length}, titled "${title}". Read brief.md and sources.md. Pick one layout deck_build.py knows. Write the speaker notes as he would say them aloud: short spoken lines, first person, about ${secondsPerSlide} seconds at 120 words a minute, ending with the bridge to "${titles[number + 1] ?? "the closing"}". Every fact must be in brief.md or sources.md.`,
    { label: `slide ${number + 1}`, phase: "Write slides", agentType: "presentation:deck-writer", schema: slideShape },
  );
}

async function assemble(slides, repair) {
  const task = repair ? `Repair only these findings in deck.json: ${JSON.stringify(repair)}.` : `Write these slides into deck.json in order (run deck_build.py init with --minutes ${minutes} first if deck.json is missing): ${JSON.stringify(slides)}.`;
  return agent(`Deck folder: ${deckDir}. ${task} Then run deck_build.py build, deck_check.py, and deck_timing with minutes ${minutes}. Report the numbers they printed.`, {
    label: repair ? "repair" : "assemble",
    phase: repair ? "Fix loop" : "Assemble",
    agentType: "presentation:deck-writer",
    schema: buildShape,
  });
}

function timingFindings(build) {
  const found = [];
  if (build.timing_verdict !== "fits") found.push({ slide: 0, problem: `notes take ${build.spoken_minutes} of ${minutes} minutes (${build.timing_verdict})`, change: "cut or add spoken lines to fit the minutes" });
  for (const slide of build.heavy_slides) found.push({ slide, problem: "notes run over twice the fair share of time", change: "cut this slide's notes to its share" });
  return found;
}

async function findRoomProblems(build) {
  const seats = ["a first-time listener who reports where they stop following", "an expert heckler who finds a wrong or unsourced claim", "a back-row viewer who reads the slides at small size"];
  const found = await parallel(
    seats.map((seat) => () =>
      agent(`You are ${seat}. Deck: ${build.deck_html}, brief: ${deckDir}/brief.md. Make fresh pictures with deck_export.py png, look, and list what would lose the room.`, { label: seat.slice(0, 40), phase: "Rehearse", schema: findingShape }),
    ),
  );
  const pooled = [];
  for (const report of found.filter(Boolean)) pooled.push(...report.findings);
  return pooled.map((finding, number) => ({ id: number + 1, ...finding }));
}

function keepMajority(claims, judges) {
  const kept = [];
  for (const claim of claims) {
    let yes = 0;
    for (const judge of judges) {
      if (judge.votes.some((vote) => vote.id === claim.id && vote.real)) yes += 1;
    }
    if (yes >= 2) kept.push(claim);
  }
  return kept;
}

async function rehearse(build) {
  const claims = await findRoomProblems(build);
  if (claims.length === 0) return timingFindings(build);
  const judges = await parallel(
    [1, 2, 3].map((seat) => () =>
      agent(`Deck folder: ${deckDir}. You did not make this deck. For each claimed problem, vote real only if you can see it on the slide pictures yourself. Claims: ${JSON.stringify(claims)}`, { label: `refuter ${seat}`, phase: "Rehearse", agentType: "presentation:deck-reviewer", schema: voteShape }),
    ),
  );
  return timingFindings(build).concat(keepMajority(claims, judges.filter(Boolean)));
}

phase("Write slides");
const numbered = titles.map((title, number) => ({ title, number }));
const slides = (await pipeline(numbered, (item) => writeSlide(item))).filter(Boolean);
if (slides.length < titles.length) throw new Error(`Only ${slides.length} of ${titles.length} slides were written. Run again to finish.`);

phase("Assemble");
let build = await assemble(slides, null);
if (!build) throw new Error("The deck could not be assembled.");

phase("Rehearse");
let open = await rehearse(build);
const rounds = [];

phase("Fix loop");
for (let round = 1; round <= 3 && open.length > 0; round += 1) {
  const repaired = await assemble(null, open);
  if (!repaired) break;
  build = repaired;
  const next = await rehearse(build);
  rounds.push({ round, before: open.length, after: next.length });
  const stuck = next.length >= open.length;
  open = next;
  if (stuck) break;
}

const ready = open.length === 0 && build.check_blockers === 0;
log(ready ? "deck ready for his review" : `${open.length} problems still open`);
return {
  verdict: ready ? "ready_for_review" : "fix",
  deck_html: build.deck_html,
  spoken_minutes: build.spoken_minutes,
  open_problems: open,
  rounds,
  files: [],
  summary_ar: ready
    ? `الشرائح والملاحظات جاهزة، والكلام ياخذ ${build.spoken_minutes} من ${minutes} دقيقة. باقي مراجعتك قبل التصدير.`
    : `بقي ${open.length} ملاحظات بعد ${rounds.length} جولات إصلاح. أعرضها عليك ونقرر.`,
};
