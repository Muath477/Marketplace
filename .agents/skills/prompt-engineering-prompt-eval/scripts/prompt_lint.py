import re
import sys

VAGUE_WORDS = ["etc", "and so on", "appropriate", "properly", "as needed", "good", "nice", "stuff", "things"]
NEGATIVE_WORDS = ["don't", "do not", "never", "avoid", "must not", "cannot"]
SHORT_WORDS = ["brief", "concise", "short", "terse"]
LONG_WORDS = ["detailed", "thorough", "comprehensive", "in depth", "exhaustive"]
FORMAT_HINTS = ["format", "output", "respond with", "reply with", "return", "answer with", "الشكل", "المخرجات"]
SELF_CLOSING_OR_VOID = {"br", "hr", "img"}


def read_prompt(path):
    with open(path, encoding="utf-8") as file:
        return file.read()


def count_matches(text, words):
    lowered = text.lower()
    total = 0
    for word in words:
        total += len(re.findall(r"\b" + re.escape(word) + r"\b", lowered))
    return total


def has_any(text, words):
    return count_matches(text, words) > 0


def mentions_any(text, phrases):
    lowered = text.lower()
    return any(phrase in lowered for phrase in phrases)


def find_unbalanced_tags(text):
    stack = []
    problems = []
    for match in re.finditer(r"<(/?)([A-Za-z_][\w\-]*)(?:\s[^<>]*)?>", text):
        is_closing = match.group(1) == "/"
        name = match.group(2)
        if name.lower() in SELF_CLOSING_OR_VOID:
            continue
        if not is_closing:
            stack.append(name)
        elif stack and stack[-1] == name:
            stack.pop()
        else:
            problems.append("closing tag </" + name + "> has no matching opening tag")
    for name in stack:
        problems.append("tag <" + name + "> is never closed")
    return problems


def count_shouting_words(text):
    words = re.findall(r"\b[A-Z]{4,}\b", text)
    return len(words)


def find_leftover_markers(text):
    return re.findall(r"\bTODO\b|\bFIXME\b|\[\.\.\.\]|\bXXX\b", text)


def lint_prompt(text):
    errors = []
    warnings = []
    notes = []

    word_count = len(text.split())
    if word_count == 0:
        errors.append("the prompt is empty")
        return errors, warnings, notes

    for problem in find_unbalanced_tags(text):
        errors.append(problem)

    if find_leftover_markers(text):
        errors.append("leftover placeholder markers found (TODO, FIXME, XXX or [...])")

    shouting = count_shouting_words(text)
    if shouting > 3:
        warnings.append("many all-caps words (" + str(shouting) + "); emphasis loses force when repeated, keep it for one real exception")

    negatives = count_matches(text, NEGATIVE_WORDS)
    if negatives > 4:
        warnings.append(str(negatives) + " negative instructions; say what to do instead of only what to avoid")

    vague = [word for word in VAGUE_WORDS if has_any(text, [word])]
    if vague:
        warnings.append("vague wording: " + ", ".join(vague) + "; replace with something measurable")

    if has_any(text, SHORT_WORDS) and has_any(text, LONG_WORDS):
        warnings.append("both brevity and thoroughness are requested; state which wins or give lengths")

    if not mentions_any(text, FORMAT_HINTS):
        warnings.append("no output format is described")

    if word_count > 150 and "<example" not in text.lower():
        notes.append("no examples; consider two or three if the format or judgment is hard to describe")

    if word_count > 150 and "<" not in text:
        notes.append("no XML tags; tags help once the prompt has three or more distinct sections")

    if word_count > 1500:
        notes.append("long prompt (" + str(word_count) + " words); check that every rule earns its place")

    if "because" not in text.lower() and "so that" not in text.lower() and word_count > 80:
        notes.append("no reasons given for rules; a short reason helps the model apply a rule at the edges")

    return errors, warnings, notes


def print_section(label, lines):
    for line in lines:
        print(label + ": " + line)


def main():
    if len(sys.argv) != 2:
        print("usage: python prompt_lint.py prompt.txt")
        return 2
    text = read_prompt(sys.argv[1])
    errors, warnings, notes = lint_prompt(text)
    print_section("ERROR", errors)
    print_section("WARN", warnings)
    print_section("NOTE", notes)
    if not (errors or warnings or notes):
        print("clean: no findings")
    print("words: " + str(len(text.split())))
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
