---
name: wazifa-arabic-posts
description: "Writes and checks LinkedIn text in Arabic: posts, comments, headline, About. Use for: بوست لينكدإن بالعربي, اكتب لي بوست عربي, ترجم البوست للعربي, Arabic LinkedIn post, Saudi tone."
---

# Arabic Posts

The Arabic layer of the LinkedIn plugin. It does not replace the skill that owns the task: `$wazifa-post-writer` still owns drafting, `$wazifa-comment-drafter` still owns comments, and so on. This skill is loaded alongside them whenever the output is Arabic or bilingual, and it overrides the English-only voice rules where they conflict (English vocabulary lists, capitalization, the em dash rule's wording).

Everything here is craft guidance. None of it is measured on Arabic LinkedIn data: the hook, length and timing figures in the plugin come from English-language studies. Say so when it matters, and let his own post results correct it.

## Inputs to settle first

1. **Voice profile.** Read `wazifa/linkedin/voice-profile.md` section 0 (language and register) if it is filled. His stated register wins over every default below.
2. **Register.** If the profile has none, ask once, with options, and offer the default:
   - **Plain Modern Standard (default for posts).** Short sentences, everyday words, no ornate phrasing. Reads as professional without sounding like a press release.
   - **Saudi white dialect.** For personal stories and comments. Natural spoken words (وش، ليش، كذا) without heavy slang or spelling tricks, so a reader from another Arab country still follows.
   - **English.** The post is in English; this skill only checks nothing Arabic leaks in wrongly.
   - **Two versions.** One Arabic post and one English post, written separately. Never mix the two languages sentence by sentence.
3. **Audience.** Saudi and Gulf professionals, or all Arab readers? It decides how much dialect to allow.

## Process

1. **Write in Arabic from the start.** Never draft in English and translate word by word. When the source is English, restate the point in one Arabic sentence of his own first, then build the post from that sentence. Keep proper names, product names and technical terms (API, backend, deploy) in English as they are; do not invent Arabic equivalents for terms he would say in English.
2. **Open with a fact.** The first line is a statement with a number, a date or a concrete moment. Not a question and not a greeting. This follows the English rule; for Arabic it is the same advice applied without data behind it, so treat it as a default he can overrule.
3. **Use only specifics he gave.** Numbers, dates, clients and results come from him, his story bank or a source he provided. If a post needs one and none exists, ask or run `$wazifa-interviewer`. Never invent one to make a line land.
4. **Prefer the actor.** "بنيت", "حذفت", "اشتغلنا على" beat "تم تنفيذ", "تم العمل على". One long sentence next to a short one is fine; do not alternate on purpose.
5. **Remove the tells.** Read `../../../plugins/jobs/wazifa/skills/arabic-posts/references/arabic-tells.md`. Replace a tell with the concrete fact behind it, not with a synonym. A synonym of an empty phrase is still empty.
6. **Fix direction and format** with the rules below.
7. **Run the checker** on the final draft and fix every BLOCKER and every warning you agree with:

```bash
python3 ../../../plugins/jobs/wazifa/skills/arabic-posts/scripts/arabic_check.py draft.txt --kind post
```

   Use `--kind comment` or `--kind reply` for short text, and `--stdin` to pass text without a file. Show the character count from its output next to the draft.
8. **Hand back** to the owning skill for the approval card. Nothing is published from here.

## Right-to-left and mixed text

- End each line with an Arabic word when you can. A line that ends with an English word or a number can move its final punctuation to the wrong side.
- Do not start a line with a number followed by a dot or bracket. Write the ordinal as a word (أولا، ثانيا) or use a plain dash, then check the LinkedIn preview.
- Do not start a line with an emoji; it lands on the wrong side. Put an emoji, if any, mid-line or at the end.
- Use the Arabic comma ، the Arabic question mark ؟ and the Arabic semicolon ؛ in Arabic sentences. Do not mix them with `,` `?` `;` in the same post.
- Digits: Western digits (0-9) by default, one set per post. Percent as `47%`, currency as `500 ريال` with the number first.
- Do not use tatweel (ـ) for emphasis. Use vowel marks only where the meaning is ambiguous.
- Hashtags: zero to two, at the end. Arabic hashtags join words with an underscore (#هندسة_البرمجيات), never a hyphen or a space.
- Links go in the first comment, alone, never in the body.
- Names of people and companies keep the spelling their owner uses. Do not re-transliterate a name.
- English terms inside an Arabic sentence stay in Latin script; keep the neighbouring words Arabic so the sentence reads in one direction.

## Length and the fold

The plugin's character guides (a post of 900 to 1,300 characters, a comment of 200 to 350, the hook inside the first 210) were measured on English text. Start from the same numbers, treat them as estimates for Arabic, and put the point of the post in the first two short lines so it survives wherever the fold falls. The hard limit is 3,000 characters for a post, counted the same way for Arabic.

## Comments and replies in Arabic

- Answer in the language of the post or comment you are replying to. If it is English, reply in English even when the profile says Arabic.
- One sharp point plus a hook for the author, as in the English rules. No greeting formula, no praise opener ("مقال رائع", "شكرا على المشاركة").
- In a thread, match the author's register. If he writes plain Modern Standard, do not answer in dialect, and the other way round.

## Profile text (headline, About)

- Headline: what he builds and for whom, in the language of the readers he wants. A bilingual headline is two short phrases separated by a vertical bar, Arabic first only if the Arabic audience comes first.
- About: first person, plain Modern Standard, one concrete project with a number, one line of what he is looking for. Hand the structure to `$wazifa-linkedin-profile`.

## Hard rules

- No invented figure, client, date or result.
- No claim that a draft "will pass" an AI detector, in any language.
- No Arabic text is published without his approval of that exact text.
- No more than one contrast ("ليس ... بل ...") and one triple per post.
- Output language to him: Arabic in his own dialect for the conversation, the draft in the register he chose.

## On Codex and Gemini CLI

This skill comes from the `wazifa` plugin in the Muath Al-Mutairi marketplace. Where it says to run an agent, read `../../../plugins/jobs/wazifa/agents/<agent>.md` and do that job yourself. Where it says to run a workflow, read `../../../plugins/jobs/wazifa/workflows/<workflow>.js` and follow its phases in order. Where it names another skill as `plugin:skill`, use `${plugin}-${skill}`. MCP tools are listed in `docs/cross-platform.md`.
