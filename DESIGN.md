# TR Store — design contract

## Brand overview
TR Store (تي آر ستور) sells PUBG Mobile UC, Fortnite V-Bucks and top-ups for other games to Arabic-speaking gamers, almost all on phones. The store should feel like opening a polished game-store app: bright, quick, obvious where to tap.

## Design thesis
A world-class game-store app in the browser: a light canvas, saturated game tiles, swipeable promos and a thumb-reach tab bar.

## Colors
| Name | Value | Token | Role |
|---|---|---|---|
| Canvas | #F5F6FA | `color_palette.background` | Page |
| Ink | #12131A | `color_palette.foreground` | Text |
| Violet | #5B3DF5 | `color_palette.color1` / `--app-primary` | Primary buttons, links, active tab, prices |
| Line | #E6E8F0 | `color_palette.color2` / `--app-line` | Borders, input borders |
| Card | #FFFFFF | `--app-card` | Cards, header, tab bar |
Per-game gradients (two colors per tile/promo/row) are block or section settings; white text sits only on their darker end.

## Typography
Almarai (Shopify font library) for everything: 800 for titles, 700 for labels and tabs, 400 body. Game names and package names keep their own direction (`unicode-bidi: plaintext`).

## Spacing and composition
Mobile first. Gutter 16px (32px from 750px), content max 1200px. Radius: pills 999px for buttons, chips, search; 24px promos; 20px cards; 24% game icons. Soft shadow `--app-shadow` on raised cards only.

## Components
- App hero (`sections/app-hero.liquid`): greeting, title, search, chips, 460x400 promo carousel with dots.
- Game icons (`sections/app-games.liquid`): home-screen grid, 4/6/8 columns, logo image or gradient icon, optional badge.
- Package row (`sections/app-deals.liquid`): swipeable product cards from a collection; "coming soon" cards while it is empty.
- Why us (`sections/app-trust.liquid`), mobile tab bar (`sections/app-tabbar.liquid`, footer group).
- Icons: `snippets/app-icon.liquid` (outline, 1.8 stroke). Game logos only from merchant uploads they have rights to.

## Dos and don'ts
- Do keep tap targets at least 44px.
- Do keep one violet primary action per card.
- Don't draw game logos or characters.
- Don't put white text on the light end of a gradient.

## Motion philosophy
CSS in `assets/app-ui.css`, carousel dots in `assets/app-ui.js`, both loaded by `snippets/app-ui.liquid`. All motion behind `prefers-reduced-motion: no-preference`. Load: hero pieces rise 60ms apart, game icons pop in 45ms apart. Scroll: promos scale to full size at snap, package cards flip in, trust tiles rise. Touch: everything presses (0.88–0.97). Loops: promo icon float, badge pulse.
