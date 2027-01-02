// The pencil of the day, and the colours of the whole site that follow from it.
// Layout never changes. Only the colour does.
import { lines } from './rng.js';
import { dayOf } from './clock.js';
import COLOURS from '../data/colours.js';

const LIST = lines(COLOURS).map(([name, hex, story]) => ({ name, hex, story }));
const PATTERNS = ['plain', 'stripe', 'bands', 'dots', 'chevron'];

// ---------- colour maths: hex ↔ OKLCH, and WCAG contrast ----------
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export function toLch(hex) {
  const [r, g, b] = rgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(A, B), Math.atan2(B, A)];
}
function raw([L, C, H]) {
  const a = C * Math.cos(H), b = C * Math.sin(H);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
export function toHex([L, C, H]) {
  let c = C, v = raw([L, c, H]);
  while (c > 0.002 && v.some((x) => x < -0.001 || x > 1.001)) { c *= 0.94; v = raw([L, c, H]); }
  return '#' + v.map((x) => Math.round(gam(Math.min(1, Math.max(0, x))) * 255).toString(16).padStart(2, '0')).join('');
}
const luminance = (hex) => { const [r, g, b] = rgb(hex).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
/** How different two colours look. */
export const distance = (a, b) => { const [L, C, H] = toLch(a), [l, c, h] = toLch(b); return Math.hypot(L - l, C * Math.cos(H) - c * Math.cos(h), C * Math.sin(H) - c * Math.sin(h)); };

/** Moves the lightness step by step until the contrast is enough. */
function until([L, C, H], against, want, step) {
  let hex = toHex([L, C, H]);
  while (contrast(hex, against) < want && L > 0.04 && L < 0.985) { L += step; hex = toHex([L, C, H]); }
  return hex;
}

// ---------- the pencil ----------
export function pencilOfDay(day) {
  const i = day % LIST.length, round = Math.floor(day / LIST.length) % 5, colour = LIST[i];
  let j = i + [17, 31, 44, 58, 9][round];
  while (distance(LIST[j % LIST.length].hex, colour.hex) < 0.22) j += 5;
  return { ...colour, partner: LIST[j % LIST.length], pattern: PATTERNS[(i + round) % PATTERNS.length] };
}
export const pencilOf = (n) => pencilOfDay(dayOf(n));

export function palette(pencil, dark) {
  const [L, C, H] = toLch(pencil.hex), tint = Math.min(C, 0.05);
  const [pL, pC, pH] = toLch(pencil.partner.hex);
  // the ground of the home page: the colour itself, pushed until text on it is easy to read
  let ground = dark ? [Math.min(L, 0.36), C * 0.75, H] : [L, C, H];
  const darkText = toHex([0.17, tint, H]), lightText = toHex([0.985, 0.008, H]);
  const useDark = contrast(toHex(ground), darkText) >= contrast(toHex(ground), lightText);
  const onGround = useDark ? darkText : lightText;
  const groundHex = until(ground, onGround, 6, useDark ? 0.008 : -0.008);
  const paper = toHex(dark ? [0.2, tint * 0.45, H] : [0.975, tint * 0.22, H]);
  const sheet = toHex(dark ? [0.25, tint * 0.55, H] : [0.995, tint * 0.06, H]);
  const wash = toHex(dark ? [0.3, tint * 0.9, H] : [0.93, tint * 0.75, H]);
  return {
    ground: groundHex, 'on-ground': onGround, paper, sheet,
    wash,
    line: toHex(dark ? [0.42, tint * 0.8, H] : [0.84, tint * 0.6, H]),
    edge: until(dark ? [0.55, tint, H] : [0.66, tint, H], sheet, 3.1, dark ? 0.01 : -0.01),
    ink: toHex(dark ? [0.95, 0.01, H] : [0.22, tint * 0.8, H]),
    soft: until(dark ? [0.72, tint * 0.6, H] : [0.5, tint * 0.8, H], wash, 4.7, dark ? 0.01 : -0.01),
    accent: until([L, C, H], wash, 4.6, dark ? 0.01 : -0.01),
    'on-accent': paper,
    pencil: pencil.hex, partner: pencil.partner.hex,
    'partner-soft': toHex(dark ? [0.34, Math.min(pC, 0.07), pH] : [0.91, Math.min(pC, 0.06), pH]),
    good: dark ? '#7FD09A' : '#146C3A', bad: dark ? '#FFA79B' : '#B3261E',
  };
}

// ---------- light or dark ----------
const wantsDark = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
export const isDark = (mode) => (mode === 'dark' || (mode !== 'light' && !!wantsDark?.matches));

export function paint(pencil, mode) {
  const dark = isDark(mode), root = document.documentElement;
  for (const [k, v] of Object.entries(palette(pencil, dark))) root.style.setProperty(`--${k}`, v);
  root.dataset.mode = dark ? 'dark' : 'light';
  root.style.colorScheme = dark ? 'dark' : 'light';
}
export const onSystemChange = (fn) => wantsDark?.addEventListener('change', fn);
