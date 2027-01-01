// A different kind of play in each of the day's four sets.
import { rng, lines } from '../rng.js';
import { rotate, dayOf } from '../clock.js';
import RIDDLES from '../../data/riddles.js';
import ESTIMATES from '../../data/estimates.js';
import PROVERBS from '../../data/proverbs.js';
import THREADS from '../../data/threads.js';

const banks = { riddle: lines(RIDDLES), estimate: lines(ESTIMATES), proverb: lines(PROVERBS) };
const GROUPS = lines(THREADS).map(([tag, name, ...words]) => ({ tag, name, words }));
const KINDS = ['riddle', 'estimate', 'proverb', 'threads'];

const MAKERS = {
  riddle: ([riddle, answer, hint]) => ({ riddle, answer, hint }),
  estimate: ([ask, value, unit, low, high, why]) => ({ ask, value: +value, unit, low: +low, high: +high, why }),
  proverb([text, where, meaning], r) {
    const words = text.replace(/,/g, '').split(' ');
    words[0] = /^(I|God)$/.test(words[0]) ? words[0] : words[0].toLowerCase();
    let tiles = r.shuffle(words.slice(1));
    if (tiles.join(' ') === words.slice(1).join(' ')) tiles = tiles.reverse();
    return { text, where, meaning, words, tiles };
  },
  threads(_, r) {
    for (;;) {
      const groups = r.sample(GROUPS, 3);
      if (new Set(groups.map((g) => g.tag)).size < 3) continue;
      const all = groups.flatMap((g) => g.words.map((w) => w.toLowerCase()));
      if (new Set(all).size < all.length) continue;
      const chosen = groups.map((g) => ({ name: g.name, words: r.sample(g.words, 4) }));
      return { groups: chosen, tiles: r.shuffle(chosen.flatMap((g) => g.words)) };
    }
  },
};

export function makeTwist(n) {
  const kind = KINDS[rotate(n, 4, 1, 3)], bank = banks[kind];
  return { kind, ...MAKERS[kind](bank?.[dayOf(n) % bank.length], rng(n, 'twist')) };
}
