// Three things to know: one question with a story, one quick fact, one stretch of history.
import { rng, lines, choices } from '../rng.js';
import QUESTIONS from '../../data/questions.js';
import EVENTS from '../../data/events.js';
import FACTS from '../../data/facts.js';

const BANK = lines(QUESTIONS);
const TABLES = FACTS.map((t) => ({ ...t, rows: lines(t.rows) }));
const TIMES = lines(EVENTS).map(([year, text]) => ({ year: +year, text }));

function question(n) {
  const [field, ask, right, ...rest] = BANK[(n - 1) % BANK.length];
  return { title: field, prompt: ask, ...choices(rng(n, 'question'), right, rest.slice(0, 3)), why: rest[3] };
}

function fact(n) {
  const r = rng(n, 'fact'), table = TABLES[n % TABLES.length], turn = Math.floor(n / TABLES.length);
  const order = rng('fact', table.field, Math.floor(turn / table.rows.length)).shuffle(table.rows);
  const [thing, right, more] = order[turn % order.length];
  // "water" and "water, in Latin" must not meet in one question
  const core = (s) => s.replace(/^(a|an) /, '').split(/[, ]/)[0].toLowerCase();
  // wrong answers come from the neighbours in the table, which are of a similar kind
  const at = table.rows.findIndex((x) => x[0] === thing);
  const near = table.rows.map((x, i) => [Math.abs(i - at), x[1]]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).filter((x) => core(x) !== core(right));
  const others = [...new Map(near.reverse().map((x) => [core(x), x])).values()].reverse().slice(0, 7);
  const say = table.say.replace('{}', thing).replace('@', right);
  return { title: table.field, prompt: table.ask.replace('{}', thing), ...choices(r, right, r.sample(others, 3)), why: more || say[0].toUpperCase() + say.slice(1) };
}

function timeline(n) {
  const r = rng(n, 'timeline');
  for (;;) {
    const set = r.sample(TIMES, 4).sort((a, b) => a.year - b.year);
    // far enough apart to be fair, near enough to make you think
    const gaps = set.slice(1).map((e, i) => [e.year - set[i].year, 2030 - e.year]);
    if (gaps.every(([gap, ago]) => gap >= Math.max(4, ago / 25)) && gaps.filter(([gap]) => gap < 150).length >= 2) {
      const inOrder = set.map((e) => e.text);
      const events = r.shuffle(set);
      if (events.map((e) => e.text).join() !== inOrder.join()) return { title: 'In what order?', prompt: 'Tap them from the earliest to the latest.', events };
    }
  }
}

export const makeKnow = (n) => ({ question: question(n), fact: fact(n), timeline: timeline(n) });
export const yearName = (y) => (y < 0 ? `${-y} BCE` : y < 1000 ? `${y} CE` : String(y));
