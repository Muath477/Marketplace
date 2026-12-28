from ._env import load_env, utf8_stdio
from .url_parser import parse_linkedin_url
from .approval import render_approval_card

load_env()
utf8_stdio()

from .backend_selector import (
    active_backend,
    image_backend,
    manual_mode_message,
    publish,
    unpublish,
    repost,
    fetch_post,
    illustrate,
    illustrate_set,
    refine,
    available_models,
    card,
    quote_card,
    available_templates,
    brand_logo,
)

_LAZY_CLIENTS = {
    "PubloraClient": "publora_client",
    "PubloraError": "publora_client",
    "ApifyClient": "apify_client",
    "ApifyError": "apify_client",
    "PixfaroClient": "pixfaro_client",
    "PixfaroError": "pixfaro_client",
}

def __getattr__(name: str):
    module = _LAZY_CLIENTS.get(name)
    if module is None:
        raise AttributeError(f"module {__name__!r} has no attribute {name!r}")
    from importlib import import_module

    value = getattr(import_module(f".{module}", __name__), name)
    globals()[name] = value
    return value

__all__ = [
    "parse_linkedin_url",
    "PubloraClient",
    "PubloraError",
    "ApifyClient",
    "ApifyError",
    "PixfaroClient",
    "PixfaroError",
    "render_approval_card",
    "active_backend",
    "image_backend",
    "manual_mode_message",
    "publish",
    "unpublish",
    "repost",
    "fetch_post",
    "illustrate",
    "illustrate_set",
    "refine",
    "available_models",
    "card",
    "quote_card",
    "available_templates",
    "brand_logo",
]
