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
  "poster-design-room": {
    question: "Which three directions should this poster be built in, for this audience and this brief?",
    criteria: [
      "Three-second read: a stranger names the topic and the action.",
      "Distinct at thumbnail size from the other options.",
      "Fits the audience and the register in the brief.",
      "Buildable with the poster builder or one hand-built page.",
      "One action only.",
    ],
    decision:
      "decision.md. Its ## Decision section must list three directions, ranked, and say in which two attributes each pair differs (preset, palette, composition, headline angle).",
    members: [
      {
        name: "typographer",
        stance:
          "The type is the poster. No picture, no object. One headline, extreme scale contrast, the layout is the idea.",
      },
      {
        name: "object-maker",
        stance:
          "One drawn object or visual metaphor carries the idea, built from CSS shapes. The joke or the hook lives in the object.",
      },
      {
        name: "storyteller",
        stance:
          "The curiosity gap comes first. A viewer must want to know what happens next. The layout serves the hook and the humor.",
      },
    ],
  },
  "poster-hook-room": {
    question:
      "Which three headlines, with subhead and call to action, make the target viewer stop and know what to do?",
    criteria: [
      "Curiosity: the viewer wants to know more.",
      "Clarity: what, when and the one action are still obvious.",
      "The humor lands without being explained.",
      "Arabic reads natural and breaks cleanly in two or three lines.",
      "Fits the word budget in `poster-copy`.",
    ],
    decision: "the top three with scores. The",
    members: [
      {
        name: "copywriter",
        stance: "Curiosity gap in few words. Says less than the viewer wants to know. Never explains.",
      },
      {
        name: "humorist",
        stance:
          "Light, smart humor that the target audience laughs with. Never at their expense, never a stereotype. Prefers a twist on something the audience already knows.",
      },
      {
        name: "scroller",
        stance:
          "Plays the real viewer: a beginner flicking through a feed at one second per post. Attacks anything unclear, too clever or too long. Reads each headline once and reports what they understood.",
      },
      {
        name: "arabic-editor",
        stance:
          "Natural register from the brief, clean line breaks, consistent digits and punctuation, Latin terms staying left to right. Rejects anything that reads as translated.",
      },
    ],
  },
  "poster-idea-court": {
    question: "Should this poster idea and hook be built, adjusted, or dropped before designing?",
    criteria: [
      "3-second stop power",
      "Offer clarity",
      "Audience fit",
      "Visual differentiation from category cliches",
    ],
    members: [
      {
        name: "offer-advocate",
        stance: "Argues why the offer and angle will stop target viewers.",
        agent: "poster:poster-idea-strategist",
      },
      {
        name: "passerby-skeptic",
        stance: "Assumes a busy passerby ignores the poster in 2 seconds; exposes confusion.",
        agent: "poster:poster-concept-judge",
      },
      {
        name: "print-realist",
        stance: "Checks whether facts, QR, and word budget actually fit the print size cleanly.",
        agent: "poster:poster-builder",
      },
      {
        name: "hook-cutter",
        stance: "Cuts extra claims down to 1 single hook and 1 clear CTA.",
        agent: "poster:poster-copywriter",
      },
    ],
  },
  "poster-launch-panel": {
    question: "Is this poster print-ready and crystal clear in 3 seconds, or what must be fixed first?",
    criteria: [
      "3-second read clarity",
      "Zero print/bleed/DPI/QR blockers",
      "Arabic typography & CMYK contrast",
      "Fact fidelity to brief.md",
    ],
    members: [
      {
        name: "first-time-viewer",
        stance: "Reports what they grasp in 3 seconds and what confuses them.",
        agent: "poster:poster-reviewer",
      },
      {
        name: "print-inspector",
        stance: "Inspects bleed, safe margins, DPI, QR decode, and check-report.json.",
        agent: "poster:poster-builder",
      },
      {
        name: "arabic-type-critic",
        stance: "Checks Arabic font weight, RTL alignment, line-height, and zero filler.",
        agent: "poster:poster-copywriter",
      },
      {
        name: "conversion-guard",
        stance: "Checks whether the single CTA and value proposition actually drive action.",
        agent: "poster:poster-concept-judge",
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
