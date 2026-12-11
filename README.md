# Story Aliaa — Salla React theme

Storefront theme for **Story Aliaa** (ستوري علياء): luxury incense and handmade gypsum decor.
Built on Salla's official React starter [`theme-raed-react`](https://github.com/SallaApp/theme-raed-react) (MIT),
restyled with the Story Aliaa identity.

## Brand
| Token | Hex | Use |
|---|---|---|
| ليل العود | `#1E1418` | header, footer, dark sections |
| باذنجاني ملكي | `#3B2430` | buttons, sections |
| ذهبي شمبانيا | `#C9A46A` | wordmark, accents, cart button |
| وردي ترابي | `#D8B9C3` | soft accents |
| عاجي مسكي | `#F6EFE8` | page background |
| ذهبي عميق | `#A07D45` | outlines on light backgrounds |

Fonts: El Messiri (Arabic headings), IBM Plex Sans Arabic (body), Cormorant Garamond (Latin wordmark).

## What's custom
- `app/components/common/SaWordmark.tsx` — the STORY ALIAA wordmark; `StoreLogo` draws it unless the
  merchant turns off **sa_use_wordmark**.
- Home blocks (`app/components/home/story/`, registered in `app/router.tsx`, declared in `twilight.json`):
  `sa-hero`, `sa-marquee`, `sa-categories`, `sa-products`, `sa-story`, `sa-features`.
- `app/styles/06-story-aliaa.scss` — brand colours and type, dark pill header, dark footer, product cards, blocks.
- `app/routes/__root.tsx` — loads the brand fonts.

## Develop
```bash
pnpm install
pnpm build && pnpm typecheck && pnpm test
pnpm check:manifest      # after editing twilight.json
salla theme dev          # Salla CLI preview on a demo store
```
Salla builds and publishes the theme itself: push to this repository and sync it from the Partners Portal.
