# Task card and handoff templates

## Task card (the manager writes it)

```
# Task: STAGE - ROLE
Project: PROJECT
Pipeline: PIPELINE   Runtime: RUNTIME   Placement: PLACEMENT, LENGTH
Budget left: AMOUNT

## Goal
One sentence: what this stage must produce.

## Inputs
- brief: path
- previous handoffs: paths (script, scene plan, manifest ...)

## Read first
- the OpenMontage stage director for this stage: skills/pipelines/PIPELINE/STAGE-director.md
- the role skill exit criteria

## Exit criteria
Copy them from the role skill, then add any brief-specific ones.

## Do not
Things that would waste this stage: for example no paid generation, no new claims, no changes to the approved script.

## Revision (only on a rerun)
The reason the last handoff was rejected and the exact fix needed.
```

## Handoff (the role writes it)

Save as `projects/PROJECT/crew/handoffs/STAGE-ROLE.md`. The three headings are required.

```
## Result
What was made, with file paths and the key numbers (duration, counts, spec).

## Exit criteria
Each criterion from the task card, with met or not met and the evidence (a measured number or what the frame showed).

## Open issues
Anything unresolved, any assumption taken, any substitution or degradation, and what you could not check. Write none if there is nothing.
```
