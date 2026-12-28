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
  "prompt-clinic": {
    question:
      "What is the most likely cause of the failures, and which single change should be tested first?",
    criteria: [
      "Explains every failing case, not just some.",
      "Also explains why the working cases work.",
      "Predicts a result that a test can confirm or break.",
      "The proposed change is one change.",
      "Does not break the working cases.",
    ],
    members: [
      {
        name: "wording-theory",
        stance: "The wording is the cause: ambiguity, conflicting rules, a missing case, a vague word.",
      },
      {
        name: "structure-theory",
        stance:
          "The structure is the cause: instructions buried in the middle, no tags, input mixed with rules, a missing output format, examples that pull the wrong way.",
      },
      {
        name: "model-theory",
        stance:
          "The task or the model is the cause: the task needs reasoning or tools the prompt does not give, the context is too long, the model has a known habit the prompt fights.",
      },
    ],
  },
  "prompt-war-room": {
    question: "Which prompt passes the most real and adversarial cases with the least wording?",
    criteria: [
      "Pass rate on the normal cases.",
      "Pass rate on the adversarial cases the red-teamer wrote.",
      "Format is exactly as required.",
      "Length: shorter wins a tie.",
      "Handles missing or odd input without inventing.",
    ],
    decision: "decision.md: the winner, or a merge (\"take A's rules and B's format\"), with the scores.",
    members: [
      {
        name: "architect",
        stance:
          "The full anatomy: context, task, rules with reasons, examples, format. Completeness and clarity first.",
      },
      {
        name: "minimalist",
        stance:
          "The shortest prompt that still passes. Every sentence must earn its place; rules without a reason are cut.",
      },
      {
        name: "domain-user",
        stance:
          "Writes as the person who will actually use the output. Starts from the real cases and the real mistakes.",
      },
      {
        name: "red-teamer",
        stance:
          "Does not draft. Attacks: ambiguous wording, missing cases, injection, conflicting rules, inputs that break the format. Supplies adversarial test cases.",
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
