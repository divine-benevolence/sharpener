// The quieter pages: your tin of shavings, the evidence, and the reminder.
import { SET_MS, setAt, opensAt, clockTime } from './clock.js';
import { pencilOf } from './theme.js';
import { drawShaving } from './pencil.js';
import { store } from './store.js';
import { h } from './ui.js';
import { wordOf } from './make/word.js';
import { top, bottom } from './app.js';
import { SITE } from './results.js';

const frame = (app, here, ...content) => app.replaceChildren(h('div', { class: 'plain' }, top(here)), h('main', { class: 'page' }, content), bottom());

export function tin(app) {
  const all = store.all(), DAY = 24 * 3600 * 1000;
  if (!all.length) {
    return frame(app, '#/tin', h('h1', {}, 'Your tin is empty'), h('p', { class: 'lead' }, 'Each set you finish leaves one shaving here. Every set makes a different one, in the colour of its day.'), h('a', { class: 'start', href: `#/set/${setAt()}` }, 'Make the first one'));
  }
  const days = new Set(all.map((r) => new Date(r.at).toDateString()));
  const week = new Set(all.filter((r) => Date.now() - r.at < 7 * DAY).map((r) => new Date(r.at).toDateString())).size;
  const canvases = [];
  const shavings = all.slice(0, 120).map((r) => { const c = h('canvas', { 'aria-hidden': 'true' }); canvases.push([c, r.n]); return h('li', {}, h('a', { href: `#/set/${r.n}`, 'aria-label': `Set No. ${r.n}, ${pencilOf(r.n).name}` }, c, h('span', {}, `No. ${r.n}`))); });
  const clear = h('button', { type: 'button', class: 'quiet', onclick: () => {
    if (clear.dataset.sure) { store.clear(); tin(app); return; }
    clear.dataset.sure = 'yes'; clear.textContent = 'Press again to remove all results for good';
  } }, 'Empty the tin');
  frame(app, '#/tin',
    h('h1', {}, 'Your tin'),
    h('p', { class: 'lead' }, `${all.length} ${all.length === 1 ? 'shaving' : 'shavings'} from ${days.size} ${days.size === 1 ? 'day' : 'days'}. You were here on ${week} of the last 7 days.${store.speed ? ` Your latest speed is ${store.speed} ms.` : ''}`),
    h('ul', { class: 'tin' }, shavings),
    h('section', {}, h('h2', {}, 'Words you have met'), h('p', {}, 'Say what each one means, then open it to check.'), h('div', { class: 'lexicon' }, all.map((r) => { const w = wordOf(r.n); return h('details', {}, h('summary', {}, w.word), h('p', {}, `${w.part}: ${w.meaning}. `), h('p', { class: 'small' }, w.note), r.sentence && h('p', { class: 'mine' }, `You wrote: ${r.sentence}`)); }))),
    h('p', { class: 'small' }, 'The tin lives in this browser only. Clearing the browser’s data empties it too. ', clear));
  // draw after the page is in place, a few at a time
  const some = () => { canvases.splice(0, 8).forEach(([c, n]) => c.isConnected && drawShaving(c, n, pencilOf(n))); if (canvases.length) requestAnimationFrame(some); };
  some();
}

const link = (href, text) => h('a', { href }, text);

