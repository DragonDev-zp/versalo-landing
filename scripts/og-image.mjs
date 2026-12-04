// Renders site/og-image.png (1200×630) from inline HTML with headless Chromium.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const font = readFileSync('site/fonts/bricolage-grotesque.woff2').toString('base64');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face { font-family: "Bricolage"; src: url("data:font/woff2;base64,${font}") format("woff2"); font-weight: 200 800; }
  body { margin: 0; width: 1200px; height: 630px; display: flex; flex-direction: column; justify-content: space-between;
    padding: 72px 80px; box-sizing: border-box; background: linear-gradient(180deg, #dff6fa, #f4fbfc); color: #0b3440;
    font-family: "Bricolage", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; border-bottom: 16px solid #2dd4e0; }
  .logo { display: flex; align-items: center; gap: 16px; font-size: 40px; font-weight: 700; }
  h1 { margin: 0; font-size: 92px; line-height: 1.05; letter-spacing: -0.03em; font-weight: 800; max-width: 900px; }
  p { margin: 0; font-size: 34px; color: #4a6a73; }
  .langs { display: flex; gap: 12px; }
  .langs span { padding: 8px 16px; border-radius: 10px; background: #062a33; color: #2dd4e0; font-size: 26px; font-weight: 700; }
  .row { display: flex; justify-content: space-between; align-items: center; }
</style></head><body>
  <div class="logo"><svg width="56" height="56" viewBox="0 0 32 32"><rect width="32" height="32" rx="10" fill="#062a33"/><path d="M9 10l7 13 7-13" fill="none" stroke="#2dd4e0" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Versalo</div>
  <h1>Sell in 30 languages by Friday</h1>
  <div class="row"><p>One-click Shopify translation · $19/month</p>
  <div class="langs"><span>EN</span><span>DE</span><span>FR</span><span>JA</span></div></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'site/og-image.png' });
await browser.close();
