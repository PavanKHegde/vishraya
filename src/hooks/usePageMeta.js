import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl } from '../config/site';

/** Finds (or creates) a <meta> / <link> in <head> and sets one attribute on it. */
function setHead(tag, selectorAttr, selectorValue, valueAttr, value) {
  let el = document.head.querySelector(`${tag}[${selectorAttr}="${selectorValue}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(selectorAttr, selectorValue);
    document.head.appendChild(el);
  }
  el.setAttribute(valueAttr, value);
}

/**
 * Sets the document title, description, canonical URL and social-preview tags
 * for the current page. Pass `{ noindex: true }` for pages search engines should skip.
 */
export default function usePageMeta(title, description, { noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = absoluteUrl(pathname);
    document.title = title;
    setHead('link', 'rel', 'canonical', 'href', url);
    setHead('meta', 'property', 'og:title', 'content', title);
    setHead('meta', 'property', 'og:url', 'content', url);
    setHead('meta', 'name', 'twitter:title', 'content', title);
    setHead('meta', 'name', 'robots', 'content', noindex ? 'noindex, follow' : 'index, follow');
    if (description) {
      setHead('meta', 'name', 'description', 'content', description);
      setHead('meta', 'property', 'og:description', 'content', description);
      setHead('meta', 'name', 'twitter:description', 'content', description);
    }
  }, [title, description, noindex, pathname]);
}
