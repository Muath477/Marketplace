from __future__ import annotations
import base64
import json
import os
import random
import time
from collections import OrderedDict
from typing import Any, Optional

import requests

from ._env import load_env

class PixfaroError(RuntimeError):
    def __init__(self, message: str, status_code: Optional[int] = None, retryable: bool = False):
        super().__init__(message)
        self.status_code = status_code
        self.retryable = retryable

BASE_URL = "https://api.pixfaro.com/v1"
DEFAULT_MODEL = "nano-banana-2"
KNOWN_MODELS = ("gemini-flash-lite", "nano-banana-2", "gemini-pro-image", "gpt-5-image")

RETRYABLE_STATUSES = {408, 429, 500, 502, 503, 504}
CACHE_MAX_ENTRIES = 128
CACHE_TTL_SECONDS = 6 * 60 * 60

MAX_LOGO_BYTES = 1_048_576

def _retry(attempts: int = 3, base_delay: float = 0.6):
    def decorator(fn):
        def wrapper(*args, **kwargs):
            last_exc: Optional[Exception] = None
            for attempt in range(attempts):
                try:
                    return fn(*args, **kwargs)
                except PixfaroError as e:
                    if not getattr(e, "retryable", False) or attempt == attempts - 1:
                        raise
                    last_exc = e
                    time.sleep(base_delay * (2 ** attempt) + random.uniform(0, 0.3))
            if last_exc:
                raise last_exc
        return wrapper
    return decorator

