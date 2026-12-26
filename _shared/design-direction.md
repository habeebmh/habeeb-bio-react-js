# Design direction: what the page should look, feel and move like

The owner approved this on 2026-12-26. The reader is a hiring or engineering peer who checks title, employers and patents, then emails or opens LinkedIn. Dark only. Photographs must be professionally shot and appropriate for a corporate audience (see [Photographs](#photographs)). The owner's last word on tone: "Make sure it has a good human soul."

## Direction

One idea: a front page with unequal weight. The current job is the lead story at two thirds width. Papers and patents run down the side column, so on desktop both start on the second screen. From 1024px the grid areas are `"lead side" / "earlier side" / "ventures ventures"`, so the Ventures section spans both columns. Everything else is a smaller story. The name, set large in Anton, carries the first screen. The owner's own sentences and photographs carry the warmth.

No slogans, numbered eyebrows, card trios, badges, glow, decorative rules, "01 / 02" labels or uppercase mono labels.

Human soul, concretely:

- The owner's first-person lines stay in first person and stay in the owner's words.
- Sections are carried by real material: a photograph, the owner's own words or a real number. Outside engineering is text only on purpose, because of the owner's [photograph rule](#photographs).
- Life outside work gets a real section in the owner's own words, not a footnote.

## Tokens

The colour values live in [src/index.css](../src/index.css). `--ground` is repeated in `index.html` (`theme-color`) and `public/site.webmanifest`, so change all three together.

| Token | Use |
|---|---|
| `--ground` | page background |
| `--raised` | photo frames, the contact band |
| `--text` | body and headings |
| `--muted` | dates, captions, authors |
| `--accent` | links, focus ring, the buttons |
| `--line` | hairlines between entries |

Anton 400 is for the `h1` name and the `h2` section titles only. The name is `clamp(3rem, 7.2vw, 6.5rem)` at line-height 0.95. Public Sans 400, 500 and 600 is for everything else. Both load from Google Fonts with `display=swap` in `index.html`.

Body text is 17px on desktop and 16px on phones, with line-height 1.6. Long text is left-aligned, at most 68ch. Use sentence case everywhere. The page wrap has a 1240px max width and `clamp(20px, 5vw, 56px)` side padding.

The page is dark for everyone, with no `prefers-color-scheme` switch.

Every text and background pair has a contrast of at least 4.5:1, including text over a photograph. Every link, button and `summary` gets `outline: 3px solid var(--accent); outline-offset: 4px` on focus. Touch targets are at least 44px tall on phones, except links inside a line of text (the WCAG 2.5.8 inline exception).

## Motion score

Each section moves one way. There is one showpiece. Links and buttons have no entrance.

| Where | Motion | Values |
|---|---|---|
| About (the showpiece) | the name is revealed left to right, once, on load | `clip-path: inset(0 100% 0 0)` to `inset(0)`, 900ms, `cubic-bezier(.22, 1, .36, 1)`, 150ms delay |
| Experience | the event photo settles inside its frame | image `scale(1.06)` to `scale(1)`, 700ms, frame `overflow: hidden` |
| Papers & patents | each row's top hairline grows from the left | `scaleX(0)` to `scaleX(1)`, `transform-origin: left`, 500ms, 60ms stagger by row index |
| Ventures | each screenshot is revealed as the page scrolls; the image is drawn at its frame size with nothing cropped | `clip-path: inset(0 0 14% 0)` to `inset(0)`, `animation-timeline: view()`, `animation-range: entry 0% cover 30%`, linear, inside `@supports` and under `html.motion-ok` |
| Outside, Earlier roles, Contact, Footer | none | |
| Links | underline colour changes to `--accent` on hover | 150ms |
| Buttons | `scale(.98)` on press | 100ms |

Entrances ease out, and the one scroll-linked motion is linear. No overshoot or bounce. A photo may move inside its own frame; nothing slides against neighbouring text. [src/CONTEXT.md](../src/CONTEXT.md) holds the reduced-motion rule and how the code switches motion on.

## Photographs

The owner's rule, 2026-12-26: "Don't include my signed name and only use photos appropriate for corporations and corporate jobs."

- No handwritten signature on the page.
- Only photographs appropriate for a corporate audience: the studio portrait and work events.
- No nightlife or performance photographs.

Sharpness rule: drawn CSS width times device pixel ratio, divided by source pixel width, is 1.3 or less (ratio 2 at 1440 wide, ratio 3 at 390 wide). Size slots to the source, not the other way round.

In-flow heights use `svh` or `aspect-ratio`, never `dvh`. No text crosses a photo edge: text is either fully inside a photo with a measured 4.5:1 scrim, or fully clear of it.

| Slot | Rule |
|---|---|
| About portrait | four widths with `srcset` and `sizes`, quality 82 |
| Self event | drawn at most 440 CSS px wide |
| Venture screenshots | drawn at most 780 CSS px wide at ratio 2, at most 390 at ratio 3 |
| Outside | no photograph |

Files, pixel sizes and originals are in [photo-sources.md](photo-sources.md).
