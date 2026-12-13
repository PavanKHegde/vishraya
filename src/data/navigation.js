import { legalPages } from './legal.js';
import { verticals } from './services.js';

/** Primary navigation — used by the desktop navbar and the mobile menu. */
export const mainNav = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  ...verticals.map((v) => ({ label: v.labels.nav, path: v.path })),
  { label: 'Contact', path: '/contact' },
];

/** Footer link columns. */
export const footerNav = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Our Values', path: '/about#values' },
      { label: 'Contact', path: '/contact' },
      { label: 'Send an Enquiry', path: '/contact#enquiry' },
    ],
  },
  {
    title: 'Services',
    links: verticals.map((v) => ({ label: v.labels.short, path: v.path })),
  },
];

/** Legal links shown in the footer's bottom bar. */
export const legalNav = Object.values(legalPages).map(({ title, path }) => ({ label: title, path }));

/** Every indexable page, used to build sitemap.xml. */
export const sitemapPaths = [...mainNav.map((n) => n.path), ...legalNav.map((n) => n.path)];

/** Old static-site URLs (e.g. /about.html) redirected to their new routes. */
export const legacyRedirects = [
  { from: '/index.html', to: '/' },
  ...mainNav.filter((n) => n.path !== '/').map((n) => ({ from: `${n.path}.html`, to: n.path })),
];
