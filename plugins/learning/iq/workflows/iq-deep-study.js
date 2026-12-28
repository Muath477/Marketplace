export const meta = {
  name: "iq-deep-study",
  description: "Study a topic in depth: break it into questions, research each one, let three fact checkers vote on every claim, write the sections blind and in parallel, fix the voice, and return the page outline with its source list last",
  phases: [{ title: "Questions" }, { title: "Research" }, { title: "Refute" }, { title: "Write" }, { title: "Voice" }, { title: "Page" }],
};

const input = typeof args === "string" ? { topic: args } : args || {};
if (!input.topic) throw new Error("Missing input: topic");
const slug = input.slug || "topic";
const workdir = `iq-notes/${slug}`;
const questionCount = { quick: 3, standard: 5, deep: 7 }[input.depth || "standard"] || 5;
const about = [`Topic: ${input.topic}`, `Plugin folder: ${input.plugin_dir || "the folder of the iq plugin"}`, `Page language: ${input.language || "ar"}`, `Today: ${input.today || "use the current date"}`].join("\n");

const text = { type: "string" };
const questionsShape = { type: "object", properties: { questions: { type: "array", items: text } }, required: ["questions"] };
const claim = { type: "object", properties: { claim: text, evidence: text, url: text, title: text, read: text }, required: ["claim", "evidence", "url", "title", "read"] };
const researchShape = { type: "object", properties: { rows: { type: "array", items: claim }, unsettled: text }, required: ["rows", "unsettled"] };
const answer = { type: "string", enum: ["supported", "partly", "not on the page", "contradicted", "dead link", "could not open"] };
const voteShape = {
  type: "object",
  properties: { rows: { type: "array", items: { type: "object", properties: { number: { type: "integer" }, answer, quote: text }, required: ["number", "answer", "quote"] } } },
  required: ["rows"],
};
const section = { type: "object", properties: { title: text, zbda: text, figure: text, body: text, why: text, sources: { type: "array", items: { type: "integer" } } }, required: ["title", "zbda", "figure", "body", "why", "sources"] };
const sectionsShape = { type: "object", properties: { sections: { type: "array", items: section } }, required: ["sections"] };
const voiceShape = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["continue", "stop"] },
    hits: { type: "array", items: { type: "object", properties: { sentence: text, tell: text, replacement: text }, required: ["sentence", "tell", "replacement"] } },
    score: { type: "integer" },
    keep: text,
  },
  required: ["verdict", "hits", "score", "keep"],
};

phase("Questions");
const breakdown = await agent(
  `Write the ${questionCount} questions a person must answer to say they understand this topic, simplest first. One line each, no overlap. They become the sections of the page.\n\n${about}`,
  { label: "Break down the topic", phase: "Questions", schema: questionsShape },
);
if (!breakdown || breakdown.questions.length < 3) throw new Error("the breakdown gave fewer than three questions");
const questions = breakdown.questions.slice(0, questionCount);
log(`${questions.length} questions`);

phase("Research");
function researchQuestion(question) {
  return agent(`Research this question only: ${question}\nReturn the page title with every row.\n\n${about}`, {
    label: `Research: ${question}`,
    phase: "Research",
    agentType: "iq:topic-researcher",
    schema: researchShape,
  }).then((found) => found && { question, ...found });
}
const researched = (await pipeline(questions, researchQuestion)).filter(Boolean);
if (!researched.length) throw new Error("no question came back from research");
const claims = researched.flatMap((one) => one.rows.map((row) => ({ ...row, question: one.question })));
const numbered = claims.map((row, index) => ({ number: index + 1, claim: row.claim, url: row.url }));
log(`${claims.length} claims from ${researched.length} of ${questions.length} questions`);

phase("Refute");
const lenses = [
  "Open each link and look for the sentence, number or table that carries the claim.",
  "Check that each date, version and number is still the current one on the page today.",
  "Look on each page for anything that limits or contradicts the claim.",
];
const ballots = (
  await parallel(
    lenses.map((lens, index) => () =>
      agent(`${lens} Try to break every claim. Answer every number.\n${JSON.stringify(numbered)}`, { label: `Refuter ${index + 1}`, phase: "Refute", agentType: "iq:fact-checker", schema: voteShape }),
    ),
  )
).filter(Boolean);
if (!ballots.length) throw new Error("no fact checker answered, so no claim was checked");
function supportVotes(number) {
  return ballots.filter((ballot) => ballot.rows.some((row) => row.number === number && (row.answer === "supported" || row.answer === "partly"))).length;
}
const kept = claims.filter((row, index) => supportVotes(index + 1) * 2 > ballots.length);
const dropped = claims.filter((row) => !kept.includes(row)).map((row) => `${row.claim} (${row.url})`);
log(`${kept.length} claims survived, ${dropped.length} dropped by majority vote`);
if (!kept.length) return { verdict: "nothing survived", dropped, files: [], arabic_summary: "ولا ادعاء صمد قدام المدققين الثلاثة، الموضوع يحتاج مصادر أقوى." };

