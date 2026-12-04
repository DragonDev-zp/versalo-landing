import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'http://localhost:4173/';

export default defineConfig({
  testDir: 'tests',
  reporter: 'list',
  use: {
    baseURL,
    ...devices['Desktop Chrome'],
    viewport: { width: 390, height: 844 },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'npx serve site -l 4173', url: baseURL, reuseExistingServer: true },
});
