from __future__ import annotations
import os
import time
import random
from typing import Any, Optional
from uuid import uuid4

import requests

from ._env import load_env

class PubloraError(RuntimeError):
    pass

RETRYABLE_STATUSES = {408, 429, 500, 502, 503, 504}

def _retry(attempts: int = 3, base_delay: float = 0.6):

    def decorator(fn):
        def wrapper(*args, **kwargs):
            last_exc: Optional[Exception] = None
            for attempt in range(attempts):
                try:
                    return fn(*args, **kwargs)
                except PubloraError as e:
                    msg = str(e)
                    retryable = any(f"HTTP {s}" in msg for s in RETRYABLE_STATUSES)
                    if not retryable or attempt == attempts - 1:
                        raise
                    last_exc = e
                except (requests.ConnectionError, requests.Timeout) as e:
                    if attempt == attempts - 1:
                        raise
                    last_exc = e
                time.sleep(base_delay * (2**attempt) + random.uniform(0, 0.25))
            assert last_exc is not None
            raise last_exc

        return wrapper

    return decorator

class PubloraClient:
    BASE_URL = "https://api.publora.com/api/v1"

    def __init__(self, api_key: Optional[str] = None, timeout: float = 30.0):
        load_env()
        self.api_key = api_key or os.getenv("PUBLORA_API_KEY")

        if not self.api_key:
            raise PubloraError(
                "PUBLORA_API_KEY not set. Export it or pass api_key= explicitly."
            )
        self.timeout = timeout
        self._session = requests.Session()
        self._session.headers.update(
            {
                "x-publora-key": self.api_key,
                "Content-Type": "application/json",
            }
        )

    def create_comment(
        self,
        *,
        post_urn: str,
        message: str,
        platform_id: str,
        parent_comment: Optional[str] = None,
    ) -> dict[str, Any]:
        if len(message) > 1250:
            raise PubloraError("message exceeds 1,250 char LinkedIn limit")
        payload = {
            "postedId": post_urn,
            "message": message,
            "platformId": platform_id,
        }
        if parent_comment:
            payload["parentComment"] = parent_comment
        return self._post("/linkedin-comments", payload)

    def delete_comment(
        self,
        *,
        post_urn: str,
        comment_id: str,
        platform_id: str,
    ) -> dict[str, Any]:
        r = self._session.delete(
            self.BASE_URL + "/linkedin-comments",
            json={
                "postedId": post_urn,
                "commentId": comment_id,
                "platformId": platform_id,
            },
            timeout=self.timeout,
            allow_redirects=False,
        )
        return self._handle(r)

    REACTION_ALIASES = {
        "INSIGHTFUL": "INTEREST",
        "CURIOUS": "INTEREST",
        "FUNNY": "ENTERTAINMENT",
        "LAUGH": "ENTERTAINMENT",
        "LOVE": "APPRECIATION",
        "CELEBRATE": "PRAISE",
    }

    def create_reaction(
        self,
        *,
        post_urn: str,
        platform_id: str,
        reaction_type: str = "LIKE",
    ) -> dict[str, Any]:
        rtype = self.REACTION_ALIASES.get(reaction_type.upper(), reaction_type.upper())
        return self._post(
            "/linkedin-reactions",
            {
                "postedId": post_urn,
                "platformId": platform_id,
                "reactionType": rtype,
            },
        )

    def create_post(
        self,
        *,
        content: str,
        platforms: list,
        scheduled_time: Optional[str] = None,
        media_urls: Optional[list[str]] = None,
    ) -> dict[str, Any]:
        norm_platforms = [
            p if isinstance(p, str) else (p.get("platformId") or p.get("platform"))
            for p in platforms
        ]
        payload: dict[str, Any] = {
            "content": content,
            "platforms": norm_platforms,
        }
        if scheduled_time:
            payload["scheduledTime"] = scheduled_time
        if media_urls:
            payload["mediaUrls"] = media_urls
        return self._post(
            "/create-post",
            payload,
            idempotency_key=str(uuid4()),)

    LIVE_STATUSES = ("published", "partially_published")
    CANCELLABLE_STATUSES = ("draft", "scheduled")

    def list_platform_connections(self) -> list[dict[str, Any]]:
        r = self._session.get(
            f"{self.BASE_URL}/platform-connections", timeout=self.timeout,
            allow_redirects=False,
        )
        payload = self._handle(r)
        rows = payload.get("connections") or payload.get("data") or payload
        return rows if isinstance(rows, list) else []

    def resolve_linkedin_platform_id(self) -> Optional[str]:
        linkedin = [c.get("platformId") for c in self.list_platform_connections()
                    if str(c.get("platformId", "")).startswith("linkedin-")]
        return linkedin[0] if len(linkedin) == 1 else None

    def get_post(self, *, post_group_id: str) -> dict[str, Any]:
        r = self._session.get(
            f"{self.BASE_URL}/get-post/{post_group_id}", timeout=self.timeout,
            allow_redirects=False,
        )
        return self._handle(r)

    def delete_post(self, *, post_group_id: str, allow_live: bool = False) -> dict[str, Any]:
        if not allow_live:
            group = self.get_post(post_group_id=post_group_id)
            status = (group.get("postGroup") or group).get("status")
            if status in self.LIVE_STATUSES:
                raise PubloraError(
                    f"refusing to delete post group {post_group_id}: status is {status!r}, "
                    "so its content is already on the platform. Deleting it removes the "
                    "record, the media and the stats while the post stays live. Delete the "
                    "post on LinkedIn instead, or pass allow_live=True if you really mean "
                    "to drop the record."
                )
            if status not in self.CANCELLABLE_STATUSES:
                raise PubloraError(
                    f"refusing to delete post group {post_group_id}: "
                    f"status {status!r} is not draft or scheduled. "
                    "Verify the post in Publora, or pass allow_live=True "
                    "if you really mean to drop the record."
                )
        r = self._session.delete(
            f"{self.BASE_URL}/delete-post/{post_group_id}",
            timeout=self.timeout,
            allow_redirects=False,
        )
        return self._handle(r)

    def create_reshare(
        self,
        *,
        parent: str,
        platform_id: str,
        commentary: Optional[str] = None,
        visibility: str = "PUBLIC",
    ) -> dict[str, Any]:
        payload: dict[str, Any] = {
            "platformId": platform_id,
            "parent": parent,
        }
        if commentary:
            payload["commentary"] = commentary
        if visibility:
            payload["visibility"] = visibility.upper()
        return self._post("/linkedin-reshare", payload)

    @_retry()
    def _post(
        self,
        path: str,
        json_body: dict[str, Any],
        *,
        idempotency_key: Optional[str] = None,
    ) -> dict[str, Any]:
        headers = (
            {"Idempotency-Key": idempotency_key}
            if idempotency_key is not None
            else None
        )
        r = self._session.post(
            self.BASE_URL + path,
            json=json_body,
            headers=headers,
            timeout=self.timeout,
            allow_redirects=False,
        )
        return self._handle(r)

    @staticmethod
    def _handle(r: requests.Response) -> dict[str, Any]:
        if 300 <= r.status_code < 400:
            raise PubloraError(f"HTTP {r.status_code}: authenticated redirects are refused")
        if r.status_code >= 400:
            try:
                body = r.json()
            except Exception:
                body = {"error": r.text[:500]}
            raise PubloraError(f"HTTP {r.status_code}: {body}")
        try:
            return r.json()
        except ValueError as e:
            raise PubloraError(f"non-JSON response: {r.text[:300]}") from e
