export const meta = {
  name: "team-room",
  description: "Run one debate room: blind positions, anonymous attacks, then a judge from outside the room.",
  phases: [
    { title: "Blind positions" },
    { title: "Anonymous attacks" },
    { title: "Devil's advocate" },
    { title: "Judge" },
  ],
};

const ROOMS = {
  "commit-room": {
    question: "Which commits should these changes become, in which order, with which files and messages?",
    criteria: [
      "One purpose per commit.",
      "Each commit leaves the project working.",
      "Subjects are imperative, about 50 characters, no final period.",
      "Nothing from the guard's list is staged.",
      "Nothing outside the request is included.",
    ],
    decision:
      "the commit plan: for each commit, the file list (and the hunks when a file is split with git add -p) and the message.",
    members: [
      {
        name: "diff-reader",
        stance: "Group by what the change does: every hunk belongs to one purpose, even across files.",
      },
      {
        name: "splitter",
        stance:
          "Smallest commits that each build and make sense alone. Prefers more commits over mixed ones.",
      },
      {
        name: "message-writer",
        stance:
          "Writes the subject first. A change that cannot get a short imperative subject is mixed and must be split again.",
      },
      {
        name: "authorship-guard",
        stance:
          "Looks for what must not be committed: `.env`, keys, build output, AI instruction files, attribution text, added code comments.",
      },
      {
        name: "scope-skeptic",
        stance: "Finds hunks that nobody asked for and proposes leaving them out.",
      },
    ],
  },
  "github-profile-panel": {
    question: "What does this profile say in ten seconds, and what should change first?",
    criteria: [
      "A stranger knows who he is and what he builds in ten seconds.",
      "The pins prove it with finished, explained work.",
      "Nothing private is public.",
      "The language is plain, specific and true.",
      "Every claim is backed by a repository or by his own words.",
    ],
    decision:
      "the new bio, the outline of the README, the ordered pin list with a reason each, the repositories to hide, and the scores.",
    members: [
      {
        name: "ten-second-visitor",
        stance:
          "Reads the first screen like a stranger deciding to stay or leave. Reports what he understood about the person and where he stopped.",
      },
      {
        name: "senior-developer",
        stance:
          "Judges the proof: do the pinned repositories show real work, are they finished, tested and explained. Attacks pins that are forks, empty or abandoned.",
      },
      {
        name: "privacy-guard",
        stance:
          "Looks for what should not be public: a private email, a workplace, a location more exact than needed, private-looking repository names, secrets in a README.",
      },
      {
        name: "voice-editor",
        stance:
          "Reads the bio and the README for plain, specific language. Rejects hype, buzzwords and any line that fits every developer.",
      },
    ],
  },
  "pr-room": {
    question: "Is this branch ready to open as a pull request, and what must change first?",
    criteria: [
      "No blocker from the guard or `git_guard.py`.",
      "The diff matches the request, with nothing extra.",
      "Risks are named in the description, or removed.",
      "A reviewer who was not here can follow it.",
      "Title and description are short, plain and verified.",
    ],
    members: [
      {
        name: "cold-reviewer",
        stance: "Sees only the diff, no explanation. Anything that needs explaining is a finding.",
      },
      {
        name: "risk-hunter",
        stance: "What breaks: migrations, new variables, removed behavior, missing error paths, secrets.",
      },
      {
        name: "scope-checker",
        stance: "Compares the diff with the request. Anything extra, or anything missing, is a finding.",
      },
      {
        name: "authorship-guard",
        stance:
          "Commit authors, trailers, credits, session links, AI instruction files, branch name, comments added to code.",
      },
      {
        name: "description-writer",
        stance: "Writes the title and description from the diff alone and flags what it could not infer.",
      },
    ],
  },
  "release-room": {
    question: "Is this ready to release, with which version number, and what do the notes say?",
    criteria: [
      "The checks pass and nothing unfinished is included.",
      "The version number matches the biggest change.",
      "Anything that can break a user is in the notes with the fix.",
      "The notes are plain and contain nothing that did not happen.",
      "The tag will be created by his identity.",
    ],
    decision:
      "Verdict: ready or Verdict: not ready, the version number, the final notes, the blocking items if any, and the scores.",
    members: [
      {
        name: "changelog-reader",
        stance:
          "Groups the changes by what a user would notice. Reports changes that no commit message explains.",
      },
      {
        name: "semver-strict",
        stance:
          "Argues for the smallest honest bump. Any change that can break an existing user forces the first number.",
      },
      {
        name: "risk-hunter",
        stance:
          "Looks for what can break users or leak: migrations, removed options, changed defaults, secrets, failing checks, unfinished work on the default branch.",
      },
      {
        name: "notes-writer",
        stance:
          "Writes the release notes for a user in plain words and lists what the user must do to upgrade.",
      },
    ],
  },
  "repo-launch-room": {
    question: "Is this folder ready to become a repository, and what must change before the first push?",
    criteria: [
      "Nothing secret or personal would be pushed.",
      "The ignore file covers the AI instruction files and the stack's build output.",
      "The README lets a newcomer use the project with commands that exist.",
      "No attribution anywhere.",
      "Nothing is in the repository that was not asked for.",
    ],
    members: [
      {
        name: "maintainer",
        stance: "What must be tracked, what must be ignored, and whether the layout is easy to review.",
      },
      {
        name: "newcomer",
        stance: "Reads only the README. Can they install and use it? Every gap is a finding.",
      },
      {
        name: "security-checker",
        stance:
          "Secrets, tokens, `.env`, private paths, personal data, anything unsafe in a public or private repository.",
      },
      {
        name: "authorship-guard",
        stance:
          "AI instruction files, attribution text, the author on existing commits, missing ignore entries.",
      },
      {
        name: "readme-writer",
        stance: "Writes the README from the files that exist and refuses to invent commands or features.",
      },
    ],
  },
  "settings-room": {
    question: "Which settings should this repository have for this owner, and which should stay off?",
    criteria: [
      "Accidents that destroy history or leak secrets are blocked.",
      "The owner is never locked out of his own repository.",
      "Automation has the least permission it needs.",
      "Every setting can be undone, and the way is written down.",
      "Nothing is turned on only because it exists.",
    ],
    decision: "the final table with setting, value, the command or page path, the undo step, and the scores.",
    members: [
      {
        name: "security-hawk",
        stance:
          "Turns on every protection that exists: rules on the main branch, secret scanning, push protection, dependency alerts.",
      },
      {
        name: "solo-pragmatist",
        stance:
          "He is one person. Any rule that blocks his own work costs more than it protects. Argues for the smallest set that stops real accidents.",
      },
      {
        name: "automation-skeptic",
        stance:
          "Looks at Actions and tokens: write permissions, third-party actions, workflows that can approve or push.",
      },
      {
        name: "recovery-planner",
        stance: "Asks what happens when a setting locks him out or breaks a deployment, and how to undo it.",
      },
    ],
  },
  "tidy-room": {
    question: "For each repository: keep, polish, archive, rename or make private, and in what order?",
    criteria: [
      "The public list shows his best work first.",
      "Nothing is hidden that something still depends on.",
      "Nothing is renamed without a reason a visitor would notice.",
      "The order starts with the cheapest and safest steps.",
      "Nothing is deleted.",
    ],
    decision:
      "one class per repository, the order of the steps, the breakage list for each rename or visibility change, and the scores.",
    members: [
      {
        name: "archivist",
        stance:
          "Argues for archiving or hiding everything that is finished, abandoned or weak. A clean account beats a full one.",
      },
      {
        name: "keeper",
        stance:
          "Argues that each repository has a value: learning history, a link someone uses, a base for later. Resists removing what is linked.",
      },
      {
        name: "visitor-view",
        stance:
          "Sees only the public list a stranger sees, sorted by recent push. Reports which repositories help and which hurt the first impression.",
      },
      {
        name: "link-guard",
        stance:
          "For each proposed archive, rename or visibility change, lists what would break: links, Pages sites, package names, clones, stars and forks.",
      },
    ],
  },
};

