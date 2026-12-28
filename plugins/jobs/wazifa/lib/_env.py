from __future__ import annotations

from pathlib import Path
import os

_ENV_LOADED = False
_LOADED_PATHS: list[str] = []
_DOTENV_VARIABLES = (
    "APIFY_TOKEN", "PUBLORA_API_KEY", "LINKEDIN_PLATFORM_ID",
    "PIXFARO_TOKEN", "PIXFARO_API_KEY",
)

def env_candidates() -> list[Path]:
    out: list[Path] = []
    try:
        from dotenv import find_dotenv

        found = find_dotenv(usecwd=True)
        if found:
            out.append(Path(found))
    except ImportError:
        cur = Path.cwd()
        for d in [cur, *cur.parents]:
            if (d / ".env").is_file():
                out.append(d / ".env")
                break
    root = Path(__file__).resolve().parents[1] / ".env"
    if root not in out:
        out.append(root)
    return out

def loaded_env_paths() -> list[str]:
    return list(_LOADED_PATHS)

def find_unloaded_token_file(var_names=("PIXFARO_TOKEN", "PIXFARO_API_KEY")) -> str | None:
    import os

    if any(os.getenv(v) for v in var_names):
        return None
    for path in env_candidates():
        try:
            for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
                stripped = line.strip()
                if stripped.startswith("#") or "=" not in stripped:
                    continue
                key, _, value = stripped.partition("=")
                if key.strip() in var_names and value.strip().strip("\"'"):
                    return str(path)
        except OSError:
            continue
    return None

def load_env(force: bool = False) -> None:
    global _ENV_LOADED
    if _ENV_LOADED and not force:
        return

    try:
        from dotenv import dotenv_values

        for path in env_candidates():
            if not path.is_file():
                continue
            values = dotenv_values(path)
            for name in _DOTENV_VARIABLES:
                value = values.get(name)
                if value is not None:
                    os.environ.setdefault(name, value)
            _LOADED_PATHS.append(str(path))
    except ImportError:
        pass

    _ENV_LOADED = True

def utf8_stdio() -> None:
    import codecs
    import sys

    for stream in (sys.stdout, sys.stderr):
        encoding = getattr(stream, "encoding", None)
        if encoding and hasattr(stream, "reconfigure") and codecs.lookup(encoding).name != "utf-8":
            stream.reconfigure(encoding="utf-8")
