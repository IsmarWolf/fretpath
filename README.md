# FretPath

**Guitar from your first day to advanced, as one step-by-step path.**

**Open it now:** [ismarwolf.github.io/fretpath](https://ismarwolf.github.io/fretpath/)

FretPath is a guitar course you open in a web browser. It tells you exactly what to play next, why it matters and how you will know you have it, then gives you the tools to practise it and a ladder of real songs to play along the way.

It is also available in **Brazilian Portuguese** (switch EN / PT-BR at the top of the page).

It was built from research into how the best-known courses order their material and what learning science says about practice. That research is in [RESEARCH.md](RESEARCH.md), and every choice made from it is explained in [DECISIONS.md](DECISIONS.md).

## How to open it

The easiest way is the live site: [ismarwolf.github.io/fretpath](https://ismarwolf.github.io/fretpath/). It works on a computer or a phone.

To run it offline instead, there is nothing to install. It is plain HTML, CSS and JavaScript.

1. On GitHub, press **Code → Download ZIP**, then unzip it. (Or `git clone` the repo.)
2. Open `index.html` in Chrome, Edge, Firefox or Safari.

Your progress (lessons done, checklists, songs, practice log, goals) is saved in that browser on that device. Use **Settings → Export** to keep a backup file or move it to another browser, and **Import** to restore it.

## What is inside

| Screen | What it does |
| --- | --- |
| **Home** | Your next lesson and its goal, overall progress, practice streak, minutes this week and the next songs on the ladder. |
| **Path** | 37 lessons in 6 levels, from *Day One* to *Advanced*, each level ending in a clear milestone. |
| **Lesson** | A short explanation (only what you need) with original drawings, numbered steps, chord and scale diagrams, a "you have it when…" checklist, a timed practice routine and the songs it unlocks. |
| **Practice** | A routine timer that walks through the lesson's blocks, a One-Minute Changes timer with a progress chart, a metronome with tap tempo, and a practice log. |
| **Songs** | 101 songs from easiest to hardest guitar part, grouped by level. Each lists the skills it uses, why it is at that spot, the lesson after which you are ready, and a link to search for a video lesson. Mark songs as learning or learned. |
| **Goals** | The level milestones plus your own goals with optional dates. |
| **Chords** | Every chord shape used in the course (42), grouped. |
| **Method** | The eight practice principles the course is built on, each with its source. |

### The levels

| Level | Rough time | You finish when you can… |
| --- | --- | --- |
| 0 · Day One | First day | Tune, hold the guitar and pick, read a chord chart and tab. |
| 1 · Foundations | Weeks 1 to 6 | Play the eight open chords and change between them in time with a strum. |
| 2 · Advancing Beginner | Months 2 to 5 | Play F, power chords, a 12-bar blues, simple fingerstyle and a first solo. |
| 3 · Intermediate I | Months 5 to 10 | Play barre chords anywhere, bend in tune, use the pentatonic across the neck. |
| 4 · Intermediate II | Months 10 to 18 | See the neck through CAGED, triads and arpeggios, and use modes musically. |
| 5 · Advanced | 18 months and beyond | Play fast and clean, use advanced techniques and improvise over changes. |

The times assume roughly 20 to 30 minutes of practice most days. Everyone moves at their own pace; the checklists, not the calendar, decide when you move on.

### About the songs

The ladder lists songs by title and artist only. **No tabs, chords sheets or lyrics are copied into this project.** Each "Find a lesson" link opens a video search for that song so you can choose a teacher you like. Difficulty ordering is a judgement built from several published lists; see DECISIONS.md.

## Project layout

```
index.html          page shell
css/styles.css      all styling (songbook style, responsive)
fonts/              self-hosted fonts and their licences (SIL OFL)
js/data/lessons.js  levels and lessons
js/data/songs.js    the song ladder
js/data/chords.js   chord shapes and scale diagrams
js/data/method.js   practice principles and the session template
js/data/pt-*.js     Brazilian Portuguese translation of the course
js/i18n.js          interface text in English and Portuguese
js/localize.js      applies the chosen language to the course data
js/art.js           the lesson illustrations, drawn as SVG
js/core.js          storage, progress, streaks, diagrams (no DOM needed)
js/metronome.js     Web Audio metronome and tap tempo
js/app.js           screens, routing and interaction
tests/              automated checks
```

To change the course, edit the files in `js/data/`. The tests check that everything still fits together.

## Tests

You need Node.js 18 or newer.

```
npm install
npm test
```

The tests check the course data (every lesson complete, every chord and scale it names exists, songs in order and unlocked by a real lesson, every principle cites a source), the storage and progress logic, and they render every screen of the real page in a simulated browser (jsdom), clicking through lessons, songs, goals and the practice log.

## Credits

- Fonts: [Caveat Brush](https://fonts.google.com/specimen/Caveat+Brush), [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) and [IBM Plex Mono](https://github.com/IBM/plex), all under the SIL Open Font License 1.1 (licence texts in `fonts/`).
- All illustrations are original, drawn in code for this project. The watercolor pictures in `assets/` are painted by `tools/paint.py` and `tools/paint_pieces.py` (run them with Python 3, numpy and Pillow).

## Limits

- Progress lives in one browser. Clearing site data erases it, so export a backup now and then.
- The metronome needs a browser that supports Web Audio (all current ones do).
- The difficulty order of songs is a considered judgement, not a measurement. Your own hands may disagree on a few, and that is fine.
