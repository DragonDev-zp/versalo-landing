# Spec: Versalo landing page

Status: resolved

## Задача

Одностраничный лендинг вымышленного продукта **Versalo** (перевод Shopify-магазина на 30 языков в один клик) для владельцев Shopify-магазинов. Страницу проверяет автоматическая система, поэтому каждое требование выполняется буквально.

## Публикация

- Репозиторий: `https://github.com/DragonDev-zp/versalo-landing` (public). В нём весь проект: `CLAUDE.md`, спеки, задачи, документация, код и тесты.
- Хостинг: GitHub Pages, деплой через GitHub Actions (`actions/deploy-pages`). Публикуется только папка `site/` со статикой.
- Боевой URL: `https://dragondev-zp.github.io/versalo-landing/`. Используется в `canonical`, `og:url`, `og:image`.
- Страница должна оставаться онлайн, пока не придёт ответ от проверяющих.

## Стек

- Чистые HTML + CSS + vanilla JS. Без фреймворков, сборки и внешних запросов.
- `site/index.html`: CSS и JS встроены инлайном.
- `site/og-image.png` (1200×630), `site/favicon.svg`.
- Шрифты системные (`system-ui` stack), без веб-шрифтов.
- Графика: инлайновый SVG или CSS, растровых картинок на странице нет.
- Не подключаются GTM, аналитика и сторонние скрипты.

## Структура страницы

1. **Header**: логотип-вордмарк «Versalo» и ссылка-кнопка «Get started» (якорь `#signup`).
2. **Hero**:
   - `<h1>` с текстом ровно `Sell in 30 languages by Friday`. Без `text-transform`, без вложенных тегов, без `<br>`.
   - Подзаголовок: «Versalo translates your entire Shopify store — products, checkout, emails — into 30 languages in one click. No developers, no spreadsheets.»
   - CTA-кнопка «Start for $19/month» → `#signup`.
3. **Benefits**: три блока (`<article>` с `<h3>`), черновик копирайта:
   - **One click, whole store**: «Install the app, pick your languages, press Translate. Products, collections, pages, checkout and emails are done in minutes, not weeks.»
   - **Found on local Google**: «Every language gets its own SEO-ready URL with hreflang tags and translated meta, so shoppers in Berlin and São Paulo find you in their own language.»
   - **You keep the final word**: «Machine translation does the heavy lifting; you can edit any phrase in a visual editor. New products are translated automatically as you add them.»
4. **Pricing**: одна карточка.
   - Название плана: `Starter`.
   - Цена: `$19/month`, одной строкой, ровно в таком написании.
   - Что входит: 30 languages, up to 2,500 words... (финальный список согласовываем при реализации), 14-day free trial, cancel anytime.
   - Кнопка «Choose Starter» → `#signup`.
5. **Signup** (`<section id="signup">`): форма, см. ниже.
6. **Footer**: © 2026 Versalo, пометка «Versalo is a fictional product».

## Форма регистрации

Разметка:
- `<form novalidate>`: нативные подсказки браузера отключены, валидация только своя.
- Поле `name`: `<input type="text" id="name" name="name" autocomplete="name">` с `<label>`.
- Поле `email`: `<input type="email" id="email" name="email" autocomplete="email">` с `<label>`.
- Сразу под каждым полем стоит элемент ошибки (`<p class="error" id="name-error">`, `id="email-error"`), связанный с полем через `aria-describedby`. Пока ошибки нет, он пустой.
- Кнопка `<button type="submit">` с текстом «Start free trial».
- Блок успеха (`role="status"`, `aria-live="polite"`), изначально скрыт.

Валидация на submit:
- **Name**: пустое после `trim()` → «Please enter your name.»
- **Email**: не соответствует `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` после `trim()` → «Please enter a valid email address.» Пустой email тоже ошибка с тем же текстом.
- Ошибки показываются для всех невалидных полей сразу. Невалидному полю ставится `aria-invalid="true"` и красная рамка, фокус переходит на первое невалидное поле.
- При вводе в поле его ошибка очищается.

Успешная отправка:
- `event.preventDefault()`, страница не перезагружается, данные никуда не отправляются (бэкенда нет).
- Выполняется ровно `window.dataLayer.push({event: "generate_lead", plan: "starter"})`, один раз.
- Форма скрывается, показывается сообщение «Thanks, {name}! You're on the Starter plan — check your inbox to get started.»
- Повторная отправка невозможна, потому что форма скрыта, поэтому дублей push не будет.
- `window.dataLayer = window.dataLayer || [];` объявляется в `<head>` до любого другого скрипта.

## SEO и мета-теги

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

## Адаптивность

- Mobile-first. На ширине 390 px `document.documentElement.scrollWidth <= 390`.
- `overflow-x: hidden` на `html` или `body` **не используется**: переполнения не должно быть по построению.
- Benefits на узком экране идут колонкой, с ≥ 768 px в три колонки.
- Длинные слова и email в сообщении об успехе переносятся (`overflow-wrap: anywhere`).

## Производительность и качество

- Mobile PageSpeed Performance ≥ 90, цель 100. Accessibility, Best Practices и SEO тоже ≥ 90.
- Нет блокирующих внешних ресурсов. Единственный HTML-запрос несёт всё критическое.
- Контраст по WCAG AA, видимый `:focus-visible`, `prefers-reduced-motion` учитывается.

## Тесты

Папка `tests/`: Playwright, Chromium, viewport 390×844. Проверяют:
1. Текст `h1` строго равен `Sell in 30 languages by Friday`.
2. Есть три benefit-блока, есть `Starter` и `$19/month`.
3. Пустая форма → обе ошибки видимы, страница не перезагрузилась, `dataLayer` без `generate_lead`.
4. Имя из пробелов и `foo@bar` → ошибки у обоих полей.
5. Валидная форма → сообщение об успехе, URL не изменился, в `dataLayer` ровно один объект `{event: "generate_lead", plan: "starter"}`.
6. Наличие и абсолютность `title`, `meta description`, `og:title`, `og:description`, `og:image`, `canonical`.
7. На 390 px `scrollWidth <= clientWidth`.

Тесты гоняются локально против `site/`, перед сдачей ещё раз против боевого URL. PageSpeed проверяется вручную на pagespeed.web.dev после деплоя.

## Вне рамок

- Бэкенд, хранение лидов, отправка писем.
- GTM и реальная аналитика.
- Локализация самого лендинга.

## Решения

- Стиль сдержанный: светлая тема, акцент #2448d8, системные шрифты.
- Финальный копирайт (hero, benefits, Starter, форма, SEO) — в `site/index.html`; тексты в разделах выше были черновиком.
- Тесты гоняются в GitHub Actions перед деплоем; при падении деплой не происходит.

## Comments

### 2026-12-04: результат

- Опубликовано: https://dragondev-zp.github.io/versalo-landing/ (деплой через GitHub Actions, тесты перед деплоем).
- Playwright: 8/8 тестов проходят локально и против боевого URL.
- PageSpeed Insights, Mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 100. FCP 0.8 s, LCP 0.8 s, TBT 0 ms, CLS 0.

![PageSpeed Insights, mobile](../../docs/img/pagespeed-mobile.png)
