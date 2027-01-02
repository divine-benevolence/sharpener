// Three puzzles for each set: one with numbers, one with shapes, one with words.
// Each maker returns { title, prompt, lines?, figure?, options, answer, why }.
// `figure` and options of the form { svg } are drawings; everything else is plain text.
import { rng, choices } from '../rng.js';
import { rotate } from '../clock.js';
import { NAMES } from '../../data/memory.js';

// ---------- numbers ----------

const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43];

const RULES = [
  (r) => { const d = r.int(2, 9), g = r.int(1, 5); let x = r.int(1, 20), s = d; const t = [x]; for (let i = 0; i < 6; i++) { x += s; s += g; t.push(x); } return [t, `The step grows by ${g} each time: ${d}, ${d + g}, ${d + 2 * g} and so on.`]; },
  (r) => { const m = r.int(2, 3), c = r.pick([-3, -2, -1, 1, 2, 3, 4, 5]); let x = r.int(3, 7); const t = [x]; for (let i = 0; i < 6; i++) { x = x * m + c; t.push(x); } return [t.slice(0, 6), `Multiply by ${m}, then ${c > 0 ? `add ${c}` : `take away ${-c}`}.`]; },
  (r) => { const a = r.int(1, 12), b = r.int(15, 40), p = r.int(2, 7), q = -r.int(1, 4); const t = []; for (let i = 0; i < 4; i++) t.push(a + p * i, b + q * i); return [t.slice(0, 7), `Two rows are woven together. One goes up by ${p}, the other goes down by ${-q}.`]; },
  (r) => { const k = r.int(-3, 9) || 5, s = r.int(1, 5); const t = Array.from({ length: 6 }, (_, i) => (s + i) ** 2 + k); return [t, `Square numbers, ${k > 0 ? `plus ${k}` : `minus ${-k}`}: ${s}² ${k > 0 ? '+' : '−'} ${Math.abs(k)}, ${s + 1}² ${k > 0 ? '+' : '−'} ${Math.abs(k)} and so on.`]; },
  (r) => { let a = r.int(1, 9), b = r.int(2, 12); const t = [a, b]; for (let i = 0; i < 5; i++) { [a, b] = [b, a + b]; t.push(b); } return [t, 'Each number is the sum of the two before it.']; },
  (r) => { const p = r.int(2, 9), m = 2; let x = r.int(1, 6); const t = [x]; for (let i = 0; i < 6; i++) { x = i % 2 ? x * m : x + p; t.push(x); } return [t, `Add ${p}, then double, in turn.`]; },
  (r) => { const k = r.int(1, 12), s = r.int(0, 6); const t = PRIMES.slice(s, s + 6).map((x) => x + k); return [t, `Prime numbers with ${k} added: ${PRIMES.slice(s, s + 3).map((x) => `${x} + ${k}`).join(', ')}.`]; },
];

function series(r) {
  const [terms, rule] = r.pick(RULES)(r);
  const right = terms.at(-1), shown = terms.slice(0, -1);
  const naive = shown.at(-1) + (shown.at(-1) - shown.at(-2));
  const near = r.shuffle([right - 1, right + 1, right + 2, right - 2, right + 10, right - 10, right + 4]);
  const wrong = [...new Set([naive, ...near])].filter((x) => x !== right).slice(0, 3);
  return { title: 'What comes next?', prompt: 'Find the rule that makes this row.', big: shown.join('   ') + '   ?', ...choices(r, right, wrong), why: `${rule} So the next is ${right}.` };
}

