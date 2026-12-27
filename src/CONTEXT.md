# src: the sections of the page

One job: render the page. Order is set in `pages/Biography.jsx`.

## Sections

| Component in `components/` | Section id | Holds |
|---|---|---|
| `Navigation.jsx` | none (links to the ids below) | name as a text link to the top, and section links |
| `About.jsx` | `about` | portrait, name as the display heading, role line, intro sentence, education line, `Get in touch` button, four profile links, four facet lines |
| `Experience.jsx` | `experience` | the current employer, text and logo only |
| `PapersPatents.jsx` | `research` (the wrapper is in `pages/Biography.jsx`) | patent and paper records |
| `EarlierRoles.jsx` | `earlier` | earlier employers |
| `Ventures.jsx` | `ventures` | side ventures, text and logos only |
| `Outside.jsx` | `outside` | lead line and a list of the DJ and referee pursuits, no photographs |
| `Footer.jsx` | none | copyright and back to top |
| `Entry.jsx` | none | shared organisation and role layout |

The DJ and referee facet lines in `About.jsx` repeat facts that `Outside.jsx` also shows, so change both together.

The `contact` section is inline in `pages/Biography.jsx`. Each section's styles are in the `.module.css` beside it or in `pages/Biography.module.css`.

## Facts

Facts live in the JSX. `content.contract.test.jsx` pins names, dates, roles, bullets and links, so change both together. Paper abstracts are not pinned: the test compares them with the `papers` array itself. `pages/Biography.test.jsx` also checks names and links.

The job title, employer, city and profile links also appear in the head metadata of `../index.html`. `seo.test.js` pins the JSON-LD job title, employer name and profile links. No test checks the job title in the description tags or the JSON-LD `description`. A job title change touches `About.jsx`, `Experience.jsx`, `../index.html`, `seo.test.js` and the contract test.

## Motion

An inline script in `../index.html` adds `motion-ok` to `<html>` only when reduced motion is not requested. Without that class every element is in its end state, visible and still.
`hooks/useInView.js` sets `data-seen="true"` once on an element that scrolls into view, which releases its entrance state.
Only the papers list in `PapersPatents` uses the hook. The name reveal in `About` (on load) is CSS only.
