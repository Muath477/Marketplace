# ad-montage 5.0.0

A montage studio for any product, service, place or event. It researches, finds the idea, times the film to a voice or a beat, renders it, checks it and delivers every size.

## Start

Say what you want to promote, or call `/ad-montage:montage-studio`.

## Needs

Python 3.10 or newer, ffmpeg, and `pip install numpy opencv-python-headless pillow`. To capture web pages add `pip install playwright` and `python -m playwright install chromium`. `python studio/studio_doctor.py` says what is missing.

## New in 5.0.0

- **Talk first.** `montage-mood` settles the feeling, the scenario and the pace before anything runs. The studio refuses the next stage without his yes.
- **The studio as tools.** Ten MCP tools drive the engine. `mcp/call_tool.mjs` runs any of them from the shell when the app does not load plugin tools.
- **Connected services.** `montage-generate` fills a missing shot with Canva, Adobe, Figma or Hugging Face, one approved run at a time.
- **Fresh evidence.** `market-intel.md` carries the day it was read, and the studio refuses anything older than 30 days.
- **Three more workflows**: trend scan, scenario options, polish loop. **Two more agents**: trend scout, scenario writer.
- **Fixed:** agents that were told to use this plugin's tools were not allowed to. They are now.

## New in 4.0.0

- **Its own engine** in `studio/`. Earlier versions could only produce through OpenMontage, which is now optional.
- **Voice as the clock**: sentences and words are timed from the recording, and scenes point at them (`s3w2`). Record again and the film retimes itself.
- **Beats**: `find_beats.py` lets cuts land on the music (`b8`), and `mix_sound.py` keeps the voice on top.
- **Samples gate**: two or three short styles before the full build.
- **Feedback map**: a short reaction returns the work to the stage that caused it.
- **Marketing map, creative methods, campaign kit and results reading.**
- **Corrected safe zones**: paid vertical ads need about 660 to 672 px clear at the bottom. Version 3 used 300 to 320.
- **Lint before render**: rest time, blur from over-zoom, camera moving during a click, contrast, dead time.

## Skills by job

| Job | Skill |
|---|---|
| the first talk | `montage-mood` |
| everything | `montage-studio` |
| research and idea | `ad-market-intel`, `ad-deep-think`, `montage-creative-methods`, `ad-stress-test` |
| words | `montage-script`, `montage-hook-lab`, `montage-writers-room` |
| sound and pictures | `montage-voice`, `montage-shots`, `montage-generate` |
| make | `montage-samples`, `montage-build`, `montage-versions`, `ad-cutdowns` |
| check | `ad-qa`, `ad-audit`, `montage-cut-review-room`, `montage-premiere-panel` |
| change | `montage-feedback` |
| grow | `montage-campaign`, `montage-results` |
| crew jobs | `montage-manager` and its roles |

## What it cannot do

It cannot hear. Word times are estimated from pauses and word length, so watch the sync once. It does not sign in to accounts or publish.

Fonts in `studio/fonts` are IBM Plex Sans Arabic and Noto Kufi Arabic, both under the SIL Open Font License.

## Install

```text
/plugin install ad-montage --marketplace Muath477/Marketplace
```

## 5.2.0: motion

كل شغل فيه حركة يقرأ `references/motion-2026.md`: أجدد اللي يشتغل اليوم (حركة مع السكرول بـ CSS في كل المتصفحات، View Transitions، نوابض `linear()`، GSAP صار مجاني، Rive للرسومات اللي تتفاعل، والنص المتحرك للفيديو). الأداة `scripts/motion_lint.py` تفحص الأخطاء الشائعة، والنص العربي يتحرك بالكلمة مو بالحرف.
