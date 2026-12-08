import { EXTERNAL } from '../config.js';
import { loadInto } from '../ui-states.js';
import { renderAccordion } from '../components/accordion.js';
import { renderSightCard } from '../components/sight-card.js';

const SITE_URL = 'https://karlovyvary-guide.example/';
const SITE_NAME = 'Karlovy Vary';

// Order and visible titles of the accordion sections (keys of sight.sections).
const SECTIONS = [
  { id: 'history', title: 'History' },
  { id: 'springs', title: 'Springs' },
  { id: 'howToGetThere', title: 'How to get there' },
  { id: 'tips', title: 'Tips for visitors' },
  { id: 'bestTime', title: 'Best time to visit' },
  { id: 'accessibility', title: 'Accessibility' },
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

// Build a section with a small uppercase h2 label ("eyebrow") referenced by aria-labelledby.
function createLabelledSection(className, id, label) {
  const section = el('section', className);
  section.setAttribute('aria-labelledby', id);
  const heading = el('h2', 'sight-eyebrow', label);
  heading.id = id;
  section.append(heading);
  return section;
}

// Read ?id= from the current URL (empty string when missing).
function getSightId() {
  return (new URLSearchParams(window.location.search).get('id') || '').trim();
}

// Set an attribute of a <meta>/<link> in the head found by selector, if it exists.
function setHeadValue(selector, attribute, value) {
  const node = document.head.querySelector(selector);
  if (node) node.setAttribute(attribute, value);
}

// Write a unique title, meta description, canonical and Open Graph tags for this sight (DoD A23).
function setPageMeta(sight) {
  const title = `${sight.name} — ${SITE_NAME}`;
  const description = `${sight.name}: ${sight.shortText} Opening hours, entry, springs and directions.`;
  const url = `${SITE_URL}sight.html?id=${encodeURIComponent(sight.id)}`;

  document.title = title;
  setHeadValue('meta[name="description"]', 'content', description);
  setHeadValue('link[rel="canonical"]', 'href', url);
  setHeadValue('meta[property="og:title"]', 'content', title);
  setHeadValue('meta[property="og:description"]', 'content', description);
  setHeadValue('meta[property="og:url"]', 'content', url);
  setHeadValue('meta[property="og:image"]', 'content', `${SITE_URL}${sight.image}-1440.webp`);
}

// Show a text in the h1 and as the current breadcrumb item.
function setHeading(text) {
  document.getElementById('sight-title').textContent = text;
  document.getElementById('sight-crumb').textContent = text;
}

// Build the full-width hero image; it is the LCP element, so it is not lazy-loaded.
function createHeroImage(sight) {
  const img = el('img', 'sight-detail__img');
  img.src = `${sight.image}-960.webp`;
  img.srcset = [480, 960, 1440].map((w) => `${sight.image}-${w}.webp ${w}w`).join(', ');
  img.sizes = '(min-width: 1280px) 1136px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 2rem)';
  img.width = 1440;
  img.height = 960;
  img.alt = sight.imageAlt;
  img.setAttribute('fetchpriority', 'high');
  return img;
}

// Build the key facts card: label left, value right (Entry, Opening hours, Springs, Accessibility).
function createFacts(sight) {
  const facts = [
    ['Entry', sight.entry],
    ['Opening hours', sight.openingHours],
    ['Springs', sight.springsCount > 0 ? String(sight.springsCount) : 'None'],
    ['Accessibility', sight.accessibility],
  ];
  const card = el('div', 'sight-facts');
  card.append(el('h2', 'visually-hidden', 'Key facts'));
  const list = el('dl', 'sight-facts__list');
  facts.forEach(([label, value]) => {
    const row = el('div', 'sight-facts__row');
    row.append(el('dt', '', label), el('dd', '', value));
    list.append(row);
  });
  card.append(list);
  return card;
}

// Build "Get directions" (Google Maps, new tab) with its visible note, and "Show on city map".
function createActions(sight) {
  const actions = el('div', 'sight-actions');
  const directions = link(
    'sight-button sight-button--primary',
    'Get directions',
    EXTERNAL.directions(sight.lat, sight.lng),
  );
  directions.target = '_blank';
  directions.rel = 'noopener';
  directions.setAttribute('aria-describedby', 'sight-directions-note');
  const arrow = el('span', 'sight-button__icon', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  directions.append(arrow, el('span', 'visually-hidden', ' (opens in a new tab)'));

  const note = el('p', 'sight-actions__note', 'Opens in Google Maps (external site).');
  note.id = 'sight-directions-note';

  const mapLink = link('sight-button sight-button--secondary', 'Show on city map',
    `map.html?place=${encodeURIComponent(sight.id)}`);
  actions.append(directions, note, mapLink);
  return actions;
}

// Build the "About this place" section with the six-part accordion (h3 headings).
function createAbout(sight) {
  const section = createLabelledSection('sight-about', 'sight-about-title', 'About this place');
  const accordion = el('div');
  const sections = SECTIONS
    .filter((item) => sight.sections && sight.sections[item.id])
    .map((item) => ({ ...item, content: sight.sections[item.id] }));
  renderAccordion(accordion, sections, { headingLevel: 3, idPrefix: 'sight', openFirst: true });
  section.append(accordion);
  return section;
}

// Build the "Nearby sights" section from sight.nearby ids, reusing the P2 sight-card.
function createNearby(sight, allSights) {
  const nearby = (sight.nearby || [])
    .map((id) => allSights.find((item) => item.id === id))
    .filter(Boolean);
  if (nearby.length === 0) return null;

  const section = createLabelledSection('sight-nearby', 'sight-nearby-title', 'Nearby sights');
  const list = el('ul', 'sight-nearby__list');
  nearby.forEach((item) => list.append(renderSightCard(item, { headingLevel: 3 })));
  section.append(list);
  return section;
}

// Approximate distance in km between two lat/lng points (equirectangular, fine inside one city).
function distanceKm(a, b) {
  const rad = Math.PI / 180;
  const x = (b.lng - a.lng) * rad * Math.cos(((a.lat + b.lat) / 2) * rad);
  const y = (b.lat - a.lat) * rad;
  return Math.sqrt(x * x + y * y) * 6371;
}

// Build the "Nearest tourist info centre" card with Call (tel:) and Show on map links.
function renderInfoPoint(container, point) {
  const card = el('div', 'sight-info');
  const lines = el('p', 'sight-info__lines');
  lines.append(`Phone: ${point.phone}`, el('br'), `E-mail: ${point.email}`, el('br'),
    `Address: ${point.address}`);

  const callLink = link('sight-button sight-button--secondary', 'Call',
    `tel:${point.phone.replace(/\s+/g, '')}`);
  callLink.append(el('span', 'visually-hidden', ` ${point.name}`));
  const mapLink = link('sight-button sight-button--secondary', 'Show on map',
    `map.html?place=${encodeURIComponent(point.id)}`);
  mapLink.append(el('span', 'visually-hidden', ` (${point.name})`));

  const buttons = el('div', 'sight-info__buttons');
  buttons.append(callLink, mapLink);
  card.append(el('p', 'sight-info__name', point.name), lines, buttons);
  container.replaceChildren(card);
}

// Load info-points.json into the info card slot and show the point closest to the sight.
function loadNearestInfoPoint(sight, slot) {
  loadInto(slot, 'infoPoints', (points) => {
    const nearest = points.reduce((best, point) => (
      distanceKm(sight, point) < distanceKm(sight, best) ? point : best
    ));
    renderInfoPoint(slot, nearest);
  }, { emptyMessage: 'No tourist info centre to show', loadingText: 'Loading info centre…' });
}

// Build the info centre section; its card is loaded separately so a failure stays inside it.
function createInfoSection(sight) {
  const section = createLabelledSection('sight-info-section', 'sight-info-title',
    'Nearest tourist info centre');
  const slot = el('div', 'sight-info-slot');
  section.append(slot);
  loadNearestInfoPoint(sight, slot);
  return section;
}

// Render the whole detail view: image, key facts + actions, accordion, info centre, nearby sights.
function renderSight(container, sight, allSights) {
  setPageMeta(sight);
  setHeading(sight.name);
  document.getElementById('sight-lead').textContent = sight.shortText;

  const side = el('div', 'sight-layout__side');
  side.append(createFacts(sight), createActions(sight));

  const layout = el('div', 'sight-layout');
  layout.append(side, createAbout(sight), createInfoSection(sight));
  const nearby = createNearby(sight, allSights);
  if (nearby) layout.append(nearby);
  container.append(createHeroImage(sight), layout);
}

// Show "Sight not found" with a link back to the Sights list; the page is marked noindex.
function renderNotFound(container) {
  document.title = `Sight not found — ${SITE_NAME}`;
  setHeading('Sight not found');

  const robots = el('meta');
  robots.name = 'robots';
  robots.content = 'noindex';
  document.head.append(robots);

  const box = el('div', 'state sight-detail__not-found');
  box.append(
    el('p', '', 'We could not find this sight. It may have been moved or the link is wrong.'),
    link('', 'Back to the Sights list', 'sights.html'),
  );
  container.replaceChildren(box);
}

// Initialise the Sight detail page: load sights.json and render the item from ?id=.
function initSightPage() {
  const container = document.getElementById('sight-content');
  if (!container) return;
  const id = getSightId();

  loadInto(container, 'sights', (items) => {
    const sight = items.find((item) => item.id === id);
    if (sight) {
      renderSight(container, sight, items);
    } else {
      renderNotFound(container);
    }
  }, { emptyMessage: 'No sights to show', loadingText: 'Loading sight…' });
}

initSightPage();
