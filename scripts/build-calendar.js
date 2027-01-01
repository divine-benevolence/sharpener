// Writes one calendar file for every half hour of the day.
// The times carry no time zone, so 08:00 means 08:00 wherever the person is.
import { writeFileSync, mkdirSync } from 'node:fs';
const SITE = 'https://divine-benevolence.github.io/sharpener/';
const out = new URL('../calendar/', import.meta.url);
mkdirSync(out, { recursive: true });
for (let i = 0; i < 48; i++) {
  const time = `${String(Math.floor(i / 2)).padStart(2, '0')}${i % 2 ? '30' : '00'}`;
  writeFileSync(new URL(`${time}.ics`, out), [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sharpener//Daily reminder//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:daily-${time}@sharpener`, 'DTSTAMP:20270101T000000Z', `DTSTART:20270102T${time}00`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY',
    'SUMMARY:Sharpen your mind', `DESCRIPTION:Ten minutes: ${SITE}`, `URL:${SITE}`, 'TRANSP:TRANSPARENT',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Sharpen your mind', 'TRIGGER:PT0S', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n'));
}
