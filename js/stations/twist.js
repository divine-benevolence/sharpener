// The twist: a riddle, an estimate, a proverb in pieces, or a tangle of words.
import { h, focusOn, icon, say } from '../ui.js';

const nice = (x) => { const d = Math.max(0, 2 - Math.floor(Math.log10(Math.abs(x) || 1))); return Number(x.toFixed(Math.min(3, d))).toLocaleString('en', { maximumFractionDigits: 3 }); };

const PLAY = {
  riddle(ctx, t, done) {
    const heading = h('h2', { class: 'riddle' }, t.riddle), after = h('div', { class: 'note', role: 'status' });
    const hint = h('button', { type: 'button', class: 'quiet', onclick: () => hint.replaceWith(h('p', { class: 'hint' }, t.hint)) }, 'Give me a hint');
    ctx.stage.replaceChildren(h('div', { class: 'question' }, h('p', { class: 'label' }, 'Riddle'), heading, hint, after));
    focusOn(heading);
    ctx.action('Turn it over', () => {
      hint.remove();
      const end = (had) => done({ score: had ? 1 : 0, text: had ? 'Riddle solved' : 'Riddle missed' });
      after.append(h('p', { class: 'answer' }, t.answer), h('p', {}, 'Did you have it?'), h('div', { class: 'options grid-2' },
        h('button', { type: 'button', class: 'option', onclick: () => end(true) }, 'I had it'), h('button', { type: 'button', class: 'option', onclick: () => end(false) }, 'Not this time')));
      ctx.action(null);
    }, true);
  },

  estimate(ctx, t, done) {
    const a = Math.log(t.low), b = Math.log(t.high), value = (x) => Math.exp(a + (x / 1000) * (b - a));
    const round = (x) => Number(x.toPrecision(2));
    const shown = h('output', { class: 'guess' }), heading = h('h2', { class: 'title' }, t.ask), note = h('div', { class: 'note', role: 'status' });
    const write = () => { const v = round(value(slider.value)); shown.textContent = `${nice(v)} ${t.unit}`; slider.setAttribute('aria-valuetext', shown.textContent); };
    const slider = h('input', { type: 'range', min: 0, max: 1000, value: 500, 'aria-label': 'Your guess', oninput: write });
    const scale = h('div', { class: 'scale' }, slider);
    ctx.stage.replaceChildren(h('div', { class: 'question' }, h('p', { class: 'label' }, 'Estimate'), heading, h('p', { class: 'prompt' }, 'Do not look it up. Reason your way to it, then slide.'), shown, scale, h('div', { class: 'ends' }, h('span', {}, nice(t.low)), h('span', {}, nice(t.high))), note));
    write(); focusOn(heading);
    ctx.action('Lock it in', () => {
      const guess = round(value(slider.value)), off = guess > t.value ? guess / t.value : t.value / guess;
      const score = off <= 1.25 ? 1 : off <= 1.7 ? 0.75 : off <= 2.6 ? 0.5 : off <= 5 ? 0.25 : 0;
      slider.disabled = true;
      const x = (Math.log(t.value) - a) / (b - a);
      scale.append(h('span', { class: 'truth', style: `--x:${x}` }));
      note.append(h('p', { class: 'answer' }, `${nice(t.value)} ${t.unit}`),
        h('p', { class: 'verdict' }, off <= 1.25 ? 'Remarkably close.' : `You were ${nice(Number(off.toPrecision(2)))} times too ${guess > t.value ? 'high' : 'low'}.`), h('p', {}, t.why));
      ctx.action('Next', () => done({ score, text: off <= 1.25 ? 'Estimate spot on' : `Estimate ${Number(off.toPrecision(2)).toLocaleString('en')}× off` }), true);
    }, true);
  },

  proverb(ctx, t, done) {
    let at = 1, slips = 0;
    const line = h('p', { class: 'proverb' }, t.words[0]), heading = h('h2', { class: 'title' }, 'Put the proverb together'), note = h('div', { class: 'note', role: 'status' });
    const tiles = t.tiles.map((w) => h('button', { type: 'button', class: 'tile', onclick: (e) => tap(e.currentTarget, w) }, w));
    const bank = h('div', { class: 'tiles loose' }, tiles);
    ctx.stage.replaceChildren(h('div', { class: 'question' }, h('p', { class: 'label' }, 'Proverb'), heading, h('p', { class: 'prompt' }, 'The first word is in place. Tap the others in order.'), line, bank, note));
    focusOn(heading);
    const end = () => {
      bank.remove(); line.textContent = t.text;
      note.append(h('p', { class: 'source' }, t.where), h('p', {}, t.meaning));
      ctx.action('Next', () => done({ score: Math.max(0, 1 - slips * 0.25), text: slips ? `Proverb, ${slips} ${slips === 1 ? 'slip' : 'slips'}` : 'Proverb, no slips' }), true);
    };
    ctx.action('Show it', () => { slips = 4; end(); });
    function tap(b, w) {
      if (w !== t.words[at]) { slips++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); say(`Not ${w}`); return; }
      b.disabled = true; b.classList.add('used'); line.append(` ${w}`); at++;
      if (at === t.words.length) end();
    }
  },

  threads(ctx, t, done) {
    const heading = h('h2', { class: 'title' }, 'Find the three threads'), note = h('p', { class: 'small', role: 'status' }, 'Choose four words that belong together.');
    const found = h('div', { class: 'threads' }), chosen = new Set(), open = new Set(t.groups);
    let misses = 0;
    const buttons = new Map(t.tiles.map((w) => [w, h('button', { type: 'button', class: 'tile', 'aria-pressed': 'false', onclick: () => pick(w) }, w)]));
    const board = h('div', { class: 'tiles' }, [...buttons.values()]);
    ctx.stage.replaceChildren(h('div', { class: 'question' }, h('p', { class: 'label' }, 'Threads'), heading, h('p', { class: 'prompt' }, 'Twelve words, three hidden links, four words each. You may miss four times.'), found, board, note));
    ctx.action(null); focusOn(heading);
    const show = (g, own) => { open.delete(g); g.words.forEach((w) => buttons.get(w).remove()); found.append(h('div', { class: `thread${own ? '' : ' given'}` }, h('strong', {}, g.name), h('span', {}, g.words.join(', ')))); };
    function pick(w) {
      if (chosen.has(w)) chosen.delete(w); else if (chosen.size < 4) chosen.add(w);
      buttons.get(w).setAttribute('aria-pressed', chosen.has(w));
      if (chosen.size === 4) ctx.action('Check', check, true); else ctx.action(null);
    }
    function check() {
      const g = [...open].find((x) => x.words.every((w) => chosen.has(w)));
      const near = [...open].some((x) => x.words.filter((w) => chosen.has(w)).length === 3);
      if (g) { show(g, true); note.textContent = `Yes: ${g.name}.`; } else { misses++; note.textContent = `${near ? 'Three of these belong together.' : 'Not a thread.'} ${misses >= 4 ? '' : `${4 - misses} ${misses === 3 ? 'miss' : 'misses'} left.`}`; }
      if (g) chosen.clear();
      for (const [w, b] of buttons) b.setAttribute('aria-pressed', chosen.has(w));
      ctx.action(null);
      if (chosen.size === 4) ctx.action('Check', check, true);
      if (open.size === 1 && g) { [...open].forEach((x) => show(x, true)); return end(3); }
      if (!open.size) return end(3);
      if (misses >= 4) { const own = 3 - open.size; [...open].forEach((x) => show(x, false)); end(own); }
    }
    function end(own) {
      board.remove(); note.textContent = own === 3 ? 'All three threads.' : `You found ${own} of 3.`;
      ctx.action('Next', () => done({ score: own / 3, text: `Threads ${own} of 3` }), true);
    }
  },
};

export const twist = (ctx, t, done) => PLAY[t.kind](ctx, t, done);
