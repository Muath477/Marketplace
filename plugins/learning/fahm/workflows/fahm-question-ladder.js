export const meta = {
  name: "fahm-question-ladder",
  description: "Turn a vague question into a ladder of sub-questions, answer each with iq or eli12, keep only the answers that survive three refuters, then write the gist and a mini quiz",
  phases: [{ title: "Ladder" }, { title: "Answer" }, { title: "Refute" }, { title: "Gist" }, { title: "Quiz" }],
};

const input = typeof args === "string" ? { question: args } : args || {};
if (!input.question) throw new Error("Missing input: question");
const slug = input.slug || "ladder";
const language = input.language || "ar";
const rungCount = { quick: 3, standard: 4, deep: 6 }[input.depth || "standard"] || 4;
const about = `Question: ${input.question}\nReply language: ${language}\nMaterial from the user: ${input.material || "(none)"}`;

const text = { type: "string" };
const route = { type: "string", enum: ["eli12", "iq"] };
const draftShape = {
  type: "object",
  properties: { rungs: { type: "array", items: { type: "object", properties: { question: text, route, why: text }, required: ["question", "route", "why"] } } },
  required: ["rungs"],
};
const ladderShape = {
  type: "object",
  properties: { sentence: text, rungs: { type: "array", items: { type: "object", properties: { step: { type: "integer" }, question: text, route }, required: ["step", "question", "route"] } } },
  required: ["sentence", "rungs"],
};
const answerShape = {
  type: "object",
  properties: { answer: text, example: text, claims: { type: "array", items: { type: "object", properties: { claim: text, url: text }, required: ["claim", "url"] } } },
  required: ["answer", "example", "claims"],
};
const voteShape = {
  type: "object",
  properties: { votes: { type: "array", items: { type: "object", properties: { step: { type: "integer" }, broken: { type: "boolean" }, reason: text }, required: ["step", "broken", "reason"] } } },
  required: ["votes"],
};
const gistShape = { type: "object", properties: { gist_md: text }, required: ["gist_md"] };
const notesShape = { type: "object", properties: { notes: { type: "array", items: text } }, required: ["notes"] };
const quizShape = {
  type: "object",
  properties: { items: { type: "array", items: { type: "object", properties: { situation: text, question: text, answer: text }, required: ["situation", "question", "answer"] } } },
  required: ["items"],
};

phase("Ladder");
const lenses = [
  "a complete beginner who has never heard of it: start from the most basic rung",
  "a curious student who asks why at every step: causes and reasons first",
  "someone who must use it tomorrow: how it works and where people go wrong",
];
const drafts = (
  await parallel(
    lenses.map((lens) => () =>
      agent(`Draft a ladder of 3 to 6 sub-questions for this question, simplest first, in the user's words. Route a rung to eli12 when a plain explanation answers it, to iq when it needs research with sources. You may start from the build_question_ladder tool of the fahm plugin. Your lens: ${lens}\n\n${about}`, {
        label: `Draft: ${lens.split(":")[0]}`,
        phase: "Ladder",
        schema: draftShape,
      }),
    ),
  )
).filter(Boolean);
if (!drafts.length) throw new Error("no ladder draft came back");
const ladder = await agent(
  `Merge these blind ladder drafts into one ladder of ${rungCount} rungs, simplest first. Drop repeats, keep the user's words, and write the whole idea as one sentence a stranger understands.\nDrafts: ${JSON.stringify(drafts)}\n\n${about}`,
  { label: "Merge the ladder", phase: "Ladder", schema: ladderShape },
);
if (!ladder || !ladder.rungs.length) throw new Error("the ladder came back empty");
log(`${ladder.rungs.length} rungs from ${drafts.length} drafts`);

phase("Answer");
function answerRung(rung) {
  const agentType = rung.route === "iq" ? "iq:topic-researcher" : "eli12:eli12-tutor";
  const task = rung.route === "iq"
    ? "Answer this rung from pages you open. Every claim carries the link you opened."
    : "Answer this rung in plain words with one everyday example. Claims need a link only when you opened one.";
  return agent(`${task}\nRung ${rung.step}: ${rung.question}\n\n${about}`, { label: `Rung ${rung.step}`, phase: "Answer", agentType, schema: answerShape })
    .then((reply) => reply && { ...rung, ...reply });
}
const answered = (await pipeline(ladder.rungs, answerRung)).filter(Boolean);
if (!answered.length) throw new Error("no rung was answered");
log(`${answered.length} of ${ladder.rungs.length} rungs answered`);

