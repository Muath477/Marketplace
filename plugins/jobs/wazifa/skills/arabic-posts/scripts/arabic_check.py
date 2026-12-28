#!/usr/bin/env python3
import argparse
import re
import sys
from pathlib import Path

TELLS_FILE = Path(__file__).resolve().parents[1] / "references" / "arabic-tells.md"
ARABIC = re.compile(r"[\u0600-\u06FF]")
LATIN = re.compile(r"[A-Za-z]")
DIACRITICS = re.compile(r"[\u064B-\u0652\u0670]")
VOWEL_MARKS = re.compile(r"[\u064B-\u0650\u0652\u0670]")
TATWEEL = "\u0640"
ARABIC_INDIC = re.compile(r"[\u0660-\u0669\u06F0-\u06F9]")
WESTERN = re.compile(r"[0-9]")
URL = re.compile(r"https?://\S+|www\.\S+")
HASHTAG = re.compile(r"#[^\s#]+")
LIST_START = re.compile(r"^\s*\d+\s*[.)\-:]")
EMOJI_START = re.compile(r"^\s*[\U0001F300-\U0001FAFF\u2600-\u27BF]")
POST_HARD_LIMIT = 3000
HOOK_WINDOW = 210


def normalize(text):
    text = DIACRITICS.sub("", text).replace(TATWEEL, "")
    for letter in "أإآٱ":
        text = text.replace(letter, "ا")
    return text.replace("ى", "ي")


def load_tells():
    tells = []
    for line in TELLS_FILE.read_text(encoding="utf-8").splitlines():
        if line.startswith("- ") and " — " in line:
            phrase = line[2:].split(" — ")[0].strip().strip('"')
            if ARABIC.search(phrase):
                tells.append(normalize(phrase))
    return tells


def last_strong_is_latin(line):
    stripped = re.sub(r"[\s\W_]+$", "", line, flags=re.UNICODE)
    return bool(stripped) and bool(LATIN.match(stripped[-1]))


def check(text, kind):
    blockers, warnings, info = [], [], []
    text = text.strip("\n")
    lines = text.splitlines()
    words = len(text.split())
    chars = len(text)
    info.append(f"characters: {chars}, words: {words}")
    arabic_letters = len(ARABIC.findall(text))
    latin_letters = len(LATIN.findall(text))
    info.append(f"arabic letters: {arabic_letters}, latin letters: {latin_letters}")

    if kind == "post" and chars > POST_HARD_LIMIT:
        blockers.append(f"over the {POST_HARD_LIMIT}-character post limit by {chars - POST_HARD_LIMIT}")

    first = next((line for line in lines if line.strip()), "")
    if re.search(r"[؟?]\s*$", first):
        blockers.append("the first line is a question; open with the number or the moment and move the question to the close")
    if len(text) > HOOK_WINDOW:
        info.append(f"visible before see-more (first {HOOK_WINDOW} characters, an English-measured estimate): {text[:HOOK_WINDOW]!r}")
    if not (WESTERN.search(first) or ARABIC_INDIC.search(first)) and kind == "post":
        warnings.append("the first line has no number; check that it still names a concrete moment or fact")

    normalized_lines = [normalize(line) for line in lines]
    found = []
    for tell in load_tells():
        for number, line in enumerate(normalized_lines, start=1):
            if tell in line:
                found.append((number, tell))
    for number, tell in found:
        warnings.append(f"line {number}: tell '{tell}'")
    if len(found) >= 3:
        blockers.append(f"{len(found)} Arabic tells; rewrite those lines with concrete facts")

    contrast = len(re.findall(r"ليس[^.\n؟!]{0,80}بل", normalize(text)))
    if contrast > 1:
        warnings.append(f"'ليس ... بل ...' appears {contrast} times; keep one contrast per post")

    for number, line in enumerate(lines, start=1):
        if ARABIC.search(line) and last_strong_is_latin(line):
            warnings.append(f"line {number}: ends with a Latin word or number, which can flip the final punctuation; end the line with an Arabic word")
        if ARABIC.search(line) and LIST_START.match(line):
            warnings.append(f"line {number}: starts with a number and a mark, which renders reversed in right-to-left text; use a word such as أولا or a dash")
        if EMOJI_START.match(line) and ARABIC.search(line):
            warnings.append(f"line {number}: starts with an emoji, which lands on the wrong side in right-to-left text")

    if WESTERN.search(text) and ARABIC_INDIC.search(text):
        warnings.append("mixes Western digits and Arabic-Indic digits; use one set")
    if re.search(r"[\u0600-\u06FF]\s*,|,\s*[\u0600-\u06FF]", text):
        warnings.append("uses the Latin comma next to Arabic words; use ،")
    if re.search(r"[\u0600-\u06FF]\s*\?", text):
        warnings.append("uses the Latin question mark after Arabic words; use ؟")
    if TATWEEL in text:
        warnings.append("contains tatweel (kashida); remove it")
    marks = len(VOWEL_MARKS.findall(text))
    if marks > 3:
        warnings.append(f"{marks} vowel marks; keep them only where the meaning is ambiguous")

    urls = URL.findall(text)
    if urls and kind == "post":
        blockers.append("link in the body; move it to the first comment")
    tags = HASHTAG.findall(text)
    if len(tags) > 2:
        warnings.append(f"{len(tags)} hashtags; use 0 to 2")
    for tag in tags:
        if "-" in tag or "." in tag:
            warnings.append(f"hashtag {tag} has a hyphen or dot; join words with an underscore")
    if tags and lines and not any(HASHTAG.search(line) for line in lines[-2:]):
        warnings.append("hashtags are not at the end")

    dashes = text.count("—")
    if words and dashes * 100 / words > 1:
        warnings.append(f"{dashes} em dashes in {words} words; keep about one per 100 words")

    paragraphs = [p for p in re.split(r"\n\s*\n", text) if p.strip()]
    if len(paragraphs) >= 4:
        sizes = [len(p) for p in paragraphs]
        if max(sizes) - min(sizes) <= 0.2 * max(sizes):
            warnings.append("all paragraphs have almost the same length; machine-flat rhythm")
    return blockers, warnings, info


def main():
    parser = argparse.ArgumentParser(description="Check an Arabic or bilingual LinkedIn draft for tells, direction and format problems.")
    parser.add_argument("file", nargs="?", help="UTF-8 text file with the draft")
    parser.add_argument("--stdin", action="store_true", help="read the draft from standard input")
    parser.add_argument("--kind", choices=["post", "comment", "reply", "text"], default="post")
    args = parser.parse_args()
    if args.stdin:
        text = sys.stdin.read()
    elif args.file:
        text = Path(args.file).read_text(encoding="utf-8")
    else:
        parser.error("give a file or --stdin")
    blockers, warnings, info = check(text, args.kind)
    for line in info:
        print(f"[info] {line}")
    for line in blockers:
        print(f"[BLOCKER] {line}")
    for line in warnings:
        print(f"[warn] {line}")
    verdict = "FAIL" if blockers else "PASS"
    print(f"{verdict}: {len(blockers)} blockers, {len(warnings)} warnings")
    return 1 if blockers else 0


if __name__ == "__main__":
    sys.exit(main())
