# Design direction: what the page should look, feel and move like

The owner approved this on 2026-12-26. The reader is a hiring or engineering peer who checks title, employers and patents, then emails or opens LinkedIn. Dark only. Photographs must be professionally shot and appropriate for a corporate audience (see [Photographs](#photographs)). The owner's last word on tone: "Make sure it has a good human soul."

On 2026-12-27 the owner approved the story page: "go with the story page, write up the design and plan, make sure this has human soul." The same day the owner asked for motion: "keep this one page and make sure there's motion etc like the skill says."

## Direction

One idea: one person's story, then the work behind it. The page is one column of full-width sections, in the order [src/CONTEXT.md](../src/CONTEXT.md) lists them. Each fact is told in full once, and the story may point to a fact that a later section explains. From 1024px the story's heading and giant year take the left third and the timeline the right two thirds. Below that they stack. The name, set large in Anton, carries the first screen. The owner's own sentences and the studio portrait carry the warmth.

No slogans, numbered eyebrows, card trios, badges, glow, decorative rules, "01 / 02" labels or uppercase mono labels.

Human soul, concretely:

- The owner's first-person lines stay in first person and stay in the owner's words.
- Sections are carried by real material: the owner's own words or a real number. Every section below the opening is text and company logos, because of the owner's [photograph rule](#photographs).
- Life outside work gets a real section in the owner's own words, not a footnote.

## Tokens

The colour values live in [src/index.css](../src/index.css). `--ground` is repeated in `index.html` (`theme-color`) and `public/site.webmanifest`, so change all three together.

| Token | Use |
|---|---|
| `--ground` | page background |
| `--raised` | logo tiles, the skip link, the contact band |
| `--text` | body and headings |
| `--muted` | dates, authors, the story's years and the sentences waiting to be read |
| `--accent` | links, focus ring, the buttons; product names and paper titles are `--text` at rest and accent on hover or focus |
| `--line` | hairlines between entries |

Anton 400 is for the `h1` name, the `h2` section titles and the giant story year only. The name is `clamp(3rem, 7.2vw, 6.5rem)` at line-height 0.95. Public Sans 400, 500 and 600 is for everything else. Both load from Google Fonts with `display=swap` in `index.html`.

Body text is 17px on desktop and 16px on phones, with line-height 1.6. Long text is left-aligned, at most 68ch. Use sentence case everywhere. The page wrap has a 1240px max width and `clamp(20px, 5vw, 56px)` side padding.

| Timeline and products | Size |
|---|---|
| timeline sentences | `clamp(20px, 2.2vw, 28px)` |
| the year on each row | Public Sans 600, `--muted`, tabular numbers |
| giant year, from 1024px | `clamp(7.5rem, 12vw, 11rem)`, never more than half the left column's width (`50cqi`) |
| giant year, below 1024px | `4.5rem`, in a strip that sticks to the top of the story, except on screens under 500px tall |
| product names | `clamp(28px, 4vw, 48px)`, Public Sans 600, the largest text below the opening after the giant year and the section titles |

The timeline has no line, dot or icon.

The page is dark for everyone, with no `prefers-color-scheme` switch.

Every text and background pair has a contrast of at least 4.5:1, including text over a photograph. Every link, button and `summary` gets `outline: 3px solid var(--accent); outline-offset: 4px` on focus. Touch targets are at least 44px tall on phones, and paper title links are at every width, except links inside a line of text (the WCAG 2.5.8 inline exception).

## Motion score

The big moment is the story. A giant year stays on screen while the sentences scroll past it. Its digits roll like an odometer from 2019 to 2026, and the sentence at the middle of the screen is lit while the others wait in `--muted`. Below 1024px the lit sentence is the one a quarter of the way down, just under the year strip. Scrolling stays native.

| Where | Motion | Values |
|---|---|---|
| Opening, on load | portrait settles from `scale(1.05)`; the name uncovers left to right; role, sentence, button and resume link rise 16px and fade in | portrait 900ms; name 700ms after 100ms; the rest 600ms, starting at 200, 260 and 300ms |
| Story, on scroll | digits roll, the current sentence lights up | digits 500ms, text colour 300ms |
| Things I’ve made, once | the four products rise 16px and fade in, in order | 600ms, 80ms apart |
| Papers & patents, once | the existing hairlines grow from the left | 500ms, 60ms apart |
| `details` | the panel opens and closes in height | 250ms open, 180ms close; opens at once in browsers without `interpolate-size` |
| Links, product names, buttons | colour and underline on hover, fill on hover, `scale(.98)` on press | 150ms, press 100ms |

Experience, Outside engineering, Contact and the footer stay still. All entrances use `cubic-bezier(.22, 1, .36, 1)`, and nothing bounces. [src/CONTEXT.md](../src/CONTEXT.md) holds the reduced-motion rule and how the code switches motion on.

## Photographs

The owner's rule, 2026-12-26: "Don't include my signed name and only use photos appropriate for corporations and corporate jobs."

- No handwritten signature on the page.
- The only photograph on the page is the studio portrait. Career sections carry no photographs or screenshots (removed 2026-12-26 at the owner's request). Company logos stay beside organisation names.
- No nightlife or performance photographs.

Sharpness rule: drawn CSS width times device pixel ratio, divided by source pixel width, is 1.3 or less (ratio 2 at 1440 wide, ratio 3 at 390 wide). Size slots to the source, not the other way round.

In-flow heights use `svh` or `aspect-ratio`, never `dvh`. No text crosses a photo edge: text is either fully inside a photo with a measured 4.5:1 scrim, or fully clear of it.

| Slot | Rule |
|---|---|
| About portrait | four widths with `srcset` and `sizes`, quality 82 |
| Every other section | no photograph or screenshot |

Files, pixel sizes and originals are in [photo-sources.md](photo-sources.md).
