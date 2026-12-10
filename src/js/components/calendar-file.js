/* ==========================================================================
   Calendar File Component — iCalendar (.ics, RFC 5545) file of one event (P8).

   Usage example (Event detail P8):
     import { downloadCalendarFile } from '../components/calendar-file.js';
     downloadCalendarFile(event);   // throws when the file cannot be created
   ========================================================================== */

const MAX_LINE_BYTES = 75;

// Time zone rules for Europe/Prague, so calendars show the local time of the event.
const TIMEZONE_LINES = [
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
];

// Escape the characters that have a meaning in iCalendar text values.
function escapeText(value) {
  return String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

// "2027-01-17T16:00:00" → "20270117T160000"; throws when the date is not valid.
function formatDateTime(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?/.exec(value || '');
  if (!match) throw new Error('Invalid event date');
  const [, year, month, day, hour, minute, second = '00'] = match;
  return `${year}${month}${day}T${hour}${minute}${second}`;
}

// Fold a line longer than 75 bytes: the next lines start with a space (RFC 5545, 3.1).
function foldLine(line) {
  const encoder = new TextEncoder();
  const parts = [];
  let current = '';
  Array.from(line).forEach((char) => {
    if (encoder.encode(current + char).length > MAX_LINE_BYTES) {
      parts.push(current);
      current = ' ';
    }
    current += char;
  });
  parts.push(current);
  return parts.join('\r\n');
}

// Build the text of the .ics file; the same event always has the same UID (no duplicates).
export function createCalendarText(event) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Karlovy Vary Guide//Event Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...TIMEZONE_LINES,
    'BEGIN:VEVENT',
    `UID:${event.id}@karlovyvary-guide.example`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Europe/Prague:${formatDateTime(event.start)}`,
    `DTEND;TZID=Europe/Prague:${formatDateTime(event.end)}`,
    `SUMMARY:${escapeText(event.title)}`,
    `DESCRIPTION:${escapeText(event.description)}`,
    `LOCATION:${escapeText(event.venue)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return `${lines.map(foldLine).join('\r\n')}\r\n`;
}

// Create the file in the browser and download it as <event-id>.ics.
export function downloadCalendarFile(event) {
  const blob = new Blob([createCalendarText(event)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.append(link);
  link.click();
  link.remove();
  // Some browsers read the file after the click, so the URL is released later.
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
