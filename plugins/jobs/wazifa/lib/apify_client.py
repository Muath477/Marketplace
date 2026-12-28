from __future__ import annotations
import json
import os
import random
import time
from collections import OrderedDict
from typing import Any, Optional, Sequence

import requests

from ._env import load_env

class ApifyError(RuntimeError):
    pass

RETRYABLE_STATUSES = {408, 429, 500, 502, 503, 504}
CACHE_MAX_ENTRIES = 256
CACHE_TTL_SECONDS = 6 * 60 * 60

def _retry(attempts: int = 3, base_delay: float = 0.6):
    def decorator(fn):
        def wrapper(*args, **kwargs):
            last_exc: Optional[Exception] = None
            for attempt in range(attempts):
                try:
                    return fn(*args, **kwargs)
                except ApifyError as e:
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

class ApifyClient:
    BASE_URL = "https://api.apify.com/v2"

    POST_ACTOR = "apimaestro~linkedin-post-detail"
    POST_COMMENTS_ACTOR = (
        "apimaestro~linkedin-post-comments-replies-engagements-scraper-no-cookies"
    )
    PROFILE_COMMENTS_ACTOR = "apimaestro~linkedin-profile-comments"
    POST_ENGAGERS_ACTOR = (
        "scraping_solutions~linkedin-posts-engagers-likers-and-commenters-no-cookies"
    )

    def __init__(self, token: Optional[str] = None, timeout: float = 180.0):
        load_env()
        self.token = token or os.getenv("APIFY_TOKEN")

        if not self.token:
            raise ApifyError(
                "APIFY_TOKEN not set. Export it or pass token= explicitly."
            )
        self.timeout = timeout
        self._session = requests.Session()
        self._cache: OrderedDict[str, tuple[float, Any]] = OrderedDict()

    def fetch_post(
        self, post_url: str, *, force_refresh: bool = False
    ) -> dict[str, Any]:
        items = self._run_sync(
            self.POST_ACTOR, {"post_urls": [post_url]}, force_refresh=force_refresh
        )
        if not items:
            raise ApifyError(f"no post returned for {post_url}")
        post = self._normalize_post(items[0])
        if not post.get("text") and not post.get("authorName"):
            raise ApifyError(
                f"post not retrievable (private, removed, or login-walled): {post_url}"
            )
        return post

    @staticmethod
    def _normalize_post(raw: dict[str, Any]) -> dict[str, Any]:
        post = raw.get("post") or {}
        author = raw.get("author") or {}
        stats = raw.get("stats") or {}
        urn = post.get("urn") or {}

        def _urn(prefix: str, value: Any) -> Optional[str]:
            return f"{prefix}{value}" if value else None

        share_urn = (
            _urn("urn:li:share:", urn.get("share_urn"))
            or _urn("urn:li:ugcPost:", urn.get("ugcPost_urn"))
        )
        activity_urn = _urn("urn:li:activity:", urn.get("activity_urn"))
        return {
            "text": post.get("text"),
            "urn": activity_urn or share_urn,
            "shareUrn": share_urn,
            "canShare": None,
            "url": post.get("url"),
            "type": post.get("type"),
            "authorName": author.get("name"),
            "authorHeadline": author.get("headline"),
            "authorProfileUrl": author.get("profile_url"),
            "authorFollowers": author.get("followers"),
            "numLikes": stats.get("total_reactions"),
            "numComments": stats.get("comments"),
            "numShares": stats.get("shares"),
            "reactions": stats.get("reactions"),
            "postedAtISO": post.get("created_at"),
            "isReshare": raw.get("is_reshared"),
            "resharedPost": raw.get("reshared_post"),
            "_raw": raw,
        }

    COMMENT_SORT_ORDERS = ("most relevant", "most recent")

    def fetch_post_comments(
        self,
        *,
        post_id: str,
        max_items: int = 20,
        sort_order: str = "most relevant",
        scrape_replies: bool = False,
        force_refresh: bool = False,
    ) -> list[dict[str, Any]]:
        if sort_order not in self.COMMENT_SORT_ORDERS:
            raise ValueError(
                f"sort_order must be one of {self.COMMENT_SORT_ORDERS}, got {sort_order!r}"
            )
        items = self._run_sync(
            self.POST_COMMENTS_ACTOR,
            {
                "postIds": [post_id],
                "limit": min(max_items, 100),
                "sortOrder": sort_order,
            },
            force_refresh=force_refresh,
        )
        return [it for it in items if isinstance(it, dict) and "summary" not in it]

    def fetch_user_recent_comments(
        self,
        *,
        username: str,
        result_limit: int = 30,
        force_refresh: bool = False,
    ) -> list[dict[str, Any]]:
        return self._run_sync(
            self.PROFILE_COMMENTS_ACTOR,
            {"usernames": [username], "limit": min(result_limit, 3000)},
            force_refresh=force_refresh,
        )

    ENGAGER_TYPES = ("likers", "commenters", "reshares")

    def fetch_post_engagers(
        self,
        *,
        post_url: str,
        max_items: int = 50,
        types: Sequence[str] = ("likers", "commenters"),
        force_refresh: bool = False,
    ) -> list[dict[str, Any]]:
        wanted = tuple(dict.fromkeys(types))
        unknown = [t for t in wanted if t not in self.ENGAGER_TYPES]
        if not wanted or unknown:
            raise ValueError(
                f"types must be a non-empty subset of {self.ENGAGER_TYPES}, got {types!r}"
            )
        if max_items <= 0:
            raise ValueError("max_items must be greater than 0")

        per_type = max(1, min(max_items // len(wanted), 3000))
        engagers: list[dict[str, Any]] = []
        for kind in wanted:
            rows = self._run_sync(
                self.POST_ENGAGERS_ACTOR,
                {"urls": [post_url], "resultsLimit": per_type, "type": kind},
                force_refresh=force_refresh,
            )
            engagers += [
                {**r, "type": r.get("type", kind)} for r in rows if isinstance(r, dict)
            ]
        return engagers[:max_items]

    @staticmethod
    def _cache_key(actor_id: str, payload: dict[str, Any]) -> str:
        return f"{actor_id}::{json.dumps(payload, sort_keys=True, default=str)}"

    def _cache_get(self, key: str) -> Optional[Any]:
        entry = self._cache.get(key)
        if entry is None:
            return None
        ts, value = entry
        if time.time() - ts > CACHE_TTL_SECONDS:
            del self._cache[key]
            return None
        self._cache.move_to_end(key)
        return value

    def _cache_put(self, key: str, value: Any) -> None:
        self._cache[key] = (time.time(), value)
        self._cache.move_to_end(key)
        while len(self._cache) > CACHE_MAX_ENTRIES:
            self._cache.popitem(last=False)

    def _run_sync(
        self,
        actor_id: str,
        payload: dict[str, Any],
        *,
        force_refresh: bool = False,
    ) -> list[dict[str, Any]]:
        key = self._cache_key(actor_id, payload)
        if not force_refresh:
            cached = self._cache_get(key)
            if cached is not None:
                return cached

        data = self._do_request(actor_id, payload)
        if not isinstance(data, list):
            raise ApifyError(
                f"Unexpected response from Apify actor {actor_id}: "
                f"expected a list, got {type(data).__name__}"
            )

        self._cache_put(key, data)
        return data

    @_retry()
    def _do_request(
        self, actor_id: str, payload: dict[str, Any]
    ) -> Any:
        url = f"{self.BASE_URL}/acts/{actor_id}/run-sync-get-dataset-items"
        r = self._session.post(
            url,
            json=payload,
            headers={
                "Authorization": f"Bearer {self.token}",
                "Content-Type": "application/json",
            },
            timeout=self.timeout,
        )
        if r.status_code >= 400:
            try:
                body = r.json()
            except Exception:
                body = {"error": r.text[:500]}
            raise ApifyError(f"HTTP {r.status_code}: {body}")
        try:
            data = r.json()
        except ValueError as e:
            raise ApifyError(
                f"non-JSON response: {r.text[:300]}"
            ) from e

        if isinstance(data, dict) and "error" in data:
            raise ApifyError(f"actor failed: {data['error']}")
        return data
