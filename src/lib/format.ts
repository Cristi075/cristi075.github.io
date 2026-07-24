// All post dates were authored with a +0300 offset (see scripts/convert.mjs).
// Formatting in that same fixed zone (rather than UTC or the build server's
// local zone) keeps the displayed calendar date stable regardless of where
// the site is built — important for the several posts timestamped 00:00 +0300,
// which would otherwise roll back a day if rendered in UTC.
const DISPLAY_TZ = 'Etc/GMT-3';

export function formatPostDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: DISPLAY_TZ,
  }).format(date);
}

export function formatArchiveDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: DISPLAY_TZ,
  }).format(date);
}

export function formatYear(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    year: 'numeric',
    timeZone: DISPLAY_TZ,
  }).format(date);
}
