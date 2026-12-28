import re
import shutil
import subprocess

from pypdf import PdfReader
from pypdfium2 import PdfDocument


def run_tool(*command):
    return subprocess.run(command, capture_output=True, encoding="utf-8").stdout


def reads_arabic():
    return shutil.which("pdftotext") is not None


def pdf_text(path):
    if shutil.which("pdftotext"):
        return run_tool("pdftotext", str(path), "-")
    document = PdfDocument(str(path))
    text = "\n".join(page.get_textpage().get_text_range() for page in document)
    document.close()
    return text


def pdf_pages(path):
    return len(PdfReader(path).pages)


def pdf_links(path):
    links = set()
    for page in PdfReader(path).pages:
        for note in page.get("/Annots") or []:
            action = note.get_object().get("/A")
            if action and action.get_object().get("/URI"):
                links.add(str(action.get_object()["/URI"]).rstrip("/"))
    return links


def clean_text(text):
    return re.sub(r"\s+", " ", re.sub("[\u200e\u200f\u202a-\u202e\u2066-\u2069]", "", text)).strip().lower()
