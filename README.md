# Sharpener

**Ten minutes a day to keep your mind sharp: [divine-benevolence.github.io/sharpener](https://divine-benevolence.github.io/sharpener/)**

A new set of puzzles opens every six hours, and everyone on Earth gets the same one. Solve it, then talk about it with whoever else did. Free, without an account.

![The home page on a green day](icons/cover.png)

## One set, eight stops

| Stop | What you do | Why it is there |
|---|---|---|
| Speed | Catch a target in the middle and one at the edge, in a flash that adapts to you | The type of training with the best long-term evidence |
| Memorise | Four people, a list, a shelf or a message | Set up for recall later |
| Reason | One puzzle with numbers, one with shapes, one with words | Reasoning held up for ten years in the ACTIVE trial |
| Crossword | Six crossing words | Did well in a trial with mild cognitive impairment |
| Know | A question with a story, a quick fact, four events in order | Knowledge can grow for decades |
| Twist | A riddle, an estimate, a proverb in pieces or a tangle of words | Variety, and something to argue about |
| Recall | Bring back what you memorised | Recalling beats rereading |
| Word | One unusual word, and older ones after a day, a week and a month | Spaced practice |

**Most of what keeps a mind well happens off the screen:** moving, sleeping, seeing people, hearing and seeing clearly, and looking after the heart. The home page says so, and every set ends with one such thing to do.

The [evidence page](https://divine-benevolence.github.io/sharpener/#/evidence) gives the sources and the limits. No puzzle is a treatment.

## How it works

- **One clock.** Sets are counted from 1 January 2027 and change at 00, 06, 12 and 18 UTC. The set number is the only input, so every device makes the same set without a server.
- **Written and generated.** Words, questions, riddles and clues are written by hand in [`data/`](data). Number, shape and logic puzzles, crosswords and memory tasks are generated in [`js/make/`](js/make).
- **One pencil a day.** The colour, its partner and the pattern change daily. The layout never does.
- **Private.** Results stay in the browser.

| Written material | Entries | Lasts before a repeat |
|---|---|---|
| Unusual words | 1,462 | 1 year |
| Questions | 365 | 3 months |
| Riddles, one a day | 179 | 6 months |
| Estimates, one a day | 102 | 3 months |
| Proverbs, one a day | 88 | 3 months |

**To add material,** put new lines at the end of a file in `data/`. Existing lines must keep their place, or people would see different sets on the same day.

## Run it

```bash
npm start
```

Then open [localhost:8000](http://localhost:8000). There is nothing to install.

```bash
npm test
```

The tests build a year of sets and check that each puzzle has exactly one right answer.

## Licence

[MIT](LICENSE). The fonts, Archivo and Atkinson Hyperlegible Next, are under the SIL Open Font License, in [`fonts/`](fonts).
