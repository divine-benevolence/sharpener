// One clock for the whole planet. A new set opens every six hours, at 00, 06, 12 and 18 UTC,
// so everybody who opens the site at the same moment gets the same set.
export const EPOCH = Date.UTC(2027, 0, 1);
export const SET_MS = 6 * 60 * 60 * 1000;
export const PER_DAY = 4;

/** Sets are numbered from 1. */
export const setAt = (ms = Date.now()) => Math.max(1, Math.floor((ms - EPOCH) / SET_MS) + 1);
export const opensAt = (n) => EPOCH + (n - 1) * SET_MS;
export const closesAt = (n) => opensAt(n + 1);
/** Days are counted from 0. */
export const dayOf = (n) => Math.floor((n - 1) / PER_DAY);
/** Which of the day's four sets this is, from 0 to 3. */
export const windowOf = (n) => (n - 1) % PER_DAY;

/**
 * Picks one of `size` kinds so that every kind turns up, and so that somebody who always plays
 * at the same hour does not always get the same kind.
 */
export const rotate = (n, size, shift = 0, stride = 1) =>
  (windowOf(n) + dayOf(n) * stride + shift) % size;

const fmt = (opts) => (ms) => new Intl.DateTimeFormat(undefined, opts).format(ms);
export const clockTime = fmt({ hour: 'numeric', minute: '2-digit' });
export const dayAndTime = fmt({ weekday: 'long', hour: 'numeric', minute: '2-digit' });
export const longDate = fmt({ weekday: 'long', day: 'numeric', month: 'long' });

export function timeLeft(ms) {
  const min = Math.max(1, Math.round(ms / 60000));
  const h = Math.floor(min / 60), m = min % 60;
  return [h && `${h} h`, (m || !h) && `${m} min`].filter(Boolean).join(' ');
}
