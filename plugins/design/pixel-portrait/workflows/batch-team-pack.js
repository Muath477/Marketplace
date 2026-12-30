export const meta = {
  name: "batch-team-pack",
  description: "A folder of team photos becomes matching pixel avatars with one locked style, rendered in parallel groups, each checked, plus one team sheet",
  phases: [
    { title: "1. Lock one look for the team" },
    { title: "2. Render in parallel groups" },
    { title: "3. Check every avatar" },
    { title: "4. Team sheet" },
  ],
};

const input = typeof args === "string" ? { input_dir: args } : args || {};
if (!input.input_dir) throw new Error("Missing input: input_dir");
if (!input.photos || input.photos.length === 0) throw new Error("Missing input: photos (the list of photo paths in input_dir)");

const folder = input.output_dir ?? "team-pixel";
const style = input.style ?? "clean";
const background = input.background ?? "dusk";
const groupSize = 4;

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const list = (items) => ({ type: "array", items });
const text = { type: "string" };

phase("1. Lock one look for the team");
log(`النمط ${style} والخلفية ${background} لكل الفريق، ${input.photos.length} صورة`);

phase("2. Render in parallel groups");
const groups = [];
for (let start = 0; start < input.photos.length; start += groupSize) groups.push(input.photos.slice(start, start + groupSize));

const rendered = await parallel(
  groups.map((group, index) => () =>
    ask(
      `For each photo, run convert_photo_to_pixel with style ${style}, background ${background}, focus face, output_dir ${folder}/<photo file name without extension>, then export_avatar_pack on its grid.png into <that folder>/pack. Photos: ${JSON.stringify(group)}.`,
      {
        label: `Group ${index + 1}`,
        agentType: "pixel-portrait:pixel-renderer",
        schema: { type: "object", properties: { folders: list(text), notes: list(text) }, required: ["folders"] },
      },
    ),
  ),
);
const folders = rendered.flatMap((group) => group.folders);

phase("3. Check every avatar");
const check = await ask(`Check each avatar folder: ${JSON.stringify(folders)}. One row per folder.`, {
  label: "QA",
  agentType: "pixel-portrait:qa-auditor",
  schema: { type: "object", properties: { rows: list(text), failing: list(text) }, required: ["rows", "failing"] },
});

phase("4. Team sheet");
const sheet = await ask(
  `Run make_contact_sheet with the preview_512.png of each folder ${JSON.stringify(folders)}, labels from the folder names, output_path ${folder}/team_sheet.png.`,
  { label: "Team sheet", agentType: "pixel-portrait:pixel-renderer", schema: { type: "object", properties: { sheet: text }, required: ["sheet"] } },
);

log(`${folders.length - check.failing.length} من ${folders.length} جاهزة`);
return { folders, check, team_sheet: sheet.sheet };
