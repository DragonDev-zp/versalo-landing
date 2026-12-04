# Spec: Versalo landing page

Status: resolved

## Goal

A one-page landing page for the fictional product **Versalo** (translates a Shopify store into 30 languages in one click), aimed at Shopify store owners. The page is checked by an automated system, so every requirement is implemented literally.

## Publishing

- Repository: `https://github.com/DragonDev-zp/versalo-landing` (public). It holds the whole project: `CLAUDE.md`, specs, issues, docs, code and tests.
- Hosting: GitHub Pages, deployed with GitHub Actions (`actions/deploy-pages`). Only the static `site/` folder is published.
- Production URL: `https://dragondev-zp.github.io/versalo-landing/`. Used in `canonical`, `og:url` and `og:image`.
- The page must stay online until the reviewers get back to us.

## Stack

- Plain HTML + CSS + vanilla JS. No frameworks, no build step, no external requests.
- `site/index.html`: CSS and JS are inlined.
- `site/og-image.png` (1200×630), `site/favicon.svg`.
- System fonts (`system-ui` stack), no web fonts.
- Graphics: inline SVG or CSS; no raster images on the page.
- No GTM, analytics or third-party scripts.

## Page structure

1. **Header**: «Versalo» wordmark and a «Get started» link button (anchor `#signup`).
2. **Hero**:
   - `<h1>` with exactly `Sell in 30 languages by Friday`. No `text-transform`, no nested tags, no `<br>`.
   - Subheadline: «Versalo translates your entire Shopify store — products, checkout, emails — into 30 languages in one click. No developers, no spreadsheets.»
   - CTA button «Start for $19/month» → `#signup`.
3. **Benefits**: three blocks (`<article>` with `<h3>`), draft copy:
   - **One click, whole store**: «Install the app, pick your languages, press Translate. Products, collections, pages, checkout and emails are done in minutes, not weeks.»
   - **Found on local Google**: «Every language gets its own SEO-ready URL with hreflang tags and translated meta, so shoppers in Berlin and São Paulo find you in their own language.»
   - **You keep the final word**: «Machine translation does the heavy lifting; you can edit any phrase in a visual editor. New products are translated automatically as you add them.»
4. **Pricing**: a single card.
   - Plan name: `Starter`.
   - Price: `$19/month`, on one line, spelled exactly like this.
   - Included: 30 languages, up to 2,500 words... (final list agreed during implementation), 14-day free trial, cancel anytime.
   - «Choose Starter» button → `#signup`.
5. **Signup** (`<section id="signup">`): the form, see below.
6. **Footer**: © 2026 Versalo, note «Versalo is a fictional product».

## Signup form

Markup:
- `<form novalidate>`: native browser tooltips are disabled; validation is custom only.
- `name` field: `<input type="text" id="name" name="name" autocomplete="name">` with a `<label>`.
- `email` field: `<input type="email" id="email" name="email" autocomplete="email">` with a `<label>`.
- Right below each field sits an error element (`<p class="error" id="name-error">`, `id="email-error"`), linked to the field via `aria-describedby`. It is empty while there is no error.
- `<button type="submit">` with the text «Start free trial».
- A success block (`role="status"`, `aria-live="polite"`), hidden initially.

Validation on submit:
- **Name**: empty after `trim()` → «Please enter your name.»
- **Email**: does not match `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` after `trim()` → «Please enter a valid email address.» An empty email is the same error with the same text.
- Errors are shown for all invalid fields at once. An invalid field gets `aria-invalid="true"` and a red border; focus moves to the first invalid field.
- Typing in a field clears its error.

Successful submit:
- `event.preventDefault()`: the page does not reload and the data is not sent anywhere (there is no backend).
- Runs exactly `window.dataLayer.push({event: "generate_lead", plan: "starter"})`, once.
- The form is hidden and a message is shown: «Thanks, {name}! You're on the Starter plan — check your inbox to get started.»
- Resubmitting is impossible because the form is hidden, so there are no duplicate pushes.
- `window.dataLayer = window.dataLayer || [];` is declared in `<head>` before any other script.

## SEO and meta tags

