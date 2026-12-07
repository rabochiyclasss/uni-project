/* ==========================================================================
   Event Item Component — Reusable <li><article> event row with date badge.
   Whole row is clickable via the heading's CSS stretched link (no row JS).

   Usage example (e.g. Home P1, Event calendar P7, Search P12):
     import { renderEventItem } from '../components/event-item.js';
     listEl.append(renderEventItem(event, { headingLevel: 3 }));
   ========================================================================== */

const DAY_FMT = new Intl.DateTimeFormat('en-GB', { day: '2-digit' });
const MONTH_FMT = new Intl.DateTimeFormat('en-GB', { month: 'short' });
const TIME_FMT = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

// Build the <time> date badge showing day number and short month (e.g. "17 / JAN").
function createDateBadge(event, startDate) {
  const time = document.createElement('time');
  time.className = 'event-item__badge';
  time.setAttribute('datetime', event.start);

  const day = document.createElement('span');
  day.className = 'event-item__day';
  day.textContent = DAY_FMT.format(startDate);

  const month = document.createElement('span');
  month.className = 'event-item__month';
  month.textContent = MONTH_FMT.format(startDate);

  time.append(day, ' ', month);
  return time;
}

// Format start and end timestamps as a 24-hour range ("19:30–21:00").
function formatTimeRange(startDate, endDate) {
  const startStr = TIME_FMT.format(startDate);
  if (!endDate || Number.isNaN(endDate.getTime())) return startStr;
  return `${startStr}–${TIME_FMT.format(endDate)}`;
}

// Render one event as an <li> containing a semantic <article> row.
export function renderEventItem(event, { headingLevel = 3 } = {}) {
  const level = Math.min(6, Math.max(2, Number(headingLevel) || 3));
  const startDate = new Date(event.start);
  const endDate = event.end ? new Date(event.end) : null;

  const item = document.createElement('li');
  item.className = 'event-item-wrap';

  const article = document.createElement('article');
  article.className = 'event-item';

  const body = document.createElement('div');
  body.className = 'event-item__body';

  const heading = document.createElement(`h${level}`);
  heading.className = 'event-item__title';

  const link = document.createElement('a');
  link.className = 'event-item__link';
  link.href = `event.html?id=${encodeURIComponent(event.id)}`;
  link.textContent = event.title;
  heading.append(link);

  const meta = document.createElement('p');
  meta.className = 'event-item__meta';
  meta.textContent = `${formatTimeRange(startDate, endDate)} · ${event.venue}`;

  const arrow = document.createElement('span');
  arrow.className = 'event-item__arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '→';

  body.append(heading, meta);
  article.append(createDateBadge(event, startDate), body, arrow);
  item.append(article);
  return item;
}
