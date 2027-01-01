import { setAt, opensAt, closesAt, dayOf, windowOf, clockTime, dayAndTime, timeLeft } from './clock.js';
import { pencilOf, paint, onSystemChange } from './theme.js';
import { pencilSvg, drawShaving, growShaving } from './pencil.js';
import { store } from './store.js';
import { h, icon } from './ui.js';
import { play } from './play.js';
import { results } from './results.js';
import { evidence, remind, tin } from './pages.js';

const app = document.getElementById('app');
let leave = () => {}, dressed = 1;

const MODES = { auto: 'Auto', light: 'Light', dark: 'Dark' };

/** Dresses the site in the colour of set n. */
export function dress(n) {
  dressed = n;
  const pencil = pencilOf(n);
  paint(pencil, store.mode);
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--ground').trim();
  return pencil;
}

export function top(here) {
  const link = (href, text) => h('a', { href, 'aria-current': href === here ? 'page' : undefined }, text);
  return h('header', { class: 'top' },
    h('a', { class: 'brand', href: '#/' }, 'Sharpener'),
    h('nav', { 'aria-label': 'Main' }, link('#/tin', 'Your tin'), link('#/evidence', 'Evidence'), link('#/remind', 'Remind me')));
}

export function bottom() {
  const pick = h('select', { id: 'mode', onchange: (e) => { store.mode = e.target.value; dress(dressed); } }, Object.entries(MODES).map(([k, v]) => h('option', { value: k, selected: store.mode === k }, v)));
  return h('footer', { class: 'bottom' },
    h('p', {}, 'Free, open, and without an account. Everything you do stays in this browser. ', h('a', { href: 'https://github.com/divine-benevolence/sharpener' }, 'Source and corrections')),
    h('label', { for: 'mode' }, 'Brightness ', pick));
}

// What does more for the mind than any puzzle on this site.
const OUTSIDE = [
  ['Move', 'Walk fast, climb stairs, dance, carry things. Outdoors if you can.'],
  ['See people', 'Talk, eat and laugh with others. Being isolated is a risk in itself.'],
  ['Sleep well', 'The brain stores the day’s learning at night.'],
  ['Hear and see clearly', 'Have your hearing and eyes tested, and wear what helps.'],
  ['Look after your heart', 'Know your blood pressure, cholesterol and blood sugar. Do not smoke, and go easy on alcohol.'],
  ['Eat real food', 'More vegetables, beans, nuts and fish, and fewer things from a packet.'],
];

const STOPS = [
  ['Speed', 'Catch two things in one flash. The flash keeps getting shorter.'],
  ['Memorise', 'Faces, a list, a shelf or a message. Hold on to it.'],
  ['Reason', 'One puzzle with numbers, one with shapes, one with words.'],
  ['Crossword', 'Six words that cross.'],
  ['Know', 'A question with a story, a quick fact, and four events in order.'],
  ['Twist', 'A riddle, an estimate, a proverb in pieces or a tangle of words.'],
  ['Recall', 'Bring back what you took in at the start.'],
  ['Word', 'One word you have probably never met.'],
];

