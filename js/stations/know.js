// Knowledge: a question with a story, a quick fact, and four events to put in order.
import { h, ask, focusOn, icon } from '../ui.js';
import { yearName } from '../make/know.js';

export function know(ctx, k, done) {
  let points = 0;
  ask(ctx, { ...k.question, label: k.question.title, title: k.question.prompt, prompt: null }, (a) => {
    points += a ? 1 : 0;
    ask(ctx, { ...k.fact, label: k.fact.title, title: k.fact.prompt, prompt: null }, (b) => {
      points += b ? 1 : 0;
      order(ctx, k.timeline, (c) => { points += c ? 1 : 0; done({ score: points / 3, text: `${points} of 3` }); });
    });
  });
}

function order(ctx, t, done) {
  const picked = [], heading = h('h2', { class: 'title' }, t.title), status = h('div', { class: 'note', role: 'status' });
  const buttons = t.events.map((e, i) => h('button', { type: 'button', class: 'option event', onclick: () => toggle(i) }, h('span', { class: 'rank' }), h('span', {}, e.text)));
  const holder = h('div', { class: 'options' }, buttons);
  ctx.stage.replaceChildren(h('div', { class: 'question' }, h('p', { class: 'label' }, 'Timeline'), heading, h('p', { class: 'prompt' }, t.prompt), holder, status));
  ctx.action(null);
  ctx.keys((e) => { const i = Number(e.key) - 1; if (buttons[i] && !buttons[i].disabled) toggle(i); });
  focusOn(heading);

  function toggle(i) {
    const p = picked.indexOf(i);
    if (p >= 0) picked.splice(p, 1); else picked.push(i);
    buttons.forEach((b, j) => { const n = picked.indexOf(j); b.querySelector('.rank').textContent = n < 0 ? '' : n + 1; b.classList.toggle('chosen', n >= 0); b.setAttribute('aria-label', `${t.events[j].text}${n < 0 ? '' : `, chosen as number ${n + 1}`}`); });
    if (picked.length === 4) ctx.action('Check', check, true); else ctx.action(null);
  }
  function check() {
    const real = [...t.events].sort((a, b) => a.year - b.year);
    const mine = picked.map((i) => t.events[i]);
    const ok = real.every((e, i) => e === mine[i]);
    holder.replaceChildren(...real.map((e, i) => { const fits = e === mine[i]; return h('div', { class: `option event done ${fits ? 'is-right' : 'is-wrong'}` }, h('span', { class: 'year' }, yearName(e.year)), h('span', {}, e.text), icon(fits ? 'right' : 'wrong')); }));
    status.append(h('p', { class: `verdict ${ok ? 'good' : 'bad'}` }, ok ? 'Right.' : 'Not quite.'), h('p', {}, ok ? 'All four in order.' : 'This is the order. A cross marks the places where yours was different.'));
    ctx.action('Next', () => done(ok), true);
    status.scrollIntoView({ block: 'nearest' });
  }
}