function weights(r) {
  const [a, b, c] = r.sample([2, 3, 4, 5, 6, 7, 8, 9, 11, 12], 3);
  const [A, B, C] = r.shuffle(['▲', '●', '■']);
  const right = a + b + c;
  const wrong = r.shuffle([right + 1, right - 1, right + 2, right - 2, a + b * 2, a * 2 + c, right + 3].filter((x) => x !== right));
  return {
    title: 'What do they weigh?', prompt: 'Each shape has its own weight.',
    lines: [`${A} ${A} ${B}  =  ${2 * a + b}`, `${A} ${B}  =  ${a + b}`, `${B} ${C} ${C}  =  ${b + 2 * c}`, `${A} ${B} ${C}  =  ?`],
    ...choices(r, right, [...new Set(wrong)].slice(0, 3)),
    why: `The first two lines differ by one ${A}, so ${A} = ${a}. Then ${B} = ${b} and ${C} = ${c}. Together ${right}.`,
  };
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const two = (x) => String(x).padStart(2, '0');
const hhmm = (m) => `${two(Math.floor((((m % 1440) + 1440) % 1440) / 60))}:${two(((m % 60) + 60) % 60)}`;

function time(r) {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const d = r.int(0, 6), n = r.pick([40, 50, 75, 90, 100, 150, 200, 250, 365, 500, 1000]) + r.int(0, 5);
    const right = DAYS[(d + n) % 7];
    return { title: 'What day will it be?', prompt: `Today is ${DAYS[d]}. What day is it in ${n} days?`, ...choices(r, right, r.sample(DAYS.filter((x) => x !== right), 3)), why: `Weeks do not change the day, so only the rest counts. ${n} is ${Math.floor(n / 7)} weeks and ${n % 7} ${n % 7 === 1 ? 'day' : 'days'}.` };
  }
  if (kind === 1) {
    const start = r.int(6 * 60, 23 * 60 + 50), dur = r.int(95, 590);
    const right = hhmm(start + dur);
    const wrong = [60, -60, 10, -10, 40, -40].map((x) => hhmm(start + dur + x));
    return { title: 'When does it arrive?', prompt: `A night train leaves at ${hhmm(start)} and takes ${Math.floor(dur / 60)} hours and ${dur % 60} minutes. When does it arrive?`, ...choices(r, right, r.sample(wrong, 3)), why: `${hhmm(start)} plus ${Math.floor(dur / 60)} hours is ${hhmm(start + 60 * Math.floor(dur / 60))}. Another ${dur % 60} minutes makes ${right}.` };
  }
  const gain = r.pick([2, 3, 4, 5, 6]), hours = r.int(5, 14), from = r.int(5, 9) * 60;
  const real = from + hours * 60, shown = real + gain * hours;
  const wrong = [hhmm(shown), hhmm(real - gain), hhmm(real + gain), hhmm(real - gain * hours), hhmm(real - 60)].filter((x) => x !== hhmm(real));
  return { title: 'A clock that runs fast', prompt: `A clock gains ${gain} minutes every hour. It was set right at ${hhmm(from)}. Now it shows ${hhmm(shown)}. What time is it really?`, ...choices(r, hhmm(real), r.sample([...new Set(wrong)], 3)), why: `After ${hours} real hours it is ${gain * hours} minutes ahead: ${hhmm(shown)} on the clock is ${hhmm(real)} in truth.` };
}

const CODE_WORDS = 'LAMP RIVER STONE CLOUD BREAD TIGER PLANT HOUSE MUSIC NIGHT OCEAN CHAIR LEMON WHEEL TRAIN SMILE PAPER GRAPE HONEY SPOON TOWER FIELD DREAM BRUSH CANDLE GARDEN SILVER WINTER'.split(' ');
const shiftWord = (w, f) => [...w].map((c, i) => String.fromCharCode(65 + (((c.charCodeAt(0) - 65 + f(i)) % 26) + 26) % 26)).join('');

