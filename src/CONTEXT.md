# src: the sections of the page

One job: render the page. Order is set in `pages/Biography.jsx`.

## Sections

| Component in `components/` | Section id | Holds |
|---|---|---|
| `Navigation.jsx` | none (links to the ids below) | name as a text link to the top, and section links |
| `About.jsx` | `about` | portrait, name as the display heading, role line, first-person sentence, `Get in touch` button, `Download resume` link |
| `Story.jsx` | `story` | the first-person timeline, one line per year, and the giant year |
| `StoryYear.jsx` | none | the giant year's rolling digits, hidden from screen readers |
| `Experience.jsx` | `experience` | the current employer, text and logo only |
| `EarlierRoles.jsx` | `earlier` | earlier employers, their full lines folded behind `details` |
| `Ventures.jsx` | `ventures` | Hooshmand Enterprises with its four products, then Famous in Dallas; text and logos only |
| `PapersPatents.jsx` | `research` (the wrapper is in `pages/Biography.jsx`) | patent and paper records |
| `Outside.jsx` | `outside` | lead line and a list of the DJ and referee pursuits, no photographs |
| `Footer.jsx` | none | copyright and back to top |
| `Entry.jsx` | none | shared organisation and role layout |
| `Line.jsx` | none | one bullet line from `facts.jsx`, with its links |

Lines in `Story.jsx` repeat facts that later sections show, such as employers, patents and products, so change both together.

The `contact` section, with the only profile links, is inline in `pages/Biography.jsx`. Each section's styles are in the `.module.css` beside it or in `pages/Biography.module.css`.

## Facts

Most facts live in `facts.jsx`. The page reads that file, and so does the PDF resume (`../resume/`). The story lines (`Story.jsx`), the Famous in Dallas entry (`Ventures.jsx`), the pursuits (`Outside.jsx`), the Instagram and Scholar links (`pages/Biography.jsx`), the organisation logo links (`Experience.jsx`, `EarlierRoles.jsx`, `Ventures.jsx`), the job title summaries (`EarlierRoles.jsx`), the name in the heading (`About.jsx`) and the Scholar link in `PapersPatents.jsx` are still in the JSX. `content.contract.test.jsx` pins names, dates, roles, bullets and links, so change both together. Paper abstracts are not pinned: the test compares them with the `papers` array itself. `pages/Biography.test.jsx` also checks names and links.

The job title, employer, city and profile links also appear in the head metadata of `../index.html`. `seo.test.js` pins the JSON-LD job title, employer name and profile links. No test checks the job title in the description tags or the JSON-LD `description`. A job title change touches `facts.jsx`, `Story.jsx`, `../index.html`, `seo.test.js` and the contract test.

## Motion

An inline script in `../index.html` adds `motion-ok` to `<html>` only when reduced motion is not requested. Without that class every element is in its end state: visible, fully lit, with no giant year and the story rows close together. A media query in `index.css` also turns off transitions and animations under reduced motion.

| Hook in `hooks/` | What it does | Used by |
|---|---|---|
| `useInView.js` | sets `data-seen="true"` once on an element that scrolls into view, which releases its entrance state | the papers list in `PapersPatents`, the products list in `Ventures` |
| `useActiveRow.js` | returns a list `ref` and the index of the row that last reached the middle of the screen (below 1024px, the line 25% down), `null` before one has | `Story`, to light that row and pass its year to `StoryYear` |

The opening's load motion in `About` and the `details` open and close are CSS only.
