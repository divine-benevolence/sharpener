// What you see when a set is done: your shaving, how it went, and what to do with it.
import { closesAt, setAt, timeLeft, dayOf } from './clock.js';
import { growShaving } from './pencil.js';
import { store } from './store.js';
import { h, copy, icon } from './ui.js';
import { wordOf } from './make/word.js';
import { wordCard } from './stations/word.js';
import { STATIONS } from './play.js';
import { top, bottom } from './app.js';
import TALK from '../data/talk.js';
import DOSES from '../data/doses.js';

export const SITE = 'https://divine-benevolence.github.io/sharpener/';

function shareText(n, pencil, r) {
  const marks = STATIONS.filter(([k]) => r.scores[k]).map(([k, name]) => `${name}: ${r.scores[k].text}`);
  return `Sharpener No. ${n}, ${pencil.name}\n${marks.join('\n')}\nSame questions, your turn: ${SITE}#/set/${n}`;
}

export function results(app, n, pencil) {
  const r = store.result(n), dose = DOSES[(n - 1) % DOSES.length], talk = TALK[(n - 1) % TALK.length], min = Math.max(1, Math.round(r.ms / 60000));
  const curl = h('canvas', { class: 'shaving', role: 'img', 'aria-label': 'Your shaving from this set' });
  const text = shareText(n, pencil, r), told = h('p', { class: 'small', role: 'status' });
  const share = async () => {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ text }); } catch { /* closed by the person */ } return; }
    told.textContent = (await copy(text)) ? 'Copied. Paste it to a friend.' : 'Your browser did not allow copying.';
  };
  app.replaceChildren(
    h('div', { class: 'hero result' }, top(),
      h('div', { class: 'hero-text' }, h('h1', {}, 'Sharpened'), h('p', { class: 'lead' }, `Set No. ${n}, in ${min} ${min === 1 ? 'minute' : 'minutes'}. This shaving is yours. No other set makes one like it.`),
        h('button', { type: 'button', class: 'start', onclick: share }, 'Send it to a friend'), told), curl),
    h('main', { class: 'page' },
      h('div', { class: 'pair' },
        h('section', {}, h('h2', {}, 'How it went'), h('table', { class: 'scores' }, h('tbody', {}, STATIONS.filter(([k]) => r.scores[k]).map(([k, name]) => h('tr', {}, h('th', { scope: 'row' }, name), h('td', {}, r.scores[k].text)))))),
        h('section', {}, h('h2', {}, 'Your word'), wordCard(wordOf(n)), r.sentence && h('p', { class: 'mine' }, `You wrote: ${r.sentence}`))),
      h('section', { class: 'dose' }, h('h2', {}, 'Now leave the screen'), h('p', { class: 'dose-what' }, dose.what), h('p', {}, dose.why), h('p', { class: 'small' }, 'This counts for more than your score. Moving, sleeping, seeing people and looking after your heart, ears and eyes are the bigger part of keeping a mind well.')),
      h('section', { class: 'honest' }, h('h2', {}, 'To talk about'), h('p', { class: 'talk' }, talk), h('p', { class: 'small' }, 'Everyone who did this set got this question too.')),
      h('section', { class: 'honest' }, h('h2', {}, 'What next'), h('p', {}, n === setAt() ? `That is enough for today. If you want more, the next set opens in ${timeLeft(closesAt(n) - Date.now())}.` : 'This was an earlier set. The current one is waiting.'),
        h('p', { class: 'links' }, h('a', { class: 'more', href: '#/' }, 'Back to today'), h('a', { class: 'more', href: '#/remind' }, 'Remind me tomorrow'), h('a', { class: 'more', href: `#/set/${n}/again` }, 'Do this set again')))),
    bottom());
  growShaving(curl, n, pencil, 1800);
}
