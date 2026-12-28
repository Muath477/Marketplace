import json


def finding(level, rule, where, message):
    return {"level": level, "rule": rule, "where": where, "message": message}


def blockers(findings):
    return [entry for entry in findings if entry["level"] == "BLOCKER"]


def by_size(value, limits, label, message):
    warn_over, block_over = limits
    rule, where = label
    if value > block_over:
        return [finding("BLOCKER", rule, where, message)]
    if value > warn_over:
        return [finding("warn", rule, where, message)]
    return []


def print_report(findings, as_json):
    if as_json:
        print(json.dumps(findings, ensure_ascii=False, indent=2))
        return
    for entry in findings:
        print(f"{entry['level']:7} [{entry['rule']}] {entry['where']}: {entry['message']}")
    stuck = len(blockers(findings))
    status = "FAIL" if stuck else "PASS"
    print(f"\n{status}: {stuck} blockers, {len(findings) - stuck} warnings")
