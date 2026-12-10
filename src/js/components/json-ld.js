/* ==========================================================================
   JSON-LD Builders — schema.org objects made from the JSON data (P14).
   Each function returns a plain object; addJsonLd() in page-meta.js writes it
   to the page. The City object of the home page is static HTML in index.html.
   ========================================================================== */

import { SITE } from '../config.js';

// Absolute URL on the production domain.
function siteUrl(path) {
  return `${SITE.url}${path}`;
}

// Absolute URL of the largest version of an image (data stores the base path).
function imageUrl(image) {
  return siteUrl(`${image}-1440.webp`);
}

// Coordinates as schema.org GeoCoordinates.
function geo({ lat, lng }) {
  return { '@type': 'GeoCoordinates', latitude: lat, longitude: lng };
}

// The city as a short reference used inside other objects.
function city() {
  return { '@type': 'City', name: 'Karlovy Vary', url: SITE.url };
}

// Postal address in Karlovy Vary; "Street 53, 360 01 Karlovy Vary" gives street and postal code.
function postalAddress(address) {
  const result = { '@type': 'PostalAddress', addressLocality: 'Karlovy Vary', addressCountry: 'CZ' };
  const match = /^(.*), (\d{3} \d{2}) /.exec(address || '');
  if (match) {
    [, result.streetAddress, result.postalCode] = match;
  }
  return result;
}

// TouristAttraction for a sight from sights.json.
export function sightJsonLd(sight) {
  return {
    '@type': 'TouristAttraction',
    name: sight.name,
    description: sight.shortText,
    url: siteUrl(`sight.html?id=${encodeURIComponent(sight.id)}`),
    image: imageUrl(sight.image),
    address: postalAddress(),
    geo: geo(sight),
    containedInPlace: city(),
  };
}

// Event from events.json; times are local time in Karlovy Vary.
export function eventJsonLd(event) {
  return {
    '@type': 'Event',
    name: event.title,
    description: event.description,
    url: siteUrl(`event.html?id=${encodeURIComponent(event.id)}`),
    image: imageUrl(event.image),
    startDate: event.start,
    endDate: event.end,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.venue,
      address: postalAddress(),
      geo: geo(event),
    },
  };
}

// NewsArticle from news.json.
export function articleJsonLd(article, section) {
  const url = siteUrl(`article.html?id=${encodeURIComponent(article.id)}`);
  const publisher = { '@type': 'Organization', name: 'Karlovy Vary Visitor Guide', url: SITE.url };
  return {
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    articleSection: section,
    datePublished: article.date,
    image: imageUrl(article.image),
    url,
    mainEntityOfPage: url,
    author: publisher,
    publisher,
    inLanguage: 'en',
  };
}

// One TouristInformationCenter from info-points.json; closed days are left out.
function infoPointJsonLd(point) {
  return {
    '@type': 'TouristInformationCenter',
    name: point.name,
    url: siteUrl('info-centre.html'),
    address: postalAddress(point.address),
    telephone: point.phone,
    email: point.email,
    geo: geo(point),
    openingHoursSpecification: point.hours.filter((row) => !row.closed).map((row) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${row.day}`,
      opens: row.open,
      closes: row.close,
    })),
  };
}

// All info points of the Tourist info centre page in one graph.
export function infoPointsJsonLd(points) {
  return { '@graph': points.map(infoPointJsonLd) };
}
