#!/usr/bin/env python3
import sys

from git_guard import ATTRIBUTION


def is_attribution(line):
    return any(pattern.search(line) for _, pattern in ATTRIBUTION)


def main():
    lines = [line for line in sys.stdin.read().splitlines() if not is_attribution(line)]
    while lines and not lines[-1].strip():
        lines.pop()
    if not lines:
        sys.stderr.write("message would be empty after removing attribution lines\n")
        return 1
    sys.stdout.write("\n".join(lines) + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
