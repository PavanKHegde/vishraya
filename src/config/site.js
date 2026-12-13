/**
 * Build-time configuration, read from environment variables (see `.env`).
 * Only variables prefixed with VITE_ reach the browser — never put secrets here.
 */
const env = import.meta.env;

/** Public origin of the site, without a trailing slash. Used for canonical and social URLs. */
export const SITE_URL = (env.VITE_SITE_URL || 'https://vishraya.co.in').replace(/\/+$/, '');

/**
 * Optional form backend (e.g. https://formspree.io/f/xxxx or https://api.web3forms.com/submit).
 * When empty, the enquiry form falls back to opening the visitor's e-mail app.
 */
export const CONTACT_ENDPOINT = env.VITE_CONTACT_ENDPOINT || '';

/** Optional public access key some form services require (Web3Forms). Sent as `access_key`. */
export const CONTACT_ACCESS_KEY = env.VITE_CONTACT_ACCESS_KEY || '';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
