
import { loadInto } from '../ui-states.js';

const container = document.getElementById('event-detail');

const eventId = new URLSearchParams(window.location.search).get('id');


function escapeICSText(value) {
  return String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function formatICSDate(value) {
  const match = value.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):?(\d{2})?/
  );

  if (!match) {
    throw new Error('Invalid event date');
  }

  const [, year, month, day, hour, minute, second = '00'] = match;

  return `${year}${month}${day}T${hour}${minute}${second}`;
}

function downloadCalendarEvent(event) {
  const now = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Karlovy Vary Guide//Event Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Europe/Prague',
    'X-LIC-LOCATION:Europe/Prague',
    'BEGIN:DAYLIGHT',
    'TZOFFSETFROM:+0100',
    'TZOFFSETTO:+0200',
    'TZNAME:CEST',
    'DTSTART:19700329T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
    'END:DAYLIGHT',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0200',
    'TZOFFSETTO:+0100',
    'TZNAME:CET',
    'DTSTART:19701025T030000',
    'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${event.id}-${Date.now()}@karlovyvary-guide.example`,
    `DTSTAMP:${now}`,
    `DTSTART;TZID=Europe/Prague:${formatICSDate(event.start)}`,
    `DTEND;TZID=Europe/Prague:${formatICSDate(event.end)}`,
    `SUMMARY:${escapeICSText(event.title)}`,
    `DESCRIPTION:${escapeICSText(event.description)}`,
    `LOCATION:${escapeICSText(event.venue)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n') + '\r\n';

  const blob = new Blob([icsContent], {
    type: 'text/calendar;charset=utf-8',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `${event.id}.ics`;

  document.body.append(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}


function formatEventDate(value) {
  const match = value.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/
  );

  if (!match) return value;

  const [, year, month, day] = match;

  const date = new Date(
    Date.UTC(Number(year), Number(month) - 1, Number(day))
  );

  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

function formatEventTime(value) {
  const match = value.match(/T(\d{2}):(\d{2})/);

  if (!match) return value;

  return `${match[1]}:${match[2]}`;
}

function renderNotFound() {
  container.innerHTML = '';

  const message = document.createElement('div');
  message.className = 'event-detail__card';

  const title = document.createElement('h1');
  title.textContent = 'Event not found';

  const description = document.createElement('p');
  description.textContent =
    'Sorry, we could not find the event you are looking for.';

  const backLink = document.createElement('a');
  backLink.href = 'events.html';
  backLink.textContent = 'Back to events';

  message.append(title, description, backLink);
  container.append(message);

  document.title = 'Event not found | Karlovy Vary';
}

function initEventDetail() {
  if (!eventId) {
    renderNotFound();
    return;
  }

  loadInto(container, 'events', (events) => {
    const event = events.find((item) => item.id === eventId);

    if (!event) {
      renderNotFound();
      return;
    }

    container.innerHTML = '';

const header = document.createElement('header');
header.className = 'event-detail__header';

const title = document.createElement('h1');
title.className = 'event-detail__title';
title.textContent = event.title;

const intro = document.createElement('p');
intro.className = 'event-detail__intro';
intro.textContent = event.description;

header.append(title, intro);

const image = document.createElement('img');
image.className = 'event-detail__image';
image.src = `${event.image}-960.webp`;
image.alt = event.imageAlt || event.title;
image.loading = 'eager';

const layout = document.createElement('div');
layout.className = 'event-detail__layout';

const content = document.createElement('section');
content.className = 'event-detail__content';

const contentTitle = document.createElement('h2');
contentTitle.textContent = 'About this event';

const description = document.createElement('p');
description.textContent = event.description;

content.append(contentTitle, description);

const sidebar = document.createElement('aside');
sidebar.className = 'event-detail__sidebar';

const detailsTitle = document.createElement('h2');
detailsTitle.textContent = 'Event details';


const details = document.createElement('dl');
details.className = 'event-detail__facts';

const detailsData = [
  {
    label: 'Date',
    value: formatEventDate(event.start),
    className: 'event-detail__fact--date',
  },
  {
    label: 'Time',
    value: `${formatEventTime(event.start)} – ${formatEventTime(event.end)}`,
    className: 'event-detail__fact--time',
  },
  {
    label: 'Venue',
    value: event.venue,
    className: '',
  },
  {
    label: 'Category',
    value: event.category.charAt(0).toUpperCase() + event.category.slice(1),
    className: '',
  },
];

detailsData.forEach(({ label, value, className }) => {
  const wrapper = document.createElement('div');
  wrapper.className = `event-detail__fact ${className}`;

  const term = document.createElement('dt');
  term.className = 'event-detail__label';
  term.textContent = label;

  const definition = document.createElement('dd');
  definition.className = 'event-detail__value';
  definition.textContent = value || 'Not specified';

  wrapper.append(term, definition);
  details.append(wrapper);
});



const actions = document.createElement('div');
actions.className = 'event-detail__actions';

const directionsLink = document.createElement('a');
directionsLink.className = 'event-detail__button';
directionsLink.href =
  `https://www.google.com/maps/dir/?api=1&destination=${event.lat},${event.lng}`;
directionsLink.target = '_blank';
directionsLink.rel = 'noopener noreferrer';
directionsLink.textContent = 'Get directions';

const calendarButton = document.createElement('button');
calendarButton.type = 'button';
calendarButton.className = 'event-detail__button';
calendarButton.textContent = 'Add to calendar';

calendarButton.addEventListener('click', () => {
  downloadCalendarEvent(event);
});

actions.append(directionsLink, calendarButton);


const mapTitle = document.createElement('h2');
mapTitle.textContent = 'Event location';

const mapFrame = createEventMap(event);

if (mapFrame) {
  const mapContainer = document.createElement('div');
  mapContainer.className = 'event-detail__map';

  mapContainer.append(mapFrame);

  const mapAttribution = document.createElement('p');
  mapAttribution.className = 'event-detail__map-attribution';

  const mapLink = document.createElement('a');
  mapLink.href = 'https://www.openstreetmap.org/copyright';
  mapLink.target = '_blank';
  mapLink.rel = 'noopener noreferrer';
  mapLink.textContent = '© OpenStreetMap contributors';

  mapAttribution.append(mapLink);
  mapContainer.append(mapAttribution);

  sidebar.append(
    detailsTitle,
    details,
    mapTitle,
    mapContainer,
    actions
  );
} else {
  sidebar.append(detailsTitle, details, actions);
}


layout.append(content, sidebar);
container.append(header, image, layout);

document.title = `${event.title} | Karlovy Vary`;
  });
}


function createEventMap(event) {
  const lat = Number(event.lat);
  const lng = Number(event.lng);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null;
  }

  const delta = 0.01;

  const bbox = [
    lng - delta,
    lat - delta,
    lng + delta,
    lat + delta,
  ].join(',');

  const map = document.createElement('iframe');

  map.className = 'event-detail__map-frame';
  map.title = `Map showing the location of ${event.venue}`;
  map.loading = 'lazy';
  map.referrerPolicy = 'no-referrer-when-downgrade';

  map.src =
    `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;

  return map;
}


initEventDetail();
