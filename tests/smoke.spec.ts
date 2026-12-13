import { test, expect, type ConsoleMessage, type Page } from '@playwright/test';

/**
 * Smoke tests — load every page, fail on console errors or hydration mismatches.
 *
 * Hydration errors and uncaught runtime errors don't break the build but DO
 * break the user's experience. These tests catch them before deploy.
 */

const PAGES: Array<{ path: string; expectText: RegExp | string }> = [
  // Hero h1 uses <br /> between the two beats. Playwright's text normalization
  // collapses the <br /> to ZERO whitespace, so the two beats end up concatenated
  // as "homes.Built". The pattern allows any whitespace (including none).
  { path: '/', expectText: /Timeless homes\.\s*Built for the life you're Living\./ },
  { path: '/featured-work', expectText: /Featured Work/ },
  { path: '/featured-work/cascade-build', expectText: /Cascade Build/ },
  { path: '/process', expectText: /Process/ },
  { path: '/about', expectText: /About Skyeline/ },
  { path: '/team', expectText: /Team/ },
  { path: '/contact', expectText: /Contact/ },
  { path: '/journal', expectText: /Journal/ },
];

/**
 * Some Astro hydration warnings are not actionable in foundation state
 * (e.g. third-party scripts not yet wired). Allowlist them here with a
 * concrete reason; never with a wildcard.
 */
function isIgnorableConsoleMessage(msg: ConsoleMessage): boolean {
  const text = msg.text();
  const url = msg.location().url;
  // Stubbed /api/lead returns 404 until the Cloud Function lands (see ContactForm.tsx).
  // Both the React console.warn AND the browser's "Failed to load resource"
  // console.error are filtered. Drop these allowlist entries once /api/lead
  // is wired through Firebase Hosting rewrites.
  if (text.includes('/api/lead')) return true;
  if (url.includes('/api/lead')) return true;
  // Browser autofill warnings (Chromium-only, not actionable).
  if (text.includes('autocomplete attribute')) return true;
  return false;
}

function attachConsoleWatcher(page: Page): { errors: string[] } {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !isIgnorableConsoleMessage(msg)) {
      errors.push(`[console.error] ${msg.text()}`);
    }
  });
  page.on('pageerror', (err) => {
    errors.push(`[pageerror] ${err.message}`);
  });
  return { errors };
}

for (const p of PAGES) {
  test(`loads ${p.path} without runtime errors`, async ({ page }) => {
    const watcher = attachConsoleWatcher(page);
    const response = await page.goto(p.path, { waitUntil: 'networkidle' });
    expect(response?.status(), `${p.path} HTTP status`).toBeLessThan(400);
    await expect(page.locator('body')).toContainText(p.expectText);
    expect(watcher.errors, `console/page errors on ${p.path}`).toEqual([]);
  });
}

test('contact form renders all fields and submits without crashing', async ({ page }) => {
  const watcher = attachConsoleWatcher(page);
  await page.goto('/contact', { waitUntil: 'networkidle' });

  // Every field declared in the prompt.
  await expect(page.locator('#name')).toBeVisible();
  await expect(page.locator('#email')).toBeVisible();
  await expect(page.locator('#phone')).toBeVisible();
  await expect(page.locator('#budget')).toBeVisible();
  await expect(page.locator('#timeline')).toBeVisible();
  await expect(page.locator('#lotStatus')).toBeVisible();
  await expect(page.locator('#message')).toBeVisible();

  await page.fill('#name', 'Test Buyer');
  await page.fill('#email', 'test@example.com');
  await page.fill('#phone', '208-555-0100');
  await page.selectOption('#budget', { index: 1 });
  await page.selectOption('#timeline', { index: 1 });
  await page.selectOption('#lotStatus', { index: 1 });
  await page.fill('#message', 'Smoke test message.');
  await page.click('button[type="submit"]');

  // /api/lead is not wired yet — the form must show an honest error state
  // with phone/email fallback, never a false success.
  await expect(page.getByText("Your message didn't go through.")).toBeVisible({ timeout: 5_000 });
  expect(watcher.errors).toEqual([]);
});

test('mobile menu toggles', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'desktop has inline nav; mobile menu is hidden');
  const watcher = attachConsoleWatcher(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const toggle = page.getByLabel('Open menu');
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(page.getByLabel('Close menu')).toBeVisible();
  // Tapping a nav link in the open panel should navigate.
  await page.locator('#mobile-nav a', { hasText: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact\/?$/);
  expect(watcher.errors).toEqual([]);
});
