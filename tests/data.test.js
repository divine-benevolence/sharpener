// The written material: shape, duplicates and colours.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lines } from '../js/rng.js';
import { pencilOfDay, palette, contrast, distance } from '../js/theme.js';

const load = async (name) => lines((await import(`../data/${name}.js`)).default);
const unique = (list, what) => { const seen = new Set(); for (const x of list) { assert.ok(!seen.has(x), `${what} twice: ${x}`); seen.add(x); } };

for (const [name, fields] of [['words', 4], ['questions', 7], ['riddles', 3], ['estimates', 6], ['proverbs', 3], ['events', 2], ['clues', 2], ['colours', 3]]) {
  test(`${name}: every line is complete and appears once`, async () => {
    const rows = await load(name);
    for (const r of rows) { assert.equal(r.length, fields, r.join('|')); r.forEach((f, i) => assert.ok(f.trim() || (name === 'estimates' && i === 2), r.join('|'))); }
    unique(rows.map((r) => (name === 'events' ? r[1] : r[0] + (name === 'questions' ? r[1] : '')).toLowerCase()), name);
  });
}

test('words: a year of them, each with a known part of speech', async () => {
  const rows = await load('words');
  assert.ok(rows.length >= 1460);
  for (const r of rows) assert.match(r[1], /^(n|v|adj|adv)$/, r[0]);
});

test('estimates: the answer lies well inside the scale', async () => {
  for (const [q, v, , low, high] of await load('estimates')) assert.ok(+v > +low * 1.15 && +v < +high / 1.15, q);
});

test('threads: at least four members, none twice', async () => {
  for (const [, name, ...words] of await load('threads')) { assert.ok(words.length >= 4, name); unique(words, name); }
});

test('clues: capital letters only, three to eight', async () => {
  for (const [w] of await load('clues')) assert.match(w, /^[A-Z]{3,8}$/);
});

test('a different pencil on every day of the year', () => {
  const look = (d) => { const p = pencilOfDay(d); return [p.name, p.partner.name, p.pattern].join(); };
  assert.equal(new Set(Array.from({ length: 365 }, (_, d) => look(d))).size, 365);
  for (let d = 0; d < 365; d++) assert.ok(distance(pencilOfDay(d).hex, pencilOfDay(d + 1).hex) > 0.09, `days ${d} and ${d + 1} look alike: ${pencilOfDay(d).name}, ${pencilOfDay(d + 1).name}`);
});

test('text is readable in every colour, by day and by night', () => {
  const pairs = [['on-ground', 'ground', 4.5], ['ink', 'paper', 7], ['ink', 'wash', 7], ['ink', 'partner-soft', 4.5], ['soft', 'paper', 4.5], ['soft', 'wash', 4.5], ['soft', 'sheet', 4.5], ['accent', 'paper', 4.5], ['accent', 'sheet', 4.5], ['accent', 'wash', 4.5], ['on-accent', 'accent', 4.5], ['good', 'paper', 4.5], ['bad', 'paper', 4.5], ['edge', 'sheet', 3]];
  for (let d = 0; d < 365; d++) for (const dark of [false, true]) {
    const p = pencilOfDay(d), c = palette(p, dark);
    for (const [a, b, want] of pairs) assert.ok(contrast(c[a], c[b]) >= want, `${p.name} ${dark ? 'dark' : 'light'}: ${a} on ${b} is ${contrast(c[a], c[b]).toFixed(2)}`);
  }
});
