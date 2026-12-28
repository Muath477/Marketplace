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
  "montage-cut-review-room": {
    question: "What must change in this cut before captions and the mix, and which role owns each change?",
    criteria: [
      "Hook lands in the first frames.",
      "Pacing has no dead stretch.",
      "Safe zones leave room for captions and the end card.",
      "The cut serves the script, with the runtime unchanged.",
      "Nothing needs new footage.",
    ],
    decision:
      "at most eight changes, each with the timecode, the exact fix and the owner (montage-edit, montage-captions, montage-sound, montage-storyboard).",
    members: [
      {
        name: "editor",
        stance: "Rhythm: every shot earns its time, cuts land on beats or words, no dead frames.",
      },
      {
        name: "sound-designer",
        stance:
          "The ear: voice clarity, where music should duck or lift, silences that hurt, effects that are missing.",
      },
      {
        name: "caption-typographer",
        stance:
          "The eye on text: where captions will sit inside the safe zone, which shots have no room for them, Arabic line lengths.",
      },
      {
        name: "native-viewer",
        stance:
          "A real viewer of the target platform. Reports the exact second their attention drops and what pulled it back.",
      },
    ],
  },
  "montage-hook-lab": {
    question: "Which opening keeps the target viewer for the next three seconds, per placement?",
    criteria: [
      "Stops the scroll within the first second.",
      "Works with the sound off.",
      "Matches what the rest of the ad delivers (no bait).",
      "True to the proof list.",
      "Can be filmed or captured from the assets in the manifest.",
    ],
    decision: "the winner and the next two variants by placement.",
    members: [
      {
        name: "generator",
        stance:
          "Writes the variants. Covers different hook types: question, bold claim, pattern break, relatable moment, visual surprise, direct promise.",
      },
      {
        name: "snap-viewer",
        stance: "Watches fast on a phone with the sound off. Scores by what the first frame says on its own.",
      },
      {
        name: "linkedin-viewer",
        stance: "A professional who scrolls with the sound off and wants a reason within two seconds.",
      },
      {
        name: "reels-viewer",
        stance: "Scrolls with the sound on and responds to voice and rhythm.",
      },
    ],
  },
  "montage-premiere-panel": {
    question: "Will this ad do its one job for the target viewer without saying anything untrue?",
    criteria: [
      "The viewer can state what it is and what to do after one watch.",
      "The hook holds attention.",
      "Every claim is supported.",
      "Arabic is natural and correctly shown.",
      "The call to action is clear and last.",
    ],
    members: [
      {
        name: "platform-viewer",
        stance: "A viewer on the target platform. Reports what they understood, felt and would do.",
      },
      {
        name: "practitioner",
        stance:
          "Knows the product's field. Flags anything that would make the ad look naive or wrong to someone who knows.",
      },
      {
        name: "claims-checker",
        stance:
          "Compares every spoken and written claim against the true claims list. Any unsupported claim is blocking.",
      },
      {
        name: "arabic-checker",
        stance: "Reads captions and voice for natural register, joins, direction, digits and Latin terms.",
      },
    ],
  },
  "montage-writers-room": {
    question:
      "Which hook and script direction makes the target viewer stay past the first three seconds and still say only true things?",
    criteria: [
      "Hook: the first second creates a reason to keep watching.",
      "Truth: every claim traces to the proof list.",
      "Voice: sounds natural spoken, in the brief's register.",
      "Length fits the placement and the runtime in the proposal.",
      "The one call to action is clear and lands last.",
    ],
    decision: "one hook, one runner-up hook and the script direction.",
    members: [
      {
        name: "hook-writer",
        stance:
          "The first second must create a question the viewer has to answer by watching. Pattern break over explanation.",
      },
      {
        name: "skeptical-viewer",
        stance:
          "A scroller who has seen a thousand ads and swipes at the first sign of selling. Reports the exact second they would leave and why.",
      },
      {
        name: "brand-guardian",
        stance:
          "Every line must be true of the product and consistent with the brand. Flags any claim without a source and any promise the product cannot keep.",
        agent: "ad-montage:ad-idea-strategist",
      },
      {
        name: "voice-editor",
        stance:
          "The words must sound spoken, in the register of the brief, with Latin terms read out loud correctly. Cuts anything that cannot be said in one breath.",
      },
    ],
  },
  "ad-idea-court": {
    question: "Should this ad concept and hook be produced, adjusted, or dropped before editing?",
    criteria: [
      "2.5-second scroll-stop power",
      "Verified pain & proof credibility",
      "KSA cultural fit",
      "Offer & CTA clarity",
    ],
    members: [
      {
        name: "angle-advocate",
        stance: "Argues why this angle and buyer complaint will stop scrolling and convert.",
        agent: "ad-montage:ad-idea-strategist",
      },
      {
        name: "scroll-skeptic",
        stance: "Assumes a Saudi user scrolls past in 1.8s; exposes weak hooks or clichés.",
        agent: "ad-montage:ad-concept-judge",
      },
      {
        name: "roas-realist",
        stance: "Attacks vague offers, high production cost, or unverified claims.",
        agent: "ad-montage:ad-concept-judge",
      },
      {
        name: "pacing-director",
        stance: "Cuts extra beats down to 1 sharp proof and 1 CTA within 15s.",
        agent: "ad-montage:ad-script-director",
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
