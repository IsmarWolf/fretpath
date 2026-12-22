/* The FretPath curriculum: levels and lessons, in order.
 * The order follows the sequence used by the JustinGuitar Beginner Course for the
 * first two levels and the RSL Rockschool grade syllabus for the later ones.
 * See RESEARCH.md and DECISIONS.md for the reasoning.
 *
 * Lesson body uses a tiny markdown: blank line = paragraph, "- " = bullet, **bold**.
 */
(function (root) {
  var FP = (root.FP = root.FP || {});

  FP.levels = [
    {
      id: 0,
      name: 'Day One',
      span: 'Your first day',
      tagline: 'Get the guitar in tune, in your hands, and stop worrying about doing it wrong.',
      milestone: 'You can tune, hold the guitar, read a chord chart and a tab line.',
      color: 'var(--lv1)'
    },
    {
      id: 1,
      name: 'Foundations',
      span: 'Weeks 1 to 6',
      tagline: 'Eight open chords, steady strumming and your first real songs.',
      milestone: 'Play 8 open chords (A, C, D, E, G, Am, Dm, Em) and change between any two in time with a slow beat.',
      color: 'var(--lv2)'
    },
    {
      id: 2,
      name: 'Advancing Beginner',
      span: 'Months 2 to 5',
      tagline: 'F chord, power chords, the blues, your first scale and your first solo.',
      milestone: 'Play a 12-bar blues with a shuffle, a song with an F chord, and a short pentatonic solo.',
      color: 'var(--lv3)'
    },
    {
      id: 3,
      name: 'Intermediate I',
      span: 'Months 5 to 10',
      tagline: 'Barre chords anywhere, fingerpicking, bends, and the whole neck in pentatonic.',
      milestone: 'Play any major or minor chord as a barre, fingerpick a full song, and solo across all five pentatonic boxes.',
      color: 'var(--lv4)'
    },
    {
      id: 4,
      name: 'Intermediate II',
      span: 'Months 10 to 18',
      tagline: 'Understand the fretboard: CAGED, triads, 7th chords, modes and real phrasing.',
      milestone: 'Find any chord five ways with CAGED, comp a jazz-blues with 7th voicings, and improvise using the chord tones.',
      color: 'var(--lv5)'
    },
    {
      id: 5,
      name: 'Advanced',
      span: '18 months and beyond',
      tagline: 'Speed, extended harmony and your own voice. This stage never really ends.',
      milestone: 'Transcribe a solo by ear, play a piece at full tempo with clean technique, and write something that sounds like you.',
      color: 'var(--lv6)'
    }
  ];

  FP.lessons = [
    /* ───────────── Level 0: Day One ───────────── */
    {
      id: '0-1', level: 0, minutes: 15,
      title: 'Tune your guitar',
      summary: 'An out-of-tune guitar makes correct playing sound wrong. Fix that first, every time.',
      body: 'Standard tuning, from the thickest string to the thinnest, is **E A D G B E**. A handy phrase: *Eddie Ate Dynamite, Good Bye Eddie*. The thickest string is called the 6th string, the thinnest the 1st. Musicians count from the thin side, which feels backwards for about a week.\n\nUse a clip-on tuner or a free tuner app. Pluck one string, watch the needle, and turn that string\'s peg slowly. If the note is flat (too low), tighten. If it is sharp (too high), loosen a little below the note and then come up to it, because strings hold their pitch better when tuned upward.\n\nTune at the start of every session. New strings stretch and drift for the first few days, so expect to retune often at first.',
      steps: [
        'Clip a tuner on the headstock or open a tuner app.',
        'Tune string 6 to E, then 5 to A, 4 to D, 3 to G, 2 to B, 1 to E.',
        'Strum all six open strings. Go round once more, because tuning one string shifts the others slightly.'
      ],
      goal: 'Tune all six strings in under two minutes without help.',
      checks: ['I know the string names E A D G B E', 'I can tune all six strings with a tuner', 'I tune before every session'],
      chords: [], scales: [],
      practice: [{ label: 'Tune all six strings', min: 3, kind: 'warmup' }, { label: 'Pluck each open string, saying its name', min: 3, kind: 'skill' }]
    },
    {
      id: '0-2', level: 0, minutes: 20,
      title: 'Hold the guitar and the pick',
      summary: 'Relaxed posture is the difference between practising 20 minutes and quitting after 5.',
      body: 'Sit on a chair without arms. Rest the guitar\'s waist on your right leg (left leg if you play left-handed), with the body against your stomach and the neck pointing slightly upward. Your strumming forearm rests on the top edge of the body, and from there your hand swings over the sound hole.\n\nThe fretting hand: thumb behind the neck, roughly behind your middle finger, fingers curved so you press with the very tips. Press just behind the metal fret, not on top of it and not in the middle of the gap. That spot needs the least pressure and buzzes least.\n\nThe pick: lay it on the side of your index finger\'s first joint, then press your thumb on top. Only a few millimetres should poke out. Hold it just firmly enough not to drop it. A medium pick (around 0.6 to 0.7 mm) is a good first choice. You can also strum with the side of your thumb or nails if you prefer.\n\n**Finger pain is normal** in the first two to three weeks while calluses form. Practise in short bursts several times a day rather than one long session, and stop if you feel sharp pain rather than soreness.',
      steps: [
        'Sit, place the guitar on your leg and let your strumming arm rest on top.',
        'Press one string just behind a fret with a fingertip and pluck it. Move closer to or away from the fret until it rings clean.',
        'Hold the pick and strum all open strings slowly, downwards, eight times.'
      ],
      goal: 'Play a clear note on any string with any finger, with no buzz.',
      checks: ['My posture feels relaxed, shoulders down', 'I press just behind the fret with my fingertips', 'I can hold the pick without dropping it while strumming'],
      chords: [], scales: [],
      practice: [{ label: 'Clean single notes, each finger, each string', min: 5, kind: 'skill' }, { label: 'Slow down-strums on open strings', min: 3, kind: 'skill' }]
    },
    {
      id: '0-3', level: 0, minutes: 15,
      title: 'Read chord charts and tab',
      summary: 'Two pictures that unlock almost every free guitar resource on the internet.',
      body: 'A **chord chart** (chord box) is a picture of the neck standing upright. Vertical lines are strings, low E on the left. Horizontal lines are frets, with the thick line at the top being the nut. Dots show where fingers go, numbers tell you which finger (1 index, 2 middle, 3 ring, 4 pinky). An **o** above a string means play it open, an **x** means don\'t play it.\n\n**Tab** (tablature) shows six horizontal lines, one per string, with the thin high E string at the **top** (the opposite of how it looks to you). Numbers are fret numbers. A 0 is an open string. Read left to right; numbers stacked vertically are played together.\n\nTab tells you where, not when. Always listen to the recording to get the rhythm.',
      steps: [
        'Open the Chords tab in this app and find D major. Name each string and which finger goes where.',
        'Look up any tab online and play the first few numbers slowly, string by string.'
      ],
      goal: 'Read any chord box and any single line of tab without help.',
      checks: ['I can read a chord box including x and o', 'I know the top line of tab is the thin high E string'],
      chords: ['D'], scales: [],
      practice: [{ label: 'Read and play three chord boxes from the Chords page', min: 5, kind: 'skill' }]
    },

    /* ───────────── Level 1: Foundations ───────────── */
    {
      id: '1-1', level: 1, minutes: 20, bpm: 60,
      title: 'Play D and A, and change between them',
      summary: 'Your first two chords and the single most useful exercise in beginner guitar.',
      body: 'Learn **D** first: it only uses four strings, so you strum from the open D string down. Then **A**: three fingers squeezed in a row on the 2nd fret, strumming from the open A string.\n\nThe hard part of beginner guitar is not knowing chords, it is **changing** between them in time. So you will train changes directly with **One-Minute Changes**: set a 60-second timer, switch between two chords as many times as you can, count every arrival as one change, and write the number down. It is short, measurable, and the number goes up every few days, which is excellent for motivation.\n\nMove all fingers together as a shape, rather than placing them one at a time. Look at the target chord before you move.\n\nFor strumming, start with four slow down-strums per bar. Keep your hand moving like a pendulum even when you miss strings.',
      steps: [
        'Make the D shape, strum, then check each string rings. Fix any that buzz.',
        'Make the A shape and do the same.',
        'Do One-Minute Changes D to A and log your score in the Practice page.',
        'Strum D for four beats, A for four beats, round and round, at a slow tempo.'
      ],
      goal: 'Reach 30 changes per minute between D and A, all strings ringing.',
      checks: ['D rings clean', 'A rings clean', 'Logged at least three One-Minute Changes sessions', 'Can keep four down-strums per chord without stopping'],
      chords: ['D', 'A'], scales: [],
      practice: [
        { label: 'Tune up and shake out your hands', min: 2, kind: 'warmup' },
        { label: 'One-Minute Changes D ↔ A (x2)', min: 3, kind: 'omc', pair: ['D', 'A'] },
        { label: 'Four down-strums per chord, D then A', min: 6, kind: 'skill' },
        { label: 'Play a two-chord song from the Songs page', min: 6, kind: 'song' }
      ]
    },
    {
      id: '1-2', level: 1, minutes: 25, bpm: 65,
      title: 'Add E, tap your foot, play a riff',
      summary: 'Three chords are enough for hundreds of songs. A riff gives your picking hand something to do.',
      body: '**E major** uses all six strings. With D, A and E you have the three chords of a whole family of rock and roll, blues and folk songs.\n\n**Anchor fingers**: when two chords share a finger position, keep that finger touching the string while the rest move. It acts like a pivot and makes changes faster.\n\n**Tap your foot** on every beat. Your foot is your internal metronome: if the foot stops when the chord change comes, you know exactly what to practise. Strum down on every foot tap.\n\nTry a single-note riff on the low strings (Seven Nation Army is a classic first riff, played on one string). Picking single notes trains accuracy in the strumming hand.',
      steps: [
        'Learn E. Check it rings.',
        'One-Minute Changes: D ↔ E and A ↔ E. Log both.',
        'Strum a slow D, A, E loop while tapping your foot on every beat.',
        'Learn one single-note riff from the Songs page.'
      ],
      goal: '30 changes per minute on all three pairs, and play a three-chord song with your foot tapping.',
      checks: ['E rings clean', 'My foot keeps tapping through chord changes', 'I can play one single-note riff'],
      chords: ['D', 'A', 'E'], scales: [],
      practice: [
        { label: 'Tune up', min: 2, kind: 'warmup' },
        { label: 'One-Minute Changes A ↔ E', min: 2, kind: 'omc', pair: ['A', 'E'] },
        { label: 'One-Minute Changes D ↔ E', min: 2, kind: 'omc', pair: ['D', 'E'] },
        { label: 'D-A-E loop, foot tapping, down-strums', min: 7, kind: 'skill' },
        { label: 'Three-chord song or riff', min: 8, kind: 'song' }
      ]
    },
    {
      id: '1-3', level: 1, minutes: 25, bpm: 70,
      title: 'Minor chords Em and Am, and up-strums',
      summary: 'Minor chords bring the sad, moody colour. Up-strums bring the groove.',
      body: 'A **minor chord** differs from a major chord by one note (the 3rd is lowered by one fret). Em and Am are two of the easiest shapes on the guitar. Notice that Am is the E shape moved over one string set: same fingers, same pattern.\n\n**Up-strums**: keep the hand moving down and up constantly, like a pendulum. Down on the beat (the number), up on the "and" between beats. Count out loud: "1 and 2 and 3 and 4 and". You create patterns by **missing** the strings on some movements, never by stopping the hand.\n\nFirst pattern: **D D U D D U** feels natural, but start simpler: **D, D U, D, D U** (down on 1, down-up on 2, and so on).\n\nA **capo** clamps across a fret and moves every chord up. It lets you play songs in the singer\'s key with the shapes you already know.',
      steps: [
        'Learn Em and Am. One-Minute Changes Em ↔ Am and E ↔ Am.',
        'Count "1 and 2 and 3 and 4 and" out loud while strumming down on numbers and up on "and".',
        'Play the pattern D, DU, D, DU over an Em to Am loop.'
      ],
      goal: 'Keep the hand moving constantly while switching between Em and Am at a slow tempo.',
      checks: ['Em and Am ring clean', 'I can count out loud while strumming', 'My strumming hand never stops, even on misses'],
      chords: ['Em', 'Am', 'E'], scales: [],
      practice: [
        { label: 'Tune up', min: 2, kind: 'warmup' },
        { label: 'One-Minute Changes Em ↔ Am', min: 2, kind: 'omc', pair: ['Em', 'Am'] },
        { label: 'One-Minute Changes A ↔ Am (old + new)', min: 2, kind: 'omc', pair: ['A', 'Am'] },
        { label: 'Pendulum strumming, counting out loud', min: 7, kind: 'skill' },
        { label: 'A song using Em or Am', min: 8, kind: 'song' }
      ]
    },
    {
      id: '1-4', level: 1, minutes: 25, bpm: 70,
      title: 'Dm, the metronome, and the most common strum',
      summary: 'A metronome tells the truth about your timing. This pattern covers a huge number of songs.',
      body: '**Dm** is a small four-string shape with the index finger on the 1st fret of the high E string.\n\n**Use a metronome** (there is one on the Practice page). Start slow enough to play perfectly. The metronome exposes the little pause before chord changes that you cannot hear yourself. Speed is a by-product of accuracy, not a goal in itself.\n\nThe most common strumming pattern in pop, rock and folk: **D, D U, U D U**, counted "1, 2 and, and 4 and". The missing strum on beat 3 is what gives it its swing. Keep the pendulum going and simply miss the strings on beat 3.\n\nThis lesson also introduces **tab reading in practice**: pick out a simple melody or riff from tab.',
      steps: [
        'Learn Dm. One-Minute Changes Dm ↔ Am and Dm ↔ Em.',
        'Set the metronome to 60. Play the pattern on one chord until it is automatic.',
        'Play the pattern over Am, Dm, Em, Am, two bars each.'
      ],
      goal: 'Play D, DU, UDU in time with the metronome at 70 bpm across a chord change.',
      checks: ['Dm rings clean', 'I can play the pattern on one chord without thinking', 'I used the metronome in at least three sessions'],
      chords: ['Dm', 'Am', 'Em'], scales: [],
      practice: [
        { label: 'Tune up', min: 2, kind: 'warmup' },
        { label: 'One-Minute Changes Dm ↔ Am', min: 2, kind: 'omc', pair: ['Dm', 'Am'] },
        { label: 'One-Minute Changes D ↔ Dm', min: 2, kind: 'omc', pair: ['D', 'Dm'] },
        { label: 'D DU UDU with metronome, slow', min: 7, kind: 'skill' },
        { label: 'A minor-chord song', min: 8, kind: 'song' }
      ]
    },
    {
      id: '1-5', level: 1, minutes: 25, bpm: 75,
      title: 'C major and levelling up any strum',
      summary: 'C opens up a huge songbook. Learn to build strumming patterns rather than memorise them.',
      body: '**C** needs a stretch across three frets. Let your wrist drop a little and keep the ring finger arched so the open G string can ring.\n\nTo learn **any strumming pattern**: first play only the down-strums of it on one chord, then add the ups, then add the chord change. If it falls apart, go back one step. This works because you change one thing at a time.\n\nTo **level up** a pattern, practise in this order: (1) on one chord with no metronome, (2) with the metronome slow, (3) with changes, (4) with the song. Most beginners skip straight to step 4 and get stuck.',
      steps: [
        'Learn C. One-Minute Changes C ↔ Am and C ↔ D.',
        'Take the pattern from the last lesson and run the four level-up stages over C, Am, Dm, Em.',
        'Learn a full song that uses C.'
      ],
      goal: '35 changes per minute on C ↔ Am, and a full song using C, start to finish.',
      checks: ['C rings clean, including the open G string', 'I can learn a new pattern using the four stages', 'I can play one full song with C'],
      chords: ['C', 'Am', 'Dm'], scales: [],
      practice: [
        { label: 'Tune up', min: 2, kind: 'warmup' },
        { label: 'One-Minute Changes C ↔ Am', min: 2, kind: 'omc', pair: ['C', 'Am'] },
        { label: 'One-Minute Changes C ↔ D', min: 2, kind: 'omc', pair: ['C', 'D'] },
        { label: 'Strumming level-up stages', min: 7, kind: 'skill' },
        { label: 'Song with C', min: 8, kind: 'song' }
      ]
    },
    {
      id: '1-6', level: 1, minutes: 30, bpm: 80,
      title: 'G major, alternate picking and 6/8 time',
      summary: 'G completes the core chords. Alternate picking is the foundation of all lead playing.',
      body: '**G** spans all six strings. Use fingers 2, 1 and 3 (not 3, 2, 4). That leaves the pinky free for later variations and makes the change to C easier.\n\n**Alternate picking**: pick down, up, down, up on single notes. Keep the motion small and come from the wrist. Practise on open strings first, then on simple riffs.\n\n**6/8 time** feels like two big beats, each split in three: "1 2 3 4 5 6". A good pattern is **D, D U, D, D U** counted 1, 2 3, 4, 5 6. Many ballads and folk songs use it.\n\nLearn the **open string notes** by name while you are here. It will make tab and theory easier later.\n\nIf you **stop between chord changes**, try leaving the old chord a beat early: strum the last up-strum on open strings while your fingers are moving. Listeners never notice, and your rhythm never breaks.',
      steps: [
        'Learn G. One-Minute Changes G ↔ C and G ↔ D.',
        'Alternate pick each open string 8 times with the metronome.',
        'Play a 6/8 pattern over G, Em, C, D.'
      ],
      goal: '35 changes per minute on G ↔ C, and a G-C-D song with no breaks in rhythm.',
      checks: ['G rings clean', 'I alternate pick down-up on single notes', 'I can play in 6/8', 'I leave chords early instead of stopping'],
      chords: ['G', 'C', 'D', 'Em'], scales: [],
      practice: [
        { label: 'Alternate picking on open strings', min: 3, kind: 'warmup' },
        { label: 'One-Minute Changes G ↔ C', min: 2, kind: 'omc', pair: ['G', 'C'] },
        { label: 'One-Minute Changes G ↔ D', min: 2, kind: 'omc', pair: ['G', 'D'] },
        { label: '6/8 pattern on G Em C D', min: 8, kind: 'skill' },
        { label: 'G-C-D song', min: 10, kind: 'song' }
      ]
    },
    {
      id: '1-7', level: 1, minutes: 30, bpm: 80,
      title: 'All eight chords: consolidate, memorise, listen',
      summary: 'Turn eight chords into music: smooth changes, dynamics, songs from memory and a trained ear.',
      body: 'You now know the **eight essential open chords**: A, C, D, E, G, Am, Dm, Em. This lesson is about making them sound good together.\n\n**Mix your practice now.** Instead of drilling one pair for ten minutes, rotate pairs every minute or two. Research on interleaved practice (see the Method page) shows this feels harder but sticks better.\n\n**Dynamics**: play a verse quietly and a chorus loudly. It is the cheapest way to sound more musical.\n\n**Memorise songs.** Playing without the sheet frees your eyes and ears for listening. Learn one song section by section, then play it with the sheet closed.\n\n**Ear training starts now**: hum the root note of the chord you are playing. Try to tell major from minor by ear. A minute a day is enough.',
      steps: [
        'Make a shuffled list of chord pairs and do one minute on each.',
        'Play one song with a quiet verse and a loud chorus.',
        'Memorise one full song and play it with nothing in front of you.'
      ],
      goal: 'Change between any two of the eight chords at 80 bpm, and play two songs from memory.',
      checks: ['I can play all eight chords from memory', 'I can play two songs without looking at the chords', 'I can hear the difference between major and minor', 'My practice rotates chord pairs'],
      chords: ['A', 'C', 'D', 'E', 'G', 'Am', 'Dm', 'Em'], scales: [],
      practice: [
        { label: 'Tune up', min: 2, kind: 'warmup' },
        { label: 'Mixed One-Minute Changes (rotate pairs)', min: 6, kind: 'omc', pair: ['G', 'Em'] },
        { label: 'Dynamics: quiet verse, loud chorus', min: 7, kind: 'skill' },
        { label: 'Play a song from memory', min: 12, kind: 'song' },
        { label: 'Ear: hum the root, major or minor?', min: 3, kind: 'free' }
      ]
    },

    /* ───────────── Level 2: Advancing Beginner ───────────── */
    {
      id: '2-1', level: 2, minutes: 30, bpm: 80,
      title: 'Colour chords and your first scale',
      summary: 'Small finger changes that make your chords sound like records, plus E minor pentatonic.',
      body: 'Swap a single finger and an ordinary chord sounds like a record: **G (rock grip), Cadd9, Em7, Dsus2, Dsus4, Asus2, Asus4**. Notice that G, Cadd9, Em7 and Dsus4 share fingers 3 and 4 on the top two strings. Leaving them anchored makes those changes almost effortless.\n\n**E minor pentatonic** is the first scale nearly every guitar method teaches, because it is five notes, all in the open position, and it sounds good over almost anything in E minor or G major. Play it up and down with alternate picking, slowly, saying the frets out loud.\n\n**Muting**: lightly lay the side of your fretting fingers on strings you are not playing. Clean playing is as much about the notes you stop as the notes you play.',
      steps: [
        'Learn G (rock), Cadd9, Em7, Dsus4. Play them in a loop keeping fingers 3 and 4 anchored.',
        'Play E minor pentatonic ascending and descending, 8 times, at 60 bpm.',
        'Improvise: play pentatonic notes in any order over an Em drone.'
      ],
      goal: 'Play the G-Cadd9-Em7-Dsus4 loop smoothly and the E minor pentatonic at 80 bpm in 8th notes.',
      checks: ['I know all seven colour chords', 'I can play E minor pentatonic up and down from memory', 'I can mute strings I am not playing'],
      chords: ['Grock', 'Cadd9', 'Em7', 'Dsus2', 'Dsus4', 'Asus2', 'Asus4'], scales: ['emPentOpen'],
      practice: [
        { label: 'E minor pentatonic up and down', min: 4, kind: 'warmup' },
        { label: 'One-Minute Changes Grock ↔ Cadd9', min: 2, kind: 'omc', pair: ['Grock', 'Cadd9'] },
        { label: 'Colour chord loop with anchors', min: 8, kind: 'skill' },
        { label: 'Song with colour chords', min: 12, kind: 'song' },
        { label: 'Free improvisation over Em', min: 4, kind: 'free' }
      ]
    },
    {
      id: '2-2', level: 2, minutes: 30, bpm: 70,
      title: 'Conquer the F chord',
      summary: 'The famous wall. Climb it in three steps instead of hitting it head on.',
      body: 'F is the chord that makes many beginners quit, so don\'t start with the full barre. Climb in steps:\n\n- **Fmaj7**: four strings, no barre. Works in many songs where F appears.\n- **Small F**: the index finger flattens across just the top two strings.\n- **Full barre F** comes in Level 3, once your hand is stronger.\n\nFor the small barre, roll the index finger slightly onto its bony side, keep it close to the fret, and pull back gently with your arm rather than squeezing hard with your thumb. Strength matters less than position.\n\nAlso learn **16th-note strumming** this lesson: count "1 e and a 2 e and a", hand moving twice as fast as before, very light touch.\n\nUnderstand **chords in a key**: in the key of C the chords are C, Dm, Em, F, G and Am. That is why C, F, G and Am appear together in so many songs.',
      steps: [
        'Learn Fmaj7. One-Minute Changes C ↔ Fmaj7.',
        'Learn small F. Press, strum, check each string, release. Repeat 10 times.',
        'Play C, G, Am, F in a loop, one bar each.'
      ],
      goal: '25 changes per minute on C ↔ F (small barre), all four strings clean.',
      checks: ['I can play Fmaj7', 'I can play the small F with no buzz', 'I can play C G Am F in time', 'I know which chords belong to the key of C'],
      chords: ['Fmaj7', 'Fsmall', 'C', 'G', 'Am'], scales: [],
      practice: [
        { label: 'Pinky and stretch warm-up', min: 3, kind: 'warmup' },
        { label: 'One-Minute Changes C ↔ F', min: 3, kind: 'omc', pair: ['C', 'Fsmall'] },
        { label: '16th-note strumming on one chord', min: 6, kind: 'skill' },
        { label: 'C-G-Am-F song', min: 14, kind: 'song' }
      ]
    },
    {
      id: '2-3', level: 2, minutes: 30, bpm: 80,
      title: 'Hammer-ons, pull-offs and the major scale',
      summary: 'Notes sounded with the fretting hand: the start of fluid lead playing.',
      body: 'A **hammer-on** sounds a note by slamming a finger onto the string without picking it. A **pull-off** does the reverse: flick a finger off the string sideways so the lower note sounds. Together they are called legato, and they make playing smoother and faster with less picking.\n\nLearn the **C major scale in open position** with alternate picking. It is the "do re mi" scale everybody knows, and the reference point for almost all music theory.\n\n**Play without looking.** Look at your fretting hand only when you must. Glance at the target, then trust your hand. The A mini-barre (one finger across three strings) is a good chord to practise this on.\n\n**Push strumming** (anticipation): change chord on the "and" before the beat instead of on the beat. It makes a strum feel like it is leaning forward, and it is everywhere in pop.',
      steps: [
        'Hammer-on from open to 2nd fret on each string, then pull off back to open.',
        'Play the C major scale up and down at 60 bpm, then 70.',
        'Play a two-chord loop changing on the "and of 4" (a push).'
      ],
      goal: 'Play the C major scale at 80 bpm in 8th notes, and clean hammer-ons and pull-offs on all strings.',
      checks: ['My hammer-ons are as loud as picked notes', 'I can play the C major scale from memory', 'I can play a push in a strumming pattern', 'I can change to A (mini barre) without looking'],
      chords: ['Amini', 'C', 'G'], scales: ['cMajorOpen'],
      practice: [
        { label: 'Hammer-on and pull-off drill', min: 4, kind: 'warmup' },
        { label: 'C major scale with metronome', min: 6, kind: 'skill' },
        { label: 'Push strumming on a two-chord loop', min: 6, kind: 'skill' },
        { label: 'Song or riff using hammer-ons', min: 12, kind: 'song' }
      ]
    },
    {
      id: '2-4', level: 2, minutes: 30, bpm: 80,
      title: 'Fingerstyle basics and playing by ear',
      summary: 'Fingers instead of a pick, and finding songs without the internet.',
      body: '**Fingerstyle**: thumb (p) plays strings 6, 5 and 4, index (i) the G string, middle (m) the B string, ring (a) the high E. Start with a simple pattern on a held chord: **p i m a** (thumb, then the three fingers in order). Anchor nothing, keep the hand relaxed and the thumb slightly ahead of the fingers.\n\n**Play by ear**: pick a simple melody you know well (Happy Birthday is a classic) and find it on one string first. Then find the bass note of each chord of a song you like by sliding along the low E or A string until it matches. It is slow at first and gets fast quickly.\n\n**Sus chords** (Dsus2, Dsus4, Asus2, Asus4) are perfect for decorating: strum D, flick to Dsus4, back to D. Listen to the tension and release.\n\n**Write something.** Take four chords from the key of C, pick a strum, and make up a melody. It does not need to be good; it builds understanding of how songs are put together.',
      steps: [
        'Play p-i-m-a on C, Am, F, G (one bar each) at 60 bpm.',
        'Find Happy Birthday on the B string by ear.',
        'Decorate a D chord with Dsus4 and Dsus2 in a strumming pattern.'
      ],
      goal: 'Fingerpick a four-chord progression smoothly and pick out one simple melody by ear.',
      checks: ['My thumb covers strings 6-4, fingers cover 3-1', 'I worked out a melody by ear', 'I can decorate chords with sus2 and sus4'],
      chords: ['C', 'Am', 'Fmaj7', 'G', 'Dsus2', 'Dsus4'], scales: [],
      practice: [
        { label: 'p-i-m-a on open strings', min: 4, kind: 'warmup' },
        { label: 'Fingerpicking C Am F G', min: 8, kind: 'skill' },
        { label: 'Find a melody by ear', min: 6, kind: 'free' },
        { label: 'Fingerstyle or sus-chord song', min: 10, kind: 'song' }
      ]
    },
    {
      id: '2-5', level: 2, minutes: 30, bpm: 90,
      title: 'Power chords and palm muting',
      summary: 'Two or three notes, a lot of noise. The basis of punk, rock and metal rhythm guitar.',
      body: 'A **power chord** is just the root and the 5th (often doubled an octave up). It is neither major nor minor, which is why it works under distortion where full chords turn to mud.\n\nThe shape is **movable**: root on the 6th string (G5 shape) or 5th string (C5 shape), and the same grip gives you every power chord anywhere on the neck. The note under your index finger names the chord, so learn the notes on the low E and A strings up to the 5th fret.\n\n**Palm muting**: rest the edge of your picking hand lightly on the strings right where they meet the bridge. Too far forward and the notes die completely; right at the bridge you get the classic tight chug.\n\nIf you have an electric guitar, try a little **overdrive or distortion** now. Gain hides nothing: it rewards clean muting.',
      steps: [
        'Play E5 and A5, then the movable G5 and C5 shapes.',
        'Slide a power chord up and down the low E string, naming each root note.',
        'Down-pick palm-muted 8th notes on E5 at 90 bpm, then open up on beat 1 of every bar.'
      ],
      goal: 'Play a power-chord song with steady palm-muted down-strokes at 100 bpm.',
      checks: ['I can play power chords on the 6th and 5th string', 'I know the notes on the low E and A strings to fret 5', 'I can palm mute and release on purpose'],
      chords: ['E5', 'A5', 'G5', 'C5'], scales: [],
      practice: [
        { label: 'Palm-muted down-picking on E5', min: 4, kind: 'warmup' },
        { label: 'Power-chord jumps, naming roots', min: 6, kind: 'skill' },
        { label: 'One-Minute Changes G5 ↔ C5', min: 2, kind: 'omc', pair: ['G5', 'C5'] },
        { label: 'Power-chord song', min: 15, kind: 'song' }
      ]
    },
    {
      id: '2-6', level: 2, minutes: 35, bpm: 90,
      title: 'The 12-bar blues and your first solo',
      summary: 'The most important chord progression in modern music, and the scale that fits it.',
      body: '**Dominant 7th chords** (A7, D7, E7, B7, G7, C7) have a bluesy, unresolved sound. A **12-bar blues** in A uses three of them: A7, D7 and E7, the I, IV and V chords of the key.\n\nThe classic form, one chord per bar:\n\n- A7 A7 A7 A7\n- D7 D7 A7 A7\n- E7 D7 A7 E7\n\nPlay it with a **shuffle**: each beat split into a long note and a short note, "LONG-short LONG-short". Most blues and early rock and roll is shuffled.\n\nThen solo: **A minor pentatonic box 1** at the 5th fret is the same pattern as E minor pentatonic moved up the neck. Play short phrases, leave gaps, and repeat ideas. A three-note phrase played with conviction beats twenty random notes.',
      steps: [
        'Learn A7, D7, E7, then B7, G7, C7.',
        'Play the 12-bar in A with a shuffle strum at 80 bpm.',
        'Learn A minor pentatonic box 1. Play it over a 12-bar backing track.',
        'Make up a two-bar phrase and repeat it over the whole 12 bars.'
      ],
      goal: 'Play a full 12-bar blues in A and E with a shuffle, then improvise a short solo over it.',
      checks: ['I can play all six dominant 7th chords', 'I know the 12-bar form from memory', 'I can play A minor pentatonic box 1', 'I improvised over a blues backing track'],
      chords: ['A7', 'D7', 'E7', 'B7', 'G7', 'C7'], scales: ['amPent1'],
      practice: [
        { label: 'A minor pentatonic box 1, up and down', min: 4, kind: 'warmup' },
        { label: 'One-Minute Changes E7 ↔ B7', min: 2, kind: 'omc', pair: ['E7', 'B7'] },
        { label: '12-bar shuffle in A', min: 8, kind: 'skill' },
        { label: 'Solo over a blues backing track', min: 8, kind: 'free' },
        { label: 'Blues song', min: 10, kind: 'song' }
      ]
    },
    {
      id: '2-7', level: 2, minutes: 35, bpm: 90,
      title: 'Slash chords, jamming and playing standing up',
      summary: 'Walking bass lines inside chords, playing with other people, and getting ready for a stage.',
      body: 'A **slash chord** like **G/B** means "G chord with B in the bass". They create walking bass lines between chords (G, G/B, C is a classic). Usually it is just a familiar shape with one finger moved on the low strings.\n\n**Thumb muting**: wrapping your thumb over the top of the neck to touch the low E string mutes it, and frees a finger. Many rock and blues players live here.\n\n**Percussive strumming**: let your strumming hand slap the strings on beat 2 and 4 to make a snare sound. Essential for solo acoustic playing.\n\n**Jam**: play along with backing tracks and, if you can, real people. Keep going through mistakes; the band does not stop for you.\n\n**Stand up** for part of every practice. Set the strap so the guitar sits at the same height as when sitting, otherwise everything you learned will feel different.\n\n**Record yourself** on your phone. You hear far more on playback than while playing.',
      steps: [
        'Play G, G/B, C (move the 2nd finger to the A string 2nd fret for G/B).',
        'Add a percussive slap on beats 2 and 4 to a strumming pattern.',
        'Play a full song standing up and record it.'
      ],
      goal: 'Record a full song, standing up, with no stops.',
      checks: ['I understand what a slash chord is', 'I can mute the low E with my thumb', 'I practised standing up', 'I recorded myself and listened back'],
      chords: ['G', 'C', 'Em', 'D'], scales: [],
      practice: [
        { label: 'Percussive strum drill', min: 4, kind: 'warmup' },
        { label: 'Slash-chord walk-ups', min: 6, kind: 'skill' },
        { label: 'Jam with a backing track, standing', min: 10, kind: 'free' },
        { label: 'Record a song', min: 12, kind: 'song' }
      ]
    },

    /* ───────────── Level 3: Intermediate I ───────────── */
    {
      id: '3-1', level: 3, minutes: 35, bpm: 70,
      title: 'Full barre chords: E and A shapes',
      summary: 'Four shapes that give you every major and minor chord in every key.',
      body: 'A **barre chord** is an open chord shape moved up the neck with the index finger acting as a new nut. Two families cover nearly everything:\n\n- **E shape** (root on the 6th string): major and minor. The full F at the 1st fret, G at the 3rd, and so on.\n- **A shape** (root on the 5th string): major and minor. Bm at the 2nd fret, Cm at the 3rd.\n\nTechnique matters more than strength. Keep the index finger straight and close to the fret, roll it slightly onto its harder side, keep the elbow close to your body and use your arm\'s weight to pull back. Then strum string by string and fix the one that is dead, usually by moving the barre a hair.\n\nBuild stamina gradually: press for one strum, release, relax. Squeezing for ten minutes straight just causes tension and pain.',
      steps: [
        'Play the full F. Check each string; adjust until at least five ring.',
        'Move it to G (3rd fret) and A (5th fret). Do the same with the minor shape.',
        'Learn the A-shape minor (Bm) and major (B).',
        'Play a progression using only barre chords: G, Em, C, D as barres.'
      ],
      goal: '20 changes per minute between two barre chords, all strings ringing.',
      checks: ['Full F with all strings ringing', 'I can find any major or minor barre chord by its root note', 'Bm rings clean', 'I can play a full song with barre chords'],
      chords: ['F', 'Gbarre', 'Gmbarre', 'Bm', 'Bbarre', 'Fsm'], scales: [],
      practice: [
        { label: 'Barre press-and-release drill', min: 4, kind: 'warmup' },
        { label: 'One-Minute Changes F ↔ Bm', min: 3, kind: 'omc', pair: ['F', 'Bm'] },
        { label: 'One-Minute Changes Gbarre ↔ Fsm', min: 3, kind: 'omc', pair: ['Gbarre', 'Fsm'] },
        { label: 'All-barre progression', min: 10, kind: 'skill' },
        { label: 'Barre-chord song', min: 12, kind: 'song' }
      ]
    },
    {
      id: '3-2', level: 3, minutes: 35, bpm: 80,
      title: 'Travis picking',
      summary: 'The thumb keeps a steady bass while the fingers play a melody. The sound of folk and country fingerstyle.',
      body: 'In **Travis picking** the thumb alternates between two bass strings on every beat, without ever stopping, while the fingers pick higher strings in between. It is named after Merle Travis.\n\nStart with the thumb alone: on a C chord, alternate between the 5th and 4th strings, "1 2 3 4", until it is boring. Then add the index on the "and" after beat 2, then the middle on the "and" after beat 4. Build it one finger at a time.\n\nThe thumb must become automatic before anything else is added. If the bass stumbles, take the fingers out and fix the thumb first.\n\nPalm muting the bass strings lightly with the edge of the hand separates the bass from the melody and gives the classic sound.',
      steps: [
        'Alternating thumb bass on C: strings 5 and 4, steady quarter notes.',
        'Add one finger pinch, then a second, slowly.',
        'Apply the pattern to G (thumb on 6 and 4) and Am.'
      ],
      goal: 'Travis pick through C, Am, G, F at 80 bpm with a perfectly steady thumb.',
      checks: ['My thumb keeps going while fingers change', 'I can Travis pick through a full progression', 'I can play a full Travis-picked song'],
      chords: ['C', 'Am', 'G', 'Fsmall'], scales: [],
      practice: [
        { label: 'Thumb-only alternating bass', min: 4, kind: 'warmup' },
        { label: 'Add fingers one at a time', min: 10, kind: 'skill' },
        { label: 'Fingerstyle song', min: 16, kind: 'song' }
      ]
    },
    {
      id: '3-3', level: 3, minutes: 35, bpm: 80,
      title: 'Bends, vibrato and slides',
      summary: 'The techniques that make a guitar sing like a voice.',
      body: 'A **bend** raises the pitch by pushing the string across the fret. Use three fingers together (ring, backed up by middle and index) and turn from the wrist like opening a door handle. A bend must land **in tune**: first play the target note two frets higher, then bend up to match it.\n\n**Vibrato** is a small, repeated bend that makes a held note shimmer. Even, controlled vibrato is one of the most recognisable signs of an experienced player. Practise it slowly and evenly before fast.\n\n**Slides**: pick a note and slide to another without lifting, keeping pressure so it keeps sounding.\n\nUse these in A minor pentatonic box 1: the bend from the 7th to the 9th fret of the G string, and from the 8th to the 10th of the B string, are classic.',
      steps: [
        'Play the 9th fret of the G string, then bend the 7th fret up to match it. Repeat 10 times.',
        'Hold a note and add slow, even vibrato for four beats.',
        'Slide between notes of the pentatonic box.',
        'Play a phrase that ends on a bent note with vibrato.'
      ],
      goal: 'Whole-tone bends that land in tune 9 times out of 10, and even vibrato.',
      checks: ['My bends land in tune', 'I can hold an even vibrato', 'I use slides in my improvising'],
      chords: [], scales: ['amPent1'],
      practice: [
        { label: 'Pitch-matched bend drill', min: 5, kind: 'warmup' },
        { label: 'Vibrato on held notes', min: 5, kind: 'skill' },
        { label: 'Improvise with bends and slides', min: 10, kind: 'free' },
        { label: 'Riff or solo with bends', min: 12, kind: 'song' }
      ]
    },
    {
      id: '3-4', level: 3, minutes: 40, bpm: 90,
      title: 'The whole neck in pentatonic',
      summary: 'Five boxes that link together and cover the entire fretboard.',
      body: 'The minor pentatonic has **five positions** (boxes). Each one overlaps the next: the notes on the right side of box 1 are the notes on the left side of box 2, and so on. After box 5 the pattern starts again an octave higher.\n\nLearn one box at a time, and connect each new box to the previous one before moving on. Always know where the **root notes** are (highlighted in the diagrams). Phrases sound finished when they land on the root.\n\nThe same shapes are also the **relative major pentatonic**: A minor pentatonic box 1 contains exactly the notes of C major pentatonic. What changes is which note you treat as home.\n\nAdd the **blues note** (the flat 5th) to get the blues scale.',
      steps: [
        'Learn box 2. Play box 1 then box 2 without stopping.',
        'Add boxes 3, 4 and 5 one week at a time.',
        'Improvise over an A minor backing track using only two adjacent boxes, then all five.'
      ],
      goal: 'Play all five boxes from memory at 90 bpm in 8th notes and move between them while improvising.',
      checks: ['Box 2', 'Box 3', 'Box 4', 'Box 5', 'I can name the root in every box', 'I can play the A blues scale'],
      chords: [], scales: ['amPent1', 'amPent2', 'amPent3', 'amPent4', 'amPent5', 'aBlues1'],
      practice: [
        { label: 'Two boxes, connected, with metronome', min: 6, kind: 'warmup' },
        { label: 'New box, slowly', min: 8, kind: 'skill' },
        { label: 'Improvise across boxes', min: 12, kind: 'free' },
        { label: 'Solo from a song', min: 12, kind: 'song' }
      ]
    },
    {
      id: '3-5', level: 3, minutes: 35, bpm: 90,
      title: 'Notes on the neck and the major scale',
      summary: 'Know where every note is and how keys work, so you stop memorising and start understanding.',
      body: 'Learn the notes on the **6th and 5th strings** first (you already use them for barre and power chords). The musical alphabet: A, A♯/B♭, B, C, C♯/D♭, D, D♯/E♭, E, F, F♯/G♭, G, G♯/A♭. There is no sharp between **B and C** or **E and F**. The 12th fret is the open string again.\n\n**Octave shapes** help: a note on the 6th string has an octave two strings higher and two frets up.\n\nThe **major scale** is the pattern whole, whole, half, whole, whole, whole, half. Learn the G major pattern rooted on the 6th string; because it is movable, it gives you every major scale.\n\n**Number system**: in any major key, chords are numbered I to VII. The I, IV, V and vi chords carry most pop songs. Once you think in numbers, you can play a song in any key.',
      steps: [
        'Name every note on the 6th string to the 12th fret, then the 5th.',
        'Play the G major scale pattern, then move it to A and C.',
        'Play I-V-vi-IV in three different keys using barre chords.'
      ],
      goal: 'Find any note on the 6th and 5th strings in under three seconds, and play I-V-vi-IV in any key.',
      checks: ['Notes on the 6th string', 'Notes on the 5th string', 'The movable major scale shape', 'I can transpose a progression with numbers'],
      chords: ['Gbarre', 'Bm'], scales: ['gMajor6'],
      practice: [
        { label: 'Note-finding race (6th and 5th strings)', min: 5, kind: 'warmup' },
        { label: 'Major scale, three keys', min: 8, kind: 'skill' },
        { label: 'I-V-vi-IV in different keys', min: 8, kind: 'skill' },
        { label: 'Song in a new key', min: 12, kind: 'song' }
      ]
    },
    {
      id: '3-6', level: 3, minutes: 35, bpm: 95,
      title: 'Rhythm guitar: funk, 16ths and muting',
      summary: 'Great rhythm playing is what bandmates value most. Groove comes from the strings you mute.',
      body: 'In **funk** the strumming hand moves in constant 16th notes while the fretting hand decides what sounds. Relax the fretting fingers slightly and the strum becomes a percussive "chk". Press and it becomes a chord. Fast alternation between the two is the groove.\n\nUse small chord fragments on the top strings (3 or 4 strings) rather than full chords. They cut through a band mix.\n\n**Staccato**: release pressure immediately after the strum to cut the chord short. Rests are part of the rhythm.\n\nAlso try **drop D tuning**: lower the 6th string to D. Power chords on the bottom three strings then become a single finger, which is why so much rock uses it.',
      steps: [
        'Constant 16th strum on muted strings with a metronome at 80.',
        'Accent beats 2 and 4 by pressing the chord only there.',
        'Tune to drop D and play one-finger power chords.'
      ],
      goal: 'Hold a muted 16th-note funk groove for two minutes at 95 bpm without speeding up.',
      checks: ['My strumming hand keeps constant 16ths', 'I can switch between muted and sounded strums at will', 'I tried drop D tuning'],
      chords: ['E7s9', 'Am7', 'Dm7'], scales: [],
      practice: [
        { label: 'Muted 16th strum, metronome', min: 5, kind: 'warmup' },
        { label: 'Accent patterns', min: 8, kind: 'skill' },
        { label: 'Funk or drop-D song', min: 15, kind: 'song' }
      ]
    },
    {
      id: '3-7', level: 3, minutes: 40, bpm: 90,
      title: 'Learn songs properly and build speed',
      summary: 'A method for learning a whole song and for getting faster without getting sloppy.',
      body: 'To **learn a full song**: listen to it several times first, map its sections (intro, verse, chorus, bridge), learn the hardest section first, loop small chunks, and only then stitch sections together. Practise the transitions between sections separately; that is where songs fall apart.\n\nTo **build speed**: find the fastest tempo where you play a passage perfectly three times in a row. Practise there, then raise the metronome by about 4 to 5 bpm. If you make mistakes, drop back. Some days you will go backwards, and the next day you will be faster.\n\nIn research on pianists learning a hard passage, the amount of practice and the number of repetitions did not predict how well they played the next day. What mattered was how they handled errors: finding the exact spot that went wrong and fixing it right away. Practise the mistake, not the whole song.',
      steps: [
        'Pick a song from Level 3. Map its sections in a note.',
        'Learn the hardest section first, at a slow tempo.',
        'Use the 4-5 bpm ladder on the hardest passage over a week.'
      ],
      goal: 'Learn a full Level 3 song at the record\'s tempo.',
      checks: ['I mapped a song into sections', 'I learned the hardest section first', 'I used the tempo ladder', 'I played a Level 3 song at full speed'],
      chords: [], scales: [],
      practice: [
        { label: 'Warm-up with your current scale', min: 5, kind: 'warmup' },
        { label: 'Hardest section, slow, looped', min: 12, kind: 'skill' },
        { label: 'Tempo ladder', min: 8, kind: 'skill' },
        { label: 'Run the whole song', min: 10, kind: 'song' }
      ]
    },

    /* ───────────── Level 4: Intermediate II ───────────── */
    {
      id: '4-1', level: 4, minutes: 40, bpm: 90,
      title: 'The CAGED system',
      summary: 'Five open shapes, moved up the neck, give you any chord five ways and link chords to scales.',
      body: 'The five open major shapes, **C, A, G, E and D**, can all be moved up the neck as barre-style shapes. In that order they link together: the top of one shape is the bottom of the next. For a C chord you get the C shape in open position, the A shape at the 3rd fret, the G shape around the 5th, the E shape at the 8th and the D shape at the 10th.\n\nYou already know two of them as barre chords (E and A shapes). The other three are rarely played as full chords, but parts of them are used constantly in rhythm and lead playing.\n\nThe real power: each chord shape sits inside a scale shape. Your pentatonic boxes are built around these same five shapes, so CAGED is the map that connects chords, arpeggios and scales.',
      steps: [
        'Find a C chord in all five CAGED positions, up the neck.',
        'Do the same for G and A.',
        'Play the chord shape, then the pentatonic box around it.'
      ],
      goal: 'Play any major chord in all five CAGED shapes up the neck.',
      checks: ['C in five shapes', 'G in five shapes', 'I can see the chord shape inside each pentatonic box'],
      chords: ['C', 'A', 'G', 'E', 'D'], scales: ['amPent1', 'amPent2'],
      practice: [
        { label: 'CAGED walk-up on one chord', min: 6, kind: 'warmup' },
        { label: 'Chord shape then scale box', min: 10, kind: 'skill' },
        { label: 'Improvise targeting chord shapes', min: 10, kind: 'free' },
        { label: 'Song using chords up the neck', min: 10, kind: 'song' }
      ]
    },
    {
      id: '4-2', level: 4, minutes: 35, bpm: 90,
      title: 'Triads and inversions',
      summary: 'Three-note chords on the top strings. The secret behind tasteful second-guitar parts.',
      body: 'A **triad** is three notes: root, 3rd and 5th. On the top three strings each triad has three **inversions** depending on which note is lowest. Learn major and minor triads in all three inversions in one key (C is the usual choice, as in the Rockschool Grade 5 syllabus).\n\nTriads sound clear and light, sit above the bass and drums, and are how session players make simple chord progressions sound sophisticated. Moving from one inversion to the nearest one of the next chord is called **voice leading**: the smallest finger movement, the smoothest sound.',
      steps: [
        'Play the three C major inversions on strings 3, 2 and 1.',
        'Do the same for A minor.',
        'Play C, Am, F, G using only triads, choosing the closest inversion each time.'
      ],
      goal: 'Play I-vi-IV-V in C with triads in three different neck positions.',
      checks: ['Major triad inversions on the top strings', 'Minor triad inversions on the top strings', 'I can voice-lead a progression'],
      chords: [], scales: [],
      practice: [
        { label: 'Triad inversions, major and minor', min: 8, kind: 'warmup' },
        { label: 'Voice-led progression', min: 10, kind: 'skill' },
        { label: 'Play a song with triads only', min: 15, kind: 'song' }
      ]
    },
    {
      id: '4-3', level: 4, minutes: 40, bpm: 90,
      title: 'Seventh chords and arpeggios',
      summary: 'Major 7, minor 7 and dominant 7 voicings, and playing chords one note at a time.',
      body: 'Three 7th chord types do most of the work in jazz, soul, R&B and neo-soul:\n\n- **maj7**: dreamy, relaxed (Cmaj7, Amaj7, Dmaj7).\n- **m7**: soft, mellow (Am7, Dm7).\n- **7 (dominant)**: tense, wants to resolve. You know these from the blues.\n\nLearn movable voicings with roots on the 6th and 5th strings. The **ii-V-I** progression (for example Dm7, G7, Cmaj7) is the backbone of jazz and a perfect exercise.\n\nAn **arpeggio** is a chord played one note at a time. Practising arpeggios of the chords you play makes your solos land on the right notes, so you stop sounding like you are running scales over the music.',
      steps: [
        'Learn movable maj7, m7 and 7 shapes on the 6th and 5th strings.',
        'Play ii-V-I in C, F and G.',
        'Play the arpeggio of each chord in a ii-V-I, one octave.'
      ],
      goal: 'Comp a ii-V-I in three keys with smooth changes, and play the matching arpeggios.',
      checks: ['maj7 voicings', 'm7 voicings', 'Dominant 7 voicings', 'ii-V-I in three keys', 'Arpeggios for each chord type'],
      chords: ['Cmaj7', 'Amaj7', 'Dmaj7', 'Am7', 'Dm7', 'G7', 'C7', 'Bm7b5'], scales: [],
      practice: [
        { label: 'Arpeggio warm-up', min: 6, kind: 'warmup' },
        { label: 'One-Minute Changes Dm7 ↔ G7', min: 2, kind: 'omc', pair: ['Dm7', 'G7'] },
        { label: 'ii-V-I in three keys', min: 10, kind: 'skill' },
        { label: 'Jazz standard or soul song', min: 15, kind: 'song' }
      ]
    },
    {
      id: '4-4', level: 4, minutes: 40, bpm: 95,
      title: 'Modes: Dorian and Mixolydian',
      summary: 'The two modes you will actually use, explained by their sound, not by theory tables.',
      body: 'A **mode** is a major scale played from a different home note, which changes its mood. You only need two to start:\n\n- **Dorian** is a minor scale with a raised 6th. Brighter and more hopeful than natural minor. Think Santana and a lot of funk and jazz-rock.\n- **Mixolydian** is a major scale with a lowered 7th. It fits dominant 7th chords, so it is the sound of classic rock, country and much of the blues.\n\nThe practical way in: take your minor pentatonic and add two notes. Over a minor groove, add the 2nd and the major 6th and you are playing Dorian. Over a dominant chord, play major pentatonic and add the 4th and flat 7th for Mixolydian.\n\nAlways practise modes over a **drone or a one-chord vamp** so you can hear their colour. Out of context, every mode sounds like a major scale.',
      steps: [
        'Over an Am7 vamp, play A minor pentatonic, then add F♯ and B (A Dorian).',
        'Over an A7 vamp, play A major pentatonic, then add D and G (A Mixolydian).',
        'Improvise for five minutes over each vamp, focusing on the characteristic note.'
      ],
      goal: 'Improvise over a Dorian vamp and a Mixolydian vamp so a listener can hear the difference.',
      checks: ['I can hear Dorian\'s raised 6th', 'I can hear Mixolydian\'s flat 7th', 'I improvised over both vamps'],
      chords: ['Am7', 'A7'], scales: ['amPent1'],
      practice: [
        { label: 'Scales over a drone', min: 6, kind: 'warmup' },
        { label: 'Dorian vamp improvisation', min: 10, kind: 'free' },
        { label: 'Mixolydian vamp improvisation', min: 10, kind: 'free' },
        { label: 'Song using one of the modes', min: 10, kind: 'song' }
      ]
    },
    {
      id: '4-5', level: 4, minutes: 40, bpm: 90,
      title: 'Phrasing and targeting chord tones',
      summary: 'Why some players say more with four notes than others with forty.',
      body: 'Good solos sound like speech. A few principles that every great player uses:\n\n- **Call and response**: play a short phrase, leave space, then answer it.\n- **Repetition with variation**: repeat an idea, then change its ending.\n- **Target chord tones**: land on a note of the current chord (especially the 3rd) on strong beats. Your arpeggio practice pays off here.\n- **Dynamics and dynamics of touch**: soft and hard picking, bends, vibrato and slides all carry expression.\n\n**Transcribe**: learn a short solo by ear, phrase by phrase, using a slow-down app if needed. It is slow, frustrating at first and the single best ear and vocabulary trainer there is.',
      steps: [
        'Over a 12-bar blues, play only call-and-response phrases for one chorus.',
        'Land on the 3rd of each chord as it changes (C♯ over A7, F♯ over D7, G♯ over E7).',
        'Transcribe four bars of a solo you like.'
      ],
      goal: 'Transcribe and play an eight-bar solo by ear.',
      checks: ['I use space in my solos', 'I can target the 3rd of each chord in a blues', 'I transcribed a short solo'],
      chords: ['A7', 'D7', 'E7'], scales: ['amPent1', 'aBlues1'],
      practice: [
        { label: 'Chord-tone targeting drill', min: 8, kind: 'warmup' },
        { label: 'Call-and-response improvisation', min: 10, kind: 'free' },
        { label: 'Transcription', min: 12, kind: 'skill' },
        { label: 'Learn a classic solo', min: 10, kind: 'song' }
      ]
    },
    {
      id: '4-6', level: 4, minutes: 40, bpm: 100,
      title: 'Legato and hybrid picking',
      summary: 'Two techniques for speed and smoothness that do not depend on picking every note.',
      body: '**Legato runs** chain hammer-ons and pull-offs across three or four notes per string, picking only the first note on each string. Keep every note even in volume; the pull-off should be a small sideways flick, not a lift.\n\n**Hybrid picking** uses the pick and the middle and ring fingers together. It makes string skipping and country-style licks practical and lets you pluck chord fragments cleanly.\n\nBoth techniques are about **evenness** more than speed. Record yourself and listen for notes that are quieter or late.',
      steps: [
        'Three-note-per-string legato on one string, then across two.',
        'Pick the 4th string while plucking the 2nd with the middle finger, alternating.',
        'Play a lick that combines both.'
      ],
      goal: 'Play an even legato run across three strings at 100 bpm in 16th notes.',
      checks: ['Even hammer-on and pull-off volume', 'Hybrid picking on two strings', 'I can use both in a lick'],
      chords: [], scales: ['gMajor6'],
      practice: [
        { label: 'Legato on one string', min: 6, kind: 'warmup' },
        { label: 'Hybrid-picking pattern', min: 8, kind: 'skill' },
        { label: 'Lick practice with tempo ladder', min: 10, kind: 'skill' },
        { label: 'Song or solo using legato', min: 12, kind: 'song' }
      ]
    },
    {
      id: '4-7', level: 4, minutes: 40, bpm: 90,
      title: 'Harmonic minor and the jazz-blues',
      summary: 'One exotic scale and one sophisticated progression to stretch your ears.',
      body: 'The **harmonic minor** scale is natural minor with a raised 7th. That one note creates a strong pull back home and the classical, Spanish or neoclassical metal flavour you know from many solos. Use it mainly over the V chord in a minor key (E7 in A minor).\n\nA **jazz-blues** takes the 12-bar and adds 7th chords and ii-V movements. It is the perfect bridge between your blues playing and jazz harmony, and it uses everything from Level 4.',
      steps: [
        'Play A harmonic minor in one position.',
        'Over Am to E7, switch from A minor pentatonic to A harmonic minor on the E7.',
        'Comp a jazz-blues in F or B♭ with 7th chord voicings.'
      ],
      goal: 'Comp and improvise over a jazz-blues for two choruses.',
      checks: ['I can play harmonic minor in one position', 'I can hear its sound over a V chord', 'I can comp a jazz-blues'],
      chords: ['Am7', 'E7', 'C7', 'Bm7b5'], scales: [],
      practice: [
        { label: 'Harmonic minor warm-up', min: 6, kind: 'warmup' },
        { label: 'Am to E7 improvisation', min: 10, kind: 'free' },
        { label: 'Jazz-blues comping', min: 10, kind: 'skill' },
        { label: 'Standard or neoclassical piece', min: 12, kind: 'song' }
      ]
    },

    /* ───────────── Level 5: Advanced ───────────── */
    {
      id: '5-1', level: 5, minutes: 45, bpm: 100,
      title: 'Speed and economy of motion',
      summary: 'Clean alternate picking at speed comes from small motions and strict practice.',
      body: 'At high tempos, tension and wasted motion become the limit, not finger speed. Keep the pick close to the strings, keep fretting fingers hovering just above the fretboard, and stay relaxed.\n\n**String changes** are where alternate picking breaks. Practise them in isolation: two-note patterns across two strings, slowly, watching where the pick goes.\n\n**Economy picking** sweeps the pick in the same direction when changing strings in that direction, which removes a motion. Try both approaches and use what suits the passage.\n\nKeep using the tempo ladder from Level 3 and stop the moment you tense up. Short focused bursts beat long sessions.',
      steps: [
        'Alternate-pick a two-string pattern, slowly, then use the tempo ladder.',
        'Play a scale run with economy picking.',
        'Record a fast passage and listen for uneven notes.'
      ],
      goal: 'Play 16th notes cleanly at 120 bpm on a three-note-per-string scale.',
      checks: ['My fretting fingers stay close to the strings', 'I can alternate pick across strings cleanly', 'I can use economy picking'],
      chords: [], scales: ['gMajor6'],
      practice: [
        { label: 'String-crossing drill', min: 8, kind: 'warmup' },
        { label: 'Tempo ladder on a run', min: 12, kind: 'skill' },
        { label: 'Advanced piece, hardest bar', min: 15, kind: 'song' }
      ]
    },
    {
      id: '5-2', level: 5, minutes: 45, bpm: 90,
      title: 'Sweep picking and tapping',
      summary: 'The flashy techniques, learned the right way: slow and muted.',
      body: '**Sweep picking** plays an arpeggio with one smooth pick stroke across strings, like a slow strum where each note sounds alone. The fretting hand must release each note as the next one sounds, or it blurs into a chord. Start with three-string shapes, very slowly, and mute heavily with both hands.\n\n**Tapping** uses a finger of the picking hand to hammer onto the fretboard, then pull off to a fretted note. It extends your range across the neck. Mute unused strings with the side of the fretting hand or a string dampener.\n\nThese techniques are only impressive when clean. Slow and clean is the only way to fast and clean.',
      steps: [
        'Three-string minor arpeggio sweep, one note at a time, at 60 bpm.',
        'Tap a triplet pattern on one string: tap, pull off, pull off.',
        'Combine a tapped phrase with a legato run.'
      ],
      goal: 'Sweep a five-string arpeggio cleanly at 90 bpm in triplets, and play a tapping lick.',
      checks: ['Clean three-string sweeps', 'Clean five-string sweeps', 'A tapping lick on one string', 'Tapping across strings'],
      chords: [], scales: [],
      practice: [
        { label: 'Muted sweep drill', min: 8, kind: 'warmup' },
        { label: 'Tapping triplets', min: 8, kind: 'skill' },
        { label: 'Technique piece', min: 20, kind: 'song' }
      ]
    },
    {
      id: '5-3', level: 5, minutes: 40, bpm: 90,
      title: 'Extended chords and harmonics',
      summary: '9ths, altered chords and bell-like harmonics for a richer palette.',
      body: '**Extended chords** add notes beyond the 7th: 9ths, 11ths and 13ths. A dominant 9 (C9) is a funk staple; **E7♯9** is the "Hendrix chord". Altered dominants (7♭9, 7♯9, 7♭5, 7♯5) add tension before resolving and are central to jazz.\n\n**Natural harmonics**: touch the string lightly, directly over the 12th, 7th or 5th fret, pick, and release. **Pinch harmonics**: let the side of your thumb graze the string just after the pick strikes, for the squeal heard in rock and metal. **Artificial harmonics**: fret a note, then touch 12 frets higher with the picking hand.\n\nThese are the techniques of the top Rockschool grades (6 to 8).',
      steps: [
        'Play C9 and E7♯9 and use them in a funk vamp.',
        'Play natural harmonics at the 12th, 7th and 5th frets.',
        'Find a pinch harmonic on a held note with distortion.'
      ],
      goal: 'Use extended chords in a vamp and play natural and pinch harmonics on demand.',
      checks: ['Dominant 9 and 7♯9 voicings', 'Altered dominant voicings', 'Natural harmonics', 'Pinch harmonics'],
      chords: ['C9', 'E7s9', 'Bm7b5'], scales: [],
      practice: [
        { label: 'Harmonics warm-up', min: 6, kind: 'warmup' },
        { label: 'Extended chord vamp', min: 12, kind: 'skill' },
        { label: 'Piece using extended harmony', min: 15, kind: 'song' }
      ]
    },
    {
      id: '5-4', level: 5, minutes: 45, bpm: 100,
      title: 'Improvising over changes',
      summary: 'Follow the chords, not just the key. The last big step in improvisation.',
      body: 'Playing one scale over a whole song works for blues and rock. For music that changes key or uses many chords, you need to **follow each chord**.\n\nThe approach: know the arpeggio of every chord, connect them with scale notes, and aim for **smooth voice leading** in your lines, moving to the nearest chord tone of the next chord. Start with half notes on chord tones only, then quarter notes, then fill in with passing notes.\n\nUse **altered scales and diminished patterns** over dominant chords for tension. Learn a few jazz vocabulary licks over ii-V-I and move them to every key.',
      steps: [
        'Half notes on chord tones only through a jazz standard\'s form.',
        'Add approach notes a half step below each target.',
        'Learn two ii-V-I licks and play them in all 12 keys.'
      ],
      goal: 'Improvise over a full jazz standard so the chord changes can be heard in your line alone.',
      checks: ['Chord tones through a whole form', 'Approach notes', 'Two ii-V-I licks in all keys'],
      chords: ['Dm7', 'G7', 'Cmaj7'], scales: [],
      practice: [
        { label: 'Arpeggios through the form', min: 10, kind: 'warmup' },
        { label: 'Guide-tone lines', min: 10, kind: 'skill' },
        { label: 'Improvise over a standard', min: 15, kind: 'free' }
      ]
    },
    {
      id: '5-5', level: 5, minutes: 45, bpm: 90,
      title: 'Chord melody and classical fingerstyle',
      summary: 'Melody, chords and bass at once, on one guitar.',
      body: '**Chord melody** puts the melody on top of chord voicings, so one guitar plays the whole song. Take a simple melody, find each melody note on the top strings, and fit a chord shape under it.\n\n**Classical technique** pieces like Romance (Spanish Romance) or Asturias build independent fingers, tremolo and rest strokes. Even if you never play classical guitar on stage, a few months of classical study transforms fingerstyle control.',
      steps: [
        'Arrange the melody of a simple tune with chords under the main notes.',
        'Learn the first section of a classical piece with correct p-i-m-a fingering.',
        'Practise tremolo (p-a-m-i) slowly on one string.'
      ],
      goal: 'Play a full chord-melody arrangement or a classical piece start to finish.',
      checks: ['I arranged a chord melody', 'I can play a classical piece section', 'I can play an even tremolo'],
      chords: [], scales: [],
      practice: [
        { label: 'Arpeggio and tremolo warm-up', min: 8, kind: 'warmup' },
        { label: 'Chord-melody arranging', min: 12, kind: 'skill' },
        { label: 'Classical or chord-melody piece', min: 18, kind: 'song' }
      ]
    },
    {
      id: '5-6', level: 5, minutes: 45, bpm: 90,
      title: 'Your own voice',
      summary: 'Writing, recording and developing a style. The goal of everything before it.',
      body: 'At this point the most important practice is **making music**: writing songs and riffs, recording, playing with other people and performing.\n\nA few ways to develop a personal style:\n\n- Transcribe your favourite players and notice what they always do.\n- Limit yourself: a whole solo on one string, or only three notes. Limits force creativity.\n- Record ideas daily, even ten seconds on your phone, and revisit them weekly.\n- Keep a maintenance routine (scales, chords, technique) short, and spend most of your time on music.\n\nKeep returning to the Method page. The principles that took you from zero to here are the same ones that keep you improving.',
      steps: [
        'Write and record one complete piece: riff, chords, solo.',
        'Transcribe one full solo by your favourite player.',
        'Play for other people, live or online.'
      ],
      goal: 'Finish and record an original piece and perform it for someone.',
      checks: ['I wrote and recorded an original piece', 'I transcribed a full solo', 'I performed for other people'],
      chords: [], scales: [],
      practice: [
        { label: 'Maintenance: scales and technique', min: 8, kind: 'warmup' },
        { label: 'Writing or recording', min: 20, kind: 'free' },
        { label: 'Repertoire', min: 15, kind: 'song' }
      ]
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
