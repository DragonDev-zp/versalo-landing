# Versalo landing page

One-page landing for **Versalo**, a fictional Shopify app that translates a store into 30 languages in one click.

**Live:** https://dragondev-zp.github.io/versalo-landing/

![PageSpeed Insights mobile, current design: 100 / 100 / 100 / 100](docs/img/pagespeed-mobile-v2.png)

## Requirements checklist

| Requirement | Where |
|---|---|
| Headline exactly `Sell in 30 languages by Friday` | `<h1>` in `site/index.html` |
| Three benefit blocks | Benefits section (`[data-benefit]`) |
| Pricing card: Starter, $19/month | Pricing section (`[data-plan="starter"]`) |
| Signup form, inline errors, success without reload | `#signup-form`, custom validation (`novalidate`) |
| `window.dataLayer.push({event: "generate_lead", plan: "starter"})` on success | Inline script, pushed once, then the form is hidden |
| Title, meta description, Open Graph title / description / image, canonical | `<head>`; `site/og-image.png` (1200×630) |
| No sideways scrolling at 390 px | Mobile-first layout, checked by tests |
| Mobile PageSpeed ≥ 90 | 100 on both designs (see screenshots) |

## Stack

Plain HTML with inline CSS and JS: no framework, no build step, no external requests. One self-hosted variable font for headings ([Bricolage Grotesque](https://github.com/ateliertriay/bricolage), SIL OFL, `font-display: optional`; trimmed to weights 700–800 and Latin-1 glyphs, 26 KB), system fonts for body text, SVG icons, a single PNG for Open Graph. Animations are CSS-only (transform and opacity) and turn off under `prefers-reduced-motion`.


## Design history

| Version | What it is | Where |
|---|---|---|
| **v2 (live)** | Improved design: sky and turquoise palette, Bricolage Grotesque headings, a storefront that cycles a product through six languages, a native-script list of all 30 languages, raspberry error states, an animated success check. | tag [`v2.0-redesign`](https://github.com/DragonDev-zp/versalo-landing/tree/v2.0-redesign), branch `redesign` |
| v1 | First version: a restrained light theme with a single blue accent and system fonts. It met every requirement and is kept as a backup. | release [`v1.0-baseline`](https://github.com/DragonDev-zp/versalo-landing/releases/tag/v1.0-baseline), branch `design-v1` |

Both versions score 100 in every PageSpeed category on mobile. The v1 report:

<details>
<summary>PageSpeed Insights, mobile, v1 design</summary>

![PageSpeed Insights mobile, first design: 100 / 100 / 100 / 100](docs/img/pagespeed-mobile-v1.png)

</details>

## Development

```sh
npm install
npm run serve   # http://localhost:4173
npm test        # Playwright tests at 390px viewport
BASE_URL=https://dragondev-zp.github.io/versalo-landing/ npm test   # against production
npm run og      # regenerate site/og-image.png
```

The heading font was trimmed from the Fontsource `latin-wght` file with [fonttools](https://github.com/fonttools/fonttools):

```sh
fonttools varLib.instancer bricolage-grotesque-latin-wght-normal.woff2 wght=700:800 -o brico.ttf
pyftsubset brico.ttf --unicodes="U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2019,U+20AC" \
  --layout-features='kern,liga,calt' --flavor=woff2 --output-file=site/fonts/bricolage-grotesque.woff2
```

Every push to `main` runs the tests in GitHub Actions and, if they pass, publishes `site/` to GitHub Pages.

## Process

The project was built with Claude Code. The spec and decisions are in [`.scratch/landing/spec.md`](.scratch/landing/spec.md), agent instructions are in [`CLAUDE.md`](CLAUDE.md) and [`docs/agents/`](docs/agents/).
