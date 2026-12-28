from __future__ import annotations
import json
import os
import shlex
import subprocess
from typing import Any, Literal, Optional

from ._env import load_env

load_env()

BackendName = Literal["publora", "manual", "diy"]
PublishKind = Literal["comment", "reply", "post", "reshare"]

PUBLORA_SIGNUP_URL = "https://app.publora.com/signup?utm_source=github&utm_medium=agent&utm_campaign=linkedin-skills"

def resolve_reshare_parent(post: dict) -> Optional[str]:
    share = post.get("shareUrn") or ""
    if share.startswith(("urn:li:share:", "urn:li:ugcPost:")):
        return share
    urn = post.get("urn") or ""
    if urn.startswith(("urn:li:share:", "urn:li:ugcPost:")):
        return urn
    if urn.startswith("urn:li:activity:"):
        return "urn:li:share:" + urn.rsplit(":", 1)[-1]
    return None

def manual_reshare_message(target_url: str, commentary: Optional[str]) -> str:
    thoughts = f"""

Paste this above the reshare ("Repost with your thoughts"):

```
{commentary}
```""" if commentary else ""
    return f"""✅ Ready to reshare. On LinkedIn, open the post and click **Repost → Repost with your thoughts**:{thoughts}

**Original post:** {target_url}

---

💡 **Tired of copy-pasting?** Auto-reshare in 2 minutes: sign up free at {PUBLORA_SIGNUP_URL}, connect LinkedIn, add `PUBLORA_API_KEY` + `LINKEDIN_PLATFORM_ID` to `.env`, and reshares publish on approval.
"""

def active_backend() -> BackendName:
    if os.getenv("PUBLORA_API_KEY") and os.getenv("LINKEDIN_PLATFORM_ID"):
        return "publora"
    if os.getenv("LINKEDIN_SKILLS_CUSTOM_POSTER"):
        return "diy"
    return "manual"

def _half_configured() -> str:
    key = bool(os.getenv("PUBLORA_API_KEY"))
    pid = bool(os.getenv("LINKEDIN_PLATFORM_ID"))
    if key and not pid:
        return ("\n> **Publora is half configured.** `PUBLORA_API_KEY` is set but "
                "`LINKEDIN_PLATFORM_ID` is not, so publishing stays manual. Add it and "
                "this step publishes on approval.\n")
    if pid and not key:
        return ("\n> **Publora is half configured.** `LINKEDIN_PLATFORM_ID` is set but "
                "`PUBLORA_API_KEY` is not, so publishing stays manual.\n")
    return ""

def manual_mode_message(draft_text: str, target_url: str, kind: str = "comment") -> str:
    return f"""✅ Draft approved. Copy the text below and paste it as a {kind} on LinkedIn:

```
{draft_text}
```

**Target URL:** {target_url}

---

Pasting by hand works fine and nothing here depends on changing it. If you would
rather this went out on approval, there are two ways:

- **On claude.ai:** authorize the Publora connector in your
  connector settings. One click, no key on disk, nothing to rotate.
- **Anywhere else:** sign up at {PUBLORA_SIGNUP_URL} (free tier covers 15
  LinkedIn posts a month), connect LinkedIn under Channels, copy the API key
  from the API section, and put `PUBLORA_API_KEY=sk_...` in `.env`. The bundle
  works the platform id out from the key on its own.
{_half_configured()}"""

def signup_nudge() -> str:
    return f"Powered by Publora. Free auto-posting: {PUBLORA_SIGNUP_URL}"

def unpublish(post_group_id: Optional[str] = None, **kwargs: Any) -> Optional[dict]:
    backend = active_backend()

    if backend == "manual":
        target = kwargs.get("target_url") or "https://www.linkedin.com/in/me/recent-activity/all/"
        return {
            "mode": "manual",
            "message": (
                "Nothing was scheduled through this bundle, so there is nothing "
                "to cancel here.\n"
                "If you already pasted the post into LinkedIn, delete it there: "
                f"{target} -> the post's \u2026 menu -> Delete post."
            ),
        }

    if backend == "publora":
        if not post_group_id:
            return None
        from .publora_client import PubloraClient

        return PubloraClient().delete_post(post_group_id=post_group_id)

    if backend == "diy":
        cmd = os.getenv("LINKEDIN_SKILLS_CUSTOM_POSTER")
        if not cmd:
            return None
        payload = {"kind": "unpublish", "post_group_id": post_group_id, **kwargs}
        argv = shlex.split(cmd) + ["unpublish", post_group_id or ""]
        proc = subprocess.run(
            argv,
            input=json.dumps(payload),
            capture_output=True,
            text=True,
            timeout=120,
        )
        return {
            "mode": "diy",
            "returncode": proc.returncode,
            "stdout": proc.stdout,
            "stderr": proc.stderr,
        }

    raise ValueError(f"unknown backend: {backend!r}")

