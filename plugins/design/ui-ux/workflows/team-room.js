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
  "direction-room": {
    question: "Which design direction suits this product and its users inside the platform's constraints?",
    criteria: [
      "Fits the product and the people who use it.",
      "Does not read as a template default (rules R1 and R2).",
      "Works in Arabic and RTL.",
      "Buildable with few components and tokens.",
      "Distinct from the other directions.",
    ],
    decision: "the chosen direction in the shape DESIGN.md needs, the runner-up, and the scores.",
    members: [
      {
        name: "restrained-minimalist",
        stance: "Few elements, strong hierarchy, quiet colour. Every decoration must earn its place.",
        agent: "ui-ux:brand-director",
      },
      {
        name: "expressive-maker",
        stance: "A distinct personality: type, shape and motion that no template has.",
        agent: "ui-ux:brand-director",
      },
      {
        name: "system-thinker",
        stance: "Tokens, components and states first. A direction that stays consistent in forty screens.",
        agent: "ui-ux:ux-architect",
      },
      {
        name: "usability-skeptic",
        stance: "Attacks any direction that hides the main action, fails in Arabic RTL or fails contrast.",
        agent: "ui-ux:ui-auditor",
      },
    ],
  },
  "screen-review-panel": {
    question:
      "What stops this screen from being clear, accessible and right in Arabic, in the order to fix it?",
    criteria: [
      "The main action is obvious in three seconds.",
      "No accessibility blocker.",
      "RTL and mixed text are correct.",
      "States are designed (empty, error, loading).",
      "Matches the theme and the direction.",
    ],
    decision:
      "the ordered fix list with screen references, P0 and P1 marks as in the checks, and the scores.",
    members: [
      {
        name: "new-user",
        stance:
          "Sees the screen for the first time. Reports where they would tap first and what confuses them.",
        agent: "ui-ux:ui-auditor",
      },
      {
        name: "power-user",
        stance: "Uses it daily. Attacks extra taps, missing shortcuts and slow paths.",
        agent: "ui-ux:ux-architect",
      },
      {
        name: "accessibility-checker",
        stance: "Contrast, target size, focus, labels, motion. Cites the criterion.",
        agent: "ui-ux:ui-auditor",
      },
      {
        name: "rtl-checker",
        stance: "Direction, mirrored icons, mixed Arabic and Latin text, number alignment.",
        agent: "ui-ux:ui-scanner",
      },
    ],
  },
  "ux-copy-room": {
    question: "Which words make each button, label, error and empty state clear on the first read?",
    criteria: [
      "The user knows what happens next.",
      "Shortest wording that stays clear.",
      "Natural Arabic, correct RTL with Latin terms.",
      "Errors say what happened and what to do.",
      "Consistent terms across screens.",
    ],
    decision: "a table of element and final text, the alternatives kept for A/B, and the scores.",
    members: [
      {
        name: "arabic-ux-writer",
        stance: "Natural Arabic in the product's register, verbs on buttons, no translated phrases.",
        agent: "ui-ux:arabic-ux-writer",
      },
      {
        name: "brevity-hawk",
        stance: "Cuts every word that does not change what the user does next.",
        agent: "ui-ux:arabic-ux-writer",
      },
      {
        name: "confused-user",
        stance: "Reads each line once and reports what they think will happen.",
        agent: "ui-ux:ui-auditor",
      },
      {
        name: "support-agent",
        stance: "Knows the real complaints. Attacks any line that will create a ticket.",
        agent: "ui-ux:ui-auditor",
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