const LETTERS = "ABCDEFGH";
const POLITE_PHRASES = ["great point", "well reasoned", "excellent point", "i agree with", "fully agree"];

function readInput() {
  if (typeof args !== "string") return args || {};
  const [room, ...rest] = args.trim().split(/\s+/);
  return { room_type: room, inputs: rest.length > 0 ? [rest.join(" ")] : [] };
}

function bullets(items) {
  const list = Array.isArray(items) ? items : [items];
  const lines = list.filter(Boolean).map((item) => `- ${item}`);
  return lines.length > 0 ? lines.join("\n") : "- (none)";
}

function textSchema(fields) {
  const properties = {};
  for (const field of fields) properties[field] = { type: "string" };
  return { type: "object", properties, required: fields };
}

function transcript(replies, fields) {
  return seats
    .map((seat, index) => ({ letter: seat.letter, reply: replies[index] }))
    .filter((entry) => entry.reply)
    .sort((first, second) => first.letter.localeCompare(second.letter))
    .map((entry) => {
      const parts = fields.map((field) => `${field}: ${hideNames(entry.reply[field])}`);
      return `# Member ${entry.letter}\n${parts.join("\n")}`;
    })
    .join("\n\n");
}

function hideNames(text) {
  let hidden = text;
  for (const seat of seats) hidden = hidden.replaceAll(seat.name, "this member");
  return hidden;
}

