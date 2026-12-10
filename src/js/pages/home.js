import { loadInto, showEmpty } from '../ui-states.js';
import { renderSightCard } from '../components/sight-card.js';
import { renderNewsCard } from '../components/news-card.js';
import { renderEventItem } from '../components/event-item.js';

const TIP_DATE_FMT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

// Format an ISO YYYY-MM-DD date string as "12 November 2026".
function formatTipDate(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? isoDate : TIP_DATE_FMT.format(parsed);
}

// Render up to 8 sight cards using the shared sight-card component.
function renderHomeSights(items, container) {
  const list = document.createElement('ul');
  list.className = 'home-sights-grid';
  items.slice(0, 8).forEach((sight) => {
    list.append(renderSightCard(sight, { headingLevel: 3 }));
  });
  container.replaceChildren(list);
}

// Render the 3 newest news articles using the shared news-card component.
function renderHomeNews(items, container) {
  const newest = [...items]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const list = document.createElement('ul');
  list.className = 'home-news-grid';
  newest.forEach((article) => {
    list.append(renderNewsCard(article, { headingLevel: 3 }));
  });
  container.replaceChildren(list);
}

// Render the next 4 upcoming events (sorted by start) using event-item.
function renderHomeEvents(items, container) {
  const now = new Date();
  const upcoming = items
    .filter((ev) => new Date(ev.end || ev.start) >= now)
    .sort((a, b) => new Date(a.start) - new Date(b.start))
    .slice(0, 4);

  if (upcoming.length === 0) {
    showEmpty(container, 'No upcoming events');
    return;
  }

  const list = document.createElement('ul');
  list.className = 'home-events-list';
  upcoming.forEach((ev) => {
    list.append(renderEventItem(ev, { headingLevel: 3 }));
  });
  container.replaceChildren(list);
}

// Render the 3 newest travel-tips articles (date + title link) in the sidebar box.
function renderTravelTips(items, container) {
  const tips = items
    .filter((article) => article.category === 'travel-tips')
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  if (tips.length === 0) {
    showEmpty(container, 'No travel tips found');
    return;
  }

  const list = document.createElement('ul');
  list.className = 'travel-tips-list';
  tips.forEach((tip) => {
    const li = document.createElement('li');
    li.className = 'travel-tips-list__item';

    const time = document.createElement('time');
    time.className = 'travel-tips-list__date';
    time.setAttribute('datetime', tip.date);
    time.textContent = formatTipDate(tip.date);

    const link = document.createElement('a');
    link.className = 'travel-tips-list__link';
    link.href = `article.html?id=${encodeURIComponent(tip.id)}`;
    link.textContent = tip.title;

    li.append(time, link);
    list.append(li);
  });
  container.replaceChildren(list);
}

// Initialise each Home data section independently via its own loadInto() call.
function initHomePage() {
  const sightsEl = document.getElementById('home-sights');
  const newsEl = document.getElementById('home-news');
  const eventsEl = document.getElementById('home-events');
  const tipsEl = document.getElementById('home-travel-tips');

  if (sightsEl) {
    loadInto(sightsEl, 'sights', renderHomeSights, { emptyMessage: 'No sights to show' });
  }
  if (newsEl) {
    loadInto(newsEl, 'news', renderHomeNews, { emptyMessage: 'No articles found' });
  }
  if (eventsEl) {
    loadInto(eventsEl, 'events', renderHomeEvents, { emptyMessage: 'No upcoming events' });
  }
  if (tipsEl) {
    loadInto(tipsEl, 'news', renderTravelTips, { emptyMessage: 'No travel tips found' });
  }
}

// Start the sections one frame after the window load event, when the hero image is already
// painted, so that their data and photos do not slow it down (LCP).
function startAfterHero() {
  requestAnimationFrame(() => setTimeout(initHomePage));
}

if (document.readyState === 'complete') startAfterHero();
else window.addEventListener('load', startAfterHero, { once: true });
