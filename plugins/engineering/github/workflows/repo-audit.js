export const meta = {
  name: "repo-audit",
  description:
    "Check a repository's commit authorship, GitHub Actions security and public files in parallel. Read only",
  phases: [{ title: "1. Parallel Audit Tracks" }, { title: "2. Consolidated Arabic Action Plan" }],
};

const input = typeof args === "string" ? { repo_path: args } : args || {};

function agentType(name) {
  return name === "self" ? "general-purpose" : `github:${name}`;
}

async function ask(prompt, options) {
  const reply = await agent(prompt, options);
  if (!reply) throw new Error(`${options.label} returned nothing`);
  return reply;
}

const repoPath = input.repo_path ?? ".";
const repoSlug = input.repo_slug ?? "";
phase("1. Parallel Audit Tracks");
const auditTracks = [
  [
    "authorship",
    "git-auditor",
    `Run identity, staged, log, and tree authorship checks on ${repoPath} with the git-guard script named in your own instructions. Report any AI attribution or tracked AI instruction files.`,
  ],
  [
    "actions-security",
    "self",
    `Inspect ${repoPath}/.github/workflows/*.yml for 2026 GitHub Actions security: missing 40-char SHA pinning, broad GITHUB_TOKEN permissions, or unsafe pull_request_target usage.`,
  ],
  [
    "repo-polish",
    "self",
    `Inspect README, LICENSE, .gitignore, and community health files in ${repoPath} (${repoSlug}) against github:repo-polish and github:readme-writer standards.`,
  ],
];
const results = (
  await parallel(
    auditTracks.map(
      (t) => () =>
        ask(t[2], {
          label: `Audit: ${t[0]}`,
          agentType: agentType(t[1]),
          schema: {
            type: "object",
            properties: {
              status: { type: "string" },
              findings: { type: "array", items: { type: "string" } },
            },
            required: ["status", "findings"],
          },
        }),
    ),
  )
).filter(Boolean);
phase("2. Consolidated Arabic Action Plan");
const summary = await ask(
  `Consolidate these read-only audit results without modifying any repo files: ${JSON.stringify(results)}. Produce prioritized blockers, warnings, and exact commands awaiting Muath's approval.`,
  {
    label: "Audit Consolidator",
    schema: {
      type: "object",
      properties: { pass_gate: { type: "boolean" }, arabic_report: { type: "string" } },
      required: ["pass_gate", "arabic_report"],
    },
  },
);
log(summary.arabic_report);
return { tracks: results, summary: summary };