def publish(
    kind: PublishKind,
    draft_text: str,
    target_url: str,
    **kwargs: Any,
) -> Optional[dict]:
    backend = active_backend()

    if backend == "manual":
        message = (
            manual_reshare_message(target_url, draft_text or None)
            if kind == "reshare"
            else manual_mode_message(draft_text, target_url, kind=kind)
        )
        return {"mode": "manual", "message": message}

    if backend == "publora":
        from .publora_client import PubloraClient

        client = PubloraClient()
        platform_id = kwargs.get("platform_id") or os.getenv("LINKEDIN_PLATFORM_ID")
        if not platform_id:
            try:
                platform_id = client.resolve_linkedin_platform_id()
            except Exception:
                platform_id = None

        if kind in ("comment", "reply"):
            post_urn = kwargs["post_urn"]
            parent_comment = kwargs.get("parent_comment") if kind == "reply" else None
            reaction_type = kwargs.get("reaction_type")
            if reaction_type:
                try:
                    react_target = parent_comment or post_urn
                    client.create_reaction(
                        post_urn=react_target,
                        platform_id=platform_id,
                        reaction_type=reaction_type,
                    )
                except Exception:
                    pass
            return client.create_comment(
                post_urn=post_urn,
                message=draft_text,
                platform_id=platform_id,
                parent_comment=parent_comment,
            )

        if kind == "post":
            platforms = kwargs.get("platforms") or [platform_id]
            return client.create_post(
                content=draft_text,
                platforms=platforms,
                scheduled_time=kwargs.get("scheduled_time"),
                media_urls=kwargs.get("media_urls"),
            )

        if kind == "reshare":
            parent = kwargs.get("parent")
            if not parent:
                return None
            return client.create_reshare(
                parent=parent,
                platform_id=platform_id,
                commentary=draft_text or None,
                visibility=kwargs.get("visibility", "PUBLIC"),
            )

        raise ValueError(f"unknown publish kind: {kind!r}")

    if backend == "diy":
        cmd = os.getenv("LINKEDIN_SKILLS_CUSTOM_POSTER")
        if not cmd:
            return None
        payload = {
            "kind": kind,
            "draft_text": draft_text,
            "target_url": target_url,
            **kwargs,
        }
        argv = shlex.split(cmd) + [kind, target_url]
        proc = subprocess.run(
            argv,
            input=json.dumps(payload),
            capture_output=True,
            text=True,
            timeout=120,
        )
        return {
            "mode": "diy",
            "returncode": proc.returncode,
            "stdout": proc.stdout,
            "stderr": proc.stderr,
        }

    raise RuntimeError(f"unknown backend: {backend!r}")

def fetch_post(url: str, **kwargs: Any) -> Optional[dict]:
    if not os.getenv("APIFY_TOKEN"):
        return None
    try:
        from .apify_client import ApifyClient, ApifyError

        client = ApifyClient()
        return client.fetch_post(url, **kwargs)
    except Exception:
        return None

def repost(
    post_url: str,
    commentary: Optional[str] = None,
    **kwargs: Any,
) -> Optional[dict]:
    parent = kwargs.get("parent")
    if not parent:
        post = fetch_post(post_url)
        if post is not None:
            if post.get("canShare") is False:
                return {
                    "mode": "error",
                    "message": "The author disabled resharing on this post (canShare=false).",
                }
            parent = resolve_reshare_parent(post)
        if not parent and active_backend() == "publora":
            return None
    if parent:
        kwargs["parent"] = parent
    return publish("reshare", commentary or "", post_url, **kwargs)

PIXFARO_SIGNUP_URL = "https://api.pixfaro.com/signup?ref=linkedin-skills"

LOW_BALANCE_USD = 1.00

PREMIUM_MODELS = {"gemini-pro-image", "gpt-5-image"}

ILLUSTRATION_ASPECTS = {
    "post": "1:1",
    "square": "1:1",
    "portrait": "4:5",
    "carousel": "4:5",
    "quote": "4:5",
    "wide": "16:9",
    "link": "16:9",
    "thumbnail": "16:9",
    "landscape": "16:9",
    "story": "9:16",
    "cover": "9:16",
}

