import { spawnSync } from "node:child_process";
import fs from "node:fs";

const [program, ...args] = process.argv.slice(2);
const input = fs.readFileSync(0, "utf8");
const result = program ? spawnSync(program, args, { input, encoding: "utf8" }) : {};
const context = (result.stdout || "").trim();
console.log(JSON.stringify(context ? { hookSpecificOutput: { additionalContext: context } } : {}));