function code(r) {
  const [a, b] = r.sample(CODE_WORDS, 2);
  const k = r.pick([-3, -2, -1, 1, 2, 3]), growing = r.next() < 0.5;
  const f = growing ? (i) => i + 1 : () => k;
  const right = shiftWord(b, f);
  const wrong = [shiftWord(b, (i) => f(i) + 1), shiftWord(b, (i) => f(i) + (i === b.length - 1 ? 1 : 0)), shiftWord(b, (i) => (growing ? 1 : -k)), shiftWord(b, (i) => f(i) + (i === 1 ? -1 : 0))].filter((x) => x !== right);
  return { title: 'Crack the code', prompt: `If ${a} is written ${shiftWord(a, f)}, how is ${b} written?`, ...choices(r, right, [...new Set(wrong)].slice(0, 3)), why: growing ? 'The first letter moves on by one in the alphabet, the second by two, the third by three, and so on.' : `Every letter moves ${Math.abs(k)} ${Math.abs(k) === 1 ? 'place' : 'places'} ${k > 0 ? 'on' : 'back'} in the alphabet.` };
}

// ---------- shapes ----------

const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;

const PATHS = {
  circle: (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s}"/>`,
  square: (x, y, s) => `<rect x="${x - s * 0.9}" y="${y - s * 0.9}" width="${s * 1.8}" height="${s * 1.8}"/>`,
  triangle: (x, y, s) => `<path d="M${x} ${y - s}L${x + s} ${y + s * 0.8}H${x - s}Z"/>`,
  diamond: (x, y, s) => `<path d="M${x} ${y - s * 1.15}L${x + s} ${y}L${x} ${y + s * 1.15}L${x - s} ${y}Z"/>`,
  cross: (x, y, s) => `<path d="M${x - s * 0.35} ${y - s}h${s * 0.7}v${s * 0.65}h${s * 0.65}v${s * 0.7}h${-s * 0.65}v${s * 0.65}h${-s * 0.7}v${-s * 0.65}h${-s * 0.65}v${-s * 0.7}h${s * 0.65}z"/>`,
};
const FILLS = ['none', 'half', 'full'];
const SPOTS = { 1: [[30, 30]], 2: [[18, 30], [42, 30]], 3: [[30, 17], [17, 41], [43, 41]] };

const cellBody = ({ shape, fill, count }) => `<g class="f-${fill}">${SPOTS[count].map(([x, y]) => PATHS[shape](x, y, count === 1 ? 15 : 9)).join('')}</g>`;
const cellName = ({ shape, fill, count }) => `${count} ${{ none: 'empty', half: 'shaded', full: 'solid' }[fill]} ${shape}${count === 1 ? '' : shape === 'cross' ? 'es' : 's'}`;
const cellSvg = (c) => ({ svg: svg(60, 60, cellBody(c), cellName(c)), label: cellName(c) });

function matrix(r) {
  const values = { shape: r.sample(Object.keys(PATHS), 3), fill: r.shuffle(FILLS), count: r.shuffle([1, 2, 3]) };
  const [byRow, byCol, byDiag] = r.shuffle(['shape', 'fill', 'count']);
  const at = (i, j) => ({ [byRow]: values[byRow][i], [byCol]: values[byCol][j], [byDiag]: values[byDiag][(i + j) % 3] });
  const right = at(2, 2);
  const wrong = [];
  for (const key of ['shape', 'fill', 'count']) for (const v of values[key]) if (v !== right[key]) wrong.push({ ...right, [key]: v });
  let body = '';
  const all = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const last = i === 2 && j === 2;
    body += `<g transform="translate(${j * 66 + 3} ${i * 66 + 3})"><rect class="cell" width="60" height="60" rx="4"/>${last ? '<text x="30" y="40" text-anchor="middle">?</text>' : cellBody(at(i, j))}</g>`;
    all.push(last ? 'missing' : cellName(at(i, j)));
  }
  const words = { shape: 'The shape', fill: 'The shading', count: 'The number of shapes' };
  return {
    title: 'Which piece is missing?', prompt: 'Rows, columns and diagonals each follow a rule.',
    figure: svg(198, 198, body, `Three by three grid: ${all.join(', ')}`),
    ...choices(r, cellSvg(right), r.sample(wrong, 5).map(cellSvg)), grid: 3,
    why: `${words[byRow]} stays the same along each row. ${words[byCol]} stays the same down each column. ${words[byDiag]} appears once in every row and column. That leaves ${cellName(right)}.`,
  };
}

