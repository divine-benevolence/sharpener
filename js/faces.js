// Drawn faces that differ in ways you can put into words: hair, glasses, beard, hat, earrings.
const SKIN = ['#F3CDAE', '#E3AE86', '#C98B60', '#A56A43', '#7C4A2D', '#5A3422'];
const HAIR = ['#1F1A1C', '#4B2E20', '#8C4A22', '#C98E3B', '#9A9A9F', '#E9E4DA'];

const BACK = {
  long: '<path d="M22 50C18 16 82 16 78 50l3 34H19z"/>',
  bun: '<circle cx="50" cy="13" r="11"/>',
  curls: '<g><circle cx="25" cy="40" r="11"/><circle cx="31" cy="25" r="12"/><circle cx="50" cy="18" r="13"/><circle cx="69" cy="25" r="12"/><circle cx="75" cy="40" r="11"/></g>',
  short: '', bald: '', bob: '<path d="M21 62C12 14 88 14 79 62z"/>',
};
const FRONT = {
  long: '<path d="M26 44C26 18 74 18 74 44 62 40 54 34 48 26 44 36 36 42 26 44z"/>',
  bun: '<path d="M26 42C27 18 73 18 74 42 60 30 40 30 26 42z"/>',
  curls: '<path d="M27 38c6-14 40-14 46 0-12-6-34-6-46 0z"/>',
  short: '<path d="M25 44c-3-28 53-32 50-2l-5-8c-12 2-26 0-34-5-4 5-7 9-11 15z"/>',
  bald: '', bob: '<path d="M26 46V34C32 20 68 20 74 34v12c-14-9-34-9-48 0z"/>',
};
const EXTRA = {
  glasses: '<g fill="none" stroke="#1F1A1C" stroke-width="2.500"><circle cx="39" cy="50" r="8.500"/><circle cx="61" cy="50" r="8.500"/><path d="M47.500 49h5"/></g>',
  beard: (h) => `<path fill="${h}" d="M27 56c2 30 44 30 46 0-5 8-12 7-15 6-5-3-11-3-16 0-3 1-10 2-15-6z"/><path d="M43 67q7 5 14 0" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`,
  earrings: (h, c) => `<g fill="${c}"><circle cx="25" cy="65" r="4"/><circle cx="75" cy="65" r="4"/></g>`,
  hat: (h, c) => `<path fill="${c}" d="M27 31C27 4 73 4 73 31zM17 31h66v6H17z"/>`,
  moustache: (h) => `<path fill="${h}" d="M50 62c-4-4-14-2-16 4 6 1 12 0 16-2 4 2 10 3 16 2-2-6-12-8-16-4z"/>`,
  freckles: '<g fill="#8C4A22" opacity=".7"><circle cx="33" cy="60" r="1.500"/><circle cx="38" cy="62" r="1.500"/><circle cx="35" cy="65" r="1.500"/><circle cx="67" cy="60" r="1.500"/><circle cx="62" cy="62" r="1.500"/><circle cx="65" cy="65" r="1.500"/></g>',
};
const COLOURS = ['#C8553D', '#2F7F79', '#D69A2D', '#5B4FA3', '#3B6EA5', '#7E9440'];

export function makeFaces(r, count) {
  const styles = r.sample(Object.keys(FRONT), count), extras = r.sample(Object.keys(EXTRA), count);
  const skins = r.sample(SKIN, count), hairs = r.sample(HAIR, count), cloth = r.sample(COLOURS, count), trims = r.sample(COLOURS, count);
  return styles.map((style, i) => {
    const hair = hairs[i], skin = skins[i];
    let extra = extras[i];
    // these pairs would be hard to tell apart or would hide each other
    if (extra === 'hat' && (style === 'bun' || style === 'curls')) extra = 'glasses';
    const e = EXTRA[extra];
    const smile = extra === 'beard' ? '' : `<path d="M42 ${extra === 'moustache' ? 71 : 68}q8 ${r.int(3, 7)} 16 0" fill="none" stroke="#3A1E1A" stroke-width="2.500" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 100 110" aria-hidden="true"><g fill="${hair}">${BACK[style]}</g><path fill="${cloth[i]}" d="M10 110c2-20 20-26 40-26s38 6 40 26z"/><path fill="${skin}" d="M41 72h18v16q-9 8-18 0z"/><ellipse cx="50" cy="50" rx="${r.int(22, 25)}" ry="28" fill="${skin}"/><g fill="#1F1A1C"><circle cx="39" cy="50" r="2.800"/><circle cx="61" cy="50" r="2.800"/></g><path d="M50 52l-3 8h5" fill="none" stroke="#3A1E1A" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>${smile}<g fill="${hair}">${FRONT[style]}</g>${typeof e === 'function' ? e(hair, trims[i]) : e}</svg>`;
  });
}
