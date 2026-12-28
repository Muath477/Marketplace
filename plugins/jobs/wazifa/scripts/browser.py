import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

BROWSER_NAMES = ["google-chrome", "chromium", "chromium-browser", "chrome", "msedge"]
BROWSER_PATHS = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
]


def find_browser():
    for name in BROWSER_NAMES:
        if shutil.which(name):
            return shutil.which(name)
    for path in BROWSER_PATHS:
        if Path(path).exists():
            return path
    sys.exit("Chrome or Edge is needed to make the PDF and the images")


def run_browser(page, options, output):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        source = Path(folder) / "page.html"
        source.write_text(page, encoding="utf-8")
        command = [find_browser(), "--headless=new", "--disable-gpu", "--no-sandbox",
                   f"--user-data-dir={folder}/profile", *options, source.as_uri()]
        subprocess.run(command, capture_output=True, timeout=90)
    if not Path(output).exists():
        sys.exit(f"the browser did not write {output}")


def save_pdf(page, output):
    target = Path(output).resolve()
    target.unlink(missing_ok=True)
    run_browser(page, ["--no-pdf-header-footer", f"--print-to-pdf={target}"], target)


def save_image(page, output, width, height):
    target = Path(output).resolve()
    target.unlink(missing_ok=True)
    options = [f"--window-size={width},{height}", "--hide-scrollbars", f"--screenshot={target}"]
    run_browser(page, options, target)
