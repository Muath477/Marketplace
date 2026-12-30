export const meta = {
  name: "photo-to-pixel",
  description: "A photo becomes three pixel variants, a blind critic picks one, it is animated and exported, then checked independently with one repair round",
  phases: [
    { title: "1. Art direction" },
    { title: "2. Three variants" },
    { title: "3. Blind critic" },
    { title: "4. Polish, animate, export" },
    { title: "5. Independent check" },
  ],
};

const input = typeof args === "string" ? { input_path: args } : args || {};
if (!input.input_path) throw new Error("Missing input: input_path");

const photo = input.input_path;
const folder = input.output_dir ?? "pixel-out";
const mood = input.mood ?? "clean";
const background = input.background ?? "dusk";
const name = input.name ?? "";
const role = input.role ?? "";

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const list = (items) => ({ type: "array", items });
const text = { type: "string" };

phase("1. Art direction");
const direction = await ask(
  `Photo: ${photo}. Mood he picked: ${mood}. Background he picked: ${background}. Write three variants for make_variants that differ in one real choice each.`,
  {
    label: "Art director",
    agentType: "pixel-portrait:art-director",
    schema: { type: "object", properties: { subject_notes: text, variants: list({ type: "object" }), why: list(text) }, required: ["variants"] },
  },
);

phase("2. Three variants");
const render = await ask(
  `Photo mode. Run make_variants with input_path ${photo}, output_dir ${folder}/variants and these variants: ${JSON.stringify(direction.variants)}. Return the contact sheet and the folders.`,
  {
    label: "Renderer",
    agentType: "pixel-portrait:pixel-renderer",
    schema: { type: "object", properties: { contact_sheet: text, folders: list(text) }, required: ["contact_sheet", "folders"] },
  },
);

phase("3. Blind critic");
const verdict = await ask(`Judge this contact sheet: ${render.contact_sheet}`, {
  label: "Critic",
  agentType: "pixel-portrait:pixel-critic",
  schema: { type: "object", properties: { scores: list(text), winner: text, one_fix: text, reason: text }, required: ["winner", "one_fix"] },
});

const winnerIndex = Math.max(0, verdict.winner.trim().toUpperCase().charCodeAt(0) - 65);
const winnerFolder = render.folders[winnerIndex] ?? render.folders[0];
const winnerSpec = direction.variants[winnerIndex] ?? direction.variants[0];

phase("4. Polish, animate, export");
const finish = await ask(
  `Winner folder: ${winnerFolder}. Its spec: ${JSON.stringify(winnerSpec)}. Critic's one fix: ${verdict.one_fix}.
Write the final render to ${folder}/final, then animate it into ${folder}/final/animation and export the pack into ${folder}/final/pack with name "${name}" and role "${role}".`,
  {
    label: "Polisher",
    agentType: "pixel-portrait:sprite-polisher",
    schema: { type: "object", properties: { final_folder: text, gif: text, sprite: text, pack: text, notes: list(text) }, required: ["final_folder", "pack"] },
  },
);

phase("5. Independent check");
const checkSchema = {
  type: "object",
  properties: { verdict: text, audit: text, missing_files: list(text), fix_for_renderer: text },
  required: ["verdict", "audit"],
};
let check = await ask(`Check the avatar in ${finish.final_folder}.`, {
  label: "QA",
  agentType: "pixel-portrait:qa-auditor",
  schema: checkSchema,
});

if (check.verdict !== "ship" && check.fix_for_renderer) {
  await ask(`Repair once in ${finish.final_folder}: ${check.fix_for_renderer}. Then animate and export again into the same folders.`, {
    label: "Repair",
    agentType: "pixel-portrait:sprite-polisher",
    schema: { type: "object", properties: { notes: list(text) } },
  });
  check = await ask(`Check the avatar in ${finish.final_folder} again.`, { label: "QA again", agentType: "pixel-portrait:qa-auditor", schema: checkSchema });
}

log(check.verdict === "ship" ? "الصورة جاهزة" : "الصورة تحتاج تعديل يدوي");
return { ship: check.verdict === "ship", direction, verdict, finish, check };
