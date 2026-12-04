# Versalo landing page

One-page landing for **Versalo**, a fictional Shopify app that translates a store into 30 languages in one click.

**Live:** https://dragondev-zp.github.io/versalo-landing/

![PageSpeed Insights mobile: 100 / 100 / 100 / 100](docs/img/pagespeed-mobile.png)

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
| Mobile PageSpeed ≥ 90 | 100 (see screenshot above) |

## Stack

Plain HTML with inline CSS and JS: no framework, no build step, no external requests. One self-hosted variable font for headings ([Bricolage Grotesque](https://github.com/ateliertriay/bricolage), SIL OFL, 41 KB, `font-display: optional`), system fonts for body text, SVG icons, a single PNG for Open Graph. Animations are CSS-only (transform and opacity) and turn off under `prefers-reduced-motion`.

The first published design is kept as the [`v1.0-baseline`](https://github.com/DragonDev-zp/versalo-landing/releases/tag/v1.0-baseline) release.

## Development

```sh
npm install
npm run serve   # http://localhost:4173
npm test        # Playwright tests at 390px viewport
BASE_URL=https://dragondev-zp.github.io/versalo-landing/ npm test   # against production
npm run og      # regenerate site/og-image.png
```

Every push to `main` runs the tests in GitHub Actions and, if they pass, publishes `site/` to GitHub Pages.

## Process

The project was built with Claude Code. The spec and decisions are in [`.scratch/landing/spec.md`](.scratch/landing/spec.md), agent instructions are in [`CLAUDE.md`](CLAUDE.md) and [`docs/agents/`](docs/agents/).
