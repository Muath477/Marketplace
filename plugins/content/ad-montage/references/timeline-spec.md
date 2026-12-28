# timeline.json

One file describes the film. Paths are relative to it. Colours and fonts come from `theme-lock.json` beside it.

```json
{
  "sound": "sound/mix.wav",
  "clock": "sound/clock.json",
  "beats": "sound/beats.json",
  "captions": true,
  "scenes": []
}
```

`clock` is needed for spoken times and captions, `beats` for beat times. Leave out what the film does not use.

## Times

Any `at`, `start`, `end`, `until` or `gather` takes a number of seconds or a reference:

| Write | Means |
|---|---|
| `4.2` | second 4.2 |
| `"s3"`, `"s3.end"` | sentence 3 starts, ends |
| `"s3w2"` | word 2 of sentence 3 |
| `"b8"` | beat 8 |
| `"s3w2+0.2"` | the same, 0.2 s later |

Prefer references. When the voice is recorded again, the whole film retimes itself.

## Every scene

`type`, `start`, `end`. Scenes touch: each starts where the last one ended. The first starts at 0.

| Field | Meaning |
|---|---|
| `headline` | moving words. `{"text", "at"}` or `{"say": 3}` to speak with sentence 3. `accent` is the words in the accent colour, as `"word word"` or `["word", "word"]` |
| `look` | `"inverse"` swaps background and text for contrast between scenes |
| `enter` | `"push"` slides up from the scene before. Leave out for a clean cut |

## Types

**`words`**: only the headline, large.

**`screen`**: a captured page or any tall picture.
- `image`
- `camera`: list of `{"at", "x", "y", "zoom", "for"}`. `x`, `y` are pixels of the picture, `zoom` 1 fits its width.
- `cursor`: list of `{"at", "x", "y", "click"}`. It arrives at `at`. The first entry is where it appears.
- `lift`: list of `{"at", "until", "box": [x, y, width, height]}`. That part rises and the rest dims.

**`clip`**: real footage, filling the frame.
- `video`, `from` (seconds into the clip), `speed`
- `camera`: as above, but `x` and `y` run from 0 to 1.
- `stage`: `[x, y, width, height]` to show it in a window instead.

**`cards`**: pictures landing one by one.
- `cards`: list of `{"image", "at"}`
- `gather`: time when all of them settle in a grid.

**`draw`**: a drawing that builds itself, on a canvas 1000 units wide.
- `steps`: list of steps, each with `shape` (`line`, `star`, `label` or `count`), `at` and optional `for`, `color` (`foreground` or `accent`)
- `line`: `points`, `width`
- `star`: `pos`, `size`
- `label`: `pos`, `text`, `size`
- `count`: `pos`, `from`, `to`, `text` with `{n}` for the number, `size`
- Canvas height: about 890 in `9x16`, 620 in `9x16-ad`, 770 in `4x5`, 500 in `16x9`. A drawing that must fit all shapes stays inside 500.

**`end`**: `line`, `accent`, `url`, `logo` (transparent PNG), `qr` (full link).

## theme-lock.json

`palette`: `background`, `foreground`, `accent`, `caption_bg`, `caption_fg`, optional `accent_inverse`. `fonts`: `display`, `body`, each either a bundled family (IBM Plex Sans Arabic, Noto Kufi Arabic) or a `.ttf` file name inside the project. Any other name falls back to IBM Plex Sans Arabic: tell the person when that happens.
