# src: the sections of the page

One job: render the page. Order is set in `pages/Biography.jsx`.

## Sections

| Component in `components/` | Section id | Holds |
|---|---|---|
| `Navigation.jsx` | none (links to the ids below) | signature mark and section links |
| `About.jsx` | `about` | portrait, signature, name, role line, profile links |
| `Experience.jsx` | `experience` | the current employer |
| `PapersPatents.jsx` | `research` (the wrapper is in `pages/Biography.jsx`) | patent and paper records |
| `EarlierRoles.jsx` | `earlier` | earlier employers |
| `Ventures.jsx` | `ventures` | side ventures and site screenshots |
| `Outside.jsx` | `outside` | DJ and referee lines, two photographs |
| `Footer.jsx` | none | copyright and back to top |
| `Entry.jsx` | none | shared organisation and role layout |

The `contact` section is inline in `pages/Biography.jsx`. Each section's styles are in the `.module.css` beside it or in `pages/Biography.module.css`.

## Facts

Facts live in the JSX and are pinned by `content.contract.test.jsx`. Change both together. `pages/Biography.test.jsx` also checks names and links.

The job title, employer, city and profile links also appear in the head metadata of `../index.html`. A job title change touches `About.jsx`, `Experience.jsx`, `../index.html` and the test.

## Motion

`../index.html` adds `motion-ok` to `<html>` when scripts run and reduced motion is not requested; every entrance state depends on that class.
`hooks/useInView.js` sets `data-seen="true"` once on an element that scrolls into view, which releases its entrance state.
The signature (on load) and the venture screenshots (on scroll) are CSS only and do not use the hook.
