from __future__ import annotations
import re
from urllib.parse import urlparse, unquote
from typing import Optional, TypedDict

class ParsedLinkedInUrl(TypedDict, total=False):
    post_activity_id: Optional[str]
    post_urn: Optional[str]
    comment_id: Optional[str]
    comment_urn: Optional[str]
    url_type: str

ACTIVITY_SLUG_RE = re.compile(r"activity[-:](\d{18,25})")
SHARE_SLUG_RE = re.compile(r"share[-:](\d{18,25})")
UGCPOST_SLUG_RE = re.compile(r"ugcPost[-:](\d{18,25})")
COMMENT_URN_RE = re.compile(
    r"urn:li:comment:\("
    r"(?:urn:li:)?(activity|ugcPost|share):(\d+)"
    r"\s*,\s*(\d+)"
    r"\)"
)

def parse_linkedin_url(url: str) -> ParsedLinkedInUrl:
    decoded = unquote(url)
    out: ParsedLinkedInUrl = {
        "post_activity_id": None,
        "post_urn": None,
        "comment_id": None,
        "comment_urn": None,
        "url_type": "unknown",
    }

    m = COMMENT_URN_RE.search(decoded)
    if m:
        kind, post_id, comment_id = m.groups()
        out["comment_id"] = comment_id
        if kind == "activity":
            out["post_urn"] = f"urn:li:activity:{post_id}"
            out["post_activity_id"] = post_id
        elif kind == "ugcPost":
            out["post_urn"] = f"urn:li:ugcPost:{post_id}"
        elif kind == "share":
            out["post_urn"] = f"urn:li:share:{post_id}"
        out["comment_urn"] = f"urn:li:comment:({out['post_urn']},{comment_id})"
        out["url_type"] = "comment"
        return out

    for pattern, kind in [
        (UGCPOST_SLUG_RE, "ugcPost"),
        (SHARE_SLUG_RE, "share"),
        (ACTIVITY_SLUG_RE, "activity"),
    ]:
        m = pattern.search(decoded)
        if m:
            pid = m.group(1)
            out["post_urn"] = f"urn:li:{kind}:{pid}"
            if kind == "activity":
                out["post_activity_id"] = pid
            out["url_type"] = "post"
            return out

    return out

def build_parent_comment_urn(post_urn: str, parent_comment_id: str) -> str:
    return f"urn:li:comment:({post_urn},{parent_comment_id})"

if __name__ == "__main__":
    import json
    import sys

    examples = sys.argv[1:] or [
        "https://www.linkedin.com/posts/<author-handle>_activity-<id>",
        "https://www.linkedin.com/feed/update/urn:li:activity:7448387840113184768?commentUrn=urn%3Ali%3Acomment%3A%28activity%3A7448387840113184768%2C7449095071892672512%29",
        "https://www.linkedin.com/posts/ivantsybaev_one-broker-share-7449499107418669056-ZYt7",
    ]
    for u in examples:
        print(u)
        print(json.dumps(parse_linkedin_url(u), indent=2))
        print()