function findEasyAgreement(replies) {
  const answered = replies.filter(Boolean);
  const weak = answered.filter((reply) => {
    const attack = reply.attack.toLowerCase();
    const isPolite = POLITE_PHRASES.some((phrase) => attack.includes(phrase));
    return attack.length < 50 || (isPolite && attack.length < 180);
  });
  const votes = {};
  for (const reply of answered) votes[reply.backs] = (votes[reply.backs] || 0) + 1;
  const topVotes = Math.max(0, ...Object.values(votes));
  if (weak.length > 0) return `${weak.length} weak attack(s)`;
  if (answered.length > 2 && topVotes === answered.length) return "everyone backs the same member";
  return "";
}

const input = readInput();
const room = ROOMS[input.room_type] || {};
const question = input.question || room.question;
const criteria = input.criteria || room.criteria || ["Clear", "Useful", "Possible"];
const members = input.members || room.members || [];

if (!question || members.length < 3 || members.length > LETTERS.length) {
  throw new Error(`Pick a room: ${Object.keys(ROOMS).join(", ")}. Or pass a question and 3 to 8 members.`);
}

const shift = question.length % members.length;
const seats = members.map((member, index) => ({
  ...member,
  letter: LETTERS[(index + shift) % members.length],
}));
const frame = `Question: ${question}

Criteria:
${bullets(criteria)}

What the user asked for or ruled out:
${bullets(input.user_constraints)}

Inputs. Open every file path listed here before you write:
${bullets(input.inputs)}`;

function runSeats(round, buildPrompt, fields) {
  return parallel(
    seats.map(
      (seat, index) => () =>
        agent(buildPrompt(seat, index), {
          label: `${round}: ${seat.name}`,
          phase: round,
          agentType: seat.agent || "general-purpose",
          schema: textSchema(fields),
        }),
    ),
  );
}

phase("Blind positions");
log(`${members.length} members, ${members.length * 2 + 1} to ${members.length * 3 + 1} agent runs`);
const positionFields = ["position", "reasons", "risks"];
const positions = await runSeats(
  "Blind positions",
  (seat) => `You are ${seat.name} in a debate room. Your fixed stance: ${seat.stance}

${frame}

Work alone and argue your stance from facts in the inputs. Do not change any file.
Never invent a number, a name, a price or a link. Stay under 300 words in total.`,
  positionFields,
);
const firstRound = transcript(positions, positionFields);
if (positions.filter(Boolean).length < 2) throw new Error("Too few members answered. Run the room again.");

phase("Anonymous attacks");
const attackFields = ["strongest_rival", "attack", "changed_my_mind", "revised_position", "backs"];
const attacks = await runSeats(
  "Anonymous attacks",
  (seat) => `You are ${seat.name}. Your stance: ${seat.stance}
Your own position is Member ${seat.letter}. Skip it.

${frame}

Positions:
${firstRound}

strongest_rival: the letter and why it is the best competitor to yours.
attack: one concrete flaw in each other position, tied to a criterion. No compliments.
changed_my_mind: what evidence changed, or "nothing" with the reason.
revised_position: your final position in under 120 words.
backs: only the letter you would choose now.`,
  attackFields,
);
const secondRound = transcript(attacks, attackFields);

const easyAgreement = findEasyAgreement(attacks);
let thirdRound = "";
if (easyAgreement) {
  phase("Devil's advocate");
  log(`Extra round: ${easyAgreement}`);
  const finalFields = ["final_position", "still_disagree"];
  const finals = await runSeats(
    "Devil's advocate",
    (seat, index) => `You are ${seat.name}, Member ${seat.letter}. Your stance: ${seat.stance}
${index === 0 ? "Attack the option most members now prefer and show how it fails." : "Defend or revise your position against the strongest attack."}

${frame}

Last round:
${secondRound}`,
    finalFields,
  );
  thirdRound = transcript(finals, finalFields);
}

phase("Judge");
const verdict = await agent(
  `You are the judge. You were not in the room and you do not know who the members are.

${frame}

First round:
${firstRound}

Second round:
${secondRound}

Third round:
${thirdRound || "(not needed)"}

decision: ${room.decision || "the winner and why, then the runner-up."}
scores: a markdown table of members by criterion, 1 to 5, with a few words of evidence.
dissent: the strongest argument against your decision.
question_for_user: the one matter of taste the evidence cannot settle, as a single question.
summary_ar: at most eight short lines in simple Arabic for the user.
Do not average to be fair. An option that fails the most important criterion loses.`,
  {
    label: "Judge",
    schema: textSchema(["decision", "scores", "dissent", "question_for_user", "summary_ar"]),
  },
);
if (!verdict) throw new Error("The judge returned nothing. Run the room again.");

log(verdict.summary_ar);
return {
  room: input.room_type || "custom",
  seats: seats.map((seat) => ({ letter: seat.letter, name: seat.name })),
  extra_round: easyAgreement,
  ...verdict,
};
