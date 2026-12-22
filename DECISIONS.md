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

## Look and feel

Dark theme with a warm amber accent (easy on the eyes during evening practice), large readable type, a sidebar on desktop and a bottom tab bar on phones. Progress rings, a weekly minutes chart and a One-Minute Changes chart make progress visible, because seeing improvement keeps people practising.

## Testing

- Automated: `npm test` checks the data, the logic and renders every screen of the real page in jsdom, including clicking through lessons, songs, goals and the practice log.
- Not automated: how it looks in a real browser, and the metronome's sound. A real headless browser was not available where this was built, so those were not checked by a test.
