import re

REFERENCE = re.compile(r"^s(\d+)(?:w(\d+))?(\.end)?([+-]\d+(?:\.\d+)?)?$")
BEAT = re.compile(r"^b(\d+)([+-]\d+(?:\.\d+)?)?$")
TIME_KEYS = ("at", "start", "end", "until", "gather")


def beat_time(number, shift, clock):
    beats = clock.get("beats", [])
    if number > len(beats):
        raise SystemExit(f"b{number} points past the last beat ({len(beats)})")
    return round(beats[number - 1] + float(shift or 0), 3)


def look_up(reference, clock):
    beat = BEAT.match(reference)
    if beat:
        return beat_time(int(beat.group(1)), beat.group(2), clock)
    match = REFERENCE.match(reference)
    if not match:
        raise SystemExit(f"bad time '{reference}', use a number, s3, s3w2, s3.end, s3w2+0.2 or b8")
    return sentence_time(match, reference, clock)


def sentence_time(match, reference, clock):
    sentence_number, word_number, wants_end, shift = match.groups()
    sentences = clock.get("sentences", [])
    if int(sentence_number) > len(sentences):
        raise SystemExit(f"'{reference}' points past the last sentence ({len(sentences)})")
    item = sentences[int(sentence_number) - 1]
    if word_number:
        if int(word_number) > len(item["words"]):
            raise SystemExit(f"'{reference}' points past the last word of sentence {sentence_number}")
        item = item["words"][int(word_number) - 1]
    moment = item["end"] if wants_end else item["start"]
    return round(moment + float(shift or 0), 3)


def resolve_times(node, clock):
    if isinstance(node, list):
        return [resolve_times(item, clock) for item in node]
    if not isinstance(node, dict):
        return node
    resolved = {}
    for key, value in node.items():
        if key in TIME_KEYS and isinstance(value, str):
            resolved[key] = look_up(value, clock)
        else:
            resolved[key] = resolve_times(value, clock)
    return resolved
