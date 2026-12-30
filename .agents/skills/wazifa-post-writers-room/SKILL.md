---
name: wazifa-post-writers-room
description: "A team debates a LinkedIn post before it is written. Use for: غرفة البوستات, ناقشوا بوست لينكدإن, post writers room, debate my LinkedIn post."
---

# Post writers room ✍️

One agent tends to agree with itself. A team that argues from different stances, blind first and then in anonymous cross-critique, shows the weak points before they cost anything.

Read `../../../plugins/jobs/wazifa/references/team-protocol.md` first. This feeds `$wazifa-post-writer` and `$wazifa-post-audit`, which keep the approval gate.

## Inputs

- the topic and the facts he gave
- `wazifa/linkedin/voice-profile.md` and `story-bank.md` when filled

## Roster

| Member | Stance |
|---|---|
| 🪝 `hook-writer` | The first 210 characters decide. One sharp opening line and a clear promise. |
| 📖 `storyteller` | A real moment from his own story bank, told plainly, with one lesson. |
| 📱 `feed-reader` | A busy reader on a phone. Reports what they understood and where they scrolled on. |
| 🔤 `arabic-voice-editor` | Natural Saudi professional register, his voice, no translated phrases, no stock phrases. |
| 🎯 `voice-guardian` (judge) | Outside the room. |

## Question

"Which draft says one thing clearly, sounds like him, and earns the first 210 characters?"

## Criteria

1. The hook earns the click in the first 210 characters.
2. One idea, clearly stated.
3. Sounds like his voice profile.
4. No number, client or result he did not give.
5. Fits the length target.

## Steps

1. Run the protocol with the room folder `wazifa/rooms/<slug>/post-writers-room/` in the working folder. In round 1 each member writes a full draft under `## Position`, why it works under `## Reasons`, and what could fall flat or sound generic under `## Risks`.
2. In round 2 each member attacks the strongest rival position. The target: the weakest line of each rival draft and the line that sounds generic or templated.
3. The judge's `## Decision` is the winning draft with its character count, the runner-up hook, and the scores. `## Needs the person` holds the tone choice.
4. Show the person the decision in Arabic. Give the draft to `$wazifa-post-audit`, then show it to him. Nothing is published without his yes.

## Rules

- Facts come only from him or his story bank.
- The room never posts. Approval covers the exact text.
- Tell the person the number of agent runs before opening the room, and open one room at a time.
- The judge is a fresh sub-agent that did not take part in the rounds.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