phase("Refute");
const refuters = [
  ["Accuracy", "iq:fact-checker", "Open every link and try to prove each answer wrong or unsupported."],
  ["Fit", undefined, "Try to show that each answer does not really answer its own rung question."],
  ["Beginner", "eli12:eli12-checker", "Try to show that a beginner would leave each answer with a wrong idea."],
];
function refuteWith([label, agentType, task]) {
  const options = { label: `Refute: ${label}`, phase: "Refute", schema: voteShape };
  if (agentType) options.agentType = agentType;
  return agent(`${task} You did not write these answers. Vote broken true or false for every step.\n${JSON.stringify(answered)}`, options);
}
const ballots = (await parallel(refuters.map((refuter) => () => refuteWith(refuter)))).filter(Boolean);
if (!ballots.length) throw new Error("no refuter answered, so nothing was checked");
function brokenVotes(step) {
  return ballots.filter((ballot) => ballot.votes.some((vote) => vote.step === step && vote.broken)).length;
}
const kept = answered.filter((rung) => brokenVotes(rung.step) * 2 <= ballots.length);
const dropped = answered.filter((rung) => !kept.includes(rung)).map((rung) => rung.question);
log(`${kept.length} rungs survived, ${dropped.length} dropped by majority vote`);
if (!kept.length) return { verdict: "nothing survived", ladder, dropped, files: [], arabic_summary: "ولا جواب صمد قدام المدققين، نعيد السؤال بكلمات أوضح." };

phase("Gist");
const keptText = kept.map((rung) => `${rung.step}. ${rung.question}\n${rung.answer}\n${rung.claims.map((one) => `${one.claim} (${one.url})`).join("\n")}`).join("\n\n");
let gist = await agent(`Write the gist of this ladder: three lines, then at most five points with their links.\n\n${keptText}`, { label: "Write the gist", phase: "Gist", agentType: "fahm:gist-writer", schema: gistShape });
if (!gist) throw new Error("the gist writer returned nothing");
let lastCount = Infinity;
let rounds = 0;
let openNotes = [];
for (let round = 1; round <= 3; round += 1) {
  rounds = round;
  const checks = (
    await parallel([
      () => agent(`List only the words or lines a beginner would not get. Also run the check_gist_length tool of the fahm plugin and add its problems.\n\n${gist.gist_md}`, { label: `Plain words ${round}`, phase: "Gist", agentType: "eli12:eli12-checker", schema: notesShape }),
      () => agent(`Find where this gist sounds model-written. List only what to fix.\n\n${gist.gist_md}`, { label: `Voice ${round}`, phase: "Gist", agentType: "iq:voice-auditor", schema: notesShape }),
    ])
  ).filter(Boolean);
  openNotes = checks.flatMap((check) => check.notes);
  log(`round ${round}: ${openNotes.length} notes`);
  if (!openNotes.length || openNotes.length >= lastCount || round === 3) break;
  lastCount = openNotes.length;
  const fixed = await agent(`Fix only these notes in the gist.\nNotes: ${JSON.stringify(openNotes)}\nGist:\n${gist.gist_md}\nMaterial:\n${keptText}`, { label: `Fix ${round}`, phase: "Gist", agentType: "fahm:gist-writer", schema: gistShape });
  if (!fixed) break;
  gist = fixed;
}

phase("Quiz");
const quiz = await agent(`Write a mini quiz of three everyday situations that show whether the gist landed. One short question and its answer each, no trick questions.\nGist:\n${gist.gist_md}\n\n${about}`, { label: "Mini quiz", phase: "Quiz", agentType: "eli12:eli12-tutor", schema: quizShape });
const quizItems = quiz ? quiz.items : [];

const ladderMd = [`# ${ladder.sentence}`, "", ...kept.map((rung) => `## ${rung.step}. ${rung.question}\n\n${rung.answer}\n\n${rung.example}\n${rung.claims.map((one) => `- ${one.claim} ${one.url}`).join("\n")}`)].join("\n");
const quizMd = quizItems.map((item, index) => `${index + 1}. ${item.situation}\n   ${item.question}\n   الجواب: ${item.answer}`).join("\n");
const verdict = dropped.length || openNotes.length ? "ready with gaps" : "ready";
return {
  verdict,
  sentence: ladder.sentence,
  ladder: kept.map(({ step, question, route }) => ({ step, question, route })),
  dropped,
  gist_md: gist.gist_md,
  open_notes: openNotes,
  quiz: quizItems,
  rounds,
  files: [
    { path: `iq-notes/${slug}/ladder.md`, content: `${ladderMd}\n` },
    { path: `iq-notes/${slug}/gist.md`, content: `${gist.gist_md.trim()}\n\n${quizMd}\n` },
  ],
  arabic_summary: `سلّم من ${ladder.rungs.length} درجات، صمد منها ${kept.length}. الزبدة انفحصت ${rounds} مرات، وبقي ${openNotes.length} ملاحظة. ومعها ${quizItems.length} مواقف تختبر الفهم.`,
};
