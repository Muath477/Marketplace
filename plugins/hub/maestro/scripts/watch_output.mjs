import fs from "node:fs";
import path from "node:path";

const STATE_FILE = path.join(process.cwd(), ".maestro", "state.json");
const seen = new Set();

function chosenFolder() {
  if (!fs.existsSync(STATE_FILE)) return "maestro-out";
  const state = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
  return state.output_folder || "maestro-out";
}

function filesNow() {
  const folder = path.join(process.cwd(), chosenFolder());
  if (!fs.existsSync(folder)) return [];
  return fs.readdirSync(folder);
}

function reportNewFiles() {
  for (const file of filesNow()) {
    if (seen.has(file)) continue;
    seen.add(file);
    console.log(`Maestro saved: ${path.join(chosenFolder(), file)}`);
  }
}

for (const file of filesNow()) seen.add(file);
setInterval(reportNewFiles, 3000);