export function evidence(app) {
  const item = (title, ...body) => h('section', { class: 'claim' }, h('h2', {}, title), body.map((b) => h('p', {}, b)));
  frame(app, '#/evidence',
    h('h1', {}, 'What the evidence says'),
    h('p', { class: 'lead' }, 'Some decline with age is normal, and nobody can promise you none. But a good share of it is not fixed. Here is what is known, including the parts that puzzle sellers leave out.'),
    item('The biggest levers are not on any screen',
      ['The Lancet Commission of 2024 estimated that about 45% of dementia cases are linked to 14 things that can in principle be changed: less education, hearing loss, high LDL cholesterol, depression, head injury, physical inactivity, diabetes, smoking, high blood pressure, obesity, too much alcohol, isolation, air pollution and untreated vision loss. It is a calculation for whole populations, and not a promise to one person. ', link('https://www.eurekalert.org/news-releases/1052982', 'Summary of the report'), '.'],
      ['In the U.S. POINTER trial, 2,111 older adults at risk combined exercise, better food, mental and social activity and heart checks for two years. Thinking improved in both groups, and a little more in the one with more structure and support. ', link('https://jamanetwork.com/journals/jama/article-abstract/2837046', 'JAMA, 2025'), '.'],
      ['Hearing aids made no difference overall in a trial of nearly 1,000 people, but slowed decline by 48% in the group at higher risk. ', link('https://pubmed.ncbi.nlm.nih.gov/37478886/', 'ACHIEVE, 2023'), '.']),
    item('You get better at what you practise, and mostly only at that',
      ['A large review in 2016 found that brain games improve the games, with little sign that they improve everyday thinking. ', link('https://las.illinois.edu/news/2016-10-03/researchers-little-evidence-brain-training-games-yield-real-world-benefits', 'University of Illinois on Simons et al., 2016'), '. That is why each set mixes many kinds of task and teaches you things worth knowing for their own sake.']),
    item('Speed training is the exception worth watching',
      ['The ACTIVE trial followed about 2,800 older adults. Three groups had ten sessions of training, in memory, reasoning or speed, and a fourth had none. Ten years on, those trained in reasoning or speed were still better at those skills. ', link('https://pubmed.ncbi.nlm.nih.gov/24417410/', 'Rebok et al., 2014'), '.'],
      ['After twenty years, 40% of those who had speed training with booster sessions had a dementia diagnosis, against 49% of those with no training. Speed training without boosters, and training in memory or reasoning, made no clear difference. ', link('https://www.hopkinsmedicine.org/news/newsroom/news-releases/2026/02/cognitive-speed-training-linked-to-lower-dementia-incidence-up-to-20-years-later', 'Johns Hopkins, 2026'), '.'],
      ['Our speed exercise borrows the idea: a target in the middle, one at the edge, and a flash that adapts to you. It is not the program from the trial, and it has not been tested.']),
    item('Crosswords did well in one good trial',
      ['Among 107 people with mild cognitive impairment, those who did web crosswords declined less over 78 weeks than those who played cognitive games. There was no group that did neither, so we cannot tell how crosswords compare with nothing. ', link('https://medschool.duke.edu/news/study-shows-crossword-puzzles-beat-computer-games-slowing-memory-loss', 'Duke University on Devanand et al., 2022'), '.']),
    item('Recalling beats rereading',
      ['Students who tested themselves remembered more a week later than students who read the text again. ', link('https://pubmed.ncbi.nlm.nih.gov/16507066/', 'Roediger and Karpicke, 2006'), '. So you recall at the end of each set what you saw at the start, and words come back after a day, a week and a month.']),
    item('Your vocabulary can keep growing for decades',
      ['Raw speed peaks around the age of 18. Vocabulary, in large online samples, peaked in the late sixties or early seventies. ', link('https://pmc.ncbi.nlm.nih.gov/articles/PMC4441622/', 'Hartshorne and Germine, 2015'), '. That is the reason for the word at the end.']),
    item('Can decline be reversed?',
      ['Skills can improve at any age, and causes such as poor sleep, low mood, some medicines, thyroid trouble or a lack of vitamin B12 can often be treated. Dementia itself cannot be reversed today. This site is practice and not treatment. If your memory worries you or those close to you, see a doctor: some causes are easy to fix, and early is better.']));
}

/** All times on the hour and half hour. */
const TIMES = Array.from({ length: 48 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, '0')}${i % 2 ? '30' : '00'}`);

function googleLink(time) {
  const d = new Date(), pad = (x) => String(x).padStart(2, '0');
  const day = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const q = new URLSearchParams({ action: 'TEMPLATE', text: 'Sharpen your mind', details: `Ten minutes. Today’s set: ${SITE}`, dates: `${day}T${time}00/${day}T${time.slice(0, 2)}${pad(+time.slice(2) + 10)}00`, recur: 'RRULE:FREQ=DAILY' });
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (zone) q.set('ctz', zone);
  return `https://calendar.google.com/calendar/render?${q}`;
}

export function remind(app) {
  const now = setAt(), local = (time) => { const d = new Date(); d.setHours(+time.slice(0, 2), +time.slice(2), 0, 0); return clockTime(d); };
  const file = h('a', { class: 'start', download: 'sharpener.ics' }, 'Apple, Outlook and others'), google = h('a', { class: 'start second', target: '_blank', rel: 'noopener' }, 'Google Calendar');
  const pick = h('select', { id: 'time', onchange: () => update() }, TIMES.map((t) => h('option', { value: t, selected: t === '0800' }, local(t))));
  const update = () => { file.href = `calendar/${pick.value}.ics`; google.href = googleLink(pick.value); };
  update();
  const changes = [0, 1, 2, 3].map((i) => opensAt(now + i)).map((t) => [new Date(t).getHours() * 60 + new Date(t).getMinutes(), clockTime(t)]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  frame(app, '#/remind',
    h('h1', {}, 'The same ten minutes, every day'),
    h('p', { class: 'lead' }, 'Tie it to something you already do: the first coffee, the train, the kettle at night. Then let your calendar remind you.'),
    h('div', { class: 'remind' }, h('label', { for: 'time' }, 'Remind me at'), pick),
    h('div', { class: 'remind-go' }, file, google),
    h('p', { class: 'small' }, 'The first button downloads a small file. Open it, and your phone or computer adds an event that repeats every day with an alert. On Android, use Google Calendar.'),
    h('section', { class: 'honest' }, h('h2', {}, 'When the sets change where you are'), h('p', {}, `New sets open at ${changes.slice(0, 3).join(', ')} and ${changes[3]}. To meet the same set as a friend in another country, start within the same ${SET_MS / 3600000} hours, or send them the link to yours. Every set keeps its address.`)),
    h('section', { class: 'honest' }, h('h2', {}, 'Keep it one tap away'), h('p', {}, 'On a phone, open the browser’s share or menu button and choose “Add to Home Screen”. It then opens like an app and works without internet once you have visited.')));
}