```html
<html lang="en">
<title>Versalo — Translate your Shopify store into 30 languages</title>
<meta name="description" content="Versalo translates your Shopify store into 30 languages in one click. SEO-ready, editable, from $19/month.">
<link rel="canonical" href="https://dragondev-zp.github.io/versalo-landing/">
<meta property="og:type" content="website">
<meta property="og:url" content="https://dragondev-zp.github.io/versalo-landing/">
<meta property="og:title" content="Sell in 30 languages by Friday — Versalo">
<meta property="og:description" content="Translate your Shopify store into 30 languages in one click. Starter plan $19/month.">
<meta property="og:image" content="https://dragondev-zp.github.io/versalo-landing/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="...">
```

## Responsiveness

- Mobile-first. At 390 px width, `document.documentElement.scrollWidth <= 390`.
- `overflow-x: hidden` on `html` or `body` is **not used**: there must be no overflow by construction.
- Benefits stack in a column on narrow screens and become three columns from 768 px.
- Long words and emails in the success message wrap (`overflow-wrap: anywhere`).

## Performance and quality

- Mobile PageSpeed Performance ≥ 90, target 100. Accessibility, Best Practices and SEO also ≥ 90.
- No render-blocking external resources. The single HTML request carries everything critical.
- WCAG AA contrast, visible `:focus-visible`, `prefers-reduced-motion` respected.

## Tests

The `tests/` folder: Playwright, Chromium, 390×844 viewport. They check:
1. The `h1` text is exactly `Sell in 30 languages by Friday`.
2. There are three benefit blocks, plus `Starter` and `$19/month`.
3. Empty form → both errors visible, no page reload, no `generate_lead` in `dataLayer`.
4. Whitespace-only name and `foo@bar` → errors on both fields.
5. Valid form → success message, URL unchanged, `dataLayer` holds exactly one `{event: "generate_lead", plan: "starter"}` object.
6. `title`, `meta description`, `og:title`, `og:description`, `og:image` and `canonical` are present and absolute.
7. The OG image is reachable and served as `image/png`.
8. At 390 px, `scrollWidth <= clientWidth`.

Tests run locally against `site/`, and once more against the production URL before submitting. PageSpeed is checked manually at pagespeed.web.dev after deployment.

## Out of scope

- Backend, lead storage, sending emails.
- GTM and real analytics.
- Localizing the landing page itself.

## Decisions

- Restrained style: light theme, accent #2448d8, system fonts.
- The final copy (hero, benefits, Starter, form, SEO) lives in `site/index.html`; the copy in the sections above was a draft.
- Tests run in GitHub Actions before deployment; if they fail, nothing is deployed.

## Comments

### 2026-12-04: result (v1, first design)

- Published: https://dragondev-zp.github.io/versalo-landing/ (deployed with GitHub Actions, tests run before deployment).
- Playwright: 8/8 tests pass locally and against the production URL.
- PageSpeed Insights, Mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 100. FCP 0.8 s, LCP 0.8 s, TBT 0 ms, CLS 0.

![PageSpeed Insights, mobile, v1](../../docs/img/pagespeed-mobile-v1.png)

### 2026-12-04: redesign (v2, current)

- The first design was too grey, so it got a second, improved version. v1 is kept as release `v1.0-baseline` and branch `design-v1`; v2 is tag `v2.0-redesign`.
- Palette: sky background, turquoise accent `#2dd4e0`, deep teal `#062a33` for text and the Starter card, raspberry `#c2185b` for errors.
- Headings use Bricolage Grotesque, self-hosted and trimmed to weights 700–800 and Latin-1 (26 KB, `font-display: optional`).
- Hero storefront cycles a product through EN, DE, FR, ES, JA and PT with CSS-only animation; a list shows all 30 languages in their own scripts; benefit blocks get mini UI vignettes aligned with `subgrid`.
- Form: errors get an icon and a short shake; success shows an animated check.
- All motion uses transform and opacity only and is turned off under `prefers-reduced-motion`.
- PageSpeed Insights, Mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 100. FCP 0.8 s, LCP 0.8 s, TBT 0 ms, CLS 0, Speed Index 2.3 s.

![PageSpeed Insights, mobile, v2](../../docs/img/pagespeed-mobile-v2.png)
