# Decisions

Each choice below says what was decided and why. Sources are in RESEARCH.md.

## Format: a static web app with no build step

- Plain HTML, CSS and JavaScript loaded with ordinary `<script>` tags, so it opens straight from `index.html` after Download ZIP, with no server, account or install.
- Progress is stored in the browser (`localStorage`) and can be exported and imported as a JSON file.
- No external fonts, libraries or trackers, so it works offline and sends nothing anywhere.
- It is not published with GitHub Pages, because that would make a private repository's site public.

## Curriculum order

- **Levels 0 to 2 follow the JustinGuitar Beginner Course order** (tuning and holding first; D, A and E before minor chords; the metronome and strumming early; G and C later; F only after the open chords are secure; power chords and the 12-bar blues at the end of the beginner stage). It is free, widely tested and puts songs in from the first week.
- **Levels 3 to 5 follow the RSL Rockschool grade order** (barre chords, then seventh-chord voicings and arpeggios, then triads, then modes, harmonic minor, extended chords and advanced techniques). Graded exam syllabi are the clearest public statement of what comes after the beginner stage.
- **Six levels, 37 lessons.** Fewer, bigger levels would make the next step vague; more, smaller ones would feel like busywork. Each level ends in a milestone you can test yourself on.
- **Time spans are rough guides** that assume about 20 to 30 minutes most days. The checklists decide when you move on, not the calendar.

## Lesson format: only what you need

Each lesson has: a one-line summary, a short explanation (a few paragraphs at most), numbered steps, diagrams, one goal, a short "you have it when…" checklist and a timed routine. Background that does not change what you do with your hands was cut. The goal was "in depth, but not tedious".

## Practice method

The Method screen lists eight principles, each tied to a source:

1. Short daily sessions over long weekly ones (Walker et al. 2002).
2. Work on the hard bit and fix mistakes immediately (Duke et al. 2009).
3. One clear target per session (Ericsson et al. 1993; with the limits shown by Macnamara & Maitra 2019).
4. Block a new skill until it works, then interleave it with old material (Carter & Grahn 2016).
5. Measure chord changes with One-Minute Changes (JustinGuitar).
6. Slow and clean first, then raise the tempo in small steps (tempo targets in the Rockschool syllabus).
7. Play real songs from week one (JustinGuitar).
8. Record yourself and listen back (feedback, from the deliberate-practice literature).

The default routine is: warm-up 3 min, measure 5, new skill 10, song 10, free play 2. It puts the measurable work and the new skill early, while attention is fresh, and ends on something fun so you want to come back.

### One-Minute Changes targets are my own

JustinGuitar's page describes the exercise but sets no number. FretPath uses about 30 changes per minute for the first open-chord pairs, 35 once C and G arrive, 25 for the small F, and 20 for full barre chords. These are practical "good enough to play songs at a slow tempo" marks, not research findings. If a target feels wrong for you, trust your ears and the song you are trying to play.

## The song ladder

- **101 songs, ordered from easiest to hardest guitar part.** Each song got a score for its main guitar part (chords used, changes per bar, tempo, picking or strumming demands), with the hardest well-known section allowed to raise the score, as Guitar Tricks rates songs. Scores were then sorted, as HubGuitar suggests.
- Candidate songs and their rough level came from Fender's easiest-songs list, School of Rock's intermediate list, and the Musicianwave and Musicnotes "hardest" lists, plus JustinGuitar's song suggestions. Songs were picked so that every level has several, and so that each new technique has a song that uses it soon after the lesson.
- **Every song names the lesson after which you are ready for it.** The app marks songs "ready" when that lesson is done. A song's unlock lesson is never at a higher level than the song.
- **This ordering is a judgement**, not a measurement. Two songs a few places apart may feel swapped to you; that is expected. The ladder is a route, not a rulebook.
- **No tabs, chord sheets or lyrics** are included. Each song has a "Find a lesson" link that searches YouTube for "<title> <artist> guitar lesson".

## Look and feel: a printed songbook

The first version used a generic dark dashboard look. It worked, but it looked like every other app template. The redesign picks one style and uses it everywhere: **an old printed songbook or tour poster**. Cream paper, black ink, flat rectangles with a hard offset shadow, and three print colours (signal red, mustard and a deep green, with an ink blue for Level 0).

- **Why this style:** guitar learning lives on paper for most people, in chord books, tab sheets and gig posters. Ink-on-paper also makes chord boxes and tab, which are drawn as line art, look at home instead of pasted in.
- **Type:** Fraunces (a soft, slightly quirky serif) for headings and big numbers, Atkinson Hyperlegible for body text because it was designed for readability, and IBM Plex Mono for labels, counts and tab. All three are under the SIL Open Font License and are **self-hosted** in `/fonts` with their licence files, so the site makes no requests to font services.
- **Progress as a guitar neck:** the home screen draws the whole course as frets on a neck, one fret per lesson, filled in with the level colour as you finish them.
- **Layout:** a masthead with the nav on desktop; on phones the nav scrolls sideways and a bottom tab bar keeps the five main screens one tap away.

## Illustrations: drawn in code, all original

Every lesson has one or more drawings (about 60 in total): parts of the guitar, posture, where to press, how to read a chord box and tab, strum patterns, palm muting, the 12-bar form, bends, the pentatonic boxes across the neck, CAGED, triads, sweep and tapping, and more. They are SVG drawings generated by `js/art.js` in the same ink style, so they stay sharp at any size, cost almost nothing to load, and translate with the rest of the text.

No photos or third-party images are used. That avoids licensing questions entirely and keeps every picture consistent.

## Português do Brasil (PT-BR)

The whole course can be read in Brazilian Portuguese: interface, all 37 lessons, the method page, chord and scale names, drawing labels and the note on every song. The switch is in the header and in Settings.

- The choice is stored under its own key (`fretpath.lang`), separate from progress (`fretpath.v1`), so switching language never touches saved progress. The first visit picks Portuguese automatically when the browser language starts with `pt`.
- The English data stays the source. `js/data/pt-lessons.js` and `js/data/pt-songs.js` are laid over it by `js/localize.js`. Ids never change, so a lesson marked done in one language is done in the other.
- Wording uses the terms Brazilian players use: acorde, pestana, batida and levada, palheta and palhetada alternada, casa, dedilhado, capotraste, abafamento. Note names are given as letters (as in Brazilian cifras) with the solfège name where it helps (Ré, Lá, Mi).
- Song titles stay in their original language; only the note on why each song is at its spot is translated.
- The tests fail if any lesson, step, check, song note or interface string is missing in either language.

## Updates reach visitors straight away

The stylesheet and scripts are linked with a version number (`?v=2`). GitHub Pages lets browsers cache files for a while, so without it a returning visitor could get the new page with old scripts. Bump the number in `index.html` when you change a script or the stylesheet.

## Testing

- Automated: `npm test` checks the data, the logic and renders every screen of the real page in jsdom, including clicking through lessons, songs, goals and the practice log.
- Not automated: how it looks in a real browser, and the metronome's sound. These are checked by hand on the live site after each change. The drawings are also rendered to images and checked by eye for overlaps.
