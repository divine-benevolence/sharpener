// Something to take in at the start of a set, and to bring back at the end of it.
import { rng, choices } from '../rng.js';
import { rotate, dayOf } from '../clock.js';
import { NAMES, TRAITS, THINGS, MESSAGE, TIPS } from '../../data/memory.js';
import { ICONS } from '../icons.js';
import { makeFaces } from '../faces.js';

const KINDS = ['people', 'list', 'places', 'message'];

const MAKERS = {
  people(r) {
    const names = r.sample(NAMES, 6), traits = r.sample(TRAITS, 6), faces = makeFaces(r, 4);
    const people = faces.map((face, i) => ({ face, name: names[i], trait: traits[i] }));
    const order = r.shuffle([0, 1, 2, 3]);
    const questions = [
      ...order.map((i) => ({ face: people[i].face, ask: 'Who is this?', ...choices(r, names[i], r.sample(names.filter((x) => x !== names[i]), 3)) })),
      ...order.slice(0, 2).map((i) => ({ ask: `What do you remember about ${names[i]}?`, ...choices(r, `${names[i]} ${traits[i]}`, r.sample(traits.filter((x) => x !== traits[i]), 3).map((t) => `${names[i]} ${t}`)) })),
    ];
    return { title: 'Meet four people', seconds: 40, people, questions };
  },
  list(r) {
    const words = r.sample(THINGS, 16);
    return { title: 'Eight things to keep', seconds: 30, words: words.slice(0, 8), grid: r.shuffle(words) };
  },
  places(r) {
    const things = r.sample(Object.keys(ICONS), 6), cells = r.sample([...Array(16).keys()], 6);
    return { title: 'Where did you put it?', seconds: 25, spots: things.map((thing, i) => ({ thing, cell: cells[i] })) };
  },
  message(r) {
    const [who, ...others] = r.sample(MESSAGE.who, 4);
    const [where, ...elsewhere] = r.sample(MESSAGE.where, 4);
    const [colour, ...colours] = r.sample(MESSAGE.colour, 4);
    const [thing, ...things] = r.sample(MESSAGE.thing, 4);
    const t = r.int(13, 20) * 12 + r.int(0, 11);
    const time = (x) => `${Math.floor(x / 12)}:${String((x % 12) * 5).padStart(2, '0')}`;
    const pin = String(r.int(1000, 9999));
    const swap = (i, j) => { const a = [...pin]; [a[i], a[j]] = [a[j], a[i]]; return a.join(''); };
    const pins = [...new Set([swap(0, 1), swap(1, 2), swap(2, 3), String(1000 + ((+pin + 1110) % 9000)), String(1000 + ((+pin + 2007) % 9000)), String(1000 + ((+pin + 401) % 9000))])].filter((p) => p !== pin && p[0] !== '0').slice(0, 3);
    return {
      title: 'Take a message', seconds: 25,
      text: [`${who} called.`, `Be at ${where} at ${time(t)}.`, `Bring the ${colour} ${thing}.`, `The code for the door is ${pin}.`],
      questions: [
        { ask: 'Who called?', ...choices(r, who, others) },
        { ask: 'Where should you be?', ...choices(r, where, elsewhere) },
        { ask: 'At what time?', ...choices(r, time(t), [time(t + 2), time(t - 3), time(t + 12)]) },
        { ask: 'What should you bring?', ...choices(r, `The ${colour} ${thing}`, [`The ${colours[0]} ${thing}`, `The ${colour} ${things[0]}`, `The ${colours[1]} ${things[1]}`]) },
        { ask: 'What is the code for the door?', ...choices(r, pin, pins) },
      ],
    };
  },
};

export function makeMemory(n) {
  const kind = KINDS[rotate(n, 4, 0, 1)];
  return { kind, tip: TIPS[kind][Math.floor(dayOf(n) / 4) % 4], ...MAKERS[kind](rng(n, 'memory')) };
}