const sources = [];
for (const row of kept) {
  if (!sources.some((source) => source.url === row.url)) sources.push({ n: sources.length + 1, title: row.title, url: row.url, read: row.read, what: row.claim });
}
const citable = kept.map((row) => ({ claim: row.claim, evidence: row.evidence, question: row.question, source: sources.find((source) => source.url === row.url).n }));

phase("Write");
const written = (
  await parallel(
    questions.map((question) => () =>
      agent(`Write the section that answers: ${question}\nUse only these claims and cite each by its source number. Describe the drawing in figure, or write "none".\n${JSON.stringify(citable.filter((row) => row.question === question))}\n\n${about}`, {
        label: `Write: ${question}`,
        phase: "Write",
        agentType: "iq:section-writer",
        schema: { type: "object", properties: { section }, required: ["section"] },
      }),
    ),
  )
).filter(Boolean);
if (!written.length) throw new Error("no section was written");
let sections = written.map((one) => one.section);
log(`${sections.length} sections written blind`);

phase("Voice");
let lastScore = -1;
let voice = null;
for (let round = 1; round <= 3; round += 1) {
  const prose = sections.map((one) => [one.title, one.zbda, one.body, one.why].join("\n")).join("\n\n");
  voice = await agent(`Read this text and find where it sounds model-written.\n\n${prose}`, { label: `Voice audit ${round}`, phase: "Voice", agentType: "iq:voice-auditor", schema: voiceShape });
  if (!voice) break;
  log(`round ${round}: ${voice.score}/50, ${voice.hits.length} tells`);
  if (voice.score >= 35 || voice.verdict === "stop" || voice.score <= lastScore || round === 3) break;
  lastScore = voice.score;
  const fixed = await agent(`Replace only these sentences, keep every source number and what already works.\nHits: ${JSON.stringify(voice.hits)}\nKeep: ${voice.keep}\nSections: ${JSON.stringify(sections)}`, { label: `Fix voice ${round}`, phase: "Voice", agentType: "iq:section-writer", schema: sectionsShape });
  if (!fixed || fixed.sections.length !== sections.length) break;
  sections = fixed.sections;
}

phase("Page");
const outline = sections.map((one) => `## ${one.title}\n\n**الزبدة:** ${one.zbda}\n\n**الرسمة:** ${one.figure}\n\n${one.body}\n\n**ليش يهمّك:** ${one.why}\n\nالمصادر: ${one.sources.join(", ")}`);
const sourceLines = sources.map((source) => `${source.n}. [${source.title}](${source.url}) ما يدعمه: ${source.what}. فُتح: ${source.read}`);
const outlineMd = `# ${input.topic}\n\n${outline.join("\n\n")}\n\n## المصادر\n\n${sourceLines.join("\n")}\n`;
const notesMd = kept.map((row) => `- ${row.claim} | ${row.evidence} | ${row.url} | ${row.read}`).join("\n");
const score = voice ? voice.score : 0;
log(`page outline ready with ${sources.length} sources`);
return {
  verdict: score >= 35 && !dropped.length ? "ready" : "ready with notes",
  topic: input.topic,
  questions,
  sections,
  sources_json: sources,
  dropped,
  voice_score: score,
  files: [
    { path: `${workdir}/notes.md`, content: `${notesMd}\n` },
    { path: `${workdir}/sources.json`, content: `${JSON.stringify(sources, null, 2)}\n` },
    { path: `${workdir}/parts/outline.md`, content: outlineMd },
  ],
  arabic_summary: `${questions.length} أسئلة، ${kept.length} ادعاء صمد من ${claims.length} بعد تصويت ثلاثة مدققين، ${sections.length} أقسام، الأسلوب ${score} من 50، و${sources.length} مصادر في آخر الصفحة. الخطوة الجاية: الرسمات ثم الصفحة ثم الفحص.`,
};
