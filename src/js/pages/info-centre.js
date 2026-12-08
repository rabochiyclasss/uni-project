import { EXTERNAL } from '../config.js';
import { loadInto } from '../ui-states.js';
import { renderAccordion } from '../components/accordion.js';

// Below 768 px the other info points are an accordion, from 768 px cards (PRD P9-AC1).
const CARDS_QUERY = '(min-width: 768px)';
// From 1280 px the location map sits beside the main card, below it sits inside the card.
const WIDE_QUERY = '(min-width: 1280px)';
const SVG_NS = 'http://www.w3.org/2000/svg';
// Schematic streets of the location map (x1 y1 x2 y2 in a 600 × 600 box), drawn like the Figma frame.
const STREETS = [
  [0, 120, 600, 170], [0, 335, 600, 300], [0, 540, 600, 570],
  [150, 0, 215, 600], [290, 0, 310, 160], [470, 0, 430, 600], [520, 340, 600, 450],
];

// Small helper: create an element with an optional class name and text.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Small helper: create a link with a class, text and href.
function link(className, text, href) {
  const node = el('a', className, text);
  node.href = href;
  return node;
}

// Name of today's weekday in Karlovy Vary (the opening hours are local time there).
function todayName() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'Europe/Prague' });
}

// Text of one opening-hours row: "09:00 – 17:00" or "Closed".
function formatHours(row) {
  return row.closed ? 'Closed' : `${row.open} – ${row.close}`;
}

// tel: link target without spaces.
function telHref(phone) {
  return `tel:${phone.replace(/\s+/g, '')}`;
}

