# Connected services

Read on: 2026-12-24, from each service's own tool descriptions. Tools change: search the session's tools by name before promising anything, and trust what the tool says over this page.

Order of choice: the built-in studio, then his own footage, then a free service, then a paid one.

| Need | Service and tool | Limits seen |
|---|---|---|
| A short generated clip from a product photo | Canva `get-video-production-guide`, then `create-video` | 5 to 30 s, 9:16 or 16:9, up to 720p. The tool itself requires a word-for-word warning about his monthly AI limit and a fresh yes before the first run |
| A picture for a scene | Canva `generate-image`, Hugging Face `dynamic_space` (Qwen-Image, FLUX), Figma `generate_image` | Figma spends his AI credits |
| A still that moves | Hugging Face Space `zerogpu-aoti/wan2-2-fp8da-aoti-faster`; two stills joined: `mcp-tools/wan-2-2-first-last-frame` | short clips, a shared queue |
| Background off a photo | Canva `remove-background`, Adobe `image_remove_background`, Hugging Face `not-lain/background-removal` | |
| A clean voice from a noisy recording | Adobe `media_enhance_speech` | he adds the file himself through Adobe's picker |
| Highlights of a long video | Adobe `video_create_quick_cut` | picks by picture, does not understand speech |
| Stock footage | Adobe `asset_search` with `StockAsset` | licensing is a separate step and his decision |
| Motion made in Figma | Figma `export_video` | MP4 only, from a top-level frame with keyframes |
| Choosing among video models | Higgsfield `models_list`, `models_get`, `balance` | the connector seen on this date only reads. Generating needs the full one: https://higgsfield.ai/mcp?tab=claude |
| Any model by name inside Figma Weave | `weave_find_model`, `weave_run_model` | he must link Figma to Weave first; every run quotes its cost |
| Fresh examples and trends | Exa `web_search_exa`, otherwise the session's search | |

Adobe refuses every tool until `adobe_mandatory_init` has run once in the chat.

## Before anything leaves the machine

One message to him: what file goes, to which service, what it costs or spends, what comes back. Wait for his yes. One yes covers one run.

- Never send a face, a voice, a client's file or an unreleased product without a yes that names it.
- Never sign in, buy credits or start a trial for him.
- When a service refuses or its quota is empty, say so in one line and go down the order above. Do not retry around it.

## What generated pictures may not carry

Logos, prices, screens of the product, Arabic text, reviews and real people. Add the logo, the text and the screens in the studio on top. A generated product shot of a real product starts from his own photo.

## Bringing the result back

Save it in `shots/` with a safe name and log it in `shots/origin.md`: file, service, model, date, prompt. Put it on the timeline as a `clip`, then lint and check like any other shot.
