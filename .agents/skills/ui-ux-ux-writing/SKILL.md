---
name: ui-ux-ux-writing
description: "Writes buttons, errors, labels and empty states, Arabic first. Use for: نصوص الواجهة, صياغة الأزرار, رسائل الخطأ, microcopy, UX writing."
---

# UX writing

Copy is interface. Rewrite text so people know what happened, what matters and what to do next, in the product's own voice. Method adapted from the clarify command in pbakaus/impeccable (Apache 2.0), with Arabic rules from the `ui-ux` skill (`rules.md` R4.6).

## 1. Read the whole path

Read the screens of one task in order, not strings out of context. List: vague verbs and nouns, jargon, the same thing called two names, missing consequences ("will this delete my data?"), text repeated in heading, intro and helper, and text that breaks at 390 px.

## 2. Decide the message for each state

1. The one fact the user needs now.
2. The action available next.
3. Context that changes the decision (only if it does).
4. The tone for this moment: calm for errors, brief for routine success, serious for money, privacy and deletion.

Say each idea once.

## 3. Rules by element

**Buttons and links:** a verb plus its object, verb first in Arabic: احجز الموعد، احفظ التغييرات، أرسل التقرير. Never إرسال، موافق، نعم، اضغط هنا، اعرف المزيد used twice on a page. A link reads well out of context.

**Destructive actions:** name the object and the consequence: «حذف الموعد يلغي حجز سارة ولا يمكن التراجع عنه». The confirm button repeats the action (احذف الموعد), not «نعم». Offer undo instead of a dialog when recovery is safe.

**Forms:** labels always visible; the placeholder is an example, never the label. Requirements before submit (٨ أحرف على الأقل). Required and optional marked the same way everywhere.

**Errors:** what failed, why when known and useful, and how to fix it, next to the field: «رقم الجوال ناقص، اكتبه بعشرة أرقام يبدأ بـ 05». No error codes as the main message, no blame, no jokes.

**Empty states:** say which empty it is (first use, no results, filtered out, no permission) and give the next action: «ما عندك مواعيد هالأسبوع. احجز موعد».

**Loading:** name the real operation (جارٍ رفع الصور…) and never fake progress.

**Success:** confirm the outcome briefly; mention the next step only when it changes what the user does.

## 4. Arabic

- Write in Arabic, do not translate English idioms. Plain MSA that reads naturally to a Saudi user; dialect only where the brand voice uses it, and then consistently.
- One term per concept across the product (موعد or حجز, not both). Keep a short glossary in `docs/design/PRODUCT.md`.
- Numbers in one system across the product; currency written the way the audience expects (ر.س or ريال).
- Gender: address the user neutrally or follow the product's chosen form consistently.
- Avoid the banned filler from `rules.md` R1.4: اكتشف قوة، بكل سلاسة، حلول مبتكرة، تجربة لا مثيل لها.

## 5. Check the result

- Every string fits at 390 px in Arabic and English.
- Screen reader names make sense (icon buttons have labels in the page's language).
- The same action has the same words everywhere.

## Output

A table per screen: current text, new text, why. Then the code change, using the project's existing i18n files or components; no new copy system, no comments in code.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
