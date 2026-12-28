import importlib.util
import shutil
import subprocess
import sys
from pathlib import Path

from browser import BROWSER_NAMES, BROWSER_PATHS

PACKAGES = {"docx": "python-docx", "pypdf": "pypdf", "pypdfium2": "pypdfium2"}


def has_browser():
    return any(shutil.which(name) for name in BROWSER_NAMES) or any(Path(path).exists() for path in BROWSER_PATHS)


def main():
    missing = [package for name, package in PACKAGES.items() if importlib.util.find_spec(name) is None]
    problems = []
    if sys.version_info < (3, 10):
        problems.append("Python 3.10 or newer is needed")
    if missing:
        problems.append(f"run: {sys.executable} -m pip install {' '.join(missing)}")
    if not has_browser():
        problems.append("install Chrome or Edge")
    if not shutil.which("node"):
        print("note: without Node the writing score tools are off, the rest works")
    for problem in problems:
        print("FIX", problem)
    if problems:
        sys.exit(1)
    test = Path(__file__).with_name("self_test.py")
    sys.exit(subprocess.run([sys.executable, str(test)]).returncode)


if __name__ == "__main__":
    main()
