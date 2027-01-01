// The pencil and its shavings. Both are drawn, never loaded.
import { rng } from './rng.js';

let uid = 0;

const PATTERN = {
  plain: () => '',
  stripe: (c) => `<rect y="21" width="1000" height="18" fill="${c}"/>`,
  bands: (c) => Array.from({ length: 6 }, (_, i) => `<rect x="${760 + i * 26}" width="${14 - i * 2}" height="60" fill="${c}"/>`).join(''),
  dots: (c) => Array.from({ length: 48 }, (_, i) => `<circle cx="${i * 21 + 8}" cy="${i % 2 ? 24 : 36}" r="3.500" fill="${c}"/>`).join(''),
  chevron: (c) => `<path d="${Array.from({ length: 24 }, (_, i) => `M${i * 42} 20l14 10-14 10h9l14-10-14-10z`).join('')}" fill="${c}"/>`,
};

/**
 * A pencil lying on its side, tip to the right. `left` is how much of it is still there, from 0 to 1.
 * It is always drawn 1,000 wide, so a shorter pencil leaves room at the right-hand end.
 */
export function pencilSvg(pencil, { left = 1, stamp = '' } = {}) {
  const id = `p${++uid}`, body = 110 + 770 * left, wood = body + 78, tip = body + 118;
  const paint = pencil.hex, partner = pencil.partner.hex;
  return `<svg class="pencil" viewBox="0 0 1000 60" aria-hidden="true">
  <defs><clipPath id="${id}"><path d="M0 4a4 4 0 0 1 4-4H${body}q12 10 0 20 14 10 0 20 12 10 0 20H4a4 4 0 0 1-4-4z"/></clipPath></defs>
  <path d="M${body - 4} 0 ${tip} 30 ${body - 4} 60z" fill="#E6BD8D"/><path d="M${body - 4} 40 ${tip} 30 ${body - 4} 60z" fill="#B98A5C" opacity=".55"/><path d="M${body - 4} 0 ${tip} 30 ${body - 4} 20z" fill="#fff" opacity=".28"/>
  <path d="M${wood + 8} 22.100 ${tip} 30 ${wood + 8} 37.900z" fill="#2E2C31"/>
  <g clip-path="url(#${id})"><rect width="1000" height="60" fill="${paint}"/>${PATTERN[pencil.pattern](partner)}
  <rect width="1000" height="20" fill="#fff" opacity=".2"/><rect y="40" width="1000" height="20" fill="#000" opacity=".24"/>
  <rect width="34" height="60" fill="${partner}"/><rect width="34" height="20" fill="#fff" opacity=".2"/><rect y="40" width="34" height="20" fill="#000" opacity=".24"/><rect x="34" width="7" height="60" fill="#F4E9D2"/></g>
  ${stamp ? `<text class="stamp" x="66" y="36.500"><tspan class="maker">SHARPENER   </tspan>${stamp}</text>` : ''}</svg>`;
}

const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const parse = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/**
 * A curl of cedar with a painted edge: a fluted ribbon that winds around a cone, seen at an angle.
 * Every set number has a shaving of its own. `grown` runs from 0 to 1 while it is being cut.
 */
export function drawShaving(canvas, seed, pencil, grown = 1) {
  const size = canvas.clientWidth || 200, ratio = Math.min(2, globalThis.devicePixelRatio || 1);
  if (canvas.width !== Math.round(size * ratio)) canvas.width = canvas.height = Math.round(size * ratio);
  const ctx = canvas.getContext('2d'), W = canvas.width;
  ctx.clearRect(0, 0, W, W);
  const r = rng('shaving', seed);
  const turns = 1.05 + r.next() * 0.75, flutes = r.int(9, 15), depth = 0.05 + r.next() * 0.045;
  const tilt = 0.5 + r.next() * 0.45, spin = r.next() * 6.283, lift = 0.26 + r.next() * 0.2, wobble = 0.03 + r.next() * 0.05;
  const paint = parse(pencil.hex), partner = parse(pencil.partner.hex);
  const woods = [[240, 203, 160], [222, 176, 128]];
  const STEPS = Math.round((size > 260 ? 250 : 130) * turns), BANDS = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.79, 0.88, 0.915, 1];
  const cosT = Math.cos(tilt), sinT = Math.sin(tilt);

  const point = (a, s) => {
    const k = a / (turns * 6.283), outer = (0.27 + 0.19 * k) * (1 + wobble * Math.sin(a * 2.3 + spin));
    const inner = 0.05 + 0.03 * k, rad = inner + (outer - inner) * s;
    const z = depth * s * s * Math.sin(a * flutes) + lift * (k - 0.5) - 0.12 * s;
    const x = rad * Math.cos(a + spin), y = rad * Math.sin(a + spin);
    return [x, y * cosT - z * sinT, y * sinT + z * cosT];
  };
  const quads = [], total = turns * 6.283 * Math.max(0.02, grown), da = (turns * 6.283) / STEPS;
  for (let a = 0, i = 0; a < total; a += da, i++) {
    const grain = Math.sin(i * 1.7 + spin) * 0.5 + Math.sin(i * 0.37) * 0.5;
    for (let b = 0; b < BANDS.length - 1; b++) {
      const p = point(a, BANDS[b]), q = point(a, BANDS[b + 1]), u = point(a + da * 1.15, BANDS[b + 1]), v = point(a + da * 1.15, BANDS[b]);
      const e = [u[0] - p[0], u[1] - p[1], u[2] - p[2]], f = [q[0] - v[0], q[1] - v[1], q[2] - v[2]];
      let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
      const len = Math.hypot(...n) || 1; n = n.map((x) => x / len);
      const light = Math.abs(n[0] * -0.42 + n[1] * -0.5 + n[2] * 0.76);
      const base = b === 10 ? paint : b === 9 ? partner : mix(woods[0], woods[1], 0.5 + grain * 0.35);
      const shade = 0.5 + 0.62 * light;
      const c = base.map((x) => Math.round(Math.min(255, x * shade + (light > 0.93 ? 14 : 0))));
      quads.push([p[2] + q[2] + u[2] + v[2], `rgb(${c})`, p, q, u, v]);
    }
  }
  quads.sort((x, y) => x[0] - y[0]);
  const at = ([x, y]) => [(0.5 + x) * W, (0.5 + y) * W];
  ctx.lineWidth = ratio * 0.7; ctx.lineJoin = 'round';
  for (const [, colour, ...pts] of quads) {
    ctx.fillStyle = ctx.strokeStyle = colour;
    ctx.beginPath();
    pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...at(p)));
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
}

/** Cuts the shaving in front of the viewer, once. */
export function growShaving(canvas, seed, pencil, ms = 1400) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return drawShaving(canvas, seed, pencil);
  const start = performance.now();
  const frame = (now) => {
    if (!canvas.isConnected) return;
    const t = Math.min(1, (now - start) / ms);
    drawShaving(canvas, seed, pencil, 1 - (1 - t) ** 3);
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
