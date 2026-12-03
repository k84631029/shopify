# TR Store — design contract

## Brand overview
TR Store (تي آر ستور) sells PUBG Mobile UC, Fortnite V-Bucks and top-ups for other games to Arabic-speaking gamers, mostly on mobile. The site should feel like the opening of a match: dark, charged, fast, and trustworthy enough to pay.

## Design thesis
A cinematic game lobby in 3D: a black stage lit by amber, violet and teal light, where coins and cards float in space and every section enters like a cut in a trailer.

## Colors
| Name | Value | Token | Role |
|---|---|---|---|
| Night | #08080D | `color_palette.background` / `--color-background` | Page surface |
| Bone | #F4F1E8 | `color_palette.foreground` / `--color-foreground` | Text, outlines |
| UC Amber | #F2A900 | `color_palette.color1` / `--tr-accent` | Primary buttons, accent text, step numbers, PUBG glow |
| Bunker | #26242F | `color_palette.color2` / `--tr-surface` | Cards, borders, inputs |
| Violet | #6A4BFF | `--tr-violet`, section/block colors | Fortnite glow, hero light; never body text |
| Teal | #1C6E8C | `--tr-teal`, section/block colors | Games glow, counter-light; never text |

Amber is punctuation, not a fill. Text on amber is always Night.

## Typography
- One family: **Almarai** (Shopify font library), Arabic + Latin.
- Headings Almarai 800, line-height 0.95–1.1, no letter-spacing on Arabic. Body Almarai 400, 16px, line-height 1.6–1.7.
- Hero headline `clamp(3.5rem, 13vw, 11rem)`; section titles `.tr-title` `clamp(2rem, 4.4vw, 3.75rem)`.
- Outlined display type is reserved for backdrop words (UC, V-BUCKS, GAMES) and step numbers. Game names and currency labels stay Latin, left-to-right.

## Spacing and composition
- Content width `--tr-wrap: min(100% - 2 * clamp(16px, 4vw, 48px), 1440px)`; section rhythm `clamp(56px, 8vw, 140px)`.
- Radius: 6px buttons/inputs, 10px product media, 14px ring cards, 16px category panels.
- Depth from light and 3D, not drop shadows: radial washes, vignette, film grain at 8%.

## Components
- **Cinematic hero** — `sections/tr-cinematic-hero.liquid`: shutter, moving light, grain, four floating 3D objects (coin, V-Bucks token, game card, small coin) that drift with the pointer, word-by-word headline with one glint, buttons as blocks. Reused as the closing band without the shutter or objects.
- **3D object** — `snippets/tr-3d-object.liquid`: pure CSS coin, hexagon token, card or card stack. Labels are text, never brand logos.
- **Category split** — `sections/tr-category-split.liquid` + `blocks/_tr-category-panel.liquid`: three linked panels (PUBG UC, Fortnite V-Bucks, other games), each with a 3D object, pointer tilt, widen on hover, stacked on mobile.
- **3D games ring** — `sections/tr-game-ring.liquid`: a ring of game cards (name + currency) that turns with scroll; flat list without support.
- **Animated steps** — `sections/tr-steps.liquid` + `blocks/_tr-step.liquid`: CSS-counter numbers, track draws on scroll, steps flip up in 3D.
- **Buttons**: primary amber fill / Night text, 6px radius, 52px tall in heroes; secondary transparent with Bone border.
- **Header**: transparent over the home hero.

## Dos and don'ts
- Do keep price and the buy button readable on every screen; motion never hides them.
- Do use the merchant's own game artwork only through image pickers (they must own the rights).
- Don't draw game logos or characters; use text labels on generic 3D objects.
- Don't add letter-spacing to Arabic or split Arabic words into letters.
- Don't use violet or teal as text colors.

## Motion philosophy
- CSS lives in `assets/tr-cinematic.css`, the pointer tilt in `assets/tr-3d.js`; both loaded by `snippets/tr-motion.liquid` from the layout head.
- Everything is gated by `prefers-reduced-motion: no-preference`; scroll-linked effects also by `@supports (animation-timeline: view())`. Pointer tilt runs only for fine pointers.
- Load: shutter opens (1.1s, `--ease-drawer`), 3D objects pop in, words rise 90ms apart (`--ease-ui`), then tagline/body/buttons.
- Scroll: hero parallaxes out, panels slide in from their own side, the games ring turns, product cards rise and un-tilt, steps flip up.
- Interaction: buttons press to 0.97, panels tilt toward the pointer and press to 0.99.
- Only ambient loops: light drift, grain, coin spin and float.
