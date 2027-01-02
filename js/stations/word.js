// The last stop: older words come back, and a new one is added.
import { h, ask, focusOn, icon } from '../ui.js';

const hear = (word) => {
  if (!('speechSynthesis' in globalThis)) return null;
  return h('button', { type: 'button', class: 'quiet', onclick: () => { const u = new SpeechSynthesisUtterance(word); u.lang = 'en-GB'; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); } }, icon('sound'), 'Hear it');
};

export function wordCard(w) {
  return h('div', { class: 'word-card' }, h('h2', { class: 'big-word' }, w.word), h('div', { class: 'word-meta' }, h('span', {}, w.part), hear(w.word)), h('p', { class: 'meaning' }, w.meaning), h('p', { class: 'hook' }, w.note));
}

export function word(ctx, { today, back }, done) {
  let right = 0;
  const older = (i) => {
    if (i === back.length) return guess();
    const w = back[i];
    ask(ctx, { ...w, label: `${w.when}. Do you know it?`, title: w.word, word: true, why: w.note }, (ok) => { right += ok ? 1 : 0; older(i + 1); });
  };
  const guess = () => ask(ctx, { ...today, label: 'New today. Guess before you know', title: today.word, word: true, quick: true }, card);
  const card = () => {
    const box = h('textarea', { id: 'sentence', rows: 2, maxlength: 240, placeholder: `Today I noticed…` });
    ctx.stage.replaceChildren(h('div', { class: 'question' }, h('p', { class: 'label' }, 'The word to take with you'), wordCard(today),
      h('label', { for: 'sentence', class: 'prompt' }, 'Use it once, about your own day. Words you use are words you keep.'), box));
    focusOn(ctx.stage.querySelector('h2'));
    ctx.action('Finish', () => done({ score: back.length ? right / back.length : 1, text: back.length ? `${right} of ${back.length} old words` : 'First word', word: today.word, sentence: box.value.trim() || undefined }), true);
  };
  older(0);
}
