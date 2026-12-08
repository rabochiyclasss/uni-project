import { loadInto } from '../ui-states.js';
import { renderNewsCard } from '../components/news-card.js';

const SITE_NAME = 'Karlovy Vary';
const SITE_URL = 'https://karlovyvary-guide.example/';

const CATEGORY_LABELS = {
  city: 'City',
  festivals: 'Festivals',
  culture: 'Culture',
  'travel-tips': 'Travel tips',
  'spa-wellness': 'Spa & wellness',
};

const DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function formatDate(date) {
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? date : DATE_FORMATTER.format(parsed);
}

function setPageMeta(article) {
  const title = `${article.title} — ${SITE_NAME}`;
  const url = `${SITE_URL}article.html?id=${encodeURIComponent(article.id)}`;

  document.title = title;

  const values = [
    ['meta[name="description"]', 'content', article.excerpt],
    ['link[rel="canonical"]', 'href', url],
    ['meta[property="og:title"]', 'content', title],
    ['meta[property="og:description"]', 'content', article.excerpt],
    ['meta[property="og:url"]', 'content', url],
    ['meta[property="og:image"]', 'content', `${SITE_URL}${article.image}-1440.webp`],
  ];

  values.forEach(([selector, attribute, value]) => {
    const node = document.head.querySelector(selector);
    if (node) node.setAttribute(attribute, value);
  });
}

function createHeroImage(article) {
  const img = el('img', 'article-detail__img');
  img.src = `${article.image}-960.webp`;
  img.srcset = [480, 960, 1440]
    .map((width) => `${article.image}-${width}.webp ${width}w`)
    .join(', ');
  img.sizes = '(min-width: 1280px) 1136px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 2rem)';
  img.width = 1440;
  img.height = 960;
  img.alt = article.imageAlt;
  img.setAttribute('fetchpriority', 'high');
  return img;
}

function renderRelated(container, article, allArticles) {
  const related = allArticles
    .filter((item) => item.category === article.category && item.id !== article.id)
    .slice(0, 3);

  if (related.length === 0) return;

  const section = el('section', 'article-related');
  section.setAttribute('aria-labelledby', 'article-related-title');
  section.append(el('h2', '', 'Related articles'));
  section.querySelector('h2').id = 'article-related-title';

  const list = el('ul', 'article-related__list');
  related.forEach((item) => list.append(renderNewsCard(item)));
  section.append(list);
  container.append(section);
}

function renderArticle(container, article, allArticles) {
  setPageMeta(article);

  document.getElementById('article-title').textContent = article.title;
  document.getElementById('article-crumb').textContent = article.title;

  const category = CATEGORY_LABELS[article.category] || article.category;
  const meta = document.getElementById('article-meta');
  const time = el('time', '', formatDate(article.date));
  time.dateTime = article.date;
  meta.replaceChildren(time, ' · ', category);


  const card = el('article', 'article-detail__card');
  const content = el('div', 'article-detail__body');

  article.body.forEach((paragraph) => {
    content.append(el('p', '', paragraph));
  });

  card.append(createHeroImage(article), content);
  container.append(card);

  renderRelated(container, article, allArticles);
}

function renderNotFound(container) {
  document.title = `Article not found — ${SITE_NAME}`;
  document.getElementById('article-title').textContent = 'Article not found';
  document.getElementById('article-crumb').textContent = 'Article not found';

  const robots = el('meta');
  robots.name = 'robots';
  robots.content = 'noindex';
  document.head.append(robots);

  const message = el('p', '', 'We could not find this article. It may have been moved or the link is incorrect.');
  const backLink = el('a', '', 'Back to News');
  backLink.href = 'news.html';

  const box = el('div', 'state article-detail__not-found');
  box.append(message, backLink);
  container.replaceChildren(box);
}

function initArticlePage() {
  const container = document.getElementById('article-content');
  if (!container) return;

  const id = (new URLSearchParams(window.location.search).get('id') || '').trim();

  loadInto(container, 'news', (items) => {
    const article = items.find((item) => item.id === id);

    if (article) {
      renderArticle(container, article, items);
    } else {
      renderNotFound(container);
    }
  }, {
    emptyMessage: 'No articles to show',
    loadingText: 'Loading article…',
  });
}

initArticlePage();