function home() {
  const n = setAt(), pencil = dress(n), day = dayOf(n), done = store.result(n), open = store.open?.n === n;
  const shaving = h('canvas', { class: 'shaving', role: 'img', 'aria-label': `A curl of pencil shaving with a ${pencil.name} edge` });
  const left = h('strong');
  const tick = () => { if (setAt() !== n) return route(); left.textContent = timeLeft(closesAt(n) - Date.now()); };
  const windows = [0, 1, 2, 3].map((w) => {
    const k = day * 4 + w + 1, mine = store.result(k), state = mine ? 'done' : k === n ? 'now' : k < n ? 'past' : 'later';
    const text = { done: 'Done', now: 'Open now', past: 'Still open to you', later: 'Not yet' }[state];
    const inner = [h('span', { class: 'when' }, `${clockTime(opensAt(k))} to ${clockTime(closesAt(k))}`), h('span', { class: 'no' }, `No. ${k}`), h('span', { class: 'state' }, mine && icon('right'), text)];
    return h('li', { class: state }, k <= n ? h('a', { href: `#/set/${k}` }, inner) : h('div', {}, inner));
  });

  app.replaceChildren(
    h('div', { class: 'hero' }, top('#/'),
      h('div', { class: 'hero-text' },
        h('h1', {}, 'Ten minutes a day to keep your mind sharp'),
        h('p', { class: 'lead' }, 'Everyone on Earth gets the same set. A new one arrives every six hours, and no set comes back.'),
        h('p', { class: 'beyond' }, 'This is good practice, but most of what keeps a mind well happens off the screen. ', h('button', { type: 'button', onclick: () => document.getElementById('outside').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }, 'See what matters more')),
        h('a', { class: 'start', href: `#/set/${n}` }, done ? `See set No. ${n}` : open ? `Go on with set No. ${n}` : `Start set No. ${n}`),
        h('p', { class: 'left' }, 'The next set opens in ', left)),
      shaving,
      h('div', { class: 'hero-pencil', html: pencilSvg(pencil, { stamp: `${pencil.name.toUpperCase()}   No. ${n}` }) }),
      h('p', { class: 'pigment' }, h('strong', {}, `Today’s pencil is ${pencil.name}. `), pencil.story)),
    h('main', { class: 'page' },
      h('section', {}, h('h2', {}, 'Today’s four sets'), h('p', {}, 'One is enough. The times are your own, but the questions are the same in Lima, Lagos and Lahore.'), h('ul', { class: 'windows' }, windows)),
      h('section', { class: 'outside', id: 'outside' }, h('h2', {}, 'The bigger part happens off this screen'),
        h('p', {}, 'Puzzles mostly make you better at puzzles. If you have only ten minutes today and have not moved yet, go for a walk and leave the set for later. It will still be here.'),
        h('ul', {}, OUTSIDE.map(([a, b]) => h('li', {}, h('strong', {}, a), h('span', {}, b)))),
        h('a', { class: 'more', href: '#/evidence' }, 'Read the evidence')),
      h('section', {}, h('h2', {}, 'What is in the ten minutes'), h('ol', { class: 'stops' }, STOPS.map(([a, b]) => h('li', {}, h('strong', {}, a), h('span', {}, b))))),
      h('section', { class: 'honest' }, h('h2', {}, 'Let your calendar nag you'),
        h('p', {}, 'There is no app and no login, so the site cannot call you back. Your calendar can.'),
        h('a', { class: 'more', href: '#/remind' }, 'Set a daily reminder'))),
    bottom());

  growShaving(shaving, n, pencil);
  const redraw = () => drawShaving(shaving, n, pencil);
  addEventListener('resize', redraw);
  tick();
  const timer = setInterval(tick, 20000);
  leave = () => { clearInterval(timer); removeEventListener('resize', redraw); };
}

function closed(n) {
  dress(setAt());
  app.replaceChildren(h('div', { class: 'plain' }, top(), h('main', { class: 'page narrow' }, h('h1', {}, `Set No. ${n} is not open yet`), h('p', {}, `It opens on ${dayAndTime(opensAt(n))}, for everybody at once.`), h('a', { class: 'start', href: '#/' }, 'See what is open'))));
}

function route() {
  leave(); leave = () => {};
  const [, page = '', arg, extra] = location.hash.split('/');
  document.body.className = '';
  if (page === 'set' && /^\d{1,7}$/.test(arg) && +arg >= 1) {
    const n = +arg;
    if (n > setAt()) closed(n);
    else if (store.result(n) && extra !== 'again') results(app, n, dress(n));
    else leave = play(app, n, dress(n), () => { if (extra) location.hash = `#/set/${n}`; else route(); });
  } else if (page === 'tin') { const p = dress(setAt()); tin(app, p); }
  else if (page === 'evidence') { dress(setAt()); evidence(app); }
  else if (page === 'remind') { dress(setAt()); remind(app); }
  else home();
  scrollTo(0, 0);
}

addEventListener('hashchange', route);
onSystemChange(() => dress(dressed));
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
