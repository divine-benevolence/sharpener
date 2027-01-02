// The flashes of the speed exercise: what is in the middle, and where the star appears.
import { rng } from '../rng.js';
export const TRIALS = 14;
export function makeSpeed(n) {
  const r = rng(n, 'speed'), middle = [], where = [];
  while (middle.length < TRIALS) middle.push(...r.shuffle(['sharp', 'blunt']));
  while (where.length < TRIALS) where.push(...r.shuffle([0, 1, 2, 3, 4, 5, 6, 7]));
  return Array.from({ length: TRIALS }, (_, i) => ({ middle: middle[i], where: where[i], crowd: i >= 5 }));
}
