# Connected services for pictures

Read on: 2026-12-24, from each service's own tool descriptions. Search the session's tools by name before promising anything, and trust the tool over this page.

| Need | Service and tool | Note |
|---|---|---|
| Background off a photo | Canva `remove-background`, Adobe `image_remove_background`, Hugging Face `not-lain/background-removal` | |
| A small photo made larger | Canva `upscale-image` | check the result with `poster_image.py info` |
| A logo as vector | Adobe `image_vectorize` | only his own logo |
| A new picture | Canva `generate-image`, Hugging Face `dynamic_space` (Qwen-Image, FLUX), Figma `generate_image` | Figma spends his AI credits |
| Stock photo | Adobe `asset_search` with `StockAsset` | licensing is his decision |
| A font for the mood | Adobe `font_recommend` with writing system `arab` | using it in print needs his license |
| Editing by hand later | Adobe `export_html_to_express`, Canva `import-design-from-url`, Figma `html_to_figma` | he gets a copy he can move with the mouse |

Adobe refuses every tool until `adobe_mandatory_init` has run once in the chat.

## Rules

- Before a file leaves the machine, tell him what goes, where, the cost and what returns. One yes covers one run.
- Never generate the logo, Arabic text, prices, reviews or real people. The builder sets all text.
- Log each made or bought picture in `posters/<slug>/origin.md`: file, service, date, license or prompt.
- Print needs about 150 dpi at the real size. Most generated pictures are too small for A2 and larger: check first.
