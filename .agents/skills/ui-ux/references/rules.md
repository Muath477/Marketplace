# Rules (القواعد)

Read this part before any design, edit or review, in both modes.
Rules are numbered so findings can cite them (`R1.3`). A locked theme or an explicit brief can earn back anything in R2;
nothing earns back R1 except the brand itself already using it (then it is not a finding).

## 1.1 Why AI-made UI looks AI-made

1. **Median defaults.** With no constraints the model samples the average of web code: Inter, indigo, rounded cards, soft shadows, hero + 3 cards.
2. **Aesthetic before purpose.** A look picked before the artifact, user and main task are known fights the job.
3. **Self-selection kills variance.** Asked to "be creative", a model still lands on its most probable idea, and when it picks from its own list it picks the same winner. Fix it by mechanism: generate real candidates, let the user or a fixed rule choose.
4. **Skin over template.** A distinctive palette on the category's default skeleton still reads as AI. Structure is checked separately from styling.

Every rule below targets one of these four.

## R1 — Hard bans (P0)

1. Gradient text on headings or numbers.
2. Placeholder content shipped: lorem ipsum, picsum/placeholder images, "John Doe", invented testimonials, fake metrics.
3. Focus removed without a visible replacement.
4. Marketing filler. EN: unlock the power, seamless, elevate, revolutionize, supercharge, world-class, cutting-edge, next-gen. AR: اكتشف قوة، ارتقِ بـ، بكل سلاسة، حلول مبتكرة، ثورة في، تجربة لا مثيل لها، المستقبل بين يديك.
5. Eyebrow/pill label above every heading, a small capsule that says AI, Beta or New over the headline; 01/02/03 section numbers when order carries no meaning.
6. Cards inside cards. Icon-in-rounded-square + title + two lines as the page's only building block.
7. Content hidden until an animation runs (`opacity: 0` waiting for JS).
8. Emoji as icons or in headings; "✨" anywhere in product UI.
9. `letter-spacing` or italic on Arabic text (breaks joining; Arabic has no true italic).
10. Directional icons not mirrored in RTL, or non-directional ones (play, check, logos) mirrored.

## R2 — Defaults to refuse (P1)

Allowed only when the brief or the locked theme earns it; the design contract must say why.

- **Type:** Inter, Roboto, Poppins, Montserrat, Open Sans, Arial as primary face; the newer reflexes Space Grotesk, Geist, Instrument Serif. Arabic reflexes: Cairo, Tajawal, Almarai picked because they are first in the list. Italic serif display headings; display and body in the same weight band (16/18/20 at 400/600).
- **Color:** indigo/violet/purple accent (OKLCH hue ≈ 250–320); accent spread evenly over everything; grey text on colored surfaces; cream/beige background by reflex; "Saudi" green-and-gold gradient by reflex.
- **Surface:** glass/blur as decoration; colored side border (>1px) on cards and alerts; border + wide soft shadow on the same element; radius > 16px on small cards; one radius for everything; glowing colored shadows in dark mode; near-black with grey text only because software pages look like that; grid-line or radial-glow backgrounds with no job.
- **Layout:** hero + 3 equal cards + testimonials + CTA as the whole structure; everything centered in one max-width column; uniform spacing everywhere; big-number triptych of stats; a modal where inline would do; labels clipped with an ellipsis and no way to read the full text.
- **Motion:** the same fade-in-up on every section; bounce/elastic easing; `transition: all`; pulsing dots on things that are not live; marquees.
- **Imagery:** people pointing at laptops, gradient blobs, floating orbs, isometric 3D, corporate-Memphis figures, raw AI renders; sparkle icons for anything smart; a fake browser frame with three dots; Islamic geometric pattern, mashrabiya, palm or crescent laid on as texture when the product is not about them.
- **Feedback:** spinners for everything instead of skeletons; layout jump when data arrives; buttons that lose their label while loading; destructive actions with no confirm or undo; empty states that only say "No data / لا توجد بيانات".
- **Copy:** Title Case Everywhere in English UI; generic CTAs (Get started, Learn more, Submit / ابدأ الآن، اعرف المزيد، إرسال) used more than once per page; "مرحبًا بك في [المنتج]" as a hero; the same message repeated in label, helper and placeholder.

## R3 — Required on every screen

1. **One primary action** per view, visibly ranked above secondary and tertiary actions. Buttons ranked by importance, not colored by meaning.
2. **Hierarchy you can see in grayscale:** display ≥ 2.5× body; scale ratio stated (≈1.2 for dense tools, ≥1.25 elsewhere); more space above a heading than below it.
3. **Rhythm:** spacing tight inside groups, generous between groups; at least two distinct section layouts per page; one brief-specific layout move.
4. **Full state matrix** for every interactive component: default, hover, active, focus-visible, disabled, loading, error, selected; designed empty (why + next action), loading (skeleton of the final layout), error (what happened + how to fix), success.
5. **Real content:** real copy in the product's language, real data shapes, real product screenshots instead of icon grids.
6. **One signature move**, named in the contract, present in the build.
7. **Browser surfaces themed:** text selection, caret, scrollbars, focus ring, link underline offset, tabular numerals in tables.
8. **Accessibility gate (WCAG 2.2 AA):** contrast 4.5:1 text / 3:1 UI in light and dark; visible focus not hidden by sticky bars; targets ≥ 24px (44px touch); labels tied to inputs (never placeholder-as-label); reflow at 320px; `prefers-reduced-motion` honored; meaning never by color alone.
9. **Motion with a reason:** explains a change (open, reorder, progress); 150–250 ms ease-out; only `transform`/`opacity` unless smooth; popovers scale from their trigger; exits exist where enters do.

## R4 — Arabic and RTL

1. Logical CSS only: `margin-inline-start`, `padding-inline`, `inset-inline`, `text-align: start`; Tailwind `ms-/me-/ps-/pe-/start-/end-`.
2. Arabic needs more room: body line-height 1.7–1.9, Arabic optical size about 1.1× the Latin size in the same line, headings line-height ≥ 1.3.
3. Pick the Arabic face from the product's personality and test it with the Latin face at the same x-height. Candidates to evaluate (not defaults): IBM Plex Sans Arabic, Readex Pro, Alexandria, Noto Kufi Arabic, Noto Naskh Arabic, Markazi Text, Amiri, Reem Kufi, El Messiri, Vazirmatn.
4. Mixed-direction strings (code, numbers, English terms, emails) wrapped in `<bdi>` or `dir="auto"`.
5. One numeral system per product (Western or Arabic-Indic), chosen for the audience; tabular numerals in tables; dates in the calendar the user expects.
6. Arabic copy written, not translated: plain Saudi-friendly MSA, verbs first on buttons (احفظ التمرين، ابدأ الحصة، أرسل التقرير), no literal English idioms.
7. Never justify Arabic body text without proper kashida support.

## R5 — Mode decides ambition

- **Persuade** (landing, pricing, campaign): full commitment to the chosen direction; design is the product. One part of the page works under the visitor's hand, such as a real piece of the product, with its touch and keyboard way.
- **Operate** (app, dashboard, admin, tools): precision and restraint; known patterns earn their place; brand lives in details.
- **Read** (docs, articles, guides): measure 60–75ch (Arabic 50–70ch), structure first, then reading comfort.
- **Experience** (portfolio, showcase): the work leads, the interface recedes.

Pick the mode per surface, not per product. A dashboard that looks like a portfolio piece has failed even if it is beautiful.
