import { legalPages } from './legal.js';
import { verticals } from './services.js';

/** Title and description of the fixed pages (verticals and legal pages carry their own `meta`). */
export const pageMeta = {
  home: {
    title: 'Vishraya Global Ventures | Rooted in Values. Driven by Vision.',
    description:
      'Vishraya Global Ventures: business advisory, real estate, technology, fashion and commercial crop trade under one trusted name.',
  },
  about: {
    title: 'About Us | Vishraya Global Ventures',
    description:
      'A diversified enterprise connecting Indian enterprise, craftsmanship and produce with opportunities across the world.',
  },
  contact: {
    title: 'Contact | Vishraya Global Ventures',
    description:
      'Get in touch with Vishraya Global Ventures for advisory, property, technology, fashion or crop trade enquiries.',
  },
  notFound: {
    title: 'Page not found | Vishraya Global Ventures',
    description: 'The page you are looking for could not be found.',
  },
};

/**
 * Every indexable page with its metadata. Used for sitemap.xml and to pre-write
 * one HTML file per page at build time (see plugins/seo.js).
 */
export const siteRoutes = [
  { path: '/', ...pageMeta.home },
  { path: '/about', ...pageMeta.about },
  ...verticals.map((v) => ({ path: v.path, ...v.meta })),
  { path: '/contact', ...pageMeta.contact },
  ...Object.values(legalPages).map((p) => ({ path: p.path, ...p.meta })),
];
