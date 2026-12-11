# Story Aliaa — Salla theme

Custom Salla (Twilight) theme for **Story Aliaa** (ستوري علياء): luxury incense and handmade gypsum decor.
Built on top of Salla's official Raed starter (MIT), restyled with the Story Aliaa identity.

## Brand
| Token | Hex | Use |
|---|---|---|
| ليل العود | `#1E1418` | dark backgrounds, header, footer |
| باذنجاني ملكي | `#3B2430` | buttons, sections |
| ذهبي شمبانيا | `#C9A46A` | logo, accents, cart button |
| وردي ترابي | `#D8B9C3` | soft accents |
| عاجي مسكي | `#F6EFE8` | page background |
| ذهبي عميق | `#A07D45` | outlines on light backgrounds |

Fonts: El Messiri (Arabic headings), IBM Plex Sans Arabic (body), Cormorant Garamond (Latin wordmark).

## What's custom
- `src/views/components/header/header.twig` — dark band with a pill navigation bar.
- `src/views/components/footer/footer.twig` — dark four-column footer.
- `src/views/pages/partials/sa-logo.twig` — STORY ALIAA wordmark (SVG).
- Home components (editable from the Salla dashboard):
  `home.sa-hero`, `home.sa-marquee`, `home.sa-categories`, `home.sa-products`, `home.sa-story`, `home.sa-features`.
- `src/views/pages/product/index.twig` — dark title band on category pages.
- `src/assets/styles/06-story-aliaa.scss` — all brand styles (cards, product page, cart).
- Theme settings: announcement bar text, wordmark vs uploaded logo, footer tagline.

## Develop
```bash
pnpm install
pnpm run production   # builds public/
salla theme preview   # needs the Salla CLI and a Salla Partners account
```
