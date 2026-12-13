import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', title: /^Vishraya Global Ventures \| Rooted in Values/, h1: /One house\./ },
  { path: '/about', title: /^About Us \|/, h1: /A legacy of trust/ },
  { path: '/consulting', title: /^Business, Finance & Consulting \|/, h1: /Business, Finance/ },
  { path: '/real-estate', title: /^Real Estate \|/, h1: /Real Estate/ },
  { path: '/technology', title: /^Software & Technology \|/, h1: /Software &/ },
  { path: '/fashion', title: /^Fashion & Apparel \|/, h1: /Fashion &/ },
  { path: '/agri-trade', title: /^Commercial Crop Trade \|/, h1: /Commercial/ },
  { path: '/contact', title: /^Contact \|/, h1: /Let’s start a/ },
  { path: '/privacy', title: /^Privacy Policy \|/, h1: /Privacy Policy/ },
  { path: '/terms', title: /^Terms of Use \|/, h1: /Terms of Use/ },
];

const isMobile = (testInfo) => testInfo.project.name !== 'desktop';

/** Collects console errors and failed requests; call `.check()` at the end of a test. */
function watchForErrors(page) {
  const problems = [];
  page.on('console', (msg) => msg.type() === 'error' && problems.push(`console: ${msg.text()}`));
  page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`));
  page.on('response', (res) => res.status() >= 400 && problems.push(`HTTP ${res.status()} ${res.url()}`));
  return { check: () => expect(problems, problems.join('\n')).toEqual([]) };
}

test.describe('every page', () => {
  for (const { path, title, h1 } of pages) {
    test(`${path} renders cleanly`, async ({ page }) => {
      const errors = watchForErrors(page);
      await page.goto(path);

      await expect(page).toHaveTitle(title);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toContainText(h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://vishraya.co.in${path}`);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);

      // Nothing wider than the screen (the classic mobile layout bug).
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);

      // Every image has alt text (empty is fine for decorative images).
      expect(await page.locator('img:not([alt])').count()).toBe(0);

      // Contact details are on every page, in the footer.
      const footer = page.locator('footer');
      await expect(footer.getByRole('link', { name: '+91-8197511676' })).toHaveAttribute('href', 'tel:+918197511676');
      await expect(footer.getByRole('link', { name: 'info@vishraya.co.in' })).toHaveAttribute('href', 'mailto:info@vishraya.co.in');
      await expect(footer).toContainText('Bangalore - 560038');
      await expect(footer).toContainText(`© ${new Date().getFullYear()} Vishraya Global Ventures LLP`);

      errors.check();
    });
  }
});

test.describe('navigation', () => {
  test('desktop menu moves between pages', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo), 'desktop only');
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await nav.getByRole('link', { name: 'Technology' }).click();
    await expect(page).toHaveURL(/\/technology$/);
    await expect(page.locator('h1')).toContainText('Software &');
    await expect(nav.getByRole('link', { name: 'Technology' })).toHaveAttribute('aria-current', 'page');
  });

  test('mobile menu opens, traps focus, closes with Escape and navigates', async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo), 'mobile only');
    await page.goto('/');
    const burger = page.getByRole('button', { name: 'Open menu' });
    await burger.click();

    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused();

    // The overlay must fill the screen (regression: the header's backdrop-filter once
    // trapped it inside the 72px navbar) and every link must actually be on screen.
    const viewport = page.viewportSize();
    const box = await dialog.boundingBox();
    expect(box.height).toBeGreaterThanOrEqual(viewport.height - 1);
    expect(box.width).toBeGreaterThanOrEqual(viewport.width - 1);
    await expect(dialog.getByRole('link', { name: 'Contact', exact: true })).toBeInViewport();

    // Shift+Tab from the first element wraps to the last one inside the dialog.
    await page.keyboard.press('Shift+Tab');
    expect(await page.evaluate(() => !!document.activeElement.closest('[role="dialog"]'))).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(burger).toBeFocused();

    await burger.click();
    await dialog.getByRole('link', { name: 'Agri Trade' }).click();
    await expect(page).toHaveURL(/\/agri-trade$/);
    await expect(dialog).toBeHidden();
  });

  test('vertical cards on the home page link to each vertical', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Real Estate.*Explore/s }).click();
    await expect(page).toHaveURL(/\/real-estate$/);
  });

  test('deep links scroll to their section', async ({ page }) => {
    await page.goto('/about#values');
    await expect(page.getByRole('heading', { name: 'What We Stand For' })).toBeInViewport();
  });

  test('"View services" jumps to the services list', async ({ page }) => {
    await page.goto('/fashion');
    await page.getByRole('link', { name: 'View services' }).click();
    await expect(page.getByRole('heading', { name: 'Collections & Services' })).toBeInViewport();
  });

  test('new pages start at the top', async ({ page }) => {
    await page.goto('/consulting');
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.locator('footer').getByRole('link', { name: 'Privacy Policy' }).click();
    await expect(page).toHaveURL(/\/privacy$/);
    await expect(page.locator('h1')).toBeInViewport();
  });

  test('old .html links redirect to the new pages', async ({ page }) => {
    await page.goto('/real-estate.html');
    await expect(page).toHaveURL(/\/real-estate$/);
    await page.goto('/index.html');
    await expect(page).toHaveURL(/\/$/);
  });

  test('unknown URLs show a friendly 404 that search engines skip', async ({ page }) => {
    await page.goto('/does-not-exist');
    await expect(page.locator('h1')).toHaveText('Page not found');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await page.getByRole('link', { name: 'Back to home' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('back-to-top button appears after scrolling and works', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('h1')).toBeVisible();
    // Scroll like a visitor would (mobile Safari has no mouse wheel to simulate).
    await page.evaluate(() => window.scrollBy(0, 2500));
    const button = page.getByRole('button', { name: 'Back to top' });
    await expect(button).toBeVisible();
    await button.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(10);
  });
});

