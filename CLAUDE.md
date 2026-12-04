# ConveyThis — test assignment

Versalo landing page: a static `site/index.html` (inline CSS/JS, no build step). Spec: `.scratch/landing/spec.md`.

## Commands

- `npm install` — dependencies (Playwright, serve).
- `npm run serve` — local server for `site/` at http://localhost:4173.
- `npm test` — end-to-end tests for the requirements (390px viewport). Against production: `BASE_URL=https://dragondev-zp.github.io/versalo-landing/ npm test`.
- `npm run og` — regenerate `site/og-image.png`.

## Agent skills

### Issue tracker

Issues and specs are local markdown files in `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

The standard five roles (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix), stored as a `Status:` line in the issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Deployment

Repository: `https://github.com/DragonDev-zp/versalo-landing` (public). GitHub Actions publishes the `site/` folder to GitHub Pages: `https://dragondev-zp.github.io/versalo-landing/`. Only the static files in `site/` go to Pages; specs, issues and docs live in the repository but are not published.