const normal = (p) => { const x = Math.min(...p.map((c) => c[0])), y = Math.min(...p.map((c) => c[1])); return p.map(([a, b]) => [a - x, b - y]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const turn = (p, k) => { let q = p; for (let i = 0; i < k; i++) q = q.map(([a, b]) => [b, -a]); return normal(q); };
const flip = (p) => normal(p.map(([a, b]) => [a, -b]));
const same = (p, q) => JSON.stringify(p) === JSON.stringify(q);
// differs from its mirror image, and looks different after every turn
const isHanded = (p) => [0, 1, 2, 3].every((k) => !same(p, turn(flip(p), k)) && (k === 0 || !same(p, turn(p, k))));

/** A random piece of six squares that can be told apart from its mirror image. */
function piece(r) {
  for (;;) {
    const cells = [[0, 0]];
    while (cells.length < 6) {
      const [a, b] = r.pick(cells), [x, y] = r.pick([[0, 1], [1, 0], [0, -1], [-1, 0]]);
      if (!cells.some(([c, d]) => c === a + x && d === b + y)) cells.push([a + x, b + y]);
    }
    const p = normal(cells);
    if (Math.max(...p.flat()) <= 3 && isHanded(p)) return p;
  }
}

function pieceSvg(p, label) {
  const w = Math.max(...p.map((c) => c[1])) + 1, h = Math.max(...p.map((c) => c[0])) + 1;
  const s = 15, ox = (66 - w * s) / 2, oy = (66 - h * s) / 2;
  return svg(66, 66, `<g class="f-full piece">${p.map(([a, b]) => `<rect x="${ox + b * s}" y="${oy + a * s}" width="${s}" height="${s}"/>`).join('')}</g>`, label);
}

function rotation(r) {
  const start = piece(r);
  const right = { svg: pieceSvg(turn(start, r.int(1, 3)), 'Shape'), label: 'Shape' };
  const wrong = r.sample([0, 1, 2, 3], 3).map((k) => ({ svg: pieceSvg(turn(flip(start), k), 'Shape'), label: 'Shape' }));
  return { title: 'Turn it in your mind', prompt: 'Which one is this shape, turned but not flipped over?', figure: pieceSvg(start, 'The shape to match'), small: true, ...choices(r, right, wrong), grid: 2, why: 'The other three are mirror images. However you turn them, they never fit.' };
}

const RING = [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 1], [2, 0], [1, 0]];
const SPOT_NAMES = ['top left', 'top', 'top right', 'right', 'bottom right', 'bottom', 'bottom left', 'left'];
function ringSvg(a, b) {
  const dot = (i, cls) => { const [y, x] = RING[i]; return cls === 'a' ? `<g class="f-full"><circle cx="${x * 20 + 10}" cy="${y * 20 + 10}" r="6.500"/></g>` : `<g class="f-none"><rect x="${x * 20 + 4}" y="${y * 20 + 4}" width="12" height="12"/></g>`; };
  const grid = '<rect class="cell" x=".5" y=".5" width="59" height="59" rx="3"/><path class="lines" d="M20 0V60M40 0V60M0 20H60M0 40H60"/>';
  return svg(60, 60, grid + dot(a, 'a') + dot(b, 'b'), `Dot at ${SPOT_NAMES[a]}, square at ${SPOT_NAMES[b]}`);
}
function movers(r) {
  const mod = (x) => ((x % 8) + 8) % 8;
  for (;;) {
    const a = r.int(0, 7), b = r.int(0, 7), p = r.pick([1, 2, 3]), q = r.pick([-3, -2, -1, 1, 2, 3]);
    if (p === q) continue;
    const pos = (i) => [mod(a + p * i), mod(b + q * i)];
    if ([0, 1, 2, 3, 4].some((i) => pos(i)[0] === pos(i)[1])) continue;
    const [x, y] = pos(4);
    const wrong = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1], [x + 1, y + 1], [x - p, y], [x, y - q]].map(([u, v]) => [mod(u), mod(v)]).filter(([u, v]) => u !== v && (u !== x || v !== y));
    const uniq = [...new Map(wrong.map((w) => [w.join(), w])).values()];
    if (uniq.length < 3) continue;
    const opt = ([u, v]) => ({ svg: ringSvg(u, v), label: `Dot at ${SPOT_NAMES[u]}, square at ${SPOT_NAMES[v]}` });
    const say = (k) => `${Math.abs(k)} ${Math.abs(k) === 1 ? 'step' : 'steps'} ${k > 0 ? 'clockwise' : 'anticlockwise'}`;
    return { title: 'Where do they go next?', prompt: 'The dot and the square move around the edge, each at its own pace.', frames: [0, 1, 2, 3].map((i) => ringSvg(...pos(i))), ...choices(r, opt([x, y]), r.sample(uniq, 3).map(opt)), grid: 2, why: `The dot moves ${say(p)} each time. The square moves ${say(q)}.` };
  }
}

