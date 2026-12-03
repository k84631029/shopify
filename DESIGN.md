# TR Store — design contract

## Brand overview
TR Store (تي آر ستور) sells PUBG Mobile UC top-ups to Arabic-speaking players in Saudi Arabia, mostly on phones. It should feel like buying from a premium brand, calm and trustworthy, not like a loud gaming site.

## Design thesis
Luxury minimalism for digital currency: cream paper, muted gold and one dark "vault", with UC shown as engraved gold coins displayed like jewellery.

## Colors
| Name | Value | Token | Role |
|---|---|---|---|
| Page | #F7F5EF | `color_palette.background` / `--lux-bg` | Page background |
| Cream | #FFFDF8 | `--lux-surface` | Cards, inputs, steps band, hero rail |
| Sand | #EAE4D8 | `color_palette.color2` / `--lux-sand` | Icon discs, plinth, soft fills |
| Gold | #B69A65 | `color_palette.color1` / `--lux-gold` | Badges, rules, stars, gold buttons, coins. Never as text on cream |
| Gold ink | #7E6638 | `--lux-gold-ink` | Gold-coloured text and icons on cream (5.3:1) |
| Ink | #25231F | `color_palette.foreground` / `--lux-ink` | Text, primary buttons, vault panel, announcement bar |
| Muted | #6E695F | `--lux-muted` | Secondary text. Darkened from the brief's #858078, which fails contrast for body text |
| Line | #E5DECF / #D3C8B4 | `--lux-line` / `--lux-line-strong` | Hairlines / input and outline-button borders |

## Typography
- Display: Alexandria 600 (Google Fonts), fallback IBM Plex Sans Arabic, Segoe UI, Tahoma. Hero 2.5–4.75rem, line-height 1.12; section titles 1.6–2.4rem, line-height 1.25; card titles 1.125rem.
- Text: IBM Plex Sans Arabic 400/500/600, 16px, line-height 1.8–1.9.
- Numbers and prices: tabular figures; UC amounts in Alexandria 600, the "UC" unit in gold ink, letter-spacing .14em.
- Loaded in `snippets/lux-ui.liquid`, which overrides the theme's `--font-*--family` variables. Shopify font settings stay on Almarai as a fallback.

## Spacing and composition
Gutter 20px (40px from 750px), content max 1200px, section padding 56–112px. Radius: 12px buttons and inputs, 16px cards, 24px vault panel, 999px badges. One soft shadow (`--lux-shadow`), only on card hover. Grids: packages 2/3/4 columns; features use a heading column beside a ruled 2×2 grid.

## Components
- Hero (`sections/lux-hero.liquid`): centred title, text, one ink CTA; a coin vitrine on a sand plinth (or a merchant image); assurance rail of blocks.
- Package card (`snippets/lux-card.liquid`, used by `sections/lux-products.liquid`): coin fan sized by amount (`snippets/lux-coins.liquid`), UC amount, name, price, gold saving badge, outline button that fills on hover. Coming-soon cards while a collection is empty.
- Offer vault (`sections/lux-offer.liquid`): ink panel, outlined gold numerals, gold button.
- Steps (`sections/lux-steps.liquid`): numbered gold rings joined by a gold-to-line rule; used on home and product pages.
- Features (`sections/lux-features.liquid`), Reviews (`sections/lux-reviews.liquid`, merchant-entered only, hidden when empty).
- Product page: UC amount block (`blocks/lux-uc-amount.liquid`), required Player ID field (`product-custom-property`), steps.
- Icons: `snippets/lux-icon.liquid`, 1.5 stroke line icons. UC amount parsing: `snippets/lux-uc.liquid`.
- Buttons: `.lux-btn` ink fill; `--line` outline; `--gold` on dark only.

## Dos and don'ts
- Do keep gold for accents; text in gold uses gold ink.
- Do keep one primary action per card or panel, and tap targets at least 44px.
- Do enter only real customer reviews.
- Don't use neon, saturated game colours, game logos or characters.
- Don't add heavy shadows, gradients behind text, or more than one dark panel per page.

## Motion philosophy
Slow and weighted (`--lux-ease`, 0.9–1.1s). Hero copy rises in 80ms steps; hero coins rise, then float and catch a light glint. Sections reveal on scroll (CSS scroll timeline). Cards lift 3px with a gold border on hover, and their coins glint. All motion sits behind `prefers-reduced-motion: no-preference`; hover colour changes stay.
