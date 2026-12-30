# Ad Type to OpenMontage Pipeline

Pipeline manifests live in `pipeline_defs/<name>.yaml` inside the OpenMontage folder; list that folder before recommending a pipeline, because the set grows between releases. Beta pipelines work but have rough edges; say so when recommending one.

| Ad type | Pipeline | Why | Notes |
|---|---|---|---|
| Website, web app or learning platform promo from real screens | `screen-demo` | Real capture mode turns screen recordings into a polished demo with callouts, zoom crops and captions | Use with `platform-promo`. HyperFrames `website-to-video` is the motion-graphics alternative |
| Fast feature montage set to music | `animation` or `hybrid` | Kinetic text and cuts on the beat over real footage | HyperFrames is the natural runtime for promos and launch reels |
| Physical product commercial | `cinematic` + `skills/creative/commercial-product-video.md` | Shot roles, SKU invariants, reference-controlled generation | Needs product photos from the user |
| Launch teaser or brand film | `cinematic` | Mood-led edits, emotional pacing, color consistency | Production stability |
| Real-footage mood montage, no paid generation | `documentary-montage` | Builds a searchable corpus from free stock and open archives | Beta. Say "use real footage only" |
| Ad cut from a long video, webinar or podcast | `clip-factory` or `podcast-repurpose` | Ranks and cuts short clips from one source | Beta |
| Presenter ad (founder talking to camera) | `talking-head` | Footage-led speaker edit | Beta. Needs the user's own footage |
| Avatar presenter | `avatar-spokesperson` | Avatar or lip-sync presenter | Never put a real person's likeness on an avatar without their consent |
| Explainer ad that teaches one idea in a short animation | `animated-explainer` | Generated or animated scenes with narration | Check that it exists in `pipeline_defs/` first |
| Same ad in another language | `localization-dub` | Subtitles, dub, translated variants | Beta |
| Starting from an ad the user likes | Any of the above, entered through `skills/meta/video-reference-analyst.md` | Analyzes pacing, hook and structure, then proposes 2-3 original concepts | Never copy the reference; keep the structure, change everything else |

## Runtime hints

- Product promo, launch reel, kinetic typography, website-to-video: HyperFrames.
- Word-level karaoke captions, avatar presenter, existing React scene stack: Remotion.
- Plain trims and concatenation: FFmpeg.
- When both Remotion and HyperFrames are installed, OpenMontage requires presenting both with a recommendation and waiting for approval.
