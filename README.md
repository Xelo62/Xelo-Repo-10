# To Pretty To Die — Landing Page

A single-page site for the TPTD label, designed from the house moodboard
(logo, palette, typography, imagery and tone all come from it).

## Design system

| | |
|---|---|
| **Ground** | `#08080A` obsidian, `#131215` panel, `#24232A` ghost type |
| **Light** | `#E8E3D9` bone, `#B3A895` velvety greige (the Pantone chips) |
| **Foil** | `#C6A253` → `#F0DCA4` gradient, `#8A6A22` when gold has to read as text on bone |
| **Accent** | `#7B1F26` oxblood — used once, on the form's error state |
| **Display** | Bodoni Moda — the hairline Didone of the moodboard's set words |
| **Text** | Jost — geometric grotesque, the small-caps voice |

The page commits to one dark visual world rather than shipping a light theme:
the label's identity *is* the dark one. Every colour is still painted
explicitly from a token, and the `.atelier` band inverts to bone the way the
moodboard's white stationery strip does.

Two structural devices carry the layout, both lifted from the board:

- **Ghost words** — an oversized Bodoni word bleeding off the edge, with the
  image plates running through it. It sits inside each media band (never
  behind a heading) at `z-index: -1`.
- **The gold rail** — a hairline down the left gutter that fills with foil as
  a scroll-progress indicator.

## Structure

```
index.html               the page
assets/css/style.css     tokens + all styles
assets/js/main.js        hero curtain, scroll reveals, rail, drawer, form
assets/fonts/            self-hosted Bodoni Moda + Jost (woff2, latin subsets)
assets/img/              plates cropped from the moodboard
scripts/build-standalone.py
dist/index.html          single-file build (everything inlined)
```

## Run it

```sh
npx http-server -p 8080 .      # then open http://localhost:8080
```

No build step is needed for the site itself — `index.html` is the deployable
artifact. `scripts/build-standalone.py` only exists to produce `dist/index.html`,
a self-contained copy with CSS, JS, fonts and images folded in as data URIs.

## Fonts

Bodoni Moda and Jost are self-hosted rather than pulled from Google Fonts:
no third-party request at runtime, no font-loading flash, and no personal data
leaving the visitor's browser. Both are SIL Open Font License 1.1 — keep
`assets/fonts/` intact when deploying.

## Before this goes live

- **Imagery** is cropped from the moodboard, so resolution varies. `look-02`
  in particular comes from a small tile and is upscaled — replace it first
  when the real campaign photography lands.
- **Copy** is written to the brand's tone but is placeholder: the address,
  phone number, prices, dates and look names all need real values.
- **The newsletter form** validates and shows its confirmation state, but
  posts nowhere. Wire the `submit` handler in `assets/js/main.js` to an
  endpoint.
- **Links** are all in-page anchors; there are no sub-pages yet.
