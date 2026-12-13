# Vishraya

Website for **Vishraya Global Ventures LLP**: a React + Vite single-page application.

## Run locally

Requires Node.js 20.19+ (tested on Node 22).

```bash
cd ~/Downloads/vishraya
npm install        # first time only
npm run dev        # http://localhost:5173
```

## Commands

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm run dev`     | Development server with hot reload at http://localhost:5173          |
| `npm run build`   | Production build into `dist/`                                        |
| `npm run preview` | Serves the production build at http://localhost:4173                 |
| `npm run lint`    | ESLint check                                                         |
| `npm test`        | End-to-end tests (Playwright) on the production build, desktop + phone |
| `npm run check`   | Lint, build and test: run this before every deploy                  |

Tests use the Google Chrome installed on your machine. To use Playwright's own Chromium instead
(as CI does): `npx playwright install chromium`, then `PW_CHANNEL= npm test`.

## Where to edit content

| What                                              | File                       |
| ------------------------------------------------- | -------------------------- |
| E-mail, phone, address, business hours            | `src/data/company.js`      |
| The five business verticals (cards, pages, footer, form options, contact desks) | `src/data/services.js` |
| Menu and footer links                             | `src/data/navigation.js`   |
| Privacy Policy and Terms of Use text              | `src/data/legal.js`        |
| Home, About, Contact and 404 page copy            | `src/pages/`               |

Adding a sixth vertical only needs a new entry in `src/data/services.js`. Its page, route,
menu item, footer link, sitemap entry and form option are all generated from it.

## Configuration (`.env`)

| Variable                  | Purpose                                                                  |
| ------------------------- | ------------------------------------------------------------------------ |
| `VITE_SITE_URL`           | Live site address (default `https://vishraya.co.in`). Used for canonical URLs, sitemap and social previews. |
| `VITE_CONTACT_ENDPOINT`   | Optional form backend. Empty = the form opens the visitor's e-mail app. |
| `VITE_CONTACT_ACCESS_KEY` | Public access key, only for services that need one (Web3Forms).          |

Put local overrides in `.env.local` (not committed), or set the variables in your host's dashboard.
They are read at **build** time, so rebuild after changing them.

### Making the enquiry form deliver straight to your inbox (recommended)

By default the form opens the visitor's e-mail app with the enquiry pre-filled. That doesn't work
for visitors who have no e-mail app set up. To receive enquiries directly instead:

1. Create a free form at [Formspree](https://formspree.io) (or [Web3Forms](https://web3forms.com)) that delivers to info@vishraya.co.in.
2. Set `VITE_CONTACT_ENDPOINT=https://formspree.io/f/<your-form-id>` (Web3Forms: `https://api.web3forms.com/submit` plus `VITE_CONTACT_ACCESS_KEY`).
3. Rebuild and deploy.

The form then shows "sending", "sent" and error states. If the service is unreachable it offers the
e-mail fallback. A hidden honeypot field filters out most spam bots.

## Project structure

```
src/
  config/       build-time settings read from .env
  data/         all site content (single source of truth)
  services/     enquiry validation and submission
  hooks/        page metadata (title, canonical, social tags), scroll state
  layouts/      MainLayout: top bar, navbar, error boundary, footer
  pages/        one file per page type, lazy-loaded (VerticalPage and LegalPage are data-driven templates)
  sections/     page sections composed by pages
  components/
    common/     site chrome and primitives (Navbar, Footer, Button, ErrorBoundary…)
    ui/         reusable content blocks (cards, lists, form…)
  styles/       design tokens and global styles
plugins/seo.js  generates social/structured-data tags, robots.txt and sitemap.xml from src/data
e2e/            Playwright end-to-end tests
public/         static files copied as-is (icons, social image, hosting configs)
legacy/         the original static HTML site, for reference only (not part of the build)
```

## Deployment

Run `npm run check`, then upload/deploy the `dist/` folder. Configs for common hosts are included:

| Host                         | Config used                                  |
| ---------------------------- | -------------------------------------------- |
| Netlify / Cloudflare Pages   | `public/_redirects`, `public/_headers`       |
| Vercel                       | `vercel.json`                                |
| Apache / cPanel (Hostinger, GoDaddy…) | `public/.htaccess`: upload the *contents* of `dist/` to `public_html` |

Each one serves `index.html` for every route (so refreshing `/about` works), sets security headers
(including a Content-Security-Policy), and caches fingerprinted assets for a year. If you add a
third-party service (analytics, chat widget, a different form provider), allow its domain in the
Content-Security-Policy in all three configs.

After going live, submit `https://vishraya.co.in/sitemap.xml` in
[Google Search Console](https://search.google.com/search-console).
