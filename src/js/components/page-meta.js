/* ==========================================================================
   Page Meta Component — Head tags of the detail pages and JSON-LD (P14).

   Usage example (Sight detail P3, Article P6, Event detail P8):
     import { setPageMeta, markNotFound, addJsonLd } from '../components/page-meta.js';
     setPageMeta({ name, description, path: 'sight.html?id=x', image: 'assets/img/x' });
     addJsonLd(sightJsonLd(sight));
   ========================================================================== */

import { SITE } from '../config.js';

// Set an attribute of a <meta>/<link> in the head found by selector, if it exists.
function setHeadValue(selector, attribute, value) {
  const node = document.head.querySelector(selector);
  if (node) node.setAttribute(attribute, value);
}

// Write a unique title, meta description, canonical and Open Graph tags for one item (DoD A23).
export function setPageMeta({ name, description, path, image }) {
  const title = `${name} — ${SITE.name}`;
  const url = `${SITE.url}${path}`;

  document.title = title;
  setHeadValue('meta[name="description"]', 'content', description);
  setHeadValue('link[rel="canonical"]', 'href', url);
  setHeadValue('meta[property="og:title"]', 'content', title);
  setHeadValue('meta[property="og:description"]', 'content', description);
  setHeadValue('meta[property="og:url"]', 'content', url);
  setHeadValue('meta[property="og:image"]', 'content', `${SITE.url}${image}-1440.webp`);
}

// Set the title of a "not found" page and keep it out of search engines.
export function markNotFound(title) {
  document.title = `${title} — ${SITE.name}`;
  const robots = document.createElement('meta');
  robots.name = 'robots';
  robots.content = 'noindex';
  document.head.append(robots);
}

// Add structured data (schema.org) to the head as <script type="application/ld+json">.
export function addJsonLd(data) {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', ...data });
  document.head.append(script);
}