test.describe('contact page', () => {
  test('shows address, phone, WhatsApp, map and e-mail', async ({ page }) => {
    await page.goto('/contact');
    const main = page.locator('main');
    await expect(main.locator('address')).toContainText('28/A, Smart Avenu, 80 ft rd, Micheal Palya');
    await expect(main.getByRole('link', { name: '+91-8197511676' })).toHaveAttribute('href', 'tel:+918197511676');
    await expect(main.getByRole('link', { name: /Chat on WhatsApp/ })).toHaveAttribute('href', 'https://wa.me/918197511676');
    await expect(main.getByRole('link', { name: /View on Google Maps/ })).toHaveAttribute('href', /google\.com\/maps.*560038/);
    await expect(main.getByRole('link', { name: 'info@vishraya.co.in' }).first()).toHaveAttribute('href', /^mailto:info@vishraya\.co\.in/);
  });

  test('form explains what is missing instead of submitting', async ({ page }) => {
    await page.goto('/contact#enquiry');
    const form = page.locator('#enquiry');
    await form.getByRole('button', { name: /Submit enquiry/ }).click();

    await expect(form.getByText('Please enter your name.')).toBeVisible();
    await expect(form.getByText('Please enter your e-mail address.')).toBeVisible();
    await expect(form.getByText(/tell us a little about your requirement/)).toBeVisible();
    await expect(form.getByLabel('Full name')).toBeFocused();
    await expect(form.getByLabel('Full name')).toHaveAttribute('aria-invalid', 'true');

    await form.getByLabel('Full name').fill('Asha Rao');
    await expect(form.getByText('Please enter your name.')).toBeHidden();

    await form.getByLabel('Email').fill('asha@');
    await form.getByLabel('Phone').fill('abc');
    await form.getByRole('button', { name: /Submit enquiry/ }).click();
    await expect(form.getByText(/valid e-mail address/)).toBeVisible();
    await expect(form.getByText(/valid phone number/)).toBeVisible();
  });

  test('a valid enquiry opens the e-mail app with everything pre-filled', async ({ page }) => {
    await page.goto('/contact#enquiry');
    // Record the mailto: link instead of letting the browser hand it to an e-mail app.
    await page.evaluate(() => {
      window.__mailto = null;
      document.addEventListener('click', (event) => {
        const link = event.target.closest?.('a[href^="mailto:"][hidden]');
        if (link) {
          event.preventDefault();
          window.__mailto = link.href;
        }
      }, true);
    });

    const form = page.locator('#enquiry');
    await form.getByLabel('Full name').fill('Asha Rao');
    await form.getByLabel('Phone').fill('+91 98765 43210');
    await form.getByLabel('Email').fill('asha@example.com');
    await form.getByLabel('Country / City').fill('Mysuru');
    await form.getByText('Crop Trade').click();
    await form.getByLabel(/^Message/).fill('Looking for 2 tonnes of black pepper, export grade.');
    await form.getByRole('button', { name: /Submit enquiry/ }).click();

    await expect(form.getByText(/Your e-mail app should now open/)).toBeVisible();
    const mailto = await page.evaluate(() => window.__mailto);
    expect(mailto).toMatch(/^mailto:info@vishraya\.co\.in\?subject=Website%20enquiry%3A%20Crop%20Trade&body=/);
    const body = decodeURIComponent(mailto.split('body=')[1]);
    expect(body).toContain('Name: Asha Rao');
    expect(body).toContain('Phone: +91 98765 43210');
    expect(body).toContain('Location: Mysuru');
    expect(body).toContain('black pepper');
  });
});

test.describe('search engines and sharing', () => {
  test('robots.txt and sitemap.xml list the site', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Sitemap: https://vishraya.co.in/sitemap.xml');

    const sitemap = await (await request.get('/sitemap.xml')).text();
    for (const { path } of pages) expect(sitemap).toContain(`<loc>https://vishraya.co.in${path}</loc>`);
  });

  test('every page is served as its own HTML file with the right metadata', async ({ request }) => {
    // What crawlers and link previews (Google, WhatsApp, LinkedIn) see before any JavaScript runs.
    for (const { path, title } of pages) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      const html = await res.text();
      const pageTitle = html.match(/<title>([^<]*)<\/title>/)[1].replace(/&amp;/g, '&');
      expect(pageTitle, path).toMatch(title);
      expect(html, path).toContain(`<link rel="canonical" href="https://vishraya.co.in${path}">`);
      expect(html, path).toContain(`<meta property="og:url" content="https://vishraya.co.in${path}">`);
      expect(html.match(/<meta property="og:title" content="([^"]*)"/)[1].replace(/&amp;/g, '&'), path).toBe(pageTitle);
    }
  });

  test('home page has social previews and organisation data', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://vishraya.co.in/og-image.jpg');
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    const jsonLd = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(jsonLd).toMatchObject({ '@type': 'Organization', telephone: '+918197511676', email: 'info@vishraya.co.in' });
    expect(jsonLd.address.postalCode).toBe('560038');

    for (const asset of ['/og-image.jpg', '/icon-512.png', '/site.webmanifest']) {
      expect((await page.request.get(asset)).ok(), asset).toBe(true);
    }
  });
});
