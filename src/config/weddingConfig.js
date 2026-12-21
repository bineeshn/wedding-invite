// Central configuration for couple details, media fallbacks, schedule, and calendar links.

// Set to false to re-enable the opening wooden door video animation
export const SKIP_OPENING_ANIMATION = false;

// Measured geometry of desk-bg-doorway-v1.webp (1672 x 941).
// The central doorway slot spans x = 555..1115 px (~33.49% of width).
export const DEFAULT_DESK_BG_ASPECT = 1672 / 941;
export const DEFAULT_DESK_SLOT_FRACTION = 0.335;

export const COUPLE = {
  bride: 'Sandra',
  groom: 'Bineesh',
  bridePhotoUrl:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Hindu_Bride,_Ahmedabad,_Gujarat.jpg?width=600',
  groomPhotoUrl:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Smiling_Groom-_Indian_Hindu_Wedding.jpg?width=600',
};

export const WEDDING_DATE_ISO = '2027-04-25T11:00:00';
export const WEDDING_DATE_DISPLAY = {
  weekday: 'Sunday,',
  date: '25 April 2027',
};

export const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sandra+%26+Bineesh+%C2%B7+Wedding&dates=20270425T110000%2F20270425T140000&details=Wedding+Celebration+of+Sandra+%26+Bineesh&location=Kochi%2C+Kerala';

export const APPLE_CALENDAR_ICS = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Sandra & Bineesh//Wedding Invitation//EN',
  'BEGIN:VEVENT',
  'UID:sandra-bineesh-wedding-20270425@wedding-invite',
  'DTSTAMP:20261218T000000Z',
  'DTSTART:20270425T110000',
  'DTEND:20270425T140000',
  'SUMMARY:Sandra & Bineesh · Wedding',
  'DESCRIPTION:Wedding Celebration of Sandra & Bineesh',
  'LOCATION:Kochi, Kerala',
  'END:VEVENT',
  'END:VCALENDAR',
].join('\r\n');

export const WEDDING_EVENTS = [
  {
    name: 'Wedding Ceremony',
    when: '25 April 2027 · 11:00 AM – 2:00 PM',
    where: 'Heritage Mandapam, Kochi, Kerala',
    mapUrl: 'https://maps.google.com/?q=Kochi,Kerala',
  },
  {
    name: 'Wedding Reception',
    when: '25 April 2027 · 3:30 PM onwards',
    where: 'Grand Banquet Hall, Kochi, Kerala',
    mapUrl: 'https://maps.google.com/?q=Kochi,Kerala',
  },
];

export const QUICK_NAV_ITEMS = [
  { id: 'section-home', label: 'Home' },
  { id: 'section-blessing', label: 'Invocation' },
  { id: 'section-story', label: 'Our Story' },
  { id: 'section-countdown', label: 'The Wedding' },
  { id: 'section-events', label: 'Events' },
];
