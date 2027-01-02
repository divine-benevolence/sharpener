// Everything in set number n. It depends on n and on nothing else.
import { makeSpeed } from './speed.js';
import { makeMemory } from './memory.js';
import { makeReason } from './reason.js';
import { makeCrossword } from './crossword.js';
import { makeKnow } from './know.js';
import { makeTwist } from './twist.js';
import { makeWord } from './word.js';

export const makeSet = (n) => ({
  n,
  speed: makeSpeed(n),
  memory: makeMemory(n),
  reason: makeReason(n),
  crossword: makeCrossword(n),
  know: makeKnow(n),
  twist: makeTwist(n),
  word: makeWord(n),
});
