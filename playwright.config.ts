import { defineConfig, devices } from '@playwright/test';

/**
 * Smoke-test config for the Skyeline marketing site.
 *
 * Tests boot the production build via `npm run preview` (so we exercise the
 * same artifacts Firebase Hosting will serve) and load every page in a
 * headless Chromium, checking for console errors and React hydration
 * mismatches.
 *
 * Per Tyler's standing rule: tsc + vite build pass even when the runtime
 * throws (e.g. a hydration error in a React island). This config is the
 * pre-deploy backstop.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'line',
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // Mobile = Chromium with a phone viewport. Lighthouse mobile scoring also
      // uses Chromium mobile emulation, so this is the right target for our
      // 95+ Lighthouse goal. Real Safari/WebKit checks happen manually before
      // a major release.
      name: 'mobile',
      use: { ...devices['Pixel 7'] },
    },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4321',
    url: 'http://127.0.0.1:4321',
    timeout: 60_000,
    reuseExistingServer: !process.env.CI,
  },
});
