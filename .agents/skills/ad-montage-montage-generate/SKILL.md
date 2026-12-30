---
name: ad-montage-montage-generate
description: "Makes a missing shot, picture or clean voice with the services he connected, after his yes. Use for: ولّد لي لقطة, فيديو من صورة المنتج, استخدم كانفا, استخدم الروابط, generate a shot, use my connected apps."
---

# Generate a missing shot

Use this for a gap in `shots/`, not as the default way to make a film. Read `../../../plugins/content/ad-montage/references/connected-services.md` first.

## Steps

1. Name the gap: the scene, the seconds, what must be seen, and why his own footage cannot do it. If a phone could film it in five minutes, offer that first with a one-line filming note.
2. Look for the service's tools in this session. Offer at most two routes: free first, better second, each with its limit.
3. Write the shot from `mood.md` and `theme-lock.json`: subject, one action with a start and an end, one camera move, light, what must not appear. One shot per run.
4. Ask with the four facts: what leaves, where to, the cost, what returns. Run only on his yes.
5. Look at the result as frames, not as a claim. Refuse it when the product changed shape, a hand or face is wrong, letters appeared, or it breaks the mood.
6. One corrected retry with one change, on a new yes if it costs. After that change the shot, not the prompt.
7. Save it, log it in `shots/origin.md`, place it as a `clip`, run the lint.

## Rules

- A real product starts from his real photo. If the result shows something the product does not do, throw it away.
- No invented reviews, no real person's face or voice without that person's agreement.
- Tell him at delivery which shots were generated. Whether to label them for viewers follows the platform's rules, so check the platform's page that day.

## On Codex and Gemini CLI

This skill comes from the `ad-montage` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/content/ad-montage/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/content/ad-montage/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
