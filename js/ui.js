// Small helpers for building the page.
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v; // only ever used for drawings made in this code
    else if (k === 'style') el.style.cssText = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...children.flat(9).filter((c) => c !== undefined && c !== null && c !== false));
  return el;
}

const line = (d) => `<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
export const glyph = {
  right: line('M4 13l5 5L20 6'), wrong: line('M6 6l12 12M18 6L6 18'), close: line('M6 6l12 12M18 6L6 18'),
  back: line('M14 5l-7 7 7 7'), next: line('M10 5l7 7-7 7'), erase: line('M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4'),
  sound: line('M4 9v6h4l5 4V5L8 9zM16 9c1.500 2 1.500 4 0 6M18.500 6.500c3 3.500 3 7.500 0 11'),
};
export const icon = (name) => h('span', { class: 'glyph-box', html: glyph[name] });

/** Puts a drawing or a text into a button. */
const face = (option) => (option?.svg ? h('span', { class: 'drawing', html: option.svg }) : String(option));

/** One line that screen readers announce. */
export const say = (text) => { document.getElementById('live').textContent = text; };

export const focusOn = (el) => { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); };

/**
 * A question with a few answers, used all over the site so that it always looks and works the same.
 * Calls done(true or false) when the person moves on.
 */
export function ask(ctx, q, done) {
  const { stage } = ctx;
  let chosen = null;
  const note = h('div', { class: 'note', role: 'status' });
  const buttons = q.options.map((o, i) => h('button', { type: 'button', class: 'option', 'aria-label': o?.svg ? `${i + 1}: ${o.label}` : undefined, onclick: () => choose(i) }, face(o)));
  const heading = h('h2', { class: q.word ? 'big-word' : 'title' }, q.title);
  const view = h('div', { class: 'question' },
    q.label && h('p', { class: 'label' }, q.label),
    heading,
    q.prompt && h('p', { class: 'prompt' }, q.prompt),
    q.face && h('div', { class: 'portrait', html: q.face }),
    q.big && h('p', { class: 'numbers' }, q.big),
    q.lines && h('ul', { class: 'lines' }, q.lines.map((l) => h('li', {}, l))),
    q.quotes && h('dl', { class: 'quotes' }, q.quotes.map(([who, what]) => h('div', {}, h('dt', {}, who), h('dd', {}, `“${what}”`)))),
    q.frames && h('div', { class: 'frames' }, q.frames.map((f) => h('span', { class: 'drawing', html: f }))),
    q.figure && h('div', { class: `figure drawing${q.small ? ' small' : ''}`, html: q.figure }),
    q.ask && h('p', { class: 'ask' }, q.ask),
    h('div', { class: `options${q.grid ? ` grid-${q.grid}` : ''}${q.options[0]?.svg ? ' drawn' : ''}` }, buttons),
    note,
  );
  stage.replaceChildren(view);
  ctx.action(null);
  ctx.keys((e) => {
    const i = Number(e.key) - 1;
    if (chosen === null && i >= 0 && i < buttons.length) choose(i);
  });
  focusOn(heading);

  function choose(i) {
    if (chosen !== null) return;
    chosen = i;
    const ok = i === q.answer;
    buttons.forEach((b, j) => {
      b.setAttribute('aria-disabled', 'true');
      if (j === q.answer) { b.classList.add('is-right'); b.append(icon('right')); }
      else if (j === i) { b.classList.add('is-wrong'); b.append(icon('wrong')); }
      else b.classList.add('is-out');
    });
    const verdict = ok ? 'Right.' : 'Not this time.';
    if (q.quick) {
      say(ok ? verdict : `${verdict} It was ${q.options[q.answer].label || q.options[q.answer]}.`);
      setTimeout(() => stage.contains(view) && done(ok), ok ? 700 : 1700);
      return;
    }
    note.append(h('p', { class: ok ? 'verdict good' : 'verdict bad' }, verdict), q.why && h('p', {}, q.why));
    ctx.action('Next', () => done(ok), true);
    note.scrollIntoView({ block: 'nearest' });
  }
}

/** Asks several questions in a row and reports how many were right. */
export function askAll(ctx, questions, done) {
  let right = 0;
  const step = (i) => (i === questions.length ? done(right, questions.length) : ask(ctx, questions[i], (ok) => { right += ok ? 1 : 0; step(i + 1); }));
  step(0);
}

export async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
