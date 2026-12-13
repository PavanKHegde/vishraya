/**
 * Vite plugin that derives SEO assets from the site's own data, so nothing is duplicated by hand:
 *  - social-preview, canonical and structured-data (JSON-LD) tags injected into index.html
 *  - robots.txt and sitemap.xml, emitted at build time and served in dev
 *  - one pre-written HTML file per page (dist/about.html…) carrying that page's own
 *    title, description and canonical URL, so static hosts such as GitHub Pages answer
 *    200 OK for every page and crawlers or link previews see the right metadata
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { company } from '../src/data/company.js';
import { pageMeta, siteRoutes } from '../src/data/pages.js';

const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function organizationJsonLd(siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/icon-512.png`,
    image: `${siteUrl}/og-image.jpg`,
    description: company.description,
    slogan: company.tagline,
    email: company.email,
    telephone: company.phone.number,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: company.phone.number,
      email: company.email,
      areaServed: 'Worldwide',
      availableLanguage: ['English', 'Hindi', 'Kannada'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: company.hours.opens,
        closes: company.hours.closes,
      },
    },
  };
}

function headTags(siteUrl) {
  const { title, description } = pageMeta.home;
  const meta = (attr, key, content) => ({ tag: 'meta', attrs: { [attr]: key, content }, injectTo: 'head' });
  return [
    { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` }, injectTo: 'head' },
    meta('name', 'robots', 'index, follow'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', company.name),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', `${siteUrl}/`),
    meta('property', 'og:image', `${siteUrl}/og-image.jpg`),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${company.name} — ${company.tagline}`),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', `${siteUrl}/og-image.jpg`),
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      // Escape "<" so the JSON can never close the script element early.
      children: JSON.stringify(organizationJsonLd(siteUrl)).replace(/</g, '\\u003c'),
      injectTo: 'head',
    },
  ];
}

const robotsTxt = (siteUrl) => `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

function sitemapXml(siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = siteRoutes
    .map(({ path }) => {
      const priority = path === '/' ? '1.0' : path === '/privacy' || path === '/terms' ? '0.3' : '0.8';
      return `  <url><loc>${escapeHtml(siteUrl + path)}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** Rewrites the home page's per-page tags in the built index.html for another route. */
function htmlForRoute(html, siteUrl, { path, title, description }) {
  const url = siteUrl + path;
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const setMeta = (out, attr, key, value) =>
    out.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${value}$2`);

  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`);
  out = out.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${escapeHtml(url)}$2`);
  out = setMeta(out, 'name', 'description', d);
  out = setMeta(out, 'property', 'og:title', t);
  out = setMeta(out, 'property', 'og:description', d);
  out = setMeta(out, 'property', 'og:url', escapeHtml(url));
  out = setMeta(out, 'name', 'twitter:title', t);
  out = setMeta(out, 'name', 'twitter:description', d);
  return out;
}

export default function seoPlugin({ siteUrl }) {
  let outDir = 'dist';
  const origin = siteUrl.replace(/\/+$/, '');
  const files = {
    'robots.txt': { type: 'text/plain', body: () => robotsTxt(origin) },
    'sitemap.xml': { type: 'application/xml', body: () => sitemapXml(origin) },
  };

  return {
    name: 'vishraya-seo',
    transformIndexHtml: () => headTags(origin),
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[req.url?.slice(1)];
        if (!file) return next();
        res.setHeader('Content-Type', `${file.type}; charset=utf-8`);
        res.end(file.body());
      });
    },
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    generateBundle() {
      for (const [fileName, file] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source: file.body() });
      }
    },
    writeBundle() {
      const indexHtml = readFileSync(join(outDir, 'index.html'), 'utf8');
      for (const route of siteRoutes) {
        if (route.path === '/') continue;
        // /about -> about.html: GitHub Pages, Netlify and `vite preview` serve it for /about
        // without a redirect (a folder with index.html would redirect to /about/).
        const file = join(outDir, `${route.path.slice(1)}.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, htmlForRoute(indexHtml, origin, route));
      }
    },
  };
}
