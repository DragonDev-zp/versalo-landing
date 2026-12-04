// Renders site/og-image.png (1200×630) from inline HTML with headless Chromium.
import { chromium } from '@playwright/test';

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  body { margin: 0; width: 1200px; height: 630px; display: flex; flex-direction: column; justify-content: space-between;
    padding: 72px 80px; box-sizing: border-box; background: #fff; color: #0f172a;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; border-bottom: 16px solid #2448d8; }
  .logo { display: flex; align-items: center; gap: 16px; font-size: 40px; font-weight: 700; }
  h1 { margin: 0; font-size: 92px; line-height: 1.05; letter-spacing: -0.03em; font-weight: 800; max-width: 900px; }
  p { margin: 0; font-size: 34px; color: #475569; }
  .langs { display: flex; gap: 12px; }
  .langs span { padding: 8px 16px; border-radius: 10px; background: #eef2ff; color: #1b37a8; font-size: 26px; font-weight: 700; }
  .row { display: flex; justify-content: space-between; align-items: center; }
</style></head><body>
  <div class="logo"><svg width="56" height="56" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#2448d8"/><path d="M9 10l7 13 7-13" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Versalo</div>
  <h1>Sell in 30 languages by Friday</h1>
  <div class="row"><p>One-click Shopify translation · $19/month</p>
  <div class="langs"><span>EN</span><span>DE</span><span>FR</span><span>JA</span></div></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: 'site/og-image.png' });
await browser.close();