// ---------- words ----------

const listNames = (a) => (a.length === 1 ? `Only ${a[0]}` : a.length === 2 ? `${a[0]} and ${a[1]}` : a.join(', '));

function liars(r) {
  const who = r.sample(NAMES, 3);
  const worlds = Array.from({ length: 8 }, (_, w) => [0, 1, 2].map((i) => !!(w & (1 << i))));
  const say = [
    (i, j) => [`${who[j]} is a liar.`, (w) => !w[j]],
    (i, j) => [`${who[j]} always tells the truth.`, (w) => w[j]],
    (i, j) => [`${who[j]} and I are of the same kind.`, (w) => w[i] === w[j]],
    (i, j) => [`${who[j]} and I are of different kinds.`, (w) => w[i] !== w[j]],
    () => ['Exactly one of us tells the truth.', (w) => w.filter(Boolean).length === 1],
    () => ['Exactly two of us tell the truth.', (w) => w.filter(Boolean).length === 2],
    () => ['At least one of us is a liar.', (w) => w.some((x) => !x)],
  ];
  for (;;) {
    const st = [0, 1, 2].map((i) => r.pick(say)(i, r.pick([0, 1, 2].filter((j) => j !== i))));
    if (new Set(st.map((s) => s[0])).size < 3) continue;
    const ok = worlds.filter((w) => st.every(([, t], i) => t(w) === w[i]));
    if (ok.length !== 1 || !ok[0].some(Boolean)) continue;
    const name = (w) => listNames(who.filter((_, i) => w[i]));
    const right = name(ok[0]);
    const wrong = r.sample(worlds.filter((w) => w.some(Boolean) && w !== ok[0]).map(name), 3);
    const liar = who.filter((_, i) => !ok[0][i]);
    return { title: 'Who tells the truth?', prompt: 'Each of these three either always tells the truth or always lies.', quotes: st.map(([s], i) => [who[i], s]), ...choices(r, right, wrong), why: liar.length ? `Suppose ${liar.length > 1 ? `${listNames(liar).replace('Only ', '')} lie` : `${liar[0]} lies`} and the rest are honest: then every statement fits its speaker. Any other mix contradicts itself.` : 'If all three are honest, every statement fits. Any other mix contradicts itself.' };
  }
}

