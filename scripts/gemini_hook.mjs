import { spawnSync } from "node:child_process";
import fs from "node:fs";

const input = fs.readFileSync(0, "utf8");
const result = spawnSync("node", [process.argv[2]], { input, encoding: "utf8" });
const context = (result.stdout || "").trim();
console.log(JSON.stringify(context ? { hookSpecificOutput: { additionalContext: context } } : {}));
