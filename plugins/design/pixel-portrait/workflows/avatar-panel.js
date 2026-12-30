export const meta = {
  name: "avatar-panel",
  description: "Four blind reviewers on finished avatars at once: pixel craft critic, likeness judge, small-size tester and QA auditor, merged into one fix list",
  phases: [{ title: "1. Four reviewers" }, { title: "2. Merged fixes" }],
};

const input = args || {};
const files = input.files ?? [];
const text = { type: "string" };
const list = (items) => ({ type: "array", items });
const review = { type: "object", properties: { best: text, fixes: list(text) }, required: ["fixes"] };

phase("1. Four reviewers");
const [craft, likeness, thumbs, qa] = await parallel([
  () => agent(`Contact sheet or files: ${JSON.stringify(files)}`, { label: "Craft", agentType: "pixel-portrait:pixel-critic", schema: review }),
  () => agent(`Source: ${input.source}. Candidates: ${JSON.stringify(files)}. Brief: ${input.brief_path}.`, { label: "Likeness", agentType: "pixel-portrait:likeness-judge", schema: review }),
  () => agent(`Candidates: ${JSON.stringify(files)}`, { label: "Thumbnails", agentType: "pixel-portrait:thumbnail-tester", schema: review }),
  () => agent(`Pack folder: ${input.pack_dir ?? "(none)"}. Files: ${JSON.stringify(files)}`, { label: "QA", agentType: "pixel-portrait:qa-auditor", schema: review }),
]);

phase("2. Merged fixes");
const fixes = [...(qa?.fixes ?? []), ...(thumbs?.fixes ?? []), ...(likeness?.fixes ?? []), ...(craft?.fixes ?? [])];
log(fixes.length === 0 ? "اللجنة راضية" : `اللجنة طلعت ${fixes.length} تعديل`);
return { picks: { craft: craft?.best, likeness: likeness?.best, small_size: thumbs?.best }, fixes };
