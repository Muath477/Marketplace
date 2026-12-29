# Team protocol

Every team workflow ("room") in this plugin runs the same protocol: blind parallel proposals, anonymized adversarial cross-critique with anti-sycophancy guardrails, adaptive convergence stopping (peak accuracy at 2 rounds, optional Devil's Advocate Round 3 only on premature consensus), and a neutral outside judge. The person makes every taste call at the end.

`${CLAUDE_PLUGIN_ROOT}` below means the plugin folder, the one that holds this `references` folder.

## When a room is worth it

Use a room when the result is a choice between real options: a direction, a headline, a script angle, a prompt design, or a risky config change. Do not use a room for mechanical work (rendering, resizing, running a checker). A room of 3–4 members over 2 rounds plus a judge runs 7–9 isolated agent turns. Tell the person the run count in one short Arabic line when opening a room, and open one room at a time.

## Two ways to run a room

**1. The Workflow tool, when the session has it** (Claude Code in the terminal, desktop or IDE). Run the bundled workflow once. It runs every round, hides the names, adds the third round only when it is needed, and returns the verdict:

`/wazifa:team-room ROOM_NAME` or the Workflow tool with `name: "wazifa:team-room"` and

```json
{ "room_type": "ROOM_NAME", "inputs": ["path/to/brief.md"], "user_constraints": ["what the person asked for or ruled out"] }
```

Rooms it knows: `comment-strategy-room`, `cv-room`, `idea-court`, `interview-room`, `job-court`, `mvp-cut-room`, `pivot-room`, `post-writers-room`, `profile-room`, `tailor-room`. For any other room pass `question`, `criteria` and `members` (3 to 8, each with `name` and `stance`).
Open every input file yourself first and pass real paths. Save the returned decision to `ROOM_DIR/decision.md`, then go to step 6.

**2. Sub-agents, everywhere else** (the Claude app and Cowork). Follow steps 1 to 6 below with the Agent tool, three or four members at a time.

## Roles

| Role | Who | Rule |
|---|---|---|
| Moderator | main agent | frames the question, runs rounds, never votes, never writes a position |
| Members | 3 to 5 isolated agents, each with a fixed stance | argue their stance from evidence; never anchor on or flatter peers |
| Judge | one fresh outside agent | sees only anonymized texts and the scored criteria; never sees names |
| The person | the user | decides what the judge marks as taste |

## Steps

1. **Frame.** Write the question as one sentence, 3 to 6 scored criteria, the input file paths, and the stop rule (2 rounds, 1 optional Devil's Advocate round). Run:
   `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/room.py init ROOM_DIR --question "..." --members a,b,c`
   Tell the person in one Arabic line which room opened and who is in it.
2. **Round 1, blind.** Spawn all members in parallel (up to 3–4 at once). Each writes `ROOM_DIR/round1/MEMBER.md`. Members must not see each other's work. Run `room.py check ROOM_DIR round1` and `room.py anonymize ROOM_DIR round1`.
3. **Round 2, adversarial cross-critique.** Spawn every member again in parallel. Each gets only `round1-anon.md`, the criteria, their own stance, and their own letter from `room.py letter ROOM_DIR MEMBER`. Each writes `ROOM_DIR/round2/MEMBER.md`. Run `room.py check ROOM_DIR round2` and `room.py anonymize ROOM_DIR round2`.
4. **Adaptive convergence check.** Read `room.py check` output (`[CONVERGENCE WARNING]`) and both anonymized files. Research shows debate accuracy peaks at 2 rounds unless premature sycophancy occurs. Only if members converged without naming concrete criterion-tied flaws, run Round 3 once: assign one member as Devil's Advocate to attack the leading option and write `round3/MEMBER.md`, then run `room.py check ROOM_DIR round3` and `room.py anonymize ROOM_DIR round3`. Never run a fourth round.
5. **Judge.** Spawn a fresh outside agent (a new sub-agent). Give it only `round1-anon.md`, `round2-anon.md` (and `round3-anon.md` if present), the criteria, and the headings. It writes `ROOM_DIR/decision.md`. Run `room.py check ROOM_DIR decision`.
6. **Gate.** Tell the person in Arabic, eight lines at most: the winner and why, the runner-up, the strongest dissent, and the one taste question only he can decide. Wait for his answer before any later stage starts.

## Member prompt (round 1 — blind pre-commitment)

```text
You are MEMBER in a design room. Your stance: STANCE.
Question: QUESTION
Criteria: CRITERIA
Inputs: PATHS
Write your answer to ROOM_DIR/round1/MEMBER.md with exactly these headings:
## Position
## Reasons
## Risks
Work alone. Argue your stance fully from concrete facts/files. Do not hedge to please anyone. Under 300 words.
```

## Member prompt (round 2 — anti-sycophancy rebuttal)

```text
You are MEMBER. Your stance: STANCE. Read ROOM_DIR/round1-anon.md. Members are labelled by letter only.
Write ROOM_DIR/round2/MEMBER.md with exactly these headings:
## Strongest rival
Name the letter and why it is the best competitor to your position.
## Attack
One concrete flaw in each other position, tied to a criterion and specific evidence/span. Ban polite filler ("great point", "well reasoned", "I agree").
## Changed my mind
What you changed ONLY because concrete logic or evidence proved your position wrong, or "nothing" with the reason. Consensus built on weak logic is penalized.
## Revised position
Your final position in under 120 words.
Your own round 1 position is letter LETTER: skip it, do not attack or praise it.
```

## Judge prompt

```text
You are the neutral judge. You were not in the room. Read ROOM_DIR/round1-anon.md and ROOM_DIR/round2-anon.md (and round3-anon.md if present). Members are labelled by letter.
Score every option 1 to 5 on each criterion: CRITERIA. Cite brief concrete evidence for each score.
Write ROOM_DIR/decision.md with exactly these headings:
## Decision
The winner, then the runner-up.
## Scores
A markdown table of options by criterion.
## Dissent
The strongest concrete argument against your decision.
## Needs the person
What is pure taste/priority and not decidable from evidence, as one concise question he can answer in a word.
Do not average scores just to look balanced. If an option fails a critical criterion, penalize it decisively.
```

## Guards against failure modes

- **Blind pre-commitment**: Round 1 runs in parallel with isolated contexts so nobody anchors on the first speaker.
- **Anonymization**: Labels (`A`, `B`, `C`, ...) prevent deference to role names.
- **Anti-sycophancy penalty**: Round 2 explicitly bans empty flattery and penalizes unsubstantiated agreement; `room.py check round2` flags brief/flattering attacks or premature pivots.
- **Adaptive stability cap**: Stops at Round 2 when genuine critique exists; allows at most one Devil's Advocate Round 3 if premature consensus appears.
- **Independent judge**: Sits outside the room and sees anonymized transcripts only.

## If sub-agents are unavailable

Run each member sequentially yourself with strict role separation, writing each file before reading the next. Start `decision.md` with `"Not independent: one agent played every seat"` and inform the person in one line.

## If rate-limited

If a turn hits a quota/rate limit, do not retry in a tight loop. Check `room.py status ROOM_DIR --json`, keep the room folder intact, tell the person in one Arabic line, and resume when ready.

## Rules

- A room never modifies files outside `ROOM_DIR` except through the stage skill that owns it.
- Members read only the inputs provided; facts come from the brief/sources — never invent numbers, names, prices, or citations.
- Announce each round to the person in one short Arabic line; no long intermediate recaps.

## Lean reports

Every agent in this plugin ends its definition with a `Lean report` section: verdict first, short sentences, exact code, paths, numbers and links, `path:line` instead of pasted files, and less reading. A room costs most in the texts members pass to each other, so these rules cut the tokens of every round without cutting a fact.

- When a member runs as a general sub-agent, not as this plugin's agent, add one line to its prompt: `Write terse: verdict first, short sentences, keep every code, path, number, link and negation exact.`
- Members keep the headings and word limits of their prompt. Terse is a style, not a shorter argument.
- Before trusting "nothing found", "no issues" or "unchanged" from any agent, make one targeted check of the file, the search or the diff it names. Check that a cited line number exists.
- Rerun a check only when the files it covers changed. Reuse a result whose files are the same.
- What Muath reads stays in his Arabic voice and at full length: the gate lines, the decision summary and every deliverable.
