/* ==========================================================================
   News Card Component — Reusable <li><article> card for news lists & Home.
   Supports featured (large LCP layout) and compact mobile row via CSS only.

   Usage example (e.g. Home P1, News P5, Article P6, Search P12):
     import { renderNewsCard } from '../components/news-card.js';
     listEl.append(renderNewsCard(article, { headingLevel: 3, featured: false }));
   priority: true = first card of a page (LCP image): loaded at once, not lazy.
   ========================================================================== */

const DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const CATEGORY_LABELS = {
  city: 'City',
  festivals: 'Festivals',
  culture: 'Culture',
  'travel-tips': 'Travel tips',
  'spa-wellness': 'Spa & wellness',
};

// Format an ISO YYYY-MM-DD date string as "12 November 2026".
function formatArticleDate(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return DATE_FORMATTER.format(parsed);
}

// Build the responsive 3:2 <img> element (LCP-optimised when featured).
function createNewsImage(article, featured, priority) {
  const img = document.createElement('img');
  img.className = 'news-card__img';
  img.src = `${article.image}-960.webp`;
  img.srcset = [
    `${article.image}-240.webp 240w`,
    `${article.image}-480.webp 480w`,
    `${article.image}-720.webp 720w`,
    `${article.image}-960.webp 960w`,
    `${article.image}-1440.webp 1440w`,
  ].join(', ');
  img.sizes = featured
    ? '(min-width: 1280px) 60vw, (min-width: 768px) 50vw, calc(100vw - 2rem)'
    : '(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 8rem';
  img.width = 1440;
  img.height = 960;
  img.alt = article.imageAlt;
  img.decoding = featured || priority ? 'sync' : 'async';

  if (featured || priority) {
    img.setAttribute('fetchpriority', 'high');
  } else {
    img.loading = 'lazy';
  }
  return img;
}

// Build the metadata row with optional featured badge, <time>, and category label.
function createNewsMeta(article, featured) {
  const meta = document.createElement('p');
  meta.className = 'news-card__meta';

  if (featured) {
    const badge = document.createElement('span');
    badge.className = 'news-card__badge';
    badge.textContent = 'Featured';
    meta.append(badge, ' · ');
  }

  const time = document.createElement('time');
  time.setAttribute('datetime', article.date);
  time.textContent = formatArticleDate(article.date);

  const category = document.createElement('span');
  category.className = 'news-card__category';
  category.textContent = CATEGORY_LABELS[article.category] || article.category;

  meta.append(time, ' · ', category);
  return meta;
}

// Build the "Read more" link with a visually hidden article title for screen readers.
function createReadMoreLink(article) {
  const link = document.createElement('a');
  link.className = 'news-card__link';
  link.href = `article.html?id=${encodeURIComponent(article.id)}`;

  const srTitle = document.createElement('span');
  srTitle.className = 'visually-hidden';
  srTitle.textContent = `: ${article.title}`;

  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = ' →';

  link.append('Read more', srTitle, arrow);
  return link;
}

// Render one news article as an <li> containing a semantic <article> card.
export function renderNewsCard(
  article,
  { headingLevel = 2, featured = false, priority = false } = {},
) {
  const level = Math.min(6, Math.max(2, Number(headingLevel) || 2));

  const item = document.createElement('li');
  item.className = 'news-card-item';

  const card = document.createElement('article');
  card.className = featured ? 'news-card news-card--featured' : 'news-card';

  const body = document.createElement('div');
  body.className = 'news-card__body';

  const heading = document.createElement(`h${level}`);
  heading.className = 'news-card__title';
  heading.textContent = article.title;

  const excerpt = document.createElement('p');
  excerpt.className = 'news-card__excerpt';
  excerpt.textContent = article.excerpt;

  body.append(createNewsMeta(article, featured), heading, excerpt, createReadMoreLink(article));
  card.append(createNewsImage(article, featured, priority), body);
  item.append(card);
  return item;
}
