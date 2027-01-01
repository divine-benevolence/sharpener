// Runs one set from the first stop to the last. The pencil at the top gets shorter as you go.
import { makeSet } from './make/set.js';
import { pencilSvg } from './pencil.js';
import { store } from './store.js';
import { h, icon, askAll } from './ui.js';
import { speed } from './stations/speed.js';
import { learn, recall } from './stations/memory.js';
import { crossword } from './stations/crossword.js';
import { know } from './stations/know.js';
import { twist } from './stations/twist.js';
import { word } from './stations/word.js';

const reason = (ctx, puzzles, done) => askAll(ctx, puzzles, (right, of) => done({ score: right / of, text: `${right} of ${of}` }));

export const STATIONS = [
  ['speed', 'Speed', (ctx, set, done) => speed(ctx, set.speed, done)],
  ['learn', 'Memorise', (ctx, set, done) => learn(ctx, set.memory, done)],
  ['reason', 'Reason', (ctx, set, done) => reason(ctx, set.reason, done)],
  ['crossword', 'Crossword', (ctx, set, done) => crossword(ctx, set.crossword, done)],
  ['know', 'Know', (ctx, set, done) => know(ctx, set.know, done)],
  ['twist', 'Twist', (ctx, set, done) => twist(ctx, set.twist, done)],
  ['recall', 'Recall', (ctx, set, done) => recall(ctx, set.memory, done)],
  ['word', 'Word', (ctx, set, done) => word(ctx, set.word, done)],
];

export function play(app, n, pencil, finished) {
  const set = makeSet(n);
  const saved = store.open?.n === n ? store.open : null;
  const results = saved?.results ?? {};
  let at = saved?.at ?? 0, spent = saved?.ms ?? 0, since = Date.now(), onKey = () => {};

  const stage = h('main', { class: 'stage' });
  const where = h('p', { class: 'where' }), bar = h('div', { class: 'run-pencil', role: 'progressbar', 'aria-label': 'Progress', 'aria-valuemin': 0, 'aria-valuemax': STATIONS.length });
  const main = h('div', { class: 'main-action' }), skip = h('button', { type: 'button', class: 'quiet', onclick: () => next(null) }, 'Skip this one');
  document.body.className = 'running';
  app.replaceChildren(
    h('header', { class: 'run-top' }, h('a', { class: 'round', href: '#/', 'aria-label': 'Leave. Your place is kept.' }, icon('close')), bar, where),
    stage,
    h('footer', { class: 'run-bar' }, skip, main));

  const ctx = {
    stage,
    /** Shows or hides the main button. Enter presses it when `focus` is set. */
    action(text, fn, focus) {
      main.replaceChildren();
      // once an answer is in, there is nothing left to skip
      skip.hidden = text === 'Next' || STATIONS[at][0] === 'word';
      if (!text) return;
      const b = h('button', { type: 'button', class: focus ? 'primary' : 'primary faint', onclick: fn }, text);
      main.append(b);
      if (focus && text !== 'Check') b.focus({ preventScroll: true });
    },
    keys(fn) { onKey = fn; },
  };
  const key = (e) => { if (!e.ctrlKey && !e.metaKey && !e.altKey && !/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)) onKey(e); };
  addEventListener('keydown', key);

  function show() {
    const [, name, run] = STATIONS[at];
    onKey = () => {};
    where.textContent = name;
    bar.innerHTML = pencilSvg(pencil, { left: 1 - at / STATIONS.length });
    bar.setAttribute('aria-valuenow', at);
    bar.setAttribute('aria-valuetext', `${name}, stop ${at + 1} of ${STATIONS.length}`);
    ctx.action(null);
    scrollTo(0, 0);
    run(ctx, set, next);
  }
  function next(result) {
    if (STATIONS[at][0] !== 'learn') results[STATIONS[at][0]] = result ?? { score: null, text: 'Skipped' };
    // long breaks do not count as thinking time
    spent += Math.min(Date.now() - since, 5 * 60000); since = Date.now();
    at++;
    if (at < STATIONS.length) { store.open = { n, at, results, ms: spent }; return show(); }
    const { word: closing } = results;
    removeEventListener('keydown', key);
    store.finish(n, { at: Date.now(), ms: spent, sentence: closing.sentence, scores: Object.fromEntries(Object.entries(results).map(([k, r]) => [k, { score: r.score, text: r.text }])) });
    finished();
  }
  show();
  return () => { removeEventListener('keydown', key); stage.replaceChildren(); document.body.className = ''; };
}
