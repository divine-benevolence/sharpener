// Everything the site remembers stays in this browser. Nothing is sent anywhere.
const KEY = 'sharpener.v1';
const blank = () => ({ mode: 'auto', speed: null, done: {}, open: null });

let state;
try { state = { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { state = blank(); }

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private window: play on without memory */ } };

export const store = {
  get mode() { return state.mode; }, set mode(v) { state.mode = v; save(); },
  /** How short a flash the person could last follow, in milliseconds. */
  get speed() { return state.speed; }, set speed(v) { state.speed = v; save(); },
  /** The unfinished set: { n, results, ms }. */
  get open() { return state.open; }, set open(v) { state.open = v; save(); },
  result: (n) => state.done[n],
  finish(n, result) { state.done[n] ??= result; state.open = null; save(); },
  all: () => Object.entries(state.done).map(([n, r]) => ({ n: +n, ...r })).sort((a, b) => b.n - a.n),
  sentence(n, text) { if (state.done[n]) { state.done[n].sentence = text; save(); } },
  clear() { const { mode } = state; state = { ...blank(), mode }; save(); },
};
