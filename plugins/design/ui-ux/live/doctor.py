import argparse
import importlib.util
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

LIVE = Path(__file__).parent
LINT = LIVE.parent / "skills" / "ui-ux" / "scripts" / "slop-lint.mjs"
PAGE_CHECKS = ["live", "keyboard", "stress", "motion"]
MUST_CATCH = {
    "live": ["wide-page", "controls-overlap", "clipped-text", "R1.1 gradient text", "R1.9 spaced Arabic", "R4 page direction", "R3.8 text contrast", "access label"],
    "keyboard": ["R1.3 focus not visible", "mouse only"],
    "motion": ["R1.7 text never appears", "R3.8 ignores reduced motion"],
}


def run(script, target, out):
    done = subprocess.run([sys.executable, str(LIVE / script), str(target), "--out", str(out)], capture_output=True, text=True, encoding="utf-8")
    report = out / f"{script.split('_')[0]}.json"
    return json.loads(report.read_text(encoding="utf-8")) if report.exists() else {"error": done.stderr.strip().splitlines()[-1:], "findings": None}


def missing_parts():
    problems = [] if importlib.util.find_spec("playwright") else [f"run: {sys.executable} -m pip install playwright"]
    if not shutil.which("node"):
        problems.append("install Node 18 or newer")
    if not problems:
        from browser_page import browser
        try:
            with browser():
                pass
        except Exception:
            problems.append(f"run: {sys.executable} -m playwright install chromium")
    return problems


def test_pages(home):
    results = {}
    for check in PAGE_CHECKS:
        clean = run(f"{check}_check.py", LIVE / "examples" / "clean.html", home / "clean")
        results[f"{check}: a clean page passes"] = clean["findings"] == []
    for check, rules in MUST_CATCH.items():
        found = run(f"{check}_check.py", LIVE / "examples" / "broken.html", home / "broken")["findings"] or []
        for rule in rules:
            results[f"{check}: catches {rule}"] = any(item["rule"] == rule for item in found)
    tight = run("stress_check.py", LIVE / "examples" / "tight.html", home / "tight")["findings"] or []
    results["stress: catches a table that breaks with a long word"] = any("unbroken" in item["rule"] for item in tight)
    return results


def test_tokens(home):
    good = LIVE / "examples" / "tokens.css"
    weak = home / "tokens.css"
    weak.write_text(good.read_text(encoding="utf-8").replace("oklch(46% 0.03 200)", "oklch(78% 0.03 200)"), encoding="utf-8")
    return {
        "tokens: good pairs pass": run("tokens_check.py", good, home / "good")["findings"] == [],
        "tokens: a weak pair is caught": bool(run("tokens_check.py", weak, home / "weak")["findings"]),
    }


def test_verdict(home):
    def verdict(folder):
        return subprocess.run([sys.executable, str(LIVE / "verdict.py"), str(folder)], capture_output=True).returncode

    subprocess.run(["node", str(LINT), str(LIVE / "examples" / "clean.html"), "--out", str(home / "clean")], capture_output=True)
    before = verdict(home / "clean")
    (home / "clean" / "auditors.json").write_text('{"findings": []}', encoding="utf-8")
    return {
        "verdict: stops while the auditors have not looked": before == 1,
        "verdict: ships when everything passed": verdict(home / "clean") == 0,
        "verdict: stops a broken page": verdict(home / "broken") == 1,
    }


def main():
    argparse.ArgumentParser(description="check the computer, then test the tools on three sample pages").parse_args()
    problems = missing_parts()
    for problem in problems:
        print("FIX", problem)
    if problems:
        sys.exit(1)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        home = Path(folder)
        results = {**test_pages(home), **test_tokens(home), **test_verdict(home)}
    for name, passed in results.items():
        print("ok  " if passed else "FAIL", name)
    print(f"{sum(results.values())} of {len(results)} passed")
    sys.exit(0 if all(results.values()) else 1)


if __name__ == "__main__":
    main()
