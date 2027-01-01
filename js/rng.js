// Seeded chance. The same seed gives the same numbers on every device.
export function rng(...seed) {
  let h = 2166136261;
  for (const c of seed.join('/')) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let s = h >>> 0;
  const next = () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = {
    next,
    /** A whole number from a to b, both included. */
    int: (a, b) => a + Math.floor(next() * (b - a + 1)),
    pick: (list) => list[Math.floor(next() * list.length)],
    shuffle(list) {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    sample: (list, k) => r.shuffle(list).slice(0, k),
  };
  return r;
}

/** Shuffles the right answer in among the wrong ones. */
export function choices(r, right, wrong) {
  const options = r.shuffle([right, ...wrong]);
  return { options, answer: options.indexOf(right) };
}

/** Reads the line-by-line tables in data/. */
export const lines = (text) => text.trim().split('\n').map((l) => l.split('|'));

/**
 * Deals from a list so that nothing comes back before the whole list has been seen,
 * in a new order on each pass.
 */
export function deal(list, turn, hand, name) {
  const perPass = Math.floor(list.length / hand);
  const pass = Math.floor(turn / perPass), at = (turn % perPass) * hand;
  return rng(name, pass).shuffle(list).slice(at, at + hand);
}
