/* ==========================================================================
   Sight Card Component — Reusable card <li><article> for any sight list/grid.

   Usage example (e.g. Home P1, Sights P2, Search P12):
     import { renderSightCard } from '../components/sight-card.js';
     listEl.append(renderSightCard(sight, { headingLevel: 3 }));
   priority: true = first card of a page (LCP image): loaded at once, not lazy.
   ========================================================================== */

// Build the responsive 3:2 <img> element using the sight's base image path.
function createSightImage(sight, priority) {
  const img = document.createElement('img');
  img.className = 'sight-card__img';
  img.src = `${sight.image}-960.webp`;
  img.srcset = [
    `${sight.image}-480.webp 480w`,
    `${sight.image}-720.webp 720w`,
    `${sight.image}-960.webp 960w`,
    `${sight.image}-1440.webp 1440w`,
  ].join(', ');
  img.sizes = '(min-width: 1280px) 25vw, (min-width: 768px) 50vw, calc(100vw - 2rem)';
  img.width = 1440;
  img.height = 960;
  img.alt = sight.imageAlt;
  if (priority) img.setAttribute('fetchpriority', 'high');
  else img.loading = 'lazy';
  img.decoding = priority ? 'sync' : 'async';
  return img;
}

// Build the "Learn more" link with a visually hidden sight name for screen readers.
function createDetailLink(sight) {
  const link = document.createElement('a');
  link.className = 'sight-card__link';
  link.href = `sight.html?id=${encodeURIComponent(sight.id)}`;

  const srContext = document.createElement('span');
  srContext.className = 'visually-hidden';
  srContext.textContent = ` about ${sight.name}`;

  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = ' →';

  link.append('Learn more', srContext, arrow);
  return link;
}

// Render one sight item as an <li> containing a semantic <article> card.
export function renderSightCard(sight, { headingLevel = 2, priority = false } = {}) {
  const level = Math.min(6, Math.max(2, Number(headingLevel) || 2));

  const item = document.createElement('li');
  item.className = 'sight-card-item';

  const article = document.createElement('article');
  article.className = 'sight-card';

  const body = document.createElement('div');
  body.className = 'sight-card__body';

  const heading = document.createElement(`h${level}`);
  heading.className = 'sight-card__title';
  heading.textContent = sight.name;

  const text = document.createElement('p');
  text.className = 'sight-card__text';
  text.textContent = sight.shortText;

  body.append(heading, text, createDetailLink(sight));
  article.append(createSightImage(sight, priority), body);
  item.append(article);
  return item;
}
