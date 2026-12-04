# ConveyThis — тестовое задание

Лендинг Versalo: статический `site/index.html` (инлайн CSS/JS, без сборки). Спека: `.scratch/landing/spec.md`.

## Команды

- `npm install` — зависимости (Playwright, serve).
- `npm run serve` — локальный сервер `site/` на http://localhost:4173.
- `npm test` — e2e-тесты требований (viewport 390px). Против прода: `BASE_URL=https://dragondev-zp.github.io/versalo-landing/ npm test`.
- `npm run og` — перегенерировать `site/og-image.png`.

## Agent skills

### Issue tracker

Задачи и спеки — локальные markdown-файлы в `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Стандартные пять ролей (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix), хранятся строкой `Status:` в файле задачи. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` в корне. See `docs/agents/domain.md`.

## Деплой

Репозиторий: `https://github.com/DragonDev-zp/versalo-landing` (public). GitHub Actions публикует папку `site/` на GitHub Pages: `https://dragondev-zp.github.io/versalo-landing/`. В Pages попадает только статика из `site/`; спеки, задачи и документация живут в репозитории, но не публикуются.
