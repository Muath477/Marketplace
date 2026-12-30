# id

A thinking workflow for a new idea or for a decision about an existing project. It takes you from the first question to a verdict and the cheapest experiment. The part that needs you (thinking together) happens in the conversation; research and judging run as independent agents.

Start with `/id`. It finds the stage you are at and runs the stage skills in order, with a gate between each.

## Skills

| Skill | Stage | What it does |
|---|---|---|
| `id` | entry | Routes to the right stage, holds the rules and the gates, enters at any stage |
| `capture-idea` | 0 | New idea or existing project; reads the project's notes and README first and sets the session question |
| `think-together` | 1 | One question at a time: hidden assumptions, challenge, alternatives; ends with the idea card |
| `research-prompt` | 2 | Turns the card into a five-part research prompt |
| `market-research` | 3 | Six parallel research angles, one source checker per angle, report with table, gaps and angles of difference |
| `stress-test` | 4 | Two pre-mortems, three independent judges, score out of 50, verdict, cheapest experiment checked by a critic |
| `idea-handoff` | 5 | Collects everything in one Doc and hands a build verdict to the project skill |

## Team workflows

Rooms are teams of sub-agents with opposing stances. They propose blind, attack each other anonymously, and a judge outside the room decides. Each room feeds an existing skill and never replaces his gate. Read `references/team-protocol.md` before opening one.

| Skill | What it does |
|---|---|
| `idea-court` ⚖️ | Should this idea be built, adjusted or dropped, and what would prove it wrong? |
| `mvp-cut-room` ✂️ | What is the smallest version that proves or disproves the weakest assumption? |
| `pivot-room` 🔀 | Which direction should this project take next, based on the evidence it has? |
| `idea-council` 🏛️ | Two layers of agents debate and vote on the idea, a chair returns the questions only you can answer, and it runs again on your answers (up to three cycles) |

A room costs about nine agent runs for four members and one judge, and a full council cycle costs sixteen, so open one at a time and only for a decision that is worth it. State of a room is kept with `scripts/room.py` (`init`, `anonymize`, `check`, `status`, `letter`).

## Workflow

```
capture-idea -> think-together -> research-prompt -> market-research -> stress-test -> idea-handoff
                                                      |_________ one workflow script _________|
```

When a workflow tool is available, stages 3 and 4 run as one job from `skills/id/references/workflow.md`. Without it, the stage skills run the same steps with the Agent tool, and without either they run them in separate passes.

## Rules in short

- User-facing output is in Arabic with technical terms in English; skill instructions are in English.
- No number and no product name without a source; "found nothing" is an acceptable result.
- The agent that produces ideas, arguments or an experiment never judges them.
- No code and no implementation plan until the verdict hands off to the project skill.

## Verdict scale

| Score out of 50 | Verdict |
|---|---|
| 40 and above | build |
| 25 to 39 | adjust and test first |
| under 25 | drop it or change the problem |

Confidence (high, medium, low) comes from the quality of the evidence and the number of judge disagreements.

## Note

If a standalone `id` skill is also installed, remove one of the two so `/id` points to a single copy.

## New in 2.0.0

- `new-ideas` searches from five sides for people he can reach, and `idea-bank` keeps what is left for later.
- `think-together` now brings its own view before each question, and `id_card_gaps` finds the weak line in a card.
- Two workflows (`idea-generator`, `idea-recheck`), two agents and five tools.
