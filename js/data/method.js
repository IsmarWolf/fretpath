/* How to practise: the research-backed principles behind FretPath.
 * Each principle is short on purpose. Sources are listed in RESEARCH.md as well.
 */
(function (root) {
  var FP = (root.FP = root.FP || {});

  FP.method = [
    {
      id: 'daily',
      title: 'Short and daily beats long and weekly',
      text: 'Motor skills keep improving after you stop playing, mostly while you sleep. In a well-known study, people who learned a finger-tapping sequence got about 20% faster after a night of sleep, while the same amount of time awake gave only a few percent. Twenty focused minutes a day gives your brain seven chances a week to consolidate; one two-hour session gives it one.',
      action: 'Practise most days, even if only 15 minutes. Track your streak, not your hours.',
      source: { label: 'Walker et al. (2002), Neuron: Practice with sleep makes perfect', url: 'https://walkerlab.berkeley.edu/reprints/Walker%20et%20al._Neuron_2002.pdf' }
    },
    {
      id: 'hard-bit',
      title: 'Practise the hard bit, and fix mistakes on the spot',
      text: 'When advanced pianists learned a difficult passage, the total time they practised and the number of times they played it did not predict how well they played it the next day. What separated the best was how they handled errors: they pinned down exactly where a mistake happened and fixed it straight away, rather than playing through from the top again.',
      action: 'When something goes wrong, stop, find the exact two or three notes, slow down and loop just those until they are right.',
      source: { label: 'Duke, Simmons & Cash (2009), Journal of Research in Music Education: It\'s not how much; it\'s how', url: 'https://www.structural-learning.com/research-briefings/practise-the-hard-bit' }
    },
    {
      id: 'deliberate',
      title: 'Every session has one clear target',
      text: 'Deliberate practice, as first described in studies of music students, means working on a specific weakness with a clear goal and immediate feedback, then adjusting and trying again. It is different from just playing through songs you already know. A large meta-analysis later found practice explains a real but partial share of differences in music performance, so do not be discouraged if others seem faster: what you control is how you practise.',
      action: 'Every lesson in FretPath has one measurable goal. Before you play, say what you are trying to improve today.',
      source: { label: 'Ericsson, Krampe & Tesch-Römer (1993); reviewed in Macnamara & Maitra (2019)', url: 'https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02396/full' }
    },
    {
      id: 'interleave',
      title: 'Mix things up once the basics work',
      text: 'Practising one thing in a long block feels productive, but switching between a few things in shorter chunks usually leads to better long-term retention. This "contextual interference" effect has been found in many motor skills, and a study with advanced clarinettists found interleaved practice was rated at least as good and often better a day later. Learners consistently underestimate it, because it feels harder while you do it.',
      action: 'Once you can play something, rotate: a minute or two on each chord pair, scale or section, then round again.',
      source: { label: 'Carter & Grahn (2016), Frontiers in Psychology: blocked vs interleaved practice', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4989027/' }
    },
    {
      id: 'measure',
      title: 'Measure the thing that holds beginners back',
      text: 'For most beginners the bottleneck is not knowing chords but changing between them in time. One-Minute Changes turns that into a number: switch between two chords for 60 seconds, count, write it down. It is used throughout the JustinGuitar Beginner Course, and the rising number is a powerful motivator.',
      action: 'Log One-Minute Changes on the Practice page. Watch the chart climb.',
      source: { label: 'JustinGuitar: One-Minute Changes', url: 'https://justinguitar.com/guitar-lessons/stage-1-one-minute-changes-bc-115' }
    },
    {
      id: 'slow',
      title: 'Slow and clean first, then speed up in small steps',
      text: 'Speed comes from accurate repetitions. Practising at a tempo where you make mistakes trains the mistakes. Use the metronome at a tempo you can play perfectly three times in a row, then raise it a few beats per minute. Graded exam boards set tempo targets for the same reason: tempo is a measure of control.',
      action: 'Use the metronome on the Practice page. Raise the tempo by 4 to 5 bpm only after three clean runs.',
      source: { label: 'RSL Rockschool guitar syllabus: tempo targets per grade', url: 'https://cloud.rslawards.com/file/download/rockschoolguitar2012syllabusnew.pdf' }
    },
    {
      id: 'songs',
      title: 'Play real songs from week one',
      text: 'Every well-regarded beginner course puts songs into the first lessons, because songs are why people pick up a guitar and they keep you practising. They also force you to use skills in context: chord changes in time, strumming that fits the music, playing through mistakes.',
      action: 'End every session with a song from your level on the Songs page.',
      source: { label: 'JustinGuitar Beginner Course: songs at every stage', url: 'https://justinguitar.com/guitar-lessons/easy-songs-for-stage-5-bc-157' }
    },
    {
      id: 'record',
      title: 'Record yourself and listen back',
      text: 'While you play, your attention is on your hands. On playback you hear timing slips, buzzing strings and uneven notes you never noticed. It is the cheapest form of immediate feedback available when you practise alone.',
      action: 'Record one take on your phone at the end of each week and compare it with last week.',
      source: { label: 'Principle of immediate feedback in deliberate practice (Ericsson et al., 1993)', url: 'https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02396/full' }
    }
  ];

  FP.sessionTemplate = [
    { label: 'Warm-up', min: 3, note: 'Tune, then something easy for your hands.' },
    { label: 'Measure', min: 5, note: 'One-Minute Changes or a tempo check.' },
    { label: 'New skill', min: 10, note: 'The current lesson\'s focus. Slow, accurate, fix mistakes on the spot.' },
    { label: 'Song', min: 10, note: 'Apply everything to music.' },
    { label: 'Fun', min: 2, note: 'Noodle, jam, play what you like.' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
