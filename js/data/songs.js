/* The FretPath song ladder, easiest to hardest.
 * No lyrics, tabs or notation are included: only the title, artist, the skills the
 * guitar part needs and why it sits where it does. See DECISIONS.md for how the
 * ordering was built and RESEARCH.md for the lists it draws on.
 *
 * score: 1 (easiest) to 100 (hardest). level: the FretPath level it belongs to.
 * unlock: the lesson after which you have every skill the song needs.
 */
(function (root) {
  var FP = (root.FP = root.FP || {});

  function s(score, title, artist, level, unlock, skills, why) {
    return { score: score, title: title, artist: artist, level: level, unlock: unlock, skills: skills, why: why };
  }

  var list = [
    /* Level 1: Foundations */
    s(1, 'Jambalaya (On the Bayou)', 'Hank Williams', 1, '1-1', ['2 chords', 'down-strums'], 'Two chords (D and A when played in D) at a relaxed tempo. The classic first song.'),
    s(3, 'Achy Breaky Heart', 'Billy Ray Cyrus', 1, '1-2', ['A', 'E', 'steady strum'], 'Only A and E for the whole song, so all your attention goes to keeping time.'),
    s(4, 'Seven Nation Army', 'The White Stripes', 1, '1-2', ['single-note riff'], 'A slow riff on the low strings that everyone recognises. Trains picking accuracy.'),
    s(5, 'Wild Thing', 'The Troggs', 1, '1-2', ['A', 'D', 'E'], 'A, D and E in a loop. Big, simple strums that sound right even when rough.'),
    s(6, 'Not Fade Away', 'Buddy Holly', 1, '1-2', ['E', 'A', 'D', 'down-strums'], 'E, A and D with down-strums. Listed by Fender among its easiest songs.'),
    s(7, 'Matchbox', 'Carl Perkins', 1, '1-2', ['A', 'D', 'E', 'alternate strum'], 'Three-chord rockabilly. A first taste of strumming down and up.'),
    s(8, 'Louie Louie', 'The Kingsmen', 1, '1-3', ['A', 'D', 'Em', 'loop'], 'One short loop of A, D and Em repeated. Great for building change speed.'),
    s(10, 'A Horse with No Name', 'America', 1, '1-3', ['Em', '2 shapes', 'long strumming'], 'Two easy shapes for the whole song. The challenge is keeping a steady 16th feel.'),
    s(11, 'Three Little Birds', 'Bob Marley & The Wailers', 1, '1-3', ['A', 'D', 'E', 'off-beat strum'], 'Three easy chords with a reggae off-beat. Teaches the up-strum on the "and".'),
    s(12, 'Eleanor Rigby', 'The Beatles', 1, '1-5', ['Em', 'C'], 'Almost all Em and C. Moody and easy to make sound good.'),
    s(13, 'Bad Moon Rising', 'Creedence Clearwater Revival', 1, '1-6', ['D', 'A', 'G'], 'D, A and G with steady strumming and quick changes.'),
    s(14, 'Knockin\' on Heaven\'s Door', 'Bob Dylan', 1, '1-6', ['G', 'D', 'Am', 'C'], 'Two four-bar loops using G, D, Am and C. Slow, forgiving, satisfying.'),
    s(15, 'Love Me Do', 'The Beatles', 1, '1-6', ['G', 'C', 'D'], 'G, C and D at a medium tempo. Good for practising G to C.'),
    s(16, 'Leaving on a Jet Plane', 'John Denver', 1, '1-6', ['G', 'C', 'D'], 'Folk strumming over G, C and D. Sounds lovely with the common strum pattern.'),
    s(17, 'Ring of Fire', 'Johnny Cash', 1, '1-6', ['G', 'C', 'D'], 'Three chords with a few quick changes that test your timing.'),
    s(18, 'Riptide', 'Vance Joy', 1, '1-6', ['Am', 'G', 'C', 'fast strum'], 'Am, G and C, but at a brisk strum that rewards relaxed changes.'),
    s(19, 'Island in the Sun', 'Weezer', 1, '1-6', ['Em', 'Am', 'D', 'G'], 'Four open chords in a laid-back loop.'),
    s(20, 'Stand By Me', 'Ben E. King', 1, '1-6', ['G', 'Em', 'C', 'D'], 'The classic G, Em, C, D progression. Play it with a capo to suit your voice.'),
    s(21, 'Smoke on the Water (single-note riff)', 'Deep Purple', 1, '1-6', ['single-note riff', 'alternate picking'], 'The famous riff in its simplest one-note form. The two-note version comes later.'),
    s(22, 'Losing My Religion', 'R.E.M.', 1, '1-6', ['Am', 'Em', 'Dm', 'G', 'C'], 'Five open chords. Uses most of what Level 1 teaches.'),
    s(23, 'Zombie', 'The Cranberries', 1, '1-7', ['Em', 'C', 'G', 'D', 'dynamics'], 'One four-chord loop with big dynamic changes between verse and chorus.'),
    s(24, 'Brown Eyed Girl', 'Van Morrison', 1, '1-7', ['G', 'C', 'D', 'Em'], 'Four chords and a catchy feel. The intro riff can wait for Level 2.'),
    s(25, 'All of Me', 'John Legend', 1, '1-7', ['Em', 'C', 'G', 'D', 'Am'], 'Ballad strumming over open chords; good for practising quiet, controlled playing.'),

    /* Level 2: Advancing Beginner */
    s(26, 'Wonderful Tonight', 'Eric Clapton', 2, '2-1', ['G', 'D', 'C', 'Em', 'colour chords'], 'Slow open-chord strumming. The intro lick is a good first lead line.'),
    s(27, 'Free Fallin\'', 'Tom Petty', 2, '2-1', ['D', 'Dsus4', 'A', 'sus chords'], 'Built from sus decorations on D and A. Light, bright strumming.'),
    s(28, 'Good Riddance (Time of Your Life)', 'Green Day', 2, '2-1', ['G', 'Cadd9', 'D', 'picked strum'], 'G, Cadd9 and D with anchored fingers, played with a quick picked pattern.'),
    s(29, 'Perfect', 'Ed Sheeran', 2, '2-1', ['G', 'Em', 'C', 'D', '6/8 feel'], 'Open chords in a lilting 6/8 feel with a capo.'),
    s(30, 'Let It Be', 'The Beatles', 2, '2-2', ['C', 'G', 'Am', 'F'], 'C, G, Am and F: the perfect first song with an F chord.'),
    s(31, 'Have You Ever Seen the Rain', 'Creedence Clearwater Revival', 2, '2-2', ['C', 'G', 'Am', 'F'], 'Driving strum with F. A fun way to build F chord stamina.'),
    s(32, 'Hallelujah', 'Leonard Cohen', 2, '2-2', ['C', 'Am', 'F', 'G', '6/8'], 'Slow 6/8 with F and an E chord. Sounds great strummed or picked.'),
    s(33, 'Wonderwall', 'Oasis', 2, '2-2', ['Em7', 'G', 'Dsus4', 'A7sus4', '16th strum'], 'Colour chords with a capo. The 16th-note strumming is the real lesson.'),
    s(34, 'Come As You Are', 'Nirvana', 2, '2-3', ['single-note riff', 'low strings'], 'A single-note riff on the low strings, played with a chorus effect on the record.'),
    s(35, 'Heart of Gold', 'Neil Young', 2, '2-3', ['Em', 'C', 'D', 'G', 'riff'], 'Basic changes, a quick riff and cut-in strumming (School of Rock).'),
    s(36, 'House of the Rising Sun', 'The Animals', 2, '2-4', ['Am', 'C', 'D', 'F', 'E', 'arpeggios', '6/8'], 'Arpeggiated chords in 6/8, including F (School of Rock).'),
    s(37, 'Blitzkrieg Bop', 'Ramones', 2, '2-5', ['power chords', 'down-picking'], 'Power chords with all down-strokes. A test of stamina more than skill.'),
    s(38, 'Wish You Were Here', 'Pink Floyd', 2, '2-3', ['hammer-ons', 'G', 'C', 'D', 'Am', 'Em7'], 'The intro riff uses hammer-ons over open chords, then relaxed strumming.'),
    s(39, 'You Really Got Me', 'The Kinks', 2, '2-5', ['power chords', 'riff'], 'A short power-chord riff that moves up a step.'),
    s(40, 'Highway to Hell', 'AC/DC', 2, '2-7', ['A', 'D/F♯', 'G', 'slash chords'], 'Open chords with a slash chord, played with AC/DC precision and space.'),
    s(41, 'Smells Like Teen Spirit', 'Nirvana', 2, '2-5', ['power chords', 'muted strums'], 'Power chords with muted scratches between them. Loud and quiet sections.'),
    s(42, 'Sweet Home Alabama', 'Lynyrd Skynyrd', 2, '2-3', ['D', 'Cadd9', 'G', 'picked fills'], 'Three chords played as picked patterns with hammer-on fills.'),
    s(43, 'Iron Man', 'Black Sabbath', 2, '2-5', ['power chords', 'slides'], 'A slow power-chord riff with slides. Great palm-muting practice.'),
    s(44, 'American Idiot', 'Green Day', 2, '2-5', ['power chords', 'quick changes'], 'Quick power chord changes at a punk tempo (School of Rock).'),
    s(45, 'Folsom Prison Blues', 'Johnny Cash', 2, '2-6', ['E', 'A', 'B7', 'bass-strum'], 'Alternating bass note and strum ("boom-chicka") over three chords.'),
    s(46, 'Mustang Sally', 'Wilson Pickett', 2, '2-6', ['12-bar', '7th chords'], 'A 12-bar form with dominant 7ths and a laid-back groove.'),
    s(47, 'Before You Accuse Me', 'Eric Clapton', 2, '2-6', ['12-bar', 'shuffle'], 'A shuffle blues: the ideal first full 12-bar song (JustinGuitar Stage 5).'),
    s(48, 'Rock Around the Clock', 'Bill Haley & His Comets', 2, '2-6', ['12-bar', 'shuffle'], 'A fast 12-bar rock and roll shuffle.'),
    s(49, 'Blue Suede Shoes', 'Elvis Presley', 2, '2-6', ['12-bar', 'stops'], 'A 12-bar with stop-time breaks that test your counting.'),
    s(50, 'Sunshine of Your Love', 'Cream', 2, '2-6', ['pentatonic riff', 'blues'], 'A blues-scale riff that doubles as pentatonic practice.'),
    s(51, 'Here Comes the Sun', 'The Beatles', 2, '2-4', ['capo', 'picked riff', 'hammer-ons'], 'Capo 7, a picked riff with hammer-ons, and a tricky rhythmic bridge.'),
    s(52, 'Paranoid', 'Black Sabbath', 2, '2-5', ['power chords', 'riff'], 'A fast palm-muted riff with power chords. The solo comes after Level 3 bends.'),

    /* Level 3: Intermediate I */
    s(53, 'Creep', 'Radiohead', 3, '3-1', ['barre chords', 'G', 'B', 'C', 'Cm'], 'Four chords, three of them barres. The perfect barre-chord workout.'),
    s(54, 'Day Tripper', 'The Beatles', 3, '3-3', ['pentatonic riff', 'alternate picking'], 'A long single-note riff with a slide, built from the blues scale.'),
    s(55, 'Hey There Delilah', 'Plain White T\'s', 3, '3-2', ['fingerpicking', 'D', 'F♯m'], 'Steady fingerpicking pattern with a barre chord in it.'),
    s(56, 'Hey You', 'Pink Floyd', 3, '3-2', ['fingerpicking', 'arpeggios'], 'A simple picked pattern that introduces fingerstyle in a rock song (School of Rock).'),
    s(57, 'Enter Sandman', 'Metallica', 3, '2-5', ['palm muting', 'power chords', 'riff'], 'A chugging palm-muted riff with chord changes (School of Rock).'),
    s(58, 'Dust in the Wind', 'Kansas', 3, '3-2', ['Travis picking'], 'A steady Travis-style pattern on changing open chord shapes.'),
    s(59, 'Don\'t Fear the Reaper', 'Blue Öyster Cult', 3, '3-2', ['picked arpeggios'], 'A picked arpeggio riff that needs even, steady picking.'),
    s(60, 'Hotel California', 'Eagles', 3, '3-1', ['barre chords', 'Bm', 'F♯', '8th strum'], 'Barre chords through a long progression with seamless movement (School of Rock).'),
    s(61, 'Fast Car', 'Tracy Chapman', 3, '3-2', ['fingerpicked riff', 'capo'], 'A fingerpicked riff that repeats through the whole song. Endurance and evenness.'),
    s(62, 'Come Together', 'The Beatles', 3, '3-3', ['bends', 'riff', 'solo'], 'A groove-based riff and a short solo with bends (School of Rock).'),
    s(63, 'You Give Love a Bad Name', 'Bon Jovi', 3, '3-3', ['bends', 'pentatonic riff'], 'Bends and a pentatonic riff (School of Rock).'),
    s(64, 'Back in Black', 'AC/DC', 3, '3-3', ['riff', 'bends', 'open chords'], 'Combines strumming with lead licks, including a bend in the intro (School of Rock).'),
    s(65, 'Johnny B. Goode', 'Chuck Berry', 3, '3-3', ['double-stops', 'bends', 'shuffle'], 'The intro is built on double-stop bends; the rhythm is a driving shuffle.'),
    s(66, 'Street Spirit (Fade Out)', 'Radiohead', 3, '3-2', ['cross-picking', 'arpeggios'], 'Cross-picking across three chord shapes (School of Rock).'),
    s(67, 'Jolene', 'Dolly Parton', 3, '3-2', ['fast picking pattern'], 'A demanding, fast fingerpicked pattern (School of Rock).'),
    s(68, 'Everlong', 'Foo Fighters', 3, '3-6', ['drop D', 'one-finger power chords', 'fast strum'], 'Drop D voicings and a challenging fast strum (School of Rock).'),
    s(69, 'Plush', 'Stone Temple Pilots', 3, '3-1', ['unusual shapes', 'thumb fretting'], 'Unusual chord shapes and thumb on the low E (School of Rock).'),
    s(70, 'Pinball Wizard', 'The Who', 3, '3-1', ['movable barres', '16th strum', 'drone'], 'Moveable bar shapes with drone notes and 8th/16th strums (School of Rock).'),
    s(71, 'Purple Haze', 'The Jimi Hendrix Experience', 3, '3-6', ['E7♯9', 'riff', 'bends'], 'The "Hendrix chord", a riff with bends and a wild solo.'),
    s(72, 'Brick House', 'Commodores', 3, '3-6', ['funk muting', '16ths'], 'Muted, rhythmic funk strumming (School of Rock).'),
    s(73, 'Cissy Strut', 'The Meters', 3, '3-6', ['funk riff', 'syncopation'], 'A gateway funk tune: simple notes, demanding groove (HubGuitar).'),
    s(74, 'Layla (main riff)', 'Derek and the Dominos', 3, '3-4', ['pentatonic riff', 'speed'], 'A fast pentatonic riff that needs confident box shifts.'),
    s(75, 'Dani California', 'Red Hot Chili Peppers', 3, '3-4', ['hammer-ons', 'pull-offs', 'unison bends', 'pentatonic leads'], 'Legato, unison bends and pentatonic leads (School of Rock).'),

    /* Level 4: Intermediate II */
    s(76, 'Sweet Child O\' Mine (intro and verse)', 'Guns N\' Roses', 4, '3-7', ['string skipping', 'alternate picking'], 'The intro is a string-skipping pattern that needs clean picking at speed. The solo is Level 5.'),
    s(77, 'Romance (Spanish Romance)', 'Anonymous (classical)', 4, '3-2', ['classical arpeggios', 'barres', 'melody on top'], 'A melody over continuous triplet arpeggios, with stretches and barres.'),
    s(78, 'Oye Como Va', 'Santana', 4, '4-4', ['Dorian', 'vamp', 'phrasing'], 'A two-chord Latin vamp: easy rhythm part, Dorian lead lines.'),
    s(79, 'Under the Bridge', 'Red Hot Chili Peppers', 4, '4-2', ['triads', 'chord embellishments'], 'Triad shapes up the neck decorated with hammer-ons, in a Hendrix-inspired style.'),
    s(80, 'Autumn Leaves', 'Jazz standard (Joseph Kosma)', 4, '4-3', ['ii-V-I', '7th chords'], 'A gateway jazz standard built from ii-V-I movements in major and minor (HubGuitar).'),
    s(81, 'Pride and Joy', 'Stevie Ray Vaughan', 4, '4-5', ['Texas shuffle', 'heavy attack', 'phrasing'], 'A relentless shuffle with bass and chords at once, played with a heavy hand (School of Rock).'),
    s(82, 'Comfortably Numb (solo)', 'Pink Floyd', 4, '4-5', ['bends', 'vibrato', 'phrasing'], 'Slow, expressive phrasing where every bend and vibrato must be in tune.'),
    s(83, 'Blue Bossa', 'Kenny Dorham', 4, '4-3', ['bossa rhythm', 'minor ii-V'], 'A gateway bossa nova tune with minor ii-V-i changes (HubGuitar).'),
    s(84, 'Stairway to Heaven', 'Led Zeppelin', 4, '4-5', ['fingerpicking', 'chord shapes', 'pentatonic solo'], 'Fingerpicked intro, many chord shapes, and a famous long solo (School of Rock).'),
    s(85, 'Little Wing', 'The Jimi Hendrix Experience', 4, '4-2', ['thumb bass', 'triad embellishments', 'dynamics'], 'Thumb-fretted bass, chord embellishments and single-note runs (School of Rock, Musicnotes).'),
    s(86, 'Sultans of Swing', 'Dire Straits', 4, '4-6', ['fingerpicked lead', 'hybrid technique'], 'Lead lines played with the fingers, fast and clean, over a shuffle.'),
    s(87, 'Hotel California (outro solo)', 'Eagles', 4, '4-5', ['harmonised lines', 'bends', 'arpeggios'], 'Twin harmonised lines that follow the chord changes.'),
    s(88, 'Classical Gas', 'Mason Williams', 4, '4-6', ['fingerstyle', 'tempo changes'], 'Fast fingerstyle with tempo and mood changes; called ideal for intermediate players (Musicnotes).'),

    /* Level 5: Advanced */
    s(89, 'Free Bird (outro solo)', 'Lynyrd Skynyrd', 5, '5-1', ['fast pentatonic', 'stamina'], 'Minutes of fast pentatonic soloing at speed. A stamina test.'),
    s(90, 'Master of Puppets', 'Metallica', 5, '5-1', ['fast down-picking', 'palm muting', 'solo'], 'Fast down-picked riffs at a punishing tempo, plus a demanding solo.'),
    s(91, 'Texas Flood', 'Stevie Ray Vaughan', 5, '5-1', ['slow blues', 'fast runs', 'aggressive bends'], 'A slow blues full of fast runs, wide bends and huge dynamic range.'),
    s(92, 'Asturias (Leyenda)', 'Isaac Albéniz', 5, '5-5', ['classical', 'p-i alternation', 'speed'], 'A classical showpiece: fast thumb and finger alternation over a pedal note.'),
    s(93, 'Eruption', 'Van Halen', 5, '5-2', ['tapping', 'speed', 'whammy'], 'The tapping showcase that changed rock guitar (Musicianwave).'),
    s(94, 'Satch Boogie', 'Joe Satriani', 5, '5-2', ['fast legato', 'tapping'], 'Very quick hammer-ons and pull-offs, plus a tapping section (Musicnotes).'),
    s(95, 'Cliffs of Dover', 'Eric Johnson', 5, '5-1', ['string skipping', 'hybrid picking', 'pentatonic speed'], 'Non-stop notes with string skipping and hybrid picking: nowhere to hide (Musicnotes).'),
    s(96, 'Manhattan', 'Eric Johnson', 5, '5-3', ['harmonics', 'fast pentatonics', 'chord voicings'], 'Fast pentatonic runs, signature voicings and harp harmonics (Musicianwave).'),
    s(97, 'Recuerdos de la Alhambra', 'Francisco Tárrega', 5, '5-5', ['tremolo', 'classical'], 'A continuous tremolo melody that must sound like one sustained voice.'),
    s(98, 'Nuages (solo guitar)', 'Django Reinhardt (Joe Pass version)', 5, '5-4', ['jazz harmony', 'chord melody'], 'Unusual changes and a demanding jazz approach to the melody (Musicianwave).'),
    s(99, 'Waves', 'Guthrie Govan', 5, '5-4', ['wide intervals', 'fast legato'], 'Wide sliding intervals, fast legato and harmonised lines (Musicianwave).'),
    s(100, 'Jordan', 'Buckethead', 5, '5-2', ['fast legato', 'tapping'], 'Super-fast legato passages and a dense run in the middle (Musicianwave).'),
    s(101, 'Technical Difficulties', 'Racer X', 5, '5-1', ['fast alternate picking', 'arpeggios', 'neoclassical'], 'Fast alternate picking, neoclassical licks and arpeggios (Musicianwave).'),
    s(102, 'Through the Fire and Flames', 'DragonForce', 5, '5-2', ['sweeping', 'tapping', 'extreme speed'], 'Extremely fast melodic solos (Musicianwave).'),
    s(103, 'Flight of the Bumblebee', 'Nikolai Rimsky-Korsakov (guitar arrangement)', 5, '5-1', ['extreme alternate picking', 'chromatic runs'], 'Relentless chromatic speed that tests dexterity and endurance (Musicnotes).')
  ];

  list.forEach(function (song, i) {
    song.rank = i + 1;
    song.id = (song.title + '-' + song.artist).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  });

  FP.songs = list;
})(typeof window !== 'undefined' ? window : globalThis);
