/* Chord and scale shapes used across FretPath.
 * frets: low E (6th string) to high e (1st string). "x" = don't play, 0 = open string.
 * fingers: 1 index, 2 middle, 3 ring, 4 pinky, 0/"" = none.
 * barre: { fret, from, to } where from/to are string numbers (6 = low E, 1 = high e).
 */
(function (root) {
  var FP = (root.FP = root.FP || {});

  FP.chords = {
    // Level 1 open chords
    D: { name: 'D major', frets: ['x', 'x', 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2], group: 'Open major' },
    A: { name: 'A major', frets: ['x', 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0], group: 'Open major' },
    E: { name: 'E major', frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], group: 'Open major' },
    C: { name: 'C major', frets: ['x', 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], group: 'Open major' },
    G: { name: 'G major', frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], group: 'Open major' },
    Em: { name: 'E minor', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], group: 'Open minor' },
    Am: { name: 'A minor', frets: ['x', 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0], group: 'Open minor' },
    Dm: { name: 'D minor', frets: ['x', 'x', 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1], group: 'Open minor' },

    // Level 2 colour chords
    Grock: { name: 'G (rock grip)', frets: [3, 2, 0, 0, 3, 3], fingers: [2, 1, 0, 0, 3, 4], group: 'Colour chords' },
    Cadd9: { name: 'Cadd9', frets: ['x', 3, 2, 0, 3, 3], fingers: [0, 2, 1, 0, 3, 4], group: 'Colour chords' },
    Em7: { name: 'E minor 7', frets: [0, 2, 2, 0, 3, 3], fingers: [0, 1, 2, 0, 3, 4], group: 'Colour chords' },
    Dsus2: { name: 'Dsus2', frets: ['x', 'x', 0, 2, 3, 0], fingers: [0, 0, 0, 1, 3, 0], group: 'Colour chords' },
    Dsus4: { name: 'Dsus4', frets: ['x', 'x', 0, 2, 3, 3], fingers: [0, 0, 0, 1, 3, 4], group: 'Colour chords' },
    Asus2: { name: 'Asus2', frets: ['x', 0, 2, 2, 0, 0], fingers: [0, 0, 1, 2, 0, 0], group: 'Colour chords' },
    Asus4: { name: 'Asus4', frets: ['x', 0, 2, 2, 3, 0], fingers: [0, 0, 1, 2, 3, 0], group: 'Colour chords' },
    Fmaj7: { name: 'Fmaj7 (easy F)', frets: ['x', 'x', 3, 2, 1, 0], fingers: [0, 0, 3, 2, 1, 0], group: 'F chords' },
    Fsmall: { name: 'F (small barre)', frets: ['x', 'x', 3, 2, 1, 1], fingers: [0, 0, 3, 2, 1, 1], barre: { fret: 1, from: 2, to: 1 }, group: 'F chords' },
    Amini: { name: 'A (mini barre)', frets: ['x', 0, 2, 2, 2, 0], fingers: [0, 0, 1, 1, 1, 0], barre: { fret: 2, from: 4, to: 2 }, group: 'Open major' },

    // Power chords
    E5: { name: 'E5 power chord', frets: [0, 2, 2, 'x', 'x', 'x'], fingers: [0, 1, 2, 0, 0, 0], group: 'Power chords' },
    A5: { name: 'A5 power chord', frets: ['x', 0, 2, 2, 'x', 'x'], fingers: [0, 0, 1, 2, 0, 0], group: 'Power chords' },
    G5: { name: 'G5 (movable, 6th string)', frets: [3, 5, 5, 'x', 'x', 'x'], fingers: [1, 3, 4, 0, 0, 0], group: 'Power chords' },
    C5: { name: 'C5 (movable, 5th string)', frets: ['x', 3, 5, 5, 'x', 'x'], fingers: [0, 1, 3, 4, 0, 0], group: 'Power chords' },

    // Dominant 7ths (blues)
    A7: { name: 'A7', frets: ['x', 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0], group: '7th chords' },
    D7: { name: 'D7', frets: ['x', 'x', 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3], group: '7th chords' },
    E7: { name: 'E7', frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0], group: '7th chords' },
    B7: { name: 'B7', frets: ['x', 2, 1, 2, 0, 2], fingers: [0, 2, 1, 3, 0, 4], group: '7th chords' },
    G7: { name: 'G7', frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1], group: '7th chords' },
    C7: { name: 'C7', frets: ['x', 3, 2, 3, 1, 0], fingers: [0, 3, 2, 4, 1, 0], group: '7th chords' },

    // Full barre chords
    F: { name: 'F (full barre, E shape)', frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 1, from: 6, to: 1 }, group: 'Barre chords' },
    Gbarre: { name: 'G (E-shape barre, 3rd fret)', frets: [3, 5, 5, 4, 3, 3], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 3, from: 6, to: 1 }, group: 'Barre chords' },
    Gmbarre: { name: 'Gm (Em-shape barre, 3rd fret)', frets: [3, 5, 5, 3, 3, 3], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 3, from: 6, to: 1 }, group: 'Barre chords' },
    Bm: { name: 'B minor (Am-shape barre, 2nd fret)', frets: ['x', 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 2, from: 5, to: 1 }, group: 'Barre chords' },
    Bbarre: { name: 'B (A-shape barre, 2nd fret)', frets: ['x', 2, 4, 4, 4, 2], fingers: [0, 1, 3, 3, 3, 1], barre: { fret: 2, from: 5, to: 1 }, group: 'Barre chords' },
    Fsm: { name: 'F# minor (Em-shape barre, 2nd fret)', frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 2, from: 6, to: 1 }, group: 'Barre chords' },

    // 7th family voicings
    Amaj7: { name: 'Amaj7', frets: ['x', 0, 2, 1, 2, 0], fingers: [0, 0, 2, 1, 3, 0], group: 'Jazz & extended' },
    Cmaj7: { name: 'Cmaj7', frets: ['x', 3, 2, 0, 0, 0], fingers: [0, 3, 2, 0, 0, 0], group: 'Jazz & extended' },
    Dmaj7: { name: 'Dmaj7', frets: ['x', 'x', 0, 2, 2, 2], fingers: [0, 0, 0, 1, 2, 3], group: 'Jazz & extended' },
    Am7: { name: 'A minor 7', frets: ['x', 0, 2, 0, 1, 0], fingers: [0, 0, 2, 0, 1, 0], group: 'Jazz & extended' },
    Dm7: { name: 'D minor 7', frets: ['x', 'x', 0, 2, 1, 1], fingers: [0, 0, 0, 2, 1, 1], barre: { fret: 1, from: 2, to: 1 }, group: 'Jazz & extended' },
    Bm7b5: { name: 'Bm7♭5 (half-diminished)', frets: ['x', 2, 3, 2, 3, 'x'], fingers: [0, 1, 3, 2, 4, 0], group: 'Jazz & extended' },
    C9: { name: 'C9', frets: ['x', 3, 2, 3, 3, 3], fingers: [0, 2, 1, 3, 3, 3], barre: { fret: 3, from: 3, to: 1 }, group: 'Jazz & extended' },
    E7s9: { name: 'E7♯9 ("Hendrix chord")', frets: ['x', 7, 6, 7, 8, 'x'], fingers: [0, 2, 1, 3, 4, 0], group: 'Jazz & extended' }
  };

  /* Scale boxes. notes: per string (index 0 = low E ... 5 = high e) list of frets.
   * roots: same layout, frets that are the root note. */
  FP.scales = {
    emPentOpen: {
      name: 'E minor pentatonic (open position)',
      notes: [[0, 3], [0, 2], [0, 2], [0, 2], [0, 3], [0, 3]],
      roots: [[0], [], [2], [], [], [0]]
    },
    cMajorOpen: {
      name: 'C major scale (open position)',
      notes: [[0, 1, 3], [0, 2, 3], [0, 2, 3], [0, 2], [0, 1, 3], [0, 1, 3]],
      roots: [[], [3], [], [], [1], []]
    },
    amPent1: {
      name: 'A minor pentatonic, box 1 (5th fret)',
      notes: [[5, 8], [5, 7], [5, 7], [5, 7], [5, 8], [5, 8]],
      roots: [[5], [], [7], [], [], [5]]
    },
    aBlues1: {
      name: 'A blues scale, box 1 (adds the ♭5)',
      notes: [[5, 8], [5, 6, 7], [5, 7], [5, 7, 8], [5, 8], [5, 8]],
      roots: [[5], [], [7], [], [], [5]]
    },
    amPent2: {
      name: 'A minor pentatonic, box 2',
      notes: [[8, 10], [7, 10], [7, 10], [7, 9], [8, 10], [8, 10]],
      roots: [[], [], [7], [], [10], []]
    },
    amPent3: {
      name: 'A minor pentatonic, box 3',
      notes: [[10, 12], [10, 12], [10, 12], [9, 12], [10, 13], [10, 12]],
      roots: [[], [12], [], [], [10], []]
    },
    amPent4: {
      name: 'A minor pentatonic, box 4',
      notes: [[12, 15], [12, 15], [12, 14], [12, 14], [13, 15], [12, 15]],
      roots: [[], [12], [], [14], [], []]
    },
    amPent5: {
      name: 'A minor pentatonic, box 5',
      notes: [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]],
      roots: [[17], [], [], [14], [], [17]]
    },
    gMajor6: {
      name: 'G major scale (root on 6th string, 3rd fret)',
      notes: [[2, 3, 5], [2, 3, 5], [2, 4, 5], [2, 4, 5], [3, 5], [2, 3, 5]],
      roots: [[3], [], [5], [], [], [3]]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
