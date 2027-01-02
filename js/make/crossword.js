// Builds a small crossword from the clue bank.
import { rng, lines, deal } from '../rng.js';
import CLUES from '../../data/clues.js';

const BANK = lines(CLUES);
const SIZE = 8, WORDS = 6, HAND = 24;

/** Can this word lie here? Returns how many letters it shares, or -1. */
function fit(grid, word, row, col, down) {
  const at = (r, c) => grid.get(r * 100 + c);
  const step = (i) => (down ? [row + i, col] : [row, col + i]);
  if (at(...step(-1)) || at(...step(word.length))) return -1;
  let shared = 0, before = false;
  for (let i = 0; i < word.length; i++) {
    const [r, c] = step(i), here = at(r, c);
    // two shared letters in a row would mean lying on top of another word
    if (here) { if (here !== word[i] || before) return -1; shared++; before = true; continue; }
    before = false;
    if (down ? at(r, c - 1) || at(r, c + 1) : at(r - 1, c) || at(r + 1, c)) return -1;
  }
  return shared;
}

function attempt(r, pool) {
  const grid = new Map(), placed = [];
  let box = [50, 50, 50, 50]; // top, left, bottom, right
  const put = (entry, row, col, down) => {
    const [word] = entry;
    [...word].forEach((ch, i) => grid.set((down ? row + i : row) * 100 + (down ? col : col + i), ch));
    box = [Math.min(box[0], row), Math.min(box[1], col), Math.max(box[2], down ? row + word.length - 1 : row), Math.max(box[3], down ? col : col + word.length - 1)];
    placed.push({ answer: word, clue: entry[1], row, col, down });
  };
  const words = r.shuffle(pool);
  put(words[0], 50, 50, false);
  for (const entry of words.slice(1)) {
    if (placed.length === WORDS) break;
    const spots = [];
    for (const p of placed) for (let i = 0; i < p.answer.length; i++) for (let j = 0; j < entry[0].length; j++) {
      if (p.answer[i] !== entry[0][j]) continue;
      const down = !p.down;
      const row = p.down ? p.row + i : p.row - j, col = p.down ? p.col - j : p.col + i;
      const last = entry[0].length - 1;
      const h = Math.max(box[2], down ? row + last : row) - Math.min(box[0], row) + 1;
      const w = Math.max(box[3], down ? col : col + last) - Math.min(box[1], col) + 1;
      if (h > SIZE || w > SIZE) continue;
      const shared = fit(grid, entry[0], row, col, down);
      if (shared > 0) spots.push([shared * 10 - h - w, row, col, down]);
    }
    if (spots.length) { const best = Math.max(...spots.map((s) => s[0])); put(entry, ...r.pick(spots.filter((s) => s[0] === best)).slice(1)); }
  }
  return { placed, box, letters: grid.size };
}

export function makeCrossword(n) {
  const r = rng(n, 'crossword'), pool = deal(BANK, n - 1, HAND, 'clues');
  let best;
  for (let i = 0; i < 30; i++) {
    const a = attempt(r, pool), crossings = a.placed.reduce((s, p) => s + p.answer.length, 0) - a.letters;
    const score = a.placed.length * 100 + crossings * 10 - (a.box[2] - a.box[0]) - (a.box[3] - a.box[1]);
    if (!best || score > best.score) best = { ...a, score };
  }
  const [top, left, bottom, right] = best.box;
  const entries = best.placed.map((p) => ({ ...p, row: p.row - top, col: p.col - left })).sort((a, b) => a.row - b.row || a.col - b.col);
  const numbers = new Map();
  for (const e of entries) { const key = `${e.row},${e.col}`; if (!numbers.has(key)) numbers.set(key, numbers.size + 1); e.number = numbers.get(key); }
  return { rows: bottom - top + 1, cols: right - left + 1, entries };
}
