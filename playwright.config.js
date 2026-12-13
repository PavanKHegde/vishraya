import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
// Uses the locally installed Google Chrome by default (no browser download needed).
// In CI, set PW_CHANNEL="" after `npx playwright install chromium` to use bundled Chromium.
const channel = process.env.PW_CHANNEL ?? 'chrome';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    // Full suite: one desktop and one phone.
    {
      name: 'desktop',
      testMatch: 'site.spec.js',
      use: { ...devices['Desktop Chrome'], channel: channel || undefined, viewport: { width: 1440, height: 900 } },
    },
    { name: 'mobile', testMatch: 'site.spec.js', use: { ...devices['Pixel 7'], channel: channel || undefined } },
    // Smartphone compatibility (e2e/phones.spec.js): iPhones in WebKit — Safari's engine,
    // used by every iOS browser (needs `npx playwright install webkit`) — and Android phones in Chromium.
    { name: 'phones-ios', testMatch: 'phones.spec.js', use: { browserName: 'webkit' } },
    { name: 'phones-android', testMatch: 'phones.spec.js', use: { browserName: 'chromium', channel: channel || undefined } },
  ],
  // Tests run against the real production build, exactly as visitors get it.
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
