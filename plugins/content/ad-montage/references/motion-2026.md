# Motion in 2026: what ships now

Read before any work that moves: a page, a slide deck, a poster loop, a video ad or an avatar. Checked on 2026-12-30. Each row says what to use, when, and how far browsers support it.

## The order of choice

Pick the first tool that can do the job. A library is added only when CSS cannot do it.

| Job | Use first | Then |
|---|---|---|
| Reveal on scroll, progress bar, parallax | CSS scroll-driven animations | GSAP ScrollTrigger for pinning and branching |
| Play once when a section is reached | CSS scroll-triggered animation, inside `@supports` | IntersectionObserver plus a class |
| Move between two states or pages | View Transitions API | Motion `layoutId` in React |
| Spring or overshoot | CSS `linear()` easing | Motion springs |
| Enter from `display: none` | `@starting-style` | a class added after one frame |
| Headline by word or line | GSAP SplitText with `mask: "lines"` | CSS with one span per word |
| Draw or morph an SVG line | CSS `stroke-dashoffset` with `pathLength="100"` | GSAP DrawSVG or MorphSVG |
| Character or mascot that reacts | Rive state machine | dotLottie with a state machine |
| Icon or loader that only plays | Lottie or CSS | none |
| Video and ads | kinetic type, vertical 9:16 first | 1:1 and 16:9 cut-downs |

## Web platform

- **Scroll-driven animations are Baseline.** Firefox 159 turned them on by default on 27 October 2026, the last major engine, so `animation-timeline` with `scroll()` and `view()` works in every current browser. Keep a still fallback for older versions with `@supports (animation-timeline: view())`.
- **Scroll-triggered animations are new.** They play on time once a scroll offset is crossed, and land in Chrome 145. Firefox does not support them yet, so wrap them in `@supports` and keep the content visible without them.
- **View Transitions.** Same-document transitions animate between DOM states; cross-document transitions animate between pages; element-scoped transitions let several run at once and nest.
- **`linear()` easing** builds springs and bounces in pure CSS: Chrome and Edge 113, Firefox 112, Safari 17.2. Always give a duration, and put a plain easing before it as the fallback.
- **`@starting-style`** animates an element as it first appears, including popovers and dialogs. Detect it with `@supports at-rule(@starting-style)` where needed.

```css
.reveal { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
@keyframes rise { from { opacity: 0; translate: 0 24px; } }
:root { --spring: linear(0, 0.6 12%, 1.02 25%, 0.99 40%, 1); }
.card:hover { scale: 1.03; transition: scale 0.5s ease-out; transition: scale 0.5s var(--spring); }
@media (prefers-reduced-motion: reduce) { .reveal { animation: none; } }
```

## Libraries

- **GSAP is free**, every plugin included, for commercial work too: ScrollTrigger, ScrollSmoother, SplitText, MorphSVG, DrawSVG, Flip, Draggable, Inertia. SplitText 3.13 is about half the size, adds masking for reveals, responsive re-splitting through `autoSplit`, and screen reader support.
- **Motion** (formerly Framer Motion) for React, JavaScript and Vue: `layout` and `layoutId` for shared-element moves, real spring physics, exit animations with `AnimatePresence`. Its engine runs on the Web Animations API and ScrollTimeline. Import from `motion/react`.
- **Rive** for graphics that react to input: a state machine with inputs and triggers lives inside the file. **dotLottie** gained state machines in late 2025 through Lottie Creator. Plain Lottie stays right for icons, loaders and illustrations that only play.

## Video and ads

- **Kinetic typography** is the most cited motion trend, because most short video is watched muted and the words carry the message.
- Design **vertical first** for TikTok, Reels and Shorts, then cut 1:1 and 16:9. Google Ads asks for at least one video in each of 16:9, 1:1 and 9:16 for Performance Max.
- Other live looks: brand motion systems, short loops, mixed media and collage, texture and grain, soft 3D, liquid glass.

## Arabic rules

- **Split Arabic by word or line, never by letter.** Arabic letters join; a letter in its own moving box loses its joined form and the word breaks apart.
- Mirror direction: what slides in from the left in English slides in from the right in Arabic. Use logical values (`inset-inline-start`, `translate` read from `dir`) so one rule serves both.
- Reading order sets the stagger: the first word read moves first, which is the right-most word in Arabic.
- Keep Arabic headlines on screen for at least 2 seconds in video; Arabic is read word by word, not glanced.

## Rules for every plugin

1. One signature moment per piece. Everything else is quiet. Motion shows a change or confirms an action.
2. Animate `transform`, `opacity`, `clip-path` and `filter` only. Never `transition: all`. Never width, height, top, left or margin.
3. UI: 150 to 300 ms. Page or section reveals: up to 600 ms. Nothing starts from `scale(0)`.
4. Every motion has a reduced-motion version that still says the same thing.
5. Content is visible without JavaScript and before any animation runs.
6. Check it: `python3 ${CLAUDE_PLUGIN_ROOT}/scripts/motion_lint.py <folder>` finds the common mistakes in CSS, HTML and JS.

## Sources

- Firefox 159 and Baseline scroll-driven animations: https://infoq.com/news/2026/12/firefox-159-scroll-animations
- Scroll-triggered animations in Chrome 145: https://developer.chrome.com/blog/scroll-triggered-animations
- Caniuse, scroll-triggered animations: https://caniuse.com/wf-scroll-triggered-animations
- View transitions and `@starting-style` detection, Google I/O 2026: https://developer.chrome.com/blog/new-in-web-ui-io26
- `linear()` easing: https://developer.chrome.com/docs/css-ui/css-linear-easing-function
- Physics-based easing: https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/physics-based-easing
- GSAP is free: https://gsap.com/blog/3-13/
- SplitText: https://gsap.com/docs/v3/Plugins/SplitText/
- Motion for React: https://motion.dev/react
- Rive and dotLottie state machines: https://lottiefiles.com/blog/design-guides-and-tips/best-motion-design-tools-ranked-by-use-case
- Kinetic typography and vertical video: https://autoae.online/blog/motion-graphics-trends-2026
- Performance Max video sizes: https://superrendersfarm.com/article/motion-design-trends
