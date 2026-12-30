# habeeb.bio: map of the one-page biography site

This repo produces Habeeb Hooshmand's single-page site: Vite and React, built to `build/` and served by Firebase Hosting at [habeeb.bio](https://habeeb.bio/).

## Where things live

| Path | What it holds |
|---|---|
| `src/components/` | the page sections and their parts, such as `StoryYear` (the story's giant year) and `Entry` (shared entry layout), plus `Navigation` and `Footer`; [src/CONTEXT.md](src/CONTEXT.md) lists them |
| `src/facts.jsx` | the facts the page and the PDF resume share |
| `resume/` | the PDF resume and the Vite plugin that renders it in every build |
| `src/hooks/` | `useInView` (marks a list once it is seen) and `useActiveRow` (picks the lit story row) |
| `src/pages/Biography.jsx` | section order on the page |
| `public/assets/` | the portrait and organisation logos |
| `_shared/` | factory: design direction and photo sources |
| `_archive/` | dead files, see [_archive/README.md](_archive/README.md) |

## Go here for task X

| Task | Go to |
|---|---|
| change a fact, a job title or a link | `src/facts.jsx` and `src/content.contract.test.jsx`; [src/CONTEXT.md](src/CONTEXT.md) lists what else to touch |
| change a colour or font | `src/index.css` and [_shared/design-direction.md](_shared/design-direction.md) |
| change layout or motion | [_shared/design-direction.md](_shared/design-direction.md) and [src/CONTEXT.md](src/CONTEXT.md) |
| add or replace a photograph | [_shared/photo-sources.md](_shared/photo-sources.md) |
| run it, check it or ship it | [CONTEXT.md](CONTEXT.md) |
