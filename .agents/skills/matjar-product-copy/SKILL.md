---
name: matjar-product-copy
description: "Writes a product page in Arabic: a clear title, the description buyers need, search words, with no claims that need proof. Use for: وصف منتج, صفحة منتج, product description."
---

# Product copy

1. Read the product from the store or what he gives: what it is, size, material, use, care, what is in the box.
2. Write the title (under 70 characters), a two-line opening, the details as short lines, and care. Take returns only from the store's policy; when none was given, leave that line out and tell him.
3. Run `matjar_listing_check` with his search words and fix what it reports.
4. Show the draft. Update the store only after his yes, one product at a time.

## On Codex and Gemini CLI

This skill comes from the `matjar` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/business/matjar/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/business/matjar/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
