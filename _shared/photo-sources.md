# Photo sources: what is in public/assets and where it came from

## Used by the page

| File in `public/assets/` | Pixel size | Original |
|---|---|---|
| `portrait-800.webp` | 800x1200 | Dropbox `/Media Photos/A7402572-Edit-2-1.jpg` |
| `portrait-1200.webp` | 1200x1800 | Dropbox `/Media Photos/A7402572-Edit-2-1.jpg` |
| `portrait-1600.webp` | 1600x2400 | Dropbox `/Media Photos/A7402572-Edit-2-1.jpg` |
| `portrait-2400.webp` | 2400x3600 | Dropbox `/Media Photos/A7402572-Edit-2-1.jpg` |
| `outside-room-800.webp` | 800x451 | Dropbox `/Media Photos/_CSS0172.jpg` |
| `outside-room-1280.webp` | 1280x721 | Dropbox `/Media Photos/_CSS0172.jpg` |
| `outside-room-1920.webp` | 1920x1081 | Dropbox `/Media Photos/_CSS0172.jpg` |
| `outside-room-2560.webp` | 2560x1441 | Dropbox `/Media Photos/_CSS0172.jpg` |
| `outside-decks-540.webp` | 540x811 | Dropbox `/DJ Photos`, Habeeb GLS set, `habeebgls-31` |
| `outside-decks-1066.webp` | 1066x1600 | Dropbox `/DJ Photos`, Habeeb GLS set, `habeebgls-31` |
| `HabeebImage.webp` | 1136x1667 | in repo history |
| `HabeebPortrait.webp` (social and search metadata in `index.html`) | 1000x1501 | in repo history |
| `habeeb-sign-white.png` | 1500x1500 | in repo history |
| `logic-mosaic-preview.jpg` | 1200x900 | in repo history |
| `refreport-preview.jpg` | 1200x900 | in repo history |
| `SelfLogo.webp` | 68x30 | in repo history |
| `CapitalOneLogo.webp` | 128x128 | in repo history |
| `HooshmandEnterprisesLogo.webp` | 128x128 | in repo history |
| `FamousInDallasLogo.webp` | 128x128 | in repo history |

## Held

These are public URLs. Nothing in the repo references them. They are not removed because outside consumers are unknown.

| File in `public/assets/` | Pixel size |
|---|---|
| `HELogo.svg` | 400x400 |
| `HabeebImage.jpg` | 1136x1667 |
| `HooshmandEnterprisesLogo.png` | 180x180 |
| `habeeb-logo.png` | 1500x1500 |
| `habeeb-sign-black.png` | 1500x1500 |

## Adding a photograph

1. Read the photograph rules in [design-direction.md](design-direction.md).
2. Make the derivatives with `cwebp` or `sips` and put them in `public/assets/`.
3. Reference them from the section's component, listed in [src/CONTEXT.md](../src/CONTEXT.md), with `alt`, `width` and `height`.
4. Pin the image in `src/content.contract.test.jsx`.
5. Add a row to the table above. `sips -g pixelWidth -g pixelHeight <file>` prints the size.
