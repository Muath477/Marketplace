# Motion rules

The renderer already applies the curves. These rules guide the timeline, and `lint_timeline.py` checks the ones marked (checked).

| Move | Time | Curve |
|---|---|---|
| zoom in to a detail | 0.35 to 0.5 s | fast start, soft landing |
| zoom out to context | 0.5 to 0.8 s | soft both ends |
| slide across a page | 0.6 to 0.9 s | soft both ends |
| word arriving | 0.28 s | small overshoot |
| card swap | 0.45 s | soft both ends |

Zoom and slide times follow screenify.studio's published guide (read 2026-12-17). Word and card times are this studio's own.

- Wide view first, then the detail. The viewer needs to know where they are.
- Rest at least 0.3 s after each move (checked). About one move every 5 to 10 s is enough on a page.
- The camera stands still during a click (checked). The pointer appears only when it is about to act.
- Never enlarge a capture past its own pixels (checked). Capture at a higher scale instead.
- Something new every 3 s (checked): a word, a card, a lift, a cut. The slow drift is not enough on its own.
- One moment of delight per scene, placed on the key word: a button pressed, a card landing, a star lighting.
- Cut on the phrase when a voice leads, and on the beat when music leads. Never both at once.
- Arabic moves by whole word. Splitting letters breaks the joins.
- Hide captions while the same words move on screen. The renderer does it when a headline uses `say`.
- Reading time is about 0.2 s per new word. Count it before cutting.