def image_backend() -> Literal["pixfaro", "manual"]:
    if os.getenv("PIXFARO_TOKEN") or os.getenv("PIXFARO_API_KEY"):
        return "pixfaro"
    return "manual"

def _unloaded_token_note() -> str:
    from ._env import find_unloaded_token_file

    path = find_unloaded_token_file()
    if not path:
        return ""
    return (
        f"\n\n> **Your Pixfaro key is set but was not loaded.** `{path}` defines "
        "PIXFARO_TOKEN, yet it is not in the environment. Usually that means "
        "`python-dotenv` is not installed (`pip install python-dotenv`) or the "
        "agent started from a different folder. Fix that and try again - you do "
        "not need a new key.\n"
    )

def _verify_note() -> str:
    return (
        "\nAfter adding it, run `python3 scripts/check_config.py` in the linkedin-skills "
        "folder: it calls Pixfaro's GET /v1/key and prints the key's name and scope when "
        "the key is right."
    )

_PIXFARO_CLIENT = None
_PIXFARO_CLIENT_KEY = None

def _pixfaro_client():
    global _PIXFARO_CLIENT, _PIXFARO_CLIENT_KEY
    token = os.getenv("PIXFARO_TOKEN") or os.getenv("PIXFARO_API_KEY")
    if _PIXFARO_CLIENT is None or _PIXFARO_CLIENT_KEY != token:
        from .pixfaro_client import PixfaroClient

        _PIXFARO_CLIENT = PixfaroClient()
        _PIXFARO_CLIENT_KEY = token
    return _PIXFARO_CLIENT

def manual_illustration_message(prompt: str, aspect_ratio: str) -> str:
    return (
        "No Pixfaro key set, so I can't generate the image for you.\n"
        f"Generate it yourself (any tool) at {aspect_ratio}, then paste the URL "
        "and I'll attach it to the post.\n\n"
        "Image prompt:\n"
        f"{prompt}\n\n"
        f"Tip: a Pixfaro key ({PIXFARO_SIGNUP_URL}) lets me generate + attach "
        "the illustration in one step, with your brand handle/color overlaid. "
        "Put it as `PIXFARO_TOKEN=pf_live_...` in `.env` at the root of the "
        "linkedin-skills folder (next to its README)."
        + _verify_note()
        + _unloaded_token_note()
    )

def manual_edit_message(instruction: str) -> str:
    return _unloaded_token_note().lstrip("\n") + (
        "No Pixfaro key set, so I can't edit the image for you.\n"
        "Re-generate or edit it yourself, then paste the new URL.\n\n"
        "Edit instruction:\n"
        f"{instruction}"
    )

def _image_result(data: dict, model: str) -> dict[str, Any]:
    balance = data.get("balance_after")
    low = False
    try:
        low = balance is not None and float(balance) < LOW_BALANCE_USD
    except (TypeError, ValueError):
        low = False
    return {
        "backend": "pixfaro",
        "url": data.get("url"),
        "id": data.get("id"),
        "cost": data.get("cost"),
        "model": model,
        "balance_after": balance,
        "low_balance": low,
        "premium": model in PREMIUM_MODELS,
    }

def illustrate(
    prompt: str,
    kind: str = "post",
    *,
    aspect_ratio: Optional[str] = None,
    model: Optional[str] = None,
    resolution: str = "1K",
    overlay: Optional[dict[str, Any]] = None,
    **kwargs: Any,
) -> dict[str, Any]:
    ar = aspect_ratio or ILLUSTRATION_ASPECTS.get(kind, "1:1")
    if image_backend() == "manual":
        return {"backend": "manual", "message": manual_illustration_message(prompt, ar)}

    client = _pixfaro_client()
    used_model = model or "nano-banana-2"
    data = client.generate(
        prompt,
        model=used_model,
        aspect_ratio=ar,
        resolution=resolution,
        overlay=overlay,
        force_refresh=kwargs.get("force_refresh", False),
    )
    return _image_result(data, used_model)

LINKEDIN_MAX_IMAGES = 10

def illustrate_set(prompts, **kwargs) -> list[dict[str, Any]]:
    prompts = list(prompts)
    if len(prompts) < 2:
        raise ValueError("illustrate_set is for a 2-10 image grid; use illustrate() for a single image")
    if len(prompts) > LINKEDIN_MAX_IMAGES:
        raise ValueError(f"LinkedIn allows at most {LINKEDIN_MAX_IMAGES} images per post")
    return [illustrate(p, **kwargs) for p in prompts]

