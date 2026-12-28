# Arabic Ads

## Text rendering

- Arabic letters must join correctly and run right to left. Browser runtimes (HyperFrames, Remotion) shape Arabic correctly; prefer them for any on-screen Arabic text and burned captions.
- With FFmpeg, burn Arabic captions through ASS/SRT subtitles (libass shapes text with HarfBuzz and FriBidi). Avoid `drawtext` for Arabic unless a test frame shows correct joining.
- Set `dir="rtl"` and `lang="ar"` on HTML text containers. Keep mixed strings (Arabic with English product names or URLs) in separate spans with `dir="ltr"` for the Latin part so punctuation does not jump.
- Check one extracted frame per caption style before rendering the full ad.

## Fonts

- Use the brand's Arabic font when the brief names one.
- Otherwise pick one of: IBM Plex Sans Arabic, Noto Kufi Arabic, Noto Sans Arabic, Cairo, Tajawal. All are open-licensed on Google Fonts.
- Bold or semibold for captions. Arabic needs a slightly larger size than Latin at the same visual weight: 46px+ at 1080 wide.
- Line height about 1.5 so dots and marks are not clipped.

## Captions

- Max about 28 characters per line, 2 lines.
- Highlight by word, not by letter; Arabic word boundaries keep joining intact.
- Align captions center or right, never left.
- Pick one numeral style for the whole ad (١٢٣ or 123) and record it in the brief.

## Voice

- A recorded voiceover in the target dialect beats any TTS. Use it when the user has one.
- If TTS is needed, list the Arabic voices the registry actually offers through `tts_selector`, play a short sample, and let the user choose. Say plainly when only Modern Standard Arabic voices exist and the brief asked for Saudi dialect.
- Transcribe the final voiceover (WhisperX or the configured STT) to time captions to the real audio, then proofread the Arabic transcript by hand; STT often misspells names and dialect words.

## Copy

- Plain, short, Saudi-friendly wording. Verbs first in CTAs: "ابدأ مجانًا"، "سجّل الآن"، "جرّب المنصة".
- Keep the product's own terms exactly as the brand uses them.
- Do not mix dialect and formal Arabic in the same caption block.
