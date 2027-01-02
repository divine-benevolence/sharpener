// Memory: take something in now, and bring it back at the end of the set.
import { h, say, focusOn, askAll, icon } from '../ui.js';
import { ICONS } from '../icons.js';

const shelf = (fill) => h('div', { class: 'shelf' }, Array.from({ length: 16 }, (_, i) => fill(i)));
const picture = (thing) => [h('span', { html: ICONS[thing] }), h('span', { class: 'thing' }, thing)];

const SHOW = {
  people: (m) => h('ul', { class: 'people' }, m.people.map((p) => h('li', {}, h('div', { class: 'portrait', html: p.face }), h('strong', {}, p.name), h('span', {}, p.trait)))),
  list: (m) => h('ul', { class: 'word-list' }, m.words.map((w) => h('li', {}, w))),
  places: (m) => shelf((i) => { const s = m.spots.find((x) => x.cell === i); return h('div', { class: 'slot' }, s && picture(s.thing)); }),
  message: (m) => h('blockquote', { class: 'message' }, m.text.map((t) => h('p', {}, t))),
};

export function learn(ctx, m, done) {
  const heading = h('h2', { class: 'title' }, m.title), fill = h('span'), clock = h('p', { class: 'small' }, `${m.seconds} seconds, but nobody is rushing you.`);
  const view = h('div', { class: 'question' }, heading,
    h('p', { class: 'prompt' }, 'Take this in. You will need it at the end, after everything else.'),
    SHOW[m.kind](m),
    h('p', { class: 'tip' }, h('strong', {}, 'Try this. '), m.tip),
    h('div', { class: 'timer' }, fill), clock);
  ctx.stage.replaceChildren(view);
  focusOn(heading);
  fill.style.animationDuration = `${m.seconds}s`;
  fill.addEventListener('animationend', () => { clock.textContent = 'Time. Move on when you are ready.'; });
  ctx.action('I have it', () => done(null), true);
}

const RECALL = {
  people(ctx, m, done) { askAll(ctx, m.questions.map((q) => ({ ...q, title: q.ask, ask: null, quick: true })), done); },
  message(ctx, m, done) { askAll(ctx, m.questions.map((q) => ({ ...q, title: q.ask, ask: null, quick: true })), done); },

  list(ctx, m, done) {
    const picked = new Set(), heading = h('h2', { class: 'title' }, 'Which eight were on the list?'), count = h('p', { class: 'small', role: 'status' }, 'None chosen yet');
    const buttons = m.grid.map((w) => h('button', { type: 'button', class: 'tile', 'aria-pressed': 'false', onclick: (e) => {
      if (picked.has(w)) picked.delete(w); else if (picked.size < 8) picked.add(w);
      e.currentTarget.setAttribute('aria-pressed', picked.has(w));
      count.textContent = `${picked.size} of 8 chosen`;
    } }, w));
    ctx.stage.replaceChildren(h('div', { class: 'question' }, heading, h('p', { class: 'prompt' }, 'Before you look: say as many as you can. Then tap them.'), h('div', { class: 'tiles' }, buttons), count));
    focusOn(heading);
    ctx.action('Check', () => {
      let right = 0;
      buttons.forEach((b, i) => {
        const w = m.grid[i], was = m.words.includes(w), got = picked.has(w);
        b.disabled = true;
        if (was && got) { right++; b.classList.add('is-right'); } else if (was) b.classList.add('is-missed'); else if (got) b.classList.add('is-wrong');
        if (was || got) b.append(icon(was ? 'right' : 'wrong'));
      });
      count.textContent = `${right} of 8. Dashed ones were on the list too.`;
      ctx.action('Next', () => done(right, 8), true);
    }, true);
  },

  places(ctx, m, done) {
    const answers = new Map();
    const heading = h('h2', { class: 'title' }), asked = h('div', { class: 'asked' });
    const board = shelf((i) => h('button', { type: 'button', class: 'slot', 'aria-label': `Row ${Math.floor(i / 4) + 1}, place ${(i % 4) + 1}`, onclick: () => put(i) }));
    const note = h('p', { class: 'small', role: 'status' });
    ctx.stage.replaceChildren(h('div', { class: 'question' }, heading, asked, board, note));
    ctx.action(null);
    const next = () => {
      const s = m.spots[answers.size];
      if (s) { heading.textContent = `Where was the ${s.thing}?`; asked.innerHTML = ICONS[s.thing]; focusOn(heading); return; }
      heading.textContent = 'This is how it was';
      asked.remove();
      let right = 0;
      [...board.children].forEach((b, i) => {
        b.disabled = true; b.replaceChildren(); b.classList.remove('taken');
        const real = m.spots.find((x) => x.cell === i);
        if (!real) return;
        const ok = answers.get(real.thing) === i;
        if (ok) right++;
        b.classList.add(ok ? 'is-right' : 'is-missed');
        b.append(...picture(real.thing));
      });
      note.textContent = `${right} of ${m.spots.length} in the right place.`;
      ctx.action('Next', () => done(right, m.spots.length), true);
    };
    const put = (i) => {
      const b = board.children[i], s = m.spots[answers.size];
      if (!s || b.classList.contains('taken')) return;
      answers.set(s.thing, i); b.classList.add('taken'); b.append(...picture(s.thing));
      next();
    };
    next();
  },
};

export function recall(ctx, m, done) {
  RECALL[m.kind](ctx, m, (right, of) => { say(`${right} of ${of}`); done({ score: right / of, text: `${right} of ${of}` }); });
}
