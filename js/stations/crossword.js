// A crossword of six words, with its own keyboard so that it works the same everywhere.
import { h, icon, focusOn, say } from '../ui.js';

const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export function crossword(ctx, puzzle, done) {
  const { rows, cols, entries } = puzzle;
  const cells = new Map(); // "r,c" → { letter, typed, entries, el, shown }
  const path = (e) => [...e.answer].map((_, i) => `${e.row + (e.down ? i : 0)},${e.col + (e.down ? 0 : i)}`);
  for (const e of entries) path(e).forEach((k, i) => { if (!cells.has(k)) cells.set(k, { letter: e.answer[i], typed: '', entries: [] }); cells.get(k).entries.push(e); });
  let entry = entries[0], at = path(entry)[0], over = false;

  const grid = h('div', { class: 'xw-grid', style: `--cols:${cols};--rows:${rows}` });
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const k = `${r},${c}`, cell = cells.get(k);
    if (!cell) { grid.append(h('span', { class: 'xw-gap' })); continue; }
    const first = entries.find((e) => e.row === r && e.col === c);
    cell.text = h('span', { class: 'xw-letter' });
    cell.el = h('button', { type: 'button', class: 'xw-cell', tabindex: '-1', onclick: () => tap(k) }, first && h('span', { class: 'xw-number', 'aria-hidden': 'true' }, first.number), cell.text);
    grid.append(cell.el);
  }
  const clue = h('p', { class: 'xw-clue', 'aria-live': 'polite' });
  const list = h('ol', { class: 'xw-list' }, entries.map((e) => h('li', {}, h('button', { type: 'button', onclick: () => go(e) }, h('b', {}, `${e.number} ${e.down ? 'down' : 'across'}`), ` ${e.clue} (${e.answer.length})`))));
  const note = h('p', { class: 'small', role: 'status' });
  const key = (ch) => h('button', { type: 'button', class: 'xw-key', onclick: () => type(ch) }, ch);
  const keyboard = h('div', { class: 'xw-keys' },
    ROWS.map((row, i) => h('div', { class: i === 2 ? 'last' : 'letters' }, i === 2 && h('button', { type: 'button', class: 'xw-key wide', onclick: reveal }, 'Hint'), [...row].map(key), i === 2 && h('button', { type: 'button', class: 'xw-key wide', 'aria-label': 'Delete', onclick: erase }, icon('erase')))));
  const heading = h('h2', { class: 'title' }, 'Six words');
  ctx.stage.replaceChildren(h('div', { class: 'question xw' }, heading,
    h('div', { class: 'xw-body' }, h('div', { class: 'xw-main' }, grid,
      h('div', { class: 'xw-bar' }, h('button', { type: 'button', class: 'round', 'aria-label': 'Previous clue', onclick: () => hop(-1) }, icon('back')), clue, h('button', { type: 'button', class: 'round', 'aria-label': 'Next clue', onclick: () => hop(1) }, icon('next'))),
      note, keyboard), list)));
  ctx.action('Show answers', finish);
  ctx.keys((e) => {
    if (over) return;
    if (/^[a-z]$/i.test(e.key)) type(e.key.toUpperCase());
    else if (e.key === 'Backspace') { e.preventDefault(); erase(); }
    else if (e.key === 'Tab') { e.preventDefault(); hop(e.shiftKey ? -1 : 1); }
    else if (e.key.startsWith('Arrow')) { e.preventDefault(); arrow(e.key.slice(5)); }
  });
  focusOn(heading);
  draw();

  function draw() {
    const mine = new Set(path(entry));
    for (const [k, c] of cells) {
      c.text.textContent = c.typed;
      c.el.classList.toggle('in-word', mine.has(k) && !over);
      c.el.classList.toggle('here', k === at && !over);
      const e = c.entries[0];
      c.el.setAttribute('aria-label', `${e.number} ${e.down ? 'down' : 'across'}, letter ${path(e).indexOf(k) + 1}: ${c.typed || 'empty'}`);
    }
    clue.replaceChildren(h('b', {}, `${entry.number} ${entry.down ? 'down' : 'across'}`), ` ${entry.clue} (${entry.answer.length})`);
    [...list.children].forEach((li, i) => { li.classList.toggle('now', entries[i] === entry && !over); li.classList.toggle('full', path(entries[i]).every((k) => cells.get(k).typed)); });
  }
  function go(e) { entry = e; at = path(e).find((k) => !cells.get(k).typed) || path(e)[0]; draw(); }
  function hop(d) { go(entries[(entries.indexOf(entry) + d + entries.length) % entries.length]); }
  function tap(k) {
    if (over) return;
    const c = cells.get(k);
    if (k === at && c.entries.length > 1) entry = c.entries.find((e) => e !== entry);
    else if (!c.entries.includes(entry)) entry = c.entries[0];
    at = k; draw();
  }
  function arrow(dir) {
    const [r, c] = at.split(',').map(Number), d = { Up: [-1, 0], Down: [1, 0], Left: [0, -1], Right: [0, 1] }[dir];
    for (let i = 1; i < 9; i++) { const k = `${r + d[0] * i},${c + d[1] * i}`; if (cells.has(k)) { at = k; if (!cells.get(k).entries.includes(entry)) entry = cells.get(k).entries[0]; return draw(); } }
  }
  function forward() {
    const p = path(entry), i = p.indexOf(at);
    const open = p.slice(i + 1).find((k) => !cells.get(k).typed);
    if (open) at = open; else if (i < p.length - 1) at = p[i + 1];
    if (p.every((k) => cells.get(k).typed)) { const e = entries.find((x) => path(x).some((k) => !cells.get(k).typed)); if (e) return go(e); }
    draw();
  }
  function type(ch) {
    const c = cells.get(at);
    if (over) return;
    if (!c.shown) { c.typed = ch; c.el.classList.remove('is-wrong'); }
    forward(); full();
  }
  function erase() {
    if (over) return;
    const p = path(entry), c = cells.get(at);
    if (!c.typed || c.shown) at = p[Math.max(0, p.indexOf(at) - 1)];
    if (!cells.get(at).shown) { cells.get(at).typed = ''; cells.get(at).el.classList.remove('is-wrong'); }
    draw();
  }
  function reveal() {
    if (over) return;
    const c = cells.get(at);
    c.typed = c.letter; c.shown = true; c.el.classList.add('shown');
    forward(); full();
  }
  function full() {
    const all = [...cells.values()];
    if (all.some((c) => !c.typed)) { note.textContent = ''; return; }
    const wrong = all.filter((c) => c.typed !== c.letter);
    if (!wrong.length) return finish();
    wrong.forEach((c) => c.el.classList.add('is-wrong'));
    note.textContent = `${wrong.length} ${wrong.length === 1 ? 'letter is' : 'letters are'} not right yet.`;
  }
  function finish() {
    over = true;
    const own = entries.filter((e) => path(e).every((k) => cells.get(k).typed === cells.get(k).letter && !cells.get(k).shown)).length;
    for (const c of cells.values()) { if (c.typed !== c.letter) c.el.classList.add('shown'); c.typed = c.letter; c.el.classList.remove('is-wrong'); }
    keyboard.remove();
    const text = own === entries.length ? 'All six, without help.' : `${own} of ${entries.length} without help.`;
    draw();
    clue.textContent = text; note.textContent = ''; say(text);
    ctx.stage.querySelector('.xw').classList.add('over');
    ctx.action('Next', () => done({ score: own / entries.length, text: `${own} of ${entries.length}` }), true);
  }
}