const permutations = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => permutations([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
const PLACES = ['first', 'second', 'third', 'fourth'];

function finish(r) {
  const who = r.sample(NAMES, 4), truth = r.shuffle(who), all = permutations(who);
  const pos = (p, x) => p.indexOf(x);
  const pool = [];
  for (const x of who) {
    for (let k = 0; k < 4; k++) pool.push([`${x} was not ${PLACES[k]}.`, (p) => pos(p, x) !== k]);
    for (const y of who) if (x !== y) {
      pool.push([`${x} finished before ${y}.`, (p) => pos(p, x) < pos(p, y)]);
      pool.push([`${x} came directly after ${y}.`, (p) => pos(p, x) === pos(p, y) + 1]);
      if (x < y) pool.push([`There was exactly one person between ${x} and ${y}.`, (p) => Math.abs(pos(p, x) - pos(p, y)) === 2]);
    }
  }
  let left = all; const used = [];
  for (const c of r.shuffle(pool.filter(([, t]) => t(truth)))) {
    const next = left.filter(c[1]);
    if (next.length < left.length) { used.push(c); left = next; }
    if (left.length === 1) break;
  }
  // drop every clue that is not needed
  const need = used.filter((c, i) => { const rest = used.filter((d, j) => j !== i && !d.cut); const open = all.filter((p) => rest.every(([, t]) => t(p))).length > 1; if (!open) c.cut = true; return open; });
  const k = r.int(0, 3);
  return { title: 'The race', prompt: 'Four friends ran a race, and nobody tied.', lines: need.map((c) => c[0]), ask: `Who came ${PLACES[k]}?`, options: [...who].sort(), answer: [...who].sort().indexOf(truth[k]), why: `Only one order fits every clue: ${truth.join(', ')}.` };
}

const ODD = ['blickets', 'wugs', 'florps', 'tovers', 'snarks', 'quibs', 'daxes', 'zibs', 'morfs', 'glims', 'pliffs', 'yonks'];
const FORMS = {
  all: [(a, b) => `All ${a} are ${b}.`, (m, a, b) => m.every((x) => !x[a] || x[b])],
  some: [(a, b) => `Some ${a} are ${b}.`, (m, a, b) => m.some((x) => x[a] && x[b])],
  no: [(a, b) => `No ${a} are ${b}.`, (m, a, b) => !m.some((x) => x[a] && x[b])],
};
// Every way in which three kinds of thing can overlap, as long as each kind exists.
const KINDS = Array.from({ length: 7 }, (_, i) => [0, 1, 2].map((b) => !!((i + 1) & (1 << b))));
const MODELS = Array.from({ length: 128 }, (_, m) => KINDS.filter((_, i) => m & (1 << i))).filter((m) => [0, 1, 2].every((a) => m.some((x) => x[a])));

function syllogism(r) {
  const verdicts = ['It must be true', 'It cannot be true', 'It may or may not be true'];
  const want = r.int(0, 2), things = r.sample(ODD, 3);
  for (;;) {
    const keys = Object.keys(FORMS), pair = (a, b) => (r.next() < 0.5 ? [a, b] : [b, a]);
    const st = [[r.pick(keys), ...pair(0, 1)], [r.pick(keys), ...pair(1, 2)], [r.pick(keys), ...pair(0, 2)]];
    const holds = ([k, a, b]) => (m) => FORMS[k][1](m, a, b);
    const fits = MODELS.filter((m) => holds(st[0])(m) && holds(st[1])(m));
    if (!fits.length) continue;
    const yes = fits.filter(holds(st[2])).length;
    const got = yes === fits.length ? 0 : yes === 0 ? 1 : 2;
    if (got !== want) continue;
    const say = ([k, a, b]) => FORMS[k][0](things[a], things[b]);
    return {
      title: 'Does it follow?', prompt: 'Take the first two lines as true, whatever the words mean.', lines: [say(st[0]), say(st[1])], ask: `So what about this: ${say(st[2])}`,
      options: verdicts, answer: got,
      why: [`There is no way to draw the three groups that keeps the first two lines and breaks this one.`, `In every drawing that keeps the first two lines, this one fails.`, `You can draw the three groups so that it holds, and also so that it fails. The two lines do not settle it.`][got],
    };
  }
}

const NUMBERS = [series, weights, time, code];
const SHAPES = [matrix, rotation, movers];
const WORDS = [liars, finish, syllogism];

export function makeReason(n) {
  return [
    NUMBERS[rotate(n, 4, 0, 1)](rng(n, 'numbers')),
    SHAPES[n % 3](rng(n, 'shapes')),
    WORDS[(n + 1) % 3](rng(n, 'words')),
  ];
}
