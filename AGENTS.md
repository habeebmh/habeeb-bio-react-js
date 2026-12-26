# habeeb.bio: map of the one-page biography site

This repo produces Habeeb Hooshmand's single-page site: Vite and React, built to `build/` and served by Firebase Hosting at [habeeb.bio](https://habeeb.bio/).

## Where things live

| Path | What it holds |
|---|---|
| `src/components/` | one file per page section, plus `Entry` (shared entry layout), `Navigation` and `Footer`; [src/CONTEXT.md](src/CONTEXT.md) lists them |
| `src/pages/Biography.jsx` | section order on the page |
| `public/assets/` | photographs and logos, plus signature images the page does not use |
| `_shared/` | factory: design direction and photo sources |
| `_archive/` | dead files, see [_archive/README.md](_archive/README.md) |

## Go here for task X

| Task | Go to |
|---|---|
| change a fact, a job title or a link | [src/CONTEXT.md](src/CONTEXT.md), then the component and `src/content.contract.test.jsx` |
| change a colour or font | `src/index.css` and [_shared/design-direction.md](_shared/design-direction.md) |
| change layout or motion | [_shared/design-direction.md](_shared/design-direction.md) and [src/CONTEXT.md](src/CONTEXT.md) |
| add or replace a photograph | [_shared/photo-sources.md](_shared/photo-sources.md) |
| run it, check it or ship it | [CONTEXT.md](CONTEXT.md) |
