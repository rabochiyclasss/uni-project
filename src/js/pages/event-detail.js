
import { loadInto } from '../ui-states.js';
import { renderCityMap } from '../components/city-map.js';
import { EXTERNAL } from '../config.js';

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

    // About this event
    const content = document.createElement('section');
    content.className = 'event-detail__content';

    const contentTitle = document.createElement('h2');
    contentTitle.textContent = 'About this event';

    const description = document.createElement('p');
    description.textContent = event.description;

    content.append(contentTitle, description);

    // Bottom layout
    const layout = document.createElement('div');
    layout.className = 'event-detail__layout';

    const sidebar = document.createElement('div');
    sidebar.className = 'event-detail__sidebar';

    // Event details card
    const infoCard = document.createElement('section');
    infoCard.className = 'event-detail__info';

    const detailsTitle = document.createElement('h2');
    detailsTitle.textContent = 'Event details';

    const details = document.createElement('dl');
    details.className = 'event-detail__facts';

    const detailsData = [
      { label: 'Date', value: formatEventDate(event.start) },
      {
        label: 'Time',
        value: `${formatEventTime(event.start)} â€“ ${formatEventTime(event.end)}`,
      },
      { label: 'Venue', value: event.venue },
      {
        label: 'Category',
        value: event.category.charAt(0).toUpperCase() + event.category.slice(1),
      },
    ];

    detailsData.forEach(({ label, value }) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'event-detail__fact';

      const term = document.createElement('dt');
      term.className = 'event-detail__label';
      term.textContent = label;

      const definition = document.createElement('dd');
      definition.className = 'event-detail__value';
      definition.textContent = value || 'Not specified';

      wrapper.append(term, definition);
      details.append(wrapper);
    });

    const calendarButton = document.createElement('button');
    calendarButton.type = 'button';
    calendarButton.className = 'event-detail__button';
    calendarButton.textContent = 'Add to calendar';

    calendarButton.addEventListener('click', () => {
      downloadCalendarEvent(event);
    });

    infoCard.append(detailsTitle, details, calendarButton);

    // Location card
    const locationCard = document.createElement('section');
    locationCard.className = 'event-detail__location';

    const mapTitle = document.createElement('h2');
    mapTitle.textContent = 'Location';

    const mapContainer = document.createElement('div');
    mapContainer.className = 'event-detail__map';

    const hasCoordinates =
      event.lat != null &&
      event.lng != null &&
      Number.isFinite(Number(event.lat)) &&
      Number.isFinite(Number(event.lng));

    locationCard.append(mapTitle);

    if (hasCoordinates) {
      const directionsLink = document.createElement('a');
      directionsLink.className = 'event-detail__button';
      directionsLink.href = EXTERNAL.directions(event.lat, event.lng);
      directionsLink.target = '_blank';
      directionsLink.rel = 'noopener noreferrer';
      directionsLink.textContent = 'Get directions';

      locationCard.append(mapContainer, directionsLink);
    }

    // Assemble page
    sidebar.append(infoCard, locationCard);
    layout.append(sidebar);

    container.append(header, image, content, layout);

    // Render map after its container is attached to the page
    if (hasCoordinates) {
      const mapCtrl = renderCityMap(
        mapContainer,
        [
          {
            id: event.id,
            name: event.venue,
            category: 'colonnades-springs',
            lat: Number(event.lat),
            lng: Number(event.lng),
          },
        ],
        { selectedId: event.id }
      );

      mapCtrl.centerOn(Number(event.lat), Number(event.lng));
    }

    document.title = `${event.title} | Karlovy Vary`;
  });
}

initEventDetail();
