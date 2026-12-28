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
  "comment-strategy-room": {
    question: "Which comment adds real value to the post and invites the author to reply?",
    criteria: [
      "Adds one insight the post lacks.",
      "Invites a reply.",
      "No self-promotion or product name-drop.",
      "True: no invented number or claim.",
      "200 to 350 characters in his voice.",
    ],
    decision: "the winning comment with its character count, the runner-up, and the scores.",
    members: [
      {
        name: "conversation-starter",
        stance: "Adds one insight and a question the author wants to answer.",
      },
      {
        name: "subject-expert",
        stance: "Adds a precise, true point from experience that the post missed.",
      },
      {
        name: "humility-checker",
        stance: "Attacks anything that promotes him, name-drops his product or sounds like a pitch.",
      },
      {
        name: "brevity-editor",
        stance: "200 to 350 characters. Cuts everything that is not the point.",
      },
    ],
  },
  "cv-room": {
    question: "Is this CV ready to send, and what must change first?",
    criteria: [
      "The target role is clear at once",
      "Claims have proof",
      "The file reads in order",
      "One page unless the experience needs two",
      "Clean language",
    ],
    decision: "Verdict: ship or Verdict: fix with at most five changes in order. No fact may be added.",
    members: [
      {
        name: "recruiter",
        stance: "Ten seconds on the page: what role, what proof, what is missing.",
      },
      {
        name: "hiring-manager",
        stance: "Asks how each claim would hold in an interview.",
      },
      {
        name: "file-reader",
        stance: "Reads the extracted text only, in order.",
      },
      {
        name: "language-editor",
        stance: "Vague, repeated or stock lines.",
      },
    ],
  },
  "idea-court": {
    question: "Should this idea be built, adjusted or dropped, and what would prove it wrong?",
    criteria: [
      "A real problem with evidence.",
      "A user who would switch.",
      "Room in the market against alternatives.",
      "Buildable with his time and skills.",
      "A cheap test that can prove it wrong.",
    ],
    decision: "build, adjust or drop, with the strongest argument on each side and the scores.",
    members: [
      {
        name: "advocate",
        stance: "The strongest honest case for building it: the problem, the user and why now.",
      },
      {
        name: "prosecutor",
        stance: "The strongest honest case against: why people will not use it or pay for it.",
      },
      {
        name: "target-user",
        stance:
          "Speaks as the person who would use it. Says what they do today and what would make them switch.",
      },
      {
        name: "market-realist",
        stance: "Compares with what exists. Says what is already solved and where there is room.",
      },
    ],
  },
  "interview-room": {
    question:
      "Which ten questions are most likely and most dangerous for this CV and this job, and how should he answer each?",
    criteria: [
      "The question is likely for this role and this CV.",
      "It exposes a real weakness or gap.",
      "The answer outline uses only his true facts.",
      "It is short enough to say in about two minutes.",
      "Where he has no example, the outline says so.",
    ],
    decision:
      "the ranked ten questions with answer outlines and the questions he should ask them, and the scores.",
    members: [
      {
        name: "technical-interviewer",
        stance: "Goes deep on each must-have until the answer breaks. Asks for the decision he made and why.",
      },
      {
        name: "behavioral-interviewer",
        stance:
          "Situation, action, result, and what he would do differently. Looks for ownership and honesty.",
      },
      {
        name: "cv-skeptic",
        stance:
          "Reads only the CV and asks about gaps, short stays, big claims with no detail and missing must-haves.",
      },
      {
        name: "coach",
        stance:
          "Turns each question into an answer outline from his true facts, and marks where no example exists.",
      },
    ],
  },
  "job-court": {
    question: "Should the person apply now, close a named gap first, or skip?",
    criteria: [
      "Passes every blocker",
      "Most must-haves are proven",
      "Gaps can be explained honestly",
      "Moves toward the goal",
      "Worth the time",
    ],
    decision:
      "apply, fix first or skip, with the gap and the cheapest way to close it. A failed blocker comes first and is not softened.",
    members: [
      {
        name: "advocate",
        stance: "The strongest honest case for applying.",
      },
      {
        name: "skeptic",
        stance: "Each must-have the CV does not prove.",
      },
      {
        name: "recruiter",
        stance: "Screens the blockers first: nationality, city, years, certificate.",
      },
      {
        name: "market-realist",
        stance: "What the same hour could buy elsewhere.",
      },
    ],
  },
  "mvp-cut-room": {
    question: "What is the smallest version that proves or disproves the weakest assumption?",
    criteria: [
      "It tests the weakest assumption.",
      "One user, one job.",
      "Buildable in the time he has.",
      "Keeps the value that matters.",
      "A numeric success criterion before building.",
    ],
    decision: "the minimal version, the features left out, the numeric success criterion, and the scores.",
    members: [
      {
        name: "minimalist",
        stance: "One feature, one user, one week. Cuts until it breaks, then adds back one thing.",
      },
      {
        name: "user-value-defender",
        stance: "Defends the feature without which nobody would care. Attacks cuts that remove the value.",
      },
      {
        name: "builder",
        stance:
          "Estimates the real effort for his skills and time. Attacks anything that cannot be built in the time.",
      },
      {
        name: "risk-tester",
        stance: "Picks the assumption that most needs proof and the smallest build that tests it.",
      },
    ],
  },
  "pivot-room": {
    question: "Which direction should this project take next, based on the evidence it has?",
    criteria: [
      "Supported by evidence from the project.",
      "Uses what is already built.",
      "Fits his time and skills.",
      "A cheap test within a week.",
      "Reversible if it is wrong.",
    ],
    decision: "the direction, the order of the alternatives, the first test, and the scores.",
    members: [
      {
        name: "stay-the-course",
        stance: "Keep going. Says what the evidence shows is working and how long to wait.",
      },
      {
        name: "narrow-down",
        stance: "Keep the idea but serve one smaller group or one feature better.",
      },
      {
        name: "change-audience",
        stance: "Keep the product but find the group that needs it more.",
      },
      {
        name: "change-problem",
        stance: "Keep the audience but solve a problem they feel more strongly.",
      },
    ],
  },
  "post-writers-room": {
    question: "Which draft says one thing clearly, sounds like him, and earns the first 210 characters?",
    criteria: [
      "The hook earns the click in the first 210 characters.",
      "One idea, clearly stated.",
      "Sounds like his voice profile.",
      "No number, client or result he did not give.",
      "Fits the length target.",
    ],
    decision: "the winning draft with its character count, the runner-up hook, and the scores.",
    members: [
      {
        name: "hook-writer",
        stance: "The first 210 characters decide. One sharp opening line and a clear promise.",
      },
      {
        name: "storyteller",
        stance: "A real moment from his own story bank, told plainly, with one lesson.",
      },
      {
        name: "feed-reader",
        stance: "A busy reader on a phone. Reports what they understood and where they scrolled on.",
      },
      {
        name: "arabic-voice-editor",
        stance: "Natural Saudi professional register, his voice, no translated phrases, no stock phrases.",
      },
    ],
  },
  "profile-room": {
    question: "What does a stranger understand in ten seconds, and what should be fixed first?",
    criteria: [
      "The same facts in all three",
      "The target role is clear",
      "Proof opens in one click",
      "Same look and words",
      "Clean language",
    ],
    decision: "the ordered change list, each item with where to change it.",
    members: [
      {
        name: "recruiter",
        stance: "Searches by title and skill: would this person appear, and be believed.",
      },
      {
        name: "developer",
        stance: "Opens the repositories and checks they match the claims.",
      },
      {
        name: "fact-checker",
        stance: "Every date, title or number that differs between the three.",
      },
      {
        name: "language-editor",
        stance: "Register, spelling and length in both languages.",
      },
    ],
  },
  "tailor-room": {
    question:
      "Which summary, skills order and bullets make the strongest true case for this job in the page budget?",
    criteria: [
      "Every must-have he meets is proven by a bullet or a project.",
      "Nothing is claimed that the master files do not support.",
      "Terms from the posting appear naturally, never stuffed.",
      "Fits one page, or two for senior profiles.",
      "The gaps are stated, not hidden.",
    ],
    decision:
      "the final summary, skills order and bullets, the gaps with an honest way to present each, and the scores.",
    members: [
      {
        name: "truth-guard",
        stance:
          "Traces every line to the master files. Attacks any claim, number or tool that is not there, and any wording that implies more than he did.",
      },
      {
        name: "keyword-matcher",
        stance:
          "Raises natural coverage of the must-haves. Attacks a missing term he really has, and refuses to add one he lacks.",
      },
      {
        name: "impact-writer",
        stance: "Action, scale and result in every bullet. Attacks duties with no outcome.",
      },
      {
        name: "cutter",
        stance: "The page budget. Removes what does not prove a must-have for this job.",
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
