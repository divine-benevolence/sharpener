// One unusual word to close each set, and older ones brought back a day, a week and a month later.
import { rng, lines, choices } from '../rng.js';
import WORDS from '../../data/words.js';

const BANK = lines(WORDS).map(([word, part, meaning, note]) => ({ word, part, meaning, note }));
const PARTS = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb' };
const BACK = [[4, 'Yesterday’s word'], [28, 'The word of a week ago'], [120, 'The word of a month ago']];

export function wordOf(n) {
  const w = BANK[(n - 1) % BANK.length];
  return { ...w, part: PARTS[w.part] };
}

/** The words that carry a meaning. Two meanings that share one could both seem right. */
const keys = (text) => text.toLowerCase().match(/[a-z]{4,}/g)?.filter((k) => !/^(with|from|that|than|very|into|before|after|person|thing|things|something|made|make|having|being|which|when|their|what|used)$/.test(k)) ?? [text];

function quiz(n, seed) {
  const r = rng(n, seed), w = wordOf(n);
  const mine = keys(w.meaning);
  const others = r.sample([...new Set(BANK.filter((x) => PARTS[x.part] === w.part).map((x) => x.meaning))].filter((m) => !keys(m).some((k) => mine.includes(k))), 3);
  return { ...w, ...choices(r, w.meaning, others) };
}

export const makeWord = (n) => ({
  today: quiz(n, 'word'),
  back: BACK.filter(([ago]) => n > ago).map(([ago, when]) => ({ when, ...quiz(n - ago, `back${ago}`) })),
});