class PixfaroClient:

    def __init__(self, api_key: Optional[str] = None, timeout: float = 90.0):
        load_env()
        self.api_key = api_key or os.getenv("PIXFARO_TOKEN") or os.getenv("PIXFARO_API_KEY")
        if not self.api_key:
            raise PixfaroError(
                "No Pixfaro API key. Set PIXFARO_TOKEN (pf_live_...) or pass api_key. "
                "Sign up at https://api.pixfaro.com/signup?ref=linkedin-skills."
            )
        self.timeout = timeout
        self._session = requests.Session()
        self._cache: "OrderedDict[str, tuple[float, dict]]" = OrderedDict()

    def _cache_get(self, key: str) -> Optional[dict]:
        hit = self._cache.get(key)
        if not hit:
            return None
        ts, val = hit
        if time.time() - ts > CACHE_TTL_SECONDS:
            self._cache.pop(key, None)
            return None
        self._cache.move_to_end(key)
        return val

    def _cache_put(self, key: str, val: dict) -> None:
        self._cache[key] = (time.time(), val)
        self._cache.move_to_end(key)
        while len(self._cache) > CACHE_MAX_ENTRIES:
            self._cache.popitem(last=False)

    @_retry()
    def generate(
        self,
        prompt: str,
        *,
        model: str = DEFAULT_MODEL,
        aspect_ratio: str = "1:1",
        resolution: str = "1K",
        overlay: Optional[dict[str, Any]] = None,
        force_refresh: bool = False,
    ) -> dict[str, Any]:
        if not prompt or not prompt.strip():
            raise PixfaroError("prompt cannot be empty")
        if len(prompt) > 4000:
            raise PixfaroError("prompt exceeds 4000 characters")

        payload: dict[str, Any] = {
            "model": model,
            "prompt": prompt,
            "aspect_ratio": aspect_ratio,
            "resolution": resolution,
        }
        if overlay:
            payload["overlay"] = overlay

        key = json.dumps(payload, sort_keys=True)
        if not force_refresh:
            cached = self._cache_get(key)
            if cached is not None:
                return cached

        data = self._post("/images/generations", payload)
        self._cache_put(key, data)
        return data

    @_retry()
    def edit(
        self,
        image_id: str,
        instruction: str,
        *,
        model: str = DEFAULT_MODEL,
        aspect_ratio: Optional[str] = None,
        resolution: Optional[str] = None,
        overlay: Optional[dict[str, Any]] = None,
        force_refresh: bool = False,
    ) -> dict[str, Any]:
        if not image_id or not str(image_id).startswith("img_"):
            raise PixfaroError(
                "edit requires a source image id (img_...) from a prior "
                "generation; hosted URLs are not accepted"
            )
        if not instruction or not instruction.strip():
            raise PixfaroError("instruction cannot be empty")
        if len(instruction) > 4000:
            raise PixfaroError("instruction exceeds 4000 characters")

        payload: dict[str, Any] = {
            "model": model,
            "image": image_id,
            "instruction": instruction,
        }
        if aspect_ratio:
            payload["aspect_ratio"] = aspect_ratio
        if resolution:
            payload["resolution"] = resolution
        if overlay:
            payload["overlay"] = overlay

        key = "edit:" + json.dumps(payload, sort_keys=True)
        if not force_refresh:
            cached = self._cache_get(key)
            if cached is not None:
                return cached

        data = self._post("/images/edits", payload)
        self._cache_put(key, data)
        return data

    @_retry()
    def whoami(self) -> dict[str, Any]:
        url = f"{BASE_URL}/key"
        try:
            r = self._session.get(url, headers=self._headers(), timeout=self.timeout)
        except requests.RequestException as e:
            raise PixfaroError(f"request failed: {e}", retryable=True) from e
        return self._handle(r)

    @_retry()
    def list_models(self) -> list[dict[str, Any]]:
        url = f"{BASE_URL}/models"
        try:
            r = self._session.get(url, headers=self._headers(), timeout=self.timeout)
        except requests.RequestException as e:
            raise PixfaroError(f"request failed: {e}", retryable=True) from e
        out = self._handle(r)
        return out.get("data", out) if isinstance(out, dict) else out

    @_retry()
    def list_templates(self) -> list[dict[str, Any]]:
        out = self._get("/templates")
        return out.get("templates", out) if isinstance(out, dict) else out

    @_retry()
    def render(
        self,
        template: str,
        slots: dict[str, Any],
        *,
        size: Optional[str] = None,
        scale: Optional[int] = None,
        style: Optional[Any] = None,
        overlay: Optional[Any] = None,
        force_refresh: bool = False,
    ) -> dict[str, Any]:
        if not template or not str(template).strip():
            raise PixfaroError("template id cannot be empty — see list_templates()")
        if not isinstance(slots, dict) or not slots:
            raise PixfaroError("slots must be a non-empty dict of slot values")

        payload: dict[str, Any] = {"template": template, "slots": slots}
        if size:
            payload["size"] = size
        if scale is not None:
            payload["scale"] = scale
        if style is not None:
            payload["style"] = style
        if overlay is not None:
            payload["overlay"] = overlay

        key = "render:" + json.dumps(payload, sort_keys=True)
        if not force_refresh:
            cached = self._cache_get(key)
            if cached is not None:
                return cached

        data = self._post("/renders", payload)
        self._cache_put(key, data)
        return data

    def upload_logo(self, path: str, *, name: Optional[str] = None) -> dict[str, Any]:
        try:
            with open(path, "rb") as f:
                raw = f.read()
        except OSError as e:
            raise PixfaroError(f"cannot read logo file: {e}") from e
        if not raw:
            raise PixfaroError("logo file is empty")
        if len(raw) > MAX_LOGO_BYTES:
            raise PixfaroError("logo must be ≤ 1 MB — export a smaller PNG")
        if raw[:8] != b"\x89PNG\r\n\x1a\n":
            raise PixfaroError("logo must be a transparent PNG (the file is not a PNG)")

        payload: dict[str, Any] = {"image": base64.b64encode(raw).decode("ascii")}
        if name:
            payload["name"] = name
        return self._post("/logos", payload)

    @_retry()
    def list_logos(self) -> list[dict[str, Any]]:
        out = self._get("/logos")
        return out.get("logos", out) if isinstance(out, dict) else out

    def _headers(self) -> dict[str, str]:
        return {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }

    def _get(self, path: str) -> dict[str, Any]:
        url = f"{BASE_URL}{path}"
        try:
            r = self._session.get(url, headers=self._headers(), timeout=self.timeout)
        except requests.RequestException as e:
            raise PixfaroError(f"request failed: {e}", retryable=True) from e
        return self._handle(r)

    def _post(self, path: str, json_body: dict[str, Any]) -> dict[str, Any]:
        url = f"{BASE_URL}{path}"
        try:
            r = self._session.post(url, json=json_body, headers=self._headers(), timeout=self.timeout)
        except requests.RequestException as e:
            raise PixfaroError(f"request failed: {e}", retryable=True) from e
        return self._handle(r)

    @staticmethod
    def _handle(r: requests.Response) -> dict[str, Any]:
        if r.status_code >= 400:
            detail = ""
            try:
                detail = json.dumps(r.json())
            except Exception:
                detail = r.text[:300]
            raise PixfaroError(
                f"HTTP {r.status_code}: {detail}",
                status_code=r.status_code,
                retryable=r.status_code in RETRYABLE_STATUSES,
            )
        try:
            return r.json()
        except ValueError as e:
            raise PixfaroError(f"non-JSON response: {r.text[:300]}") from e
