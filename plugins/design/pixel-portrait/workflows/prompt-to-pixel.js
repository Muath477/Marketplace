export const meta = {
  name: "prompt-to-pixel",
  description: "A description becomes two hand-drawn pixel avatars from opposite compositions, a blind critic picks one, it blinks and bobs, then it is exported and checked",
  phases: [
    { title: "1. Drawing brief" },
    { title: "2. Two drawings in parallel" },
    { title: "3. Blind critic" },
    { title: "4. Animate and export" },
    { title: "5. Independent check" },
  ],
};

const input = typeof args === "string" ? { description: args } : args || {};
if (!input.description) throw new Error("Missing input: description");

const folder = input.output_dir ?? "pixel-out";
const background = input.background ?? "stars";

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const list = (items) => ({ type: "array", items });
const text = { type: "string" };

phase("1. Drawing brief");
const direction = await ask(`Prompt mode. Description: ${input.description}. Background: ${background}. Write one drawing brief.`, {
  label: "Art director",
  agentType: "pixel-portrait:art-director",
  schema: { type: "object", properties: { brief: text, subject_notes: text }, required: ["brief"] },
});

phase("2. Two drawings in parallel");
const compositions = ["face fills most of the frame, shoulders cut low", "head and shoulders with air around, the signature item large"];
const drawings = await parallel(
  compositions.map((composition, index) => () =>
    ask(
      `Prompt mode. Brief: ${direction.brief}. Composition: ${composition}. Output folder: ${folder}/drawing_${"AB"[index]}. Background: ${background}.`,
      {
        label: `Renderer ${"AB"[index]}`,
        agentType: "pixel-portrait:pixel-renderer",
        schema: { type: "object", properties: { files: list(text), preview: text, eye_cells: list(list({ type: "integer" })) }, required: ["preview"] },
      },
    ),
  ),
);

const sheet = await ask(
  `Run make_contact_sheet with images ${JSON.stringify(drawings.map((drawing) => drawing.preview))}, labels ["A","B"], output_path ${folder}/drawings_sheet.png. Return the path.`,
  { label: "Sheet", agentType: "pixel-portrait:pixel-renderer", schema: { type: "object", properties: { sheet: text }, required: ["sheet"] } },
);

phase("3. Blind critic");
const verdict = await ask(`Judge this contact sheet: ${sheet.sheet}`, {
  label: "Critic",
  agentType: "pixel-portrait:pixel-critic",
  schema: { type: "object", properties: { winner: text, one_fix: text, reason: text }, required: ["winner", "one_fix"] },
});

const chosen = drawings[verdict.winner.trim().toUpperCase() === "B" ? 1 : 0];
const chosenFolder = `${folder}/drawing_${verdict.winner.trim().toUpperCase() === "B" ? "B" : "A"}`;

phase("4. Animate and export");
const finish = await ask(
  `Folder ${chosenFolder}. Fix to apply if it is a setting: ${verdict.one_fix}. Animate with blink_cells ${JSON.stringify(chosen.eye_cells ?? [])} into ${chosenFolder}/animation, export into ${chosenFolder}/pack with name "${input.name ?? ""}" and role "${input.role ?? ""}".`,
  {
    label: "Polisher",
    agentType: "pixel-portrait:sprite-polisher",
    schema: { type: "object", properties: { final_folder: text, gif: text, pack: text, notes: list(text) }, required: ["final_folder"] },
  },
);

phase("5. Independent check");
const check = await ask(`Check the avatar in ${finish.final_folder}.`, {
  label: "QA",
  agentType: "pixel-portrait:qa-auditor",
  schema: { type: "object", properties: { verdict: text, audit: text, fix_for_renderer: text }, required: ["verdict", "audit"] },
});

log(check.verdict === "ship" ? "الصورة جاهزة" : `تحتاج تعديل: ${check.fix_for_renderer ?? ""}`);
return { ship: check.verdict === "ship", direction, verdict, finish, check };
