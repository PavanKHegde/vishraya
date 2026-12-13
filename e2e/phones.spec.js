import { devices, expect, test } from '@playwright/test';

/**
 * Smartphone compatibility check: the key mobile journeys on a spread of real
 * device profiles, from the smallest (320px wide) to large phones, a foldable
 * and landscape. iPhones run in WebKit (Safari's engine — every iOS browser uses it),
 * Android phones in Chromium. Run by the `phones-ios` and `phones-android` projects.
 */
const phones = {
  webkit: ['iPhone SE', 'iPhone SE (3rd gen)', 'iPhone 13 Mini', 'iPhone 15', 'iPhone 16 Pro Max', 'iPhone 15 landscape'],
  chromium: ['Galaxy S9+', 'Galaxy S24', 'Pixel 7', 'Pixel 9 Pro XL', 'Galaxy Z Fold 6', 'Pixel 7 landscape'],
};

const pagesToCheck = ['/', '/about', '/technology', '/contact', '/privacy'];

/** Opens a page with the device's screen size, pixel density, touch and user agent. */
async function openOn(browser, deviceName, path) {
  // eslint-disable-next-line no-unused-vars
  const { defaultBrowserType, ...profile } = devices[deviceName];
  const context = await browser.newContext({ ...profile, baseURL: test.info().project.use.baseURL });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
  await page.goto(path);
  await expect(page.locator('h1')).toBeVisible();
  return { page, context, errors };
}

test.describe('smartphones', () => {
  test.beforeEach(({ browserName }) => {
    test.skip(!phones[browserName], `no phone profiles for ${browserName}`);
  });

  for (const deviceName of [...phones.webkit, ...phones.chromium]) {
    test.describe(deviceName, () => {
      test.beforeEach(({ browserName }) => {
        test.skip(!phones[browserName]?.includes(deviceName), 'runs in its own browser engine');
      });

      test('pages fit the screen without sideways scrolling', async ({ browser }) => {
        for (const path of pagesToCheck) {
          const { page, context, errors } = await openOn(browser, deviceName, path);
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          expect(overflow, `${path} is wider than the screen`).toBeLessThanOrEqual(0);
          expect(errors, `${path} errors`).toEqual([]);
          await context.close();
        }
      });

      test('hamburger menu opens full-screen, scrolls, navigates and closes', async ({ browser }) => {
        const { page, context } = await openOn(browser, deviceName, '/technology');
        await page.evaluate(() => window.scrollTo(0, 800)); // open it from mid-page, not just the top

        const burger = page.getByRole('button', { name: 'Open menu' });
        await expect(burger).toBeVisible();
        const target = await burger.boundingBox();
        expect(target.width, 'menu button is big enough to tap').toBeGreaterThanOrEqual(44);
        expect(target.height, 'menu button is big enough to tap').toBeGreaterThanOrEqual(44);
        await burger.tap();

        const menu = page.getByRole('dialog', { name: 'Site menu' });
        await expect(menu).toBeVisible();
        const viewport = page.viewportSize();
        const box = await menu.boundingBox();
        expect(box.y).toBeLessThanOrEqual(0);
        expect(box.height, 'menu covers the screen height').toBeGreaterThanOrEqual(viewport.height - 1);
        expect(box.width, 'menu covers the screen width').toBeGreaterThanOrEqual(viewport.width - 1);

        // Every item can be reached, even on short landscape screens where the menu scrolls.
        for (const label of ['Home', 'About', 'Consulting', 'Real Estate', 'Technology', 'Fashion', 'Agri Trade', 'Contact']) {
          const link = menu.getByRole('link', { name: label, exact: true });
          await link.scrollIntoViewIfNeeded();
          await expect(link).toBeInViewport();
        }
        await menu.getByRole('link', { name: 'Enquire now' }).scrollIntoViewIfNeeded();
        await expect(menu.getByRole('link', { name: 'Enquire now' })).toBeInViewport();

        // Close button works, then a menu link navigates and closes the menu.
        await page.getByRole('button', { name: 'Close menu' }).tap();
        await expect(menu).toBeHidden();
        await burger.tap();
        await menu.getByRole('link', { name: 'About', exact: true }).tap();
        await expect(page).toHaveURL(/\/about$/);
        await expect(menu).toBeHidden();
        await expect(page.locator('h1')).toContainText('A legacy of trust');

        // The page scrolls normally again after the menu closes.
        await page.evaluate(() => window.scrollTo(0, 600));
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
        await context.close();
      });

      test('contact details and enquiry form are usable', async ({ browser }) => {
        const { page, context } = await openOn(browser, deviceName, '/contact#enquiry');
        const form = page.locator('#enquiry');
        await form.getByRole('button', { name: /Submit enquiry/ }).tap();
        await expect(form.getByText('Please enter your name.')).toBeVisible();
        await expect(form.getByLabel('Full name')).toBeFocused();

        await form.getByLabel('Full name').fill('Asha Rao');
        await form.getByLabel('Email').fill('asha@example.com');
        await form.getByText('Real Estate').tap();
        await expect(form.getByRole('radio', { name: 'Real Estate' })).toBeChecked();

        // Form inputs use 16px text, so iOS doesn't zoom in when they are tapped.
        const fontSize = await form.getByLabel('Full name').evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
        expect(fontSize).toBeGreaterThanOrEqual(16);

        const main = page.locator('main');
        await expect(main.getByRole('link', { name: '+91-8197511676' })).toHaveAttribute('href', 'tel:+918197511676');
        await expect(main.getByRole('link', { name: /Chat on WhatsApp/ })).toHaveAttribute('href', 'https://wa.me/918197511676');
        await context.close();
      });
    });
  }
});
