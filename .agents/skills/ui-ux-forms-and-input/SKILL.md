---
name: ui-ux-forms-and-input
description: "Designs and fixes forms, validation and error messages. Use for: صمم النموذج, فورم التسجيل, رسائل الخطأ في الحقول, forms, form validation."
---

# Forms and Input

A form is a conversation: ask only what is needed, in an order that makes sense, and answer clearly when something is wrong. Most form failures are a missing field type, a vague error or a lost draft.

Apply rules R3.4 (full state matrix), R3.8 (labels tied to inputs, never placeholder-as-label) and R4 (Arabic and RTL) from `../../../plugins/design/ui-ux/skills/ui-ux/references/rules.md`.

## Process

1. **List every field** and ask of each: is it needed now, what does the product do with it, and can it be derived, defaulted or asked later? Remove what fails.
2. **Order the fields** the way the user thinks of the task, with related fields grouped and the primary action last.
3. **Choose the input type** per field with the table below.
4. **Write labels, help and errors** following `ux-writing`.
5. **Decide validation timing** (section below) and the error summary behavior.
6. **Design every state**: empty, focused, filled, error, disabled, loading on submit, success, and the saved-draft state.
7. **Test** with real Arabic input, long values, paste, autofill, a screen reader and the keyboard alone.

## Layout rules

- One column. Two fields share a row only when they form one unit (day and month, first and last name).
- Label above the field, always visible; placeholder shows an example format only, never the label.
- Mark the exception: say "optional" on the few optional fields instead of asterisks on all the required ones.
- Help text sits between label and field when it is needed before typing, below the field when it explains a rule.
- One primary action, labeled with the verb that says what happens ("احجز الموعد"), not "إرسال".
- Group long forms into sections with plain headings; use steps only when the task has natural stages.

## Input types

| Data | Use | Notes |
|---|---|---|
| Short text | `type="text"` with the right `autocomplete` | Never limit length below real names |
| Email | `type="email"` with `autocomplete="email"` | Trim spaces silently |
| Phone | `type="tel"` with `inputmode="tel"` and `autocomplete="tel"` | Accept spaces, dashes and country prefix; normalize on submit |
| Numbers that are not quantities (OTP, card, ID) | `type="text"` with `inputmode="numeric"` | Avoid `type="number"` and its spinners |
| Quantity | `type="number"` with min, max, step, or a stepper | Show the unit next to the field |
| Password | `type="password"` with `autocomplete="current-password"` or `"new-password"` | Offer show and hide; allow paste |
| One of few options | Radio buttons | Visible all at once when five or fewer |
| One of many options | Select or searchable list | Searchable when more than about ten |
| Many of few options | Checkboxes | |
| Yes or no that applies at once | Switch | Checkbox when it needs a submit |
| Date | Native date input or a calendar with typed entry | See Arabic notes for calendars |
| Long text | Textarea that grows | Show a counter only when a limit is enforced |
| File | Drop zone with a button and a plain list of accepted types and size | Show progress and a remove button |

## Validation

- Validate after the user leaves a field (blur) or on submit, not on every keystroke; the exception is a live rule the user must satisfy while typing, such as password strength or username availability.
- Once a field has shown an error, re-validate on input so the error clears as soon as it is fixed.
- On submit with errors, show a short summary at the top that links to each field, move focus to it, and mark each field.
- Keep what the user typed; never clear a form on error.
- Validate on the server too, and map server errors to the field they belong to.
- Accept messy input and clean it: spaces, dashes, mixed digit systems, letter case.

## Error messages

Say what happened and how to fix it, in the user's words, next to the field.

| Weak | Better |
|---|---|
| قيمة غير صالحة | اكتب رقم الجوال من 10 أرقام يبدأ بـ 05 |
| خطأ | هذا البريد مسجل عندنا، سجّل الدخول أو استخدم بريدًا آخر |
| الحقل مطلوب | اكتب اسمك لنطبعه على الشهادة |

- Link the message to the field with `aria-describedby`, and mark the field `aria-invalid="true"`.
- Never rely on color alone; add an icon or text prefix (R3.8).
- Keep the tone calm; no blame, no exclamation marks.

## Multi-step forms

- Show where the user is and how much is left ("الخطوة 2 من 4"), with step names that are nouns.
- Each step saves on moving forward; going back keeps every answer.
- Offer a review step before the irreversible submit, with an edit link per section.
- Save drafts for long forms and say so; restore them when the user returns.
- A step that can be skipped says so and leads somewhere obvious.

## Destructive and risky actions

- Prefer undo over confirmation; use a confirmation dialog only when undo is impossible.
- The dialog names the thing and the consequence, and its buttons use the verbs ("احذف الحساب" and "ألغِ"), never "نعم" and "لا".
- For the most severe actions, ask the user to type the name of the thing.

## Arabic and mixed-direction input

- Set `dir="auto"` on free-text inputs so the direction follows what is typed; keep emails, URLs, codes and phone numbers `dir="ltr"` with `text-align: start` handled by logical properties.
- Accept Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩) and Persian digits in numeric fields and convert them to Western digits before validating and sending.
- Names: one full-name field or separate fields according to what the product needs; allow spaces, hyphens, apostrophes and Arabic letters; never reject a name for length or characters you did not plan for.
- Phone: store in international format; show and accept local format; default the country by context, not by guess.
- Dates: state the calendar the product uses. Where Hijri dates matter, offer both, show which is selected, and store an unambiguous date.
- Addresses: follow the national address format of the audience; do not force a Western address layout.
- Keep Arabic body size and line height adjustments inside fields as well (R4.2).

## Markup

```html
<form novalidate>
  <div class="field">
    <label for="phone">رقم الجوال</label>
    <p id="phone-help" class="help">مثال: 0551234567</p>
    <input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr"
           aria-describedby="phone-help phone-error" aria-invalid="true" required>
    <p id="phone-error" class="error">اكتب رقم الجوال من 10 أرقام يبدأ بـ 05</p>
  </div>
  <button type="submit">احجز الموعد</button>
</form>
```

## Checks

- Every input has a visible label tied by `for` and `id`.
- Every error names the problem and the fix, and is announced to assistive technology.
- Autofill works, paste works, and the correct mobile keyboard appears.
- The form survives an error, a refresh and a lost connection without losing the user's answers.
- Keyboard only: tab order follows the visual order and the submit key works.
- Tested with Arabic digits, a long name, a long address and an English term inside Arabic text.

## Hand-offs

- Message and label wording: `ux-writing`.
- Every state of every field: `ui-hardening`.
- Keyboard, screen reader and contrast: `accessibility-audit`.
- The step order and flow: `flows-and-ia`.

## On Codex and Gemini CLI

This skill comes from the `ui-ux` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/design/ui-ux/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/design/ui-ux/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