// Google Maps "Get directions" link in a new tab: visible ↗ and hidden "(opens in a new tab)" (DoD A24).
function createDirections(point, className) {
  const node = link(className, 'Get directions',
    EXTERNAL.directions(point.lat, point.lng));
  node.target = '_blank';
  node.rel = 'noopener';
  const arrow = el('span', 'info-arrow', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  node.append(el('span', 'visually-hidden', ` to ${point.name} (Google Maps, opens in a new tab)`), arrow);
  return node;
}

// Build "Label: value" contact lines; a value can be a text or a link.
function createLines(rows) {
  const lines = el('p', 'info-lines');
  rows.forEach(([label, value], index) => {
    if (index > 0) lines.append(el('br'));
    lines.append(`${label}: `, value);
  });
  return lines;
}

// Build the opening-hours table (one row per day); today's row is highlighted and labelled "Today".
function createHoursTable(point) {
  const table = el('table', 'info-hours');
  table.append(el('caption', 'info-label', 'Opening hours'));
  const body = el('tbody');
  const today = todayName();

  point.hours.forEach((row) => {
    const tr = el('tr');
    const day = el('th', '', row.day);
    day.scope = 'row';
    if (row.day === today) {
      tr.className = 'info-hours__today';
      tr.setAttribute('aria-current', 'date');
      day.append(' ', el('span', 'info-hours__badge', 'Today'));
    }
    tr.append(day, el('td', '', formatHours(row)));
    body.append(tr);
  });
  table.append(body);
  return table;
}

// Build the buttons of the main centre: Call (tel:), Get directions (Google Maps), Send e-mail (mailto:).
function createActions(point) {
  const actions = el('div', 'info-actions');
  actions.append(
    link('info-button info-button--primary', 'Call', telHref(point.phone)),
    createDirections(point, 'info-button info-button--secondary'),
    link('info-button info-button--secondary', 'Send e-mail', `mailto:${point.email}`),
  );
  return actions;
}

// Create an SVG element with attributes.
function svgEl(tag, attributes) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

// Build the schematic location map with one pin; it is an image with a text alternative.
function createLocationMap(point) {
  const svg = svgEl('svg', {
    class: 'info-map', viewBox: '0 0 600 600', preserveAspectRatio: 'xMidYMid slice',
    role: 'img', 'aria-label': `Schematic map (not to scale) with a pin at ${point.name}, ${point.address}`,
  });
  svg.append(svgEl('rect', { class: 'info-map__bg', width: 600, height: 600 }));
  STREETS.forEach(([x1, y1, x2, y2]) => {
    svg.append(svgEl('line', { class: 'info-map__street', x1, y1, x2, y2 }));
  });
  const pin = svgEl('g', { class: 'info-map__pin', transform: 'translate(300 300)' });
  pin.append(
    svgEl('path', { d: 'M0 34 C-10 22 -24 8 -24 -6 A24 24 0 0 1 24 -6 C24 8 10 22 0 34 Z' }),
    svgEl('circle', { class: 'info-map__dot', cx: 0, cy: -6, r: 8 }),
  );
  svg.append(pin);
  return svg;
}

// Build the main centre card: label, name, contacts, map slot, opening hours and buttons.
function createMainCard(point, map) {
  const card = el('div', 'info-main');
  const heading = el('h2', 'info-main__title', point.name);
  heading.id = 'info-main-title';
  const head = el('div', 'info-main__head');
  head.append(el('p', 'info-label', 'Tourist information centre'), heading, createLines([
    ['Address', point.address],
    ['Phone', link('', point.phone, telHref(point.phone))],
    ['E-mail', link('', point.email, `mailto:${point.email}`)],
  ]));
  card.append(head, map, createHoursTable(point), createActions(point));
  return card;
}

// Build the main centre section; the map moves out of the card beside it from 1280 px (Figma).
function createMainSection(point) {
  const section = el('section', 'info-hero');
  section.setAttribute('aria-labelledby', 'info-main-title');
  const map = el('div', 'info-map-slot');
  map.append(createLocationMap(point));
  const card = createMainCard(point, map);
  section.append(card);

  const query = window.matchMedia(WIDE_QUERY);
  const place = (isWide) => {
    if (isWide) section.append(map);
    else card.insertBefore(map, card.querySelector('.info-hours'));
  };
  place(query.matches);
  query.addEventListener('change', (event) => place(event.matches));
  return section;
}

// Short text for today's hours of an info point ("Open today: 09:00 – 17:00" / "Closed today").
function todayHours(point) {
  const row = point.hours.find((item) => item.day === todayName());
  if (!row || row.closed) return 'Closed today';
  return `Open today: ${formatHours(row)}`;
}

// Build the body of one other info point: address, phone, today's hours and Get directions.
function createPointBody(point) {
  const body = el('div', 'info-point');
  const hours = el('span', '', todayHours(point));
  const lines = createLines([
    ['Address', point.address],
    ['Phone', link('', point.phone, telHref(point.phone))],
  ]);
  lines.append(el('br'), hours);
  body.append(lines, createDirections(point, 'info-text-link'));
  return body;
}

// Render the other info points as an accordion (mobile) or as cards (tablet and desktop).
function renderOtherPoints(container, points, asCards) {
  if (!asCards) {
    const accordion = el('div');
    renderAccordion(accordion, points.map((p) => (
      { id: p.id, title: p.name, content: createPointBody(p) }
    )), { headingLevel: 3, idPrefix: 'info', openFirst: true });
    container.replaceChildren(accordion);
    return;
  }
  const list = el('ul', 'info-cards');
  points.forEach((p) => {
    const card = el('li', 'info-card');
    card.append(el('h3', 'info-card__title', p.name), createPointBody(p));
    list.append(card);
  });
  container.replaceChildren(list);
}

// Build the "Other info points" section with "Show all on map" and switch its layout at 768 px.
function createOtherPoints(points) {
  const section = el('section', 'info-others');
  section.setAttribute('aria-labelledby', 'info-others-title');
  const heading = el('h2', 'info-others__title', 'More places to get help');
  heading.id = 'info-others-title';
  const head = el('div', 'info-others__head');
  const titles = el('div', 'info-others__titles');
  titles.append(el('p', 'info-label', 'Other info points'), heading);
  const showAll = link('info-text-link', 'Show all on map', 'map.html?category=tourist-info');
  const arrow = el('span', 'info-arrow', '→');
  arrow.setAttribute('aria-hidden', 'true');
  showAll.append(arrow);
  head.append(titles, showAll);

  const slot = el('div');
  section.append(head, slot);
  const query = window.matchMedia(CARDS_QUERY);
  renderOtherPoints(slot, points, query.matches);
  query.addEventListener('change', (event) => renderOtherPoints(slot, points, event.matches));
  return section;
}

// Render the page: the main centre with its map, then the other info points.
function renderInfoCentre(container, points) {
  const main = points.find((p) => p.isMain) || points[0];
  const others = points.filter((p) => p !== main);
  container.append(createMainSection(main));
  if (others.length > 0) container.append(createOtherPoints(others));
}

// Initialise the Tourist info centre page: load info-points.json through loadInto().
function initInfoCentrePage() {
  const container = document.getElementById('info-content');
  if (!container) return;
  loadInto(container, 'infoPoints', (points) => renderInfoCentre(container, points), {
    emptyMessage: 'No tourist info centre to show',
    loadingText: 'Loading info centre…',
  });
}

initInfoCentrePage();
