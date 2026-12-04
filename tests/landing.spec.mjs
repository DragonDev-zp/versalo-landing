import { test, expect } from '@playwright/test';

const leads = (page) =>
  page.evaluate(() => (window.dataLayer || []).filter((e) => e && e.event === 'generate_lead'));

test.beforeEach(async ({ page }) => {
  await page.goto('./');
});

test('headline text is exact', async ({ page }) => {
  await expect(page.locator('h1')).toHaveCount(1);
  expect(await page.locator('h1').innerText()).toBe('Sell in 30 languages by Friday');
});

test('three benefit blocks and the Starter pricing card', async ({ page }) => {
  await expect(page.locator('[data-benefit]')).toHaveCount(3);
  const card = page.locator('[data-plan="starter"]');
  await expect(card).toContainText('Starter');
  await expect(card).toContainText('$19/month');
});

test('empty form shows both errors and does not push a lead', async ({ page }) => {
  const url = page.url();
  await page.click('#signup-form button[type="submit"]');
  await expect(page.locator('#name-error')).toBeVisible();
  await expect(page.locator('#email-error')).toBeVisible();
  await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#email')).toHaveAttribute('aria-invalid', 'true');
  expect(page.url()).toBe(url);
  expect(await leads(page)).toHaveLength(0);
});

test('whitespace name and invalid email are rejected', async ({ page }) => {
  await page.fill('#name', '   ');
  await page.fill('#email', 'foo@bar');
  await page.click('#signup-form button[type="submit"]');
  await expect(page.locator('#name-error')).toBeVisible();
  await expect(page.locator('#email-error')).toBeVisible();
  expect(await leads(page)).toHaveLength(0);
});

test('a valid form shows success without reload and pushes exactly one lead', async ({ page }) => {
  const url = page.url();
  await page.evaluate(() => { window.__noReload = true; });
  await page.fill('#name', 'Jane');
  await page.fill('#email', 'jane@example.com');
  await page.click('#signup-form button[type="submit"]');
  await expect(page.locator('#signup-success')).toBeVisible();
  await expect(page.locator('#name-error')).toBeHidden();
  await expect(page.locator('#email-error')).toBeHidden();
  expect(page.url()).toBe(url);
  expect(await page.evaluate(() => window.__noReload)).toBe(true);
  expect(await leads(page)).toEqual([{ event: 'generate_lead', plan: 'starter' }]);
});

test('meta tags are present and absolute', async ({ page }) => {
  await expect(page).toHaveTitle(/.+/);
  const attr = (sel, name) => page.locator(sel).getAttribute(name);
  expect(await attr('meta[name="description"]', 'content')).toBeTruthy();
  expect(await attr('meta[property="og:title"]', 'content')).toBeTruthy();
  expect(await attr('meta[property="og:description"]', 'content')).toBeTruthy();
  expect(await attr('meta[property="og:image"]', 'content')).toMatch(/^https:\/\//);
  expect(await attr('link[rel="canonical"]', 'href')).toMatch(/^https:\/\//);
});

test('og image is reachable', async ({ page, request }) => {
  const res = await request.get('og-image.png');
  expect(res.ok()).toBe(true);
  expect(res.headers()['content-type']).toContain('image/png');
});

test('no horizontal scroll at 390px', async ({ page }) => {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(clientWidth).toBe(390);
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
});
