#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

LOG_PATH = Path.cwd() / "wazifa/linkedin" / "schedule-log.jsonl"
POST_HOUR = 10
DEFAULT_TZ = "Asia/Riyadh"
LEAD_MINUTES = 5

def slot(now: datetime, hour: int = POST_HOUR) -> datetime:
    target = now.replace(hour=hour, minute=0, second=0, microsecond=0)
    return target if now < target else now + timedelta(minutes=LEAD_MINUTES)

def selftest() -> int:
    tz = timezone(timedelta(hours=-6))
    early = datetime(2026, 9, 7, 8, 30, tzinfo=tz)
    assert slot(early) == datetime(2026, 9, 7, 10, 0, tzinfo=tz)
    late = datetime(2026, 9, 7, 14, 20, tzinfo=tz)
    assert slot(late) == datetime(2026, 9, 7, 14, 25, tzinfo=tz)
    assert slot(datetime(2026, 9, 7, 10, 0, tzinfo=tz)) > datetime(2026, 9, 7, 10, 0, tzinfo=tz)
    assert slot(early).astimezone(timezone.utc).isoformat() == "2026-09-07T16:00:00+00:00"
    print("selftest OK")
    return 0

def main() -> int:
    ap = argparse.ArgumentParser(description="Schedule an approved LinkedIn post through Publora.")
    ap.add_argument("--file", help="path to the final post text (UTF-8)")
    ap.add_argument("--angle", default="", help="sub-topic slug used, for rotation logging")
    ap.add_argument("--source", action="append", default=[], help="source URL/title (repeatable)")
    ap.add_argument("--tz", default=DEFAULT_TZ, help="IANA time zone for the posting hour")
    ap.add_argument("--hour", type=int, default=POST_HOUR, help="posting hour, 0 to 23, in --tz")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    args = ap.parse_args()

    from lib._env import utf8_stdio

    utf8_stdio()

    if args.selftest:
        return selftest()
    if not args.file:
        ap.error("--file is required")

    text = Path(args.file).read_text(encoding="utf-8").strip()
    if not text:
        print("✗ draft file is empty", file=sys.stderr)
        return 2
    if len(text) > 3000:
        print(f"✗ draft is {len(text)} chars, LinkedIn caps posts at 3000", file=sys.stderr)
        return 2

    when = slot(datetime.now(ZoneInfo(args.tz)), args.hour)
    scheduled_utc = when.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    print(f"→ {len(text)} chars, scheduled {when.isoformat()} (UTC {scheduled_utc})")

    if args.dry_run:
        print("(dry-run, nothing scheduled)")
        return 0

    from lib import active_backend, publish

    backend = active_backend()
    if backend != "publora":
        print(f"✗ backend is {backend!r}, expected 'publora'. Check PUBLORA_API_KEY "
              f"and LINKEDIN_PLATFORM_ID in .env", file=sys.stderr)
        return 2

    try:
        resp = publish(
            "post",
            text,
            "https://www.linkedin.com/feed/",
            scheduled_time=scheduled_utc,
        )
    except Exception as e:
        print(f"✗ publora schedule failed: {e}", file=sys.stderr)
        return 1

    r = resp or {}
    post_id = r.get("postGroupId") or r.get("postId") or r.get("id") or json.dumps(r)[:200]
    entry = {
        "date": when.date().isoformat(),
        "angle": args.angle,
        "sources": args.source,
        "scheduled_utc": scheduled_utc,
        "post_id": post_id,
        "chars": len(text),
    }
    LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    with LOG_PATH.open("a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")

    print(f"✓ scheduled. publora post id: {post_id}")
    print(f"  raw response: {json.dumps(resp, ensure_ascii=False)[:400]}")
    return 0

if __name__ == "__main__":
    sys.exit(main())