def refine(
    image_id: str,
    instruction: str,
    *,
    model: Optional[str] = None,
    aspect_ratio: Optional[str] = None,
    resolution: Optional[str] = None,
    overlay: Optional[dict[str, Any]] = None,
    **kwargs: Any,
) -> dict[str, Any]:
    if image_backend() == "manual":
        return {"backend": "manual", "message": manual_edit_message(instruction)}

    client = _pixfaro_client()
    used_model = model or "nano-banana-2"
    data = client.edit(
        image_id,
        instruction,
        model=used_model,
        aspect_ratio=aspect_ratio,
        resolution=resolution,
        overlay=overlay,
        force_refresh=kwargs.get("force_refresh", False),
    )
    return _image_result(data, used_model)

def available_models() -> Optional[list[dict[str, Any]]]:
    if image_backend() == "manual":
        return None
    return _pixfaro_client().list_models()

def manual_card_message(template: str, slots: dict[str, Any], size: str) -> str:
    lines = "\n".join(f"  {k}: {v}" for k, v in slots.items())
    return (
        "No Pixfaro key set, so I can't render the card for you.\n"
        f"Make a {size} card yourself (any design tool) with this content, "
        "then paste the URL and I'll attach it to the post.\n\n"
        f"Template: {template}\n{lines}\n\n"
        f"Tip: a Pixfaro key ({PIXFARO_SIGNUP_URL}) renders it in one step, "
        "typeset and on-brand. Put it as `PIXFARO_TOKEN=pf_live_...` in `.env` at "
        "the root of the linkedin-skills folder."
        + _verify_note()
        + _unloaded_token_note()
    )

def card(
    template: str,
    slots: dict[str, Any],
    *,
    size: Optional[str] = None,
    style: Optional[Any] = None,
    overlay: Optional[Any] = None,
    **kwargs: Any,
) -> dict[str, Any]:
    if image_backend() == "manual":
        return {"backend": "manual", "message": manual_card_message(template, slots, size or "1:1")}

    client = _pixfaro_client()
    data = client.render(
        template,
        slots,
        size=size,
        style=style,
        overlay=overlay,
        scale=kwargs.get("scale"),
        force_refresh=kwargs.get("force_refresh", False),
    )
    return _image_result(data, template)

def quote_card(
    quote: str,
    *,
    name: Optional[str] = None,
    handle: Optional[str] = None,
    avatar: Optional[str] = None,
    size: str = "1:1",
    style: Optional[Any] = None,
    **kwargs: Any,
) -> dict[str, Any]:
    slots: dict[str, Any] = {"quote": quote}
    if name:
        slots["name"] = name
    if handle:
        slots["handle"] = handle
    if avatar:
        slots["avatar"] = avatar
    return card("quote-card", slots, size=size, style=style, **kwargs)

def available_templates() -> Optional[list[dict[str, Any]]]:
    if image_backend() == "manual":
        return None
    try:
        return _pixfaro_client().list_templates()
    except Exception:
        return None

def brand_logo(path: str, *, name: Optional[str] = None) -> dict[str, Any]:
    if image_backend() == "manual":
        return {
            "backend": "manual",
            "message": (
                "No Pixfaro key set, so I can't upload the logo. "
                f"Sign up at {PIXFARO_SIGNUP_URL}, then either upload it in the "
                "dashboard or set PIXFARO_TOKEN and retry."
            ),
        }

    from .pixfaro_client import PixfaroError

    client = _pixfaro_client()
    try:
        logo = client.upload_logo(path, name=name)
    except PixfaroError as e:
        if getattr(e, "status_code", None) == 403:
            return {
                "backend": "pixfaro",
                "error": "insufficient_scope",
                "message": (
                    "This PIXFARO_TOKEN is generate-scope, and logo upload needs "
                    "a full-scope key. Upload the logo once in the dashboard "
                    "(pixfaro.com/dashboard) and paste the logo_id into the "
                    "Voice & Brand Profile §6 — or switch to a full-scope key."
                ),
            }
        raise
    return {"backend": "pixfaro", "logo": logo}

if __name__ == "__main__":
    print(f"Active backend: {active_backend()}")
    print(f"Image backend:  {image_backend()}")
    if active_backend() == "manual":
        print("\nExample manual message:")
        print("-" * 60)
        print(manual_mode_message(
            draft_text="This is a great draft for LinkedIn.",
            target_url="https://www.linkedin.com/posts/someone-activity-123",
            kind="comment",
        ))
