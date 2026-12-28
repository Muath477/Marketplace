# poster 5.1.0

Posters for any topic, in Arabic or English, from a one-line request to a print file and a moving version.

## Start

Say "بوستر عن ..." or call `/poster:poster`.

## Needs

Python 3.10 or newer, `pip install playwright pillow numpy pypdf opencv-python-headless`, `python -m playwright install chromium`, and ffmpeg for moving posters.

## What's new in 5.1.0

- **Campaign pack.** `poster-campaign-pack` takes one approved poster and makes the story, feed and A3 print versions. Three copy options are written blind and ranked by three viewers, and it stops for his pick. Then each size is built, three checkers try to break it, a problem counts only when two of three refuters confirm it, and a fix loop runs at most three rounds. The result is `campaign-pack.md`.
- **Settings.** `reply_language` (ar, en, both) and `default_size` (the master size when none is named), set in `/config`.
- **Evals.** Two test cases in `evals/`: a new poster request and a campaign pack request.

## New in 5.0.0

- **Talk first.** `poster-mood` settles the feeling and the scene before anything runs, and the flow refuses the next stage without his yes.
- **Look before drawing.** A `look` stage counts real posters, and refuses evidence older than 30 days.
- **The builder as tools.** Nine MCP tools build, check, export and animate. `mcp/call_tool.mjs` runs them from the shell when the app does not load plugin tools.
- **Connected services** for pictures, one approved run at a time.
- **Two more workflows**: trend scan and polish loop. **One more agent**: poster trend scout.
- **Fixed:** agents that were told to use this plugin's tools were not allowed to. They are now.

## New in 4.0.0

- **Moving posters**: `poster-motion` films the finished poster as a clean loop.
- **Three layouts**: `type` (the headline is the picture), `index` (a numbered grid), `micro` (corner marks and ruler), plus a `grain` texture.
- **Feedback map**: `poster-feedback` sends a short reaction to the stage that caused it.
- **Counted evidence**: `poster-market-intel` fills a table of real posters and designs from it.
- **One look with video**: `theme_bridge.py` takes colours and fonts from an ad-montage project.
- **Creative methods**: twelve ways to make one message visible.
- **Corrected story margins** for paid ads.

## Flow

mood, brief, look, concept (three real previews), copy, build, check, review, export. `scripts/poster_flow.py` tracks the stages and gates. Rooms and the 50-point score remain optional.

Licences for the bundled fonts are in `assets/fonts/LICENSES.txt`.

## التثبيت

```text
/plugin install poster --marketplace Muath477/Marketplace
```
