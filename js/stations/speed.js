// Speed: see the middle and the edge in one glance. The flash gets shorter while you keep up.
import { h, say, focusOn, icon } from '../ui.js';
import { store } from '../store.js';

const START = 500, SHORTEST = 34, LONGEST = 1000;

const tip = (kind) => `<svg viewBox="0 0 60 90" aria-hidden="true"><path class="t-wood" d="M14 52 ${kind === 'sharp' ? '27 16h6' : '22 30h16'}L46 52z"/><path class="t-lead" d="${kind === 'sharp' ? 'M25.500 20 30 5l4.500 15z' : 'M21 33c0-9 3-13 9-13s9 4 9 13z'}"/><path class="t-body" d="M14 52q5-5 10.700 0 5.300-5 10.600 0 5.700-5 10.700 0V90H14z"/></svg>`;
const STAR = '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="t-star" d="m20 2 5 12.500 13.500 1-10.400 8.700 3.300 13.300L20 30.200 8.600 37.500l3.300-13.300L1.500 15.500l13.500-1z"/></svg>';
const RING = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle class="t-ring" cx="20" cy="20" r="13"/></svg>';
const PLACES = ['top', 'top right', 'right', 'bottom right', 'bottom', 'bottom left', 'left', 'top left'];
const spot = (i) => { const a = (i / 8) * 2 * Math.PI - Math.PI / 2; return `left:${50 + 41 * Math.cos(a)}%;top:${50 + 41 * Math.sin(a)}%`; };

const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const frame = () => new Promise((ok) => requestAnimationFrame(ok));

export function speed(ctx, trials, done) {
  const heading = h('h2', { class: 'title' }, 'One glance, two things');
  ctx.stage.replaceChildren(h('div', { class: 'question' }, heading,
    h('p', { class: 'prompt' }, 'Something flashes up for a moment. Keep your eyes on the middle and catch both:'),
    h('div', { class: 'legend' },
      h('div', {}, h('div', { class: 'legend-art' }, h('span', { html: tip('sharp') }), h('span', { html: tip('blunt') })), h('p', {}, 'Is the pencil in the middle sharp or blunt?')),
      h('div', {}, h('div', { class: 'legend-art star', html: STAR }), h('p', {}, 'Where on the edge is the star?'))),
    h('p', { class: 'small' }, `${trials.length} flashes. They get shorter as long as you keep up, so mistakes are part of it. This one needs your eyes: skip it if it does not suit you.`)));
  ctx.action('Start', run, true);
  focusOn(heading);

  async function run() {
    ctx.action(null);
    let ms = store.speed ? Math.min(START, store.speed * 1.35) : START, hits = 0;
    const seen = [];
    const field = h('div', { class: 'field' });
    const prompt = h('p', { class: 'prompt center', 'aria-live': 'polite' }, 'Eyes on the cross.');
    const choicesRow = h('div', { class: 'field-answers' });
    const view = h('div', { class: 'question speed' }, prompt, field, choicesRow);
    ctx.stage.replaceChildren(view);
    const alive = () => ctx.stage.contains(view);

    for (const [i, t] of trials.entries()) {
      prompt.textContent = 'Eyes on the cross.';
      choicesRow.replaceChildren(h('p', { class: 'small' }, `${i + 1} of ${trials.length}`));
      field.replaceChildren(h('span', { class: 'cross' }, '+'));
      await wait(i ? 750 : 1300);
      if (!alive()) return;
      const flash = h('div', { class: 'flash' }, h('span', { class: 'middle', html: tip(t.middle) }),
        PLACES.map((_, p) => (p === t.where ? h('span', { class: 'edge', style: spot(p), html: STAR }) : t.crowd && h('span', { class: 'edge', style: spot(p), html: RING }))));
      await frame();
      field.replaceChildren(flash);
      const shown = await frame();
      let now = shown;
      // stop on the frame that comes closest to the time we want
      while (now - shown < ms - 9) now = await frame();
      field.replaceChildren(h('div', { class: 'mask' }));
      const real = now - shown;
      await wait(280);
      if (!alive()) return;
      field.replaceChildren();

      prompt.textContent = 'In the middle: sharp or blunt?';
      const middle = await new Promise((ok) => {
        const buttons = ['sharp', 'blunt'].map((k) => h('button', { type: 'button', class: 'option', onclick: () => ok(k) }, h('span', { class: 'mini', html: tip(k) }), k === 'sharp' ? 'Sharp' : 'Blunt'));
        choicesRow.replaceChildren(...buttons);
        ctx.keys((e) => { if (e.key === '1' || e.key === 's') ok('sharp'); if (e.key === '2' || e.key === 'b') ok('blunt'); });
      });
      if (!alive()) return;
      prompt.textContent = 'Where was the star?';
      choicesRow.replaceChildren();
      const where = await new Promise((ok) => {
        field.replaceChildren(...PLACES.map((name, p) => h('button', { type: 'button', class: 'place', style: spot(p), 'aria-label': `Star at the ${name}`, onclick: () => ok(p) })));
        ctx.keys(() => {});
      });
      if (!alive()) return;
      const a = middle === t.middle, b = where === t.where;
      if (a && b) hits++;
      seen.push(ms);
      field.replaceChildren(h('span', { class: 'middle', html: tip(t.middle) }), h('span', { class: 'edge', style: spot(t.where), html: STAR }));
      prompt.replaceChildren(h('span', { class: a && b ? 'good' : 'bad' }, icon(a && b ? 'right' : 'wrong'), a && b ? `Both, in ${Math.round(real)} ms` : a ? 'The star was here' : b ? `It was ${t.middle}` : 'Missed both'));
      ms = Math.min(LONGEST, Math.max(SHORTEST, a && b ? ms * 0.8 : ms * 1.28));
      await wait(a && b ? 650 : 1100);
      if (!alive()) return;
    }
    const last = seen.slice(-7), level = Math.round(last.reduce((s, x) => s + x, 0) / last.length);
    const before = store.speed;
    store.speed = level;
    ctx.stage.replaceChildren(h('div', { class: 'question' },
      h('h2', { class: 'title' }, `You needed about ${level} ms`),
      h('p', { class: 'prompt' }, `You caught both things in ${hits} of ${trials.length} flashes. A blink takes about 150 ms.`),
      h('p', {}, before ? (level < before * 0.95 ? `Last time it was ${before} ms, so you are quicker today.` : level > before * 1.05 ? `Last time it was ${before} ms. Sleep, light and the screen all move this number, so watch the trend and not the day.` : `That is about the same as last time.`) : 'Next time starts near this speed. Of all brain exercises, speed training has the best long-term evidence.')));
    say(`You needed about ${level} milliseconds.`);
    ctx.action('Next', () => done({ score: hits / trials.length, text: `${level} ms` }), true);
  }
}
