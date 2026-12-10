import { EXTERNAL } from '../config.js';
import { loadInto } from '../ui-states.js';
import { renderLocationMap } from '../components/location-map.js';
import { downloadCalendarFile } from '../components/calendar-file.js';
import { setPageMeta, markNotFound, addJsonLd } from '../components/page-meta.js';
import { eventJsonLd } from '../components/json-ld.js';

const CALENDAR_ERROR = 'The calendar file could not be created. Please try again.';

const DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

// Small helper: create an element with an optional class name and text.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Show a text in the h1 and as the current breadcrumb item.
function setHeading(text) {
  document.getElementById('event-title').textContent = text;
  document.getElementById('event-crumb').textContent = text;
}

// Format the day of an ISO date-time as "Sunday 17 January 2027".
function formatDay(value) {
  const parsed = new Date(`${value.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? value : DATE_FORMATTER.format(parsed);
}

// Rows with the date and time; an event over several days shows when it starts and ends.
function createDateRows(event) {
  const startTime = event.start.slice(11, 16);
  const endTime = event.end.slice(11, 16);
  if (event.start.slice(0, 10) === event.end.slice(0, 10)) {
    return [['Date', formatDay(event.start)], ['Time', `${startTime} – ${endTime}`]];
  }
  return [
    ['Starts', `${formatDay(event.start)}, ${startTime}`],
    ['Ends', `${formatDay(event.end)}, ${endTime}`],
  ];
}

// Build the event photo; it is the LCP element, so it is not lazy-loaded.
function createImage(event) {
  const img = el('img', 'event-detail__image');
  img.src = `${event.image}-960.webp`;
  img.srcset = [480, 720, 960, 1440].map((w) => `${event.image}-${w}.webp ${w}w`).join(', ');
  img.sizes = '(min-width: 1280px) 1136px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 2rem)';
  img.width = 1440;
  img.height = 960;
  img.alt = event.imageAlt;
  img.setAttribute('fetchpriority', 'high');
  return img;
}

// Build the "About this event" section with the description.
function createAbout(event) {
  const section = el('section', 'event-detail__content');
  section.append(el('h2', '', 'About this event'), el('p', '', event.description));
  return section;
}

// Build "Add event to my calendar" with its error message (UC-3 9a: the user can try again).
function createCalendarAction(event) {
  const box = el('div', 'event-detail__action');
  const button = el('button', 'event-detail__button', 'Add event to my calendar');
  button.type = 'button';
  const error = el('p', 'event-detail__error');
  error.setAttribute('role', 'alert');

  button.addEventListener('click', () => {
    error.textContent = '';
    try {
      downloadCalendarFile(event);
    } catch {
      error.textContent = CALENDAR_ERROR;
    }
  });
  box.append(button, error);
  return box;
}

// Build the "Event details" card: date, time, venue, category and the calendar button.
function createDetails(event) {
  const category = event.category.charAt(0).toUpperCase() + event.category.slice(1);
  const rows = [...createDateRows(event), ['Venue', event.venue], ['Category', category]];
  const list = el('dl', 'event-detail__facts');
  rows.forEach(([label, value]) => {
    const row = el('div', 'event-detail__fact');
    row.append(el('dt', 'event-detail__label', label), el('dd', 'event-detail__value', value));
    list.append(row);
  });

  const card = el('section', 'event-detail__info');
  card.append(el('h2', '', 'Event details'), list, createCalendarAction(event));
  return card;
}

// Build "Get directions" (Google Maps, new tab): visible ↗ and text for screen readers (DoD A24).
function createDirections(event) {
  const link = el('a', 'event-detail__button', 'Get directions');
  link.href = EXTERNAL.directions(event.lat, event.lng);
  link.target = '_blank';
  link.rel = 'noopener';
  const arrow = el('span', '', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  link.append(el('span', 'visually-hidden', ' (Google Maps, opens in a new tab)'), arrow);
  return link;
}

// Build the "Location" card; returns the card and the empty map slot.
function createLocation(event) {
  const card = el('section', 'event-detail__location');
  const slot = el('div', 'event-detail__map');
  card.append(el('h2', '', 'Location'), slot, createDirections(event));
  return { card, slot };
}

// Draw the location map with a pin at the venue.
function drawMap(slot, event) {
  renderLocationMap(slot, {
    id: event.id, name: event.venue, category: 'colonnades-springs', lat: event.lat, lng: event.lng,
  }, `Map with a pin at ${event.venue}`);
}

// Render the whole detail view: photo, description, details card and location card.
function renderEvent(container, event) {
  setPageMeta({
    name: event.title,
    description: event.description,
    path: `event.html?id=${encodeURIComponent(event.id)}`,
    image: event.image,
  });
  addJsonLd(eventJsonLd(event));
  setHeading(event.title);

  const location = createLocation(event);
  const cards = el('div', 'event-detail__cards');
  cards.append(createDetails(event), location.card);
  container.append(createImage(event), createAbout(event), cards);
  drawMap(location.slot, event);
}

// Show "Event not found" with a link back to the calendar; the page is marked noindex.
function renderNotFound(container) {
  markNotFound('Event not found');
  setHeading('Event not found');
  const back = el('a', '', 'Back to the Event calendar');
  back.href = 'events.html';
  const box = el('div', 'state');
  box.append(el('p', '', 'We could not find this event. It may have been moved or the link is wrong.'), back);
  container.replaceChildren(box);
}

// Initialise the Event detail page: load events.json and render the item from ?id=.
function initEventPage() {
  const container = document.getElementById('event-detail');
  if (!container) return;
  const id = (new URLSearchParams(window.location.search).get('id') || '').trim();

  loadInto(container, 'events', (items) => {
    const event = items.find((item) => item.id === id);
    if (event) renderEvent(container, event);
    else renderNotFound(container);
  }, { emptyMessage: 'No events to show', loadingText: 'Loading event…' });
}

initEventPage();
