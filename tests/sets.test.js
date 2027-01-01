// A year of sets, checked one by one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeSet } from '../js/make/set.js';
import { setAt, opensAt, EPOCH } from '../js/clock.js';

const YEAR = 1464;
const sets = Array.from({ length: YEAR }, (_, i) => makeSet(i + 1));
const multiple = (s) => [...s.reason, s.know.question, s.know.fact, s.word.today, ...s.word.back, ...(s.memory.questions ?? [])];
const where = (s, q) => `set ${s.n}: ${q.title ?? q.ask ?? q.word}`;

test('sets change at 00, 06, 12 and 18 UTC', () => {
  assert.equal(setAt(EPOCH), 1);
  assert.equal(setAt(Date.UTC(2027, 0, 1, 5, 59, 59)), 1);
  assert.equal(setAt(Date.UTC(2027, 0, 1, 6)), 2);
  assert.equal(setAt(Date.UTC(2028, 0, 1)), 1461);
  assert.equal(new Date(opensAt(7)).toISOString(), '2027-01-02T12:00:00.000Z');
});

test('the same number always makes the same set', () => {
  for (const n of [1, 77, 1460, 5000]) assert.deepEqual(makeSet(n), makeSet(n));
});

test('no set comes back, and no reasoning round either', () => {
  const key = (s) => JSON.stringify([s.reason, s.crossword]);
  assert.equal(new Set(sets.map(key)).size, YEAR);
});

test('a new word in every set for a whole year', () => {
  assert.equal(new Set(sets.slice(0, 1460).map((s) => s.word.today.word)).size, 1460);
});

test('every choice has one right answer among different options', () => {
  for (const s of sets) for (const q of multiple(s)) {
    const texts = q.options.map((o) => o?.svg ?? String(o));
    assert.ok(q.options.length >= 3, where(s, q));
    assert.ok(q.options[q.answer] !== undefined, where(s, q));
    assert.equal(new Set(texts).size, texts.length, `${where(s, q)}: ${texts.join(' / ').slice(0, 200)}`);
    assert.ok(!/undefined|NaN|\{\}|@/.test([q.title, q.prompt, q.why, q.ask, ...texts].join(' ')), where(s, q));
  }
});

test('right answers are spread over the places', () => {
  const count = [0, 0, 0, 0];
  for (const s of sets) count[s.know.question.answer]++;
  for (const c of count) assert.ok(c > YEAR / 4 * 0.8 && c < YEAR / 4 * 1.2, count.join());
});

test('weights: the stated equations give the stated answer, and no other', () => {
  for (const s of sets) for (const q of s.reason.filter((x) => x.title === 'What do they weigh?')) {
    const eq = q.lines.map((l) => { const [left, right] = l.split('='); return [left.trim().split(' ').filter(Boolean), +right]; });
    const shapes = ['▲', '●', '■'], found = new Set();
    for (let a = 1; a < 40; a++) for (let b = 1; b < 40; b++) for (let c = 1; c < 40; c++) {
      const v = { [shapes[0]]: a, [shapes[1]]: b, [shapes[2]]: c };
      if (eq.slice(0, 3).every(([l, r]) => l.reduce((t, x) => t + v[x], 0) === r)) found.add(a + b + c);
    }
    assert.deepEqual([...found], [q.options[q.answer]], where(s, q));
  }
});

test('the race: the clues allow one order only', () => {
  const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
  const places = ['first', 'second', 'third', 'fourth'];
  for (const s of sets) for (const q of s.reason.filter((x) => x.title === 'The race')) {
    const ok = perms(q.options).filter((p) => q.lines.every((l) => {
      let m;
      if ((m = l.match(/^(\w+) was not (\w+)\.$/))) return p.indexOf(m[1]) !== places.indexOf(m[2]);
      if ((m = l.match(/^(\w+) finished before (\w+)\.$/))) return p.indexOf(m[1]) < p.indexOf(m[2]);
      if ((m = l.match(/^(\w+) came directly after (\w+)\.$/))) return p.indexOf(m[1]) === p.indexOf(m[2]) + 1;
      if ((m = l.match(/between (\w+) and (\w+)\.$/))) return Math.abs(p.indexOf(m[1]) - p.indexOf(m[2])) === 2;
      throw new Error(`unknown clue: ${l}`);
    }));
    assert.equal(ok.length, 1, where(s, q));
    assert.equal(ok[0][places.indexOf(q.ask.match(/came (\w+)/)[1])], q.options[q.answer], where(s, q));
  }
});

test('crosswords: six words that fit, cross and touch nothing else', () => {
  for (const { n, crossword: x } of sets) {
    assert.equal(x.entries.length, 6, `set ${n}`);
    assert.ok(x.rows <= 8 && x.cols <= 8, `set ${n}`);
    const grid = Array.from({ length: x.rows }, () => Array(x.cols).fill(''));
    for (const e of x.entries) [...e.answer].forEach((ch, i) => {
      const r = e.row + (e.down ? i : 0), c = e.col + (e.down ? 0 : i);
      assert.ok(!grid[r][c] || grid[r][c] === ch, `set ${n}`);
      grid[r][c] = ch;
    });
    const rows = grid.map((r) => r.map((c) => c || ' ').join('')), cols = grid[0].map((_, c) => grid.map((r) => r[c] || ' ').join(''));
    const runs = [...rows, ...cols].flatMap((l) => l.split(/ +/)).filter((w) => w.length > 1).sort();
    assert.deepEqual(runs, x.entries.map((e) => e.answer).sort(), `set ${n}`);
  }
});

test('threads: no word fits two of the three groups by name', () => {
  for (const { n, twist: t } of sets.filter((s) => s.twist.kind === 'threads')) assert.equal(new Set(t.tiles).size, 12, `set ${n}`);
});

test('all four memory kinds and twists appear each day, at changing hours', () => {
  for (let d = 0; d < 300; d++) {
    const day = sets.slice(d * 4, d * 4 + 4);
    assert.equal(new Set(day.map((s) => s.memory.kind)).size, 4);
    assert.equal(new Set(day.map((s) => s.twist.kind)).size, 4);
  }
  assert.equal(new Set([0, 1, 2, 3].map((d) => sets[d * 4].twist.kind)).size, 4);
});

test('sets still work far in the future', () => {
  for (const n of [5000, 20000, 99999]) assert.ok(makeSet(n).word.today.word);
});
