// app_entry.js (P5 EP22 Explained, built 10 Dec 2026): the TheOneApp entries for this episode, as DATA ONLY. Nothing here touches TheOneApp:
// after the upload (and the teacher's OK), these two blocks go into TheOneApp on their own branch, as the vault script's "TheOneApp" section says:
//   videos.js, P5 list: the first entry on a new 'Electrical Systems' shelf, right after the new no. 21 (the old entry stays; no `was`, no 'NB')
//   spell-words.js, P5: spelling list 22, in a new Electrical Systems topic, right after list 21
// The moments are re-timed from the built timeline (tl_p1.json): each `at` is 1.5 s before its line starts, rounded down:
//   l102 24.56 s -> 0:23 · z101 64.06 -> 1:02 · z105 83.45 -> 1:21 · r101 102.24 -> 1:40 · s101 136.64 -> 2:15 · n101 178.44 -> 2:56
//   a101 220.51 -> 3:39 · y101 261.01 -> 4:19. len = the built length (307.76 s = 5:08). NEW_ID = the YouTube id after the upload.
// Each moment is 64 characters or fewer, none with "not", "no", "never" or "mistake" (the app's rules, as EP21).
// Six words NEED a Heart spelling clip (FLAG 5): electric circuit, switch, filament (the bulb's, a new pair: the old P5 EP3 pair is the
// flower's), closed circuit, electric current, open circuit; battery reuses the P3 no. 23A pair and its clip.
const VIDEO_ENTRY_P5_22 = `
      { no: 22, art: '🔦', topic: 'Electrical Systems', title: 'Closed Circuits: Why Won\\'t the Torch Light?', len: '5:08', url: 'https://www.youtube.com/watch?v=NEW_ID', moments: [
        { at: '0:23', what: 'Pick: a desk lamp with good parts stays dark. Why?', keys: ['Identify the components of a simple circuit', 'Electrical Systems', 'lab:p5-5-2'] },
        { at: '1:02', what: 'The parts of an electric circuit: battery, wires, bulb, switch', keys: ['Identify the components of a simple circuit', 'Electrical Systems', 'lab:p5-5-1'] },
        { at: '1:21', what: 'Inside a bulb: the metal tip, the metal casing, the filament', keys: ['Identify the components of a simple circuit', 'M-37', 'lab:p5-5-1'] },
        { at: '1:40', what: 'Ride the electricity all the way round the circuit', keys: ['Identify the components of a simple circuit', 'Electrical Systems', 'lab:p5-5-2'] },
        { at: '2:15', what: 'A closed circuit, an open circuit and a switch', keys: ['Identify the components of a simple circuit', 'M-37', 'mix:electrical:22', 'lab:p5-5-2'] },
        { at: '2:56', what: 'Fix the notes: an open circuit has zero current anywhere', keys: ['Identify the components of a simple circuit', 'Electrical Systems', 'lab:p5-5-2'] },
        { at: '3:39', what: 'A loose wire makes a gap, so the lamp stays dark', keys: ['Identify the components of a simple circuit', 'M-37', 'lab:p5-5-2'] },
        { at: '4:19', what: 'Momo\\'s torch: a tight cap closes the gap', keys: ['Identify the components of a simple circuit', 'Electrical Systems', 'lab:p5-5-2'] }
      ] },`;
const SPELL_LIST_P5_22 = `
        { no: 22, title: 'Closed Circuits: Why Won\\'t the Torch Light?', words: [   /* KEY WORDS of the Explained-format P5 EP22: the same words are the video's key-word shelf and read-along; battery (P3 no. 23A) has a Heart clip; electric circuit, switch, filament (a bulb's, not a flower's), closed circuit, electric current and open circuit are NEW (NEEDS CLIP) */
          { w: 'electric circuit', c: 'e·lec·tric·cir·cuit', s: 'A battery, wires and a bulb joined together make an electric circuit.' }, /* NEEDS CLIP */
          { w: 'battery', c: 'bat·ter·y', s: 'Take the battery away and the electromagnet lets the clips fall.' },
          { w: 'switch', c: 'switch', s: 'Press the switch to close the gap and light the bulb.' }, /* NEEDS CLIP */
          { w: 'filament', c: 'fil·a·ment', s: 'The thin metal filament inside a bulb glows when the bulb lights up.' }, /* NEEDS CLIP */
          { w: 'closed circuit', c: 'closed·cir·cuit', s: 'A closed circuit has no gaps, so the bulb lights up.' }, /* NEEDS CLIP */
          { w: 'electric current', c: 'e·lec·tric·cur·rent', s: 'Electric current flows only when the path has no gaps.' }, /* NEEDS CLIP */
          { w: 'open circuit', c: 'o·pen·cir·cuit', s: 'An open circuit has a gap, so the bulb does not light up.' } /* NEEDS CLIP */
        ] },`;
if (typeof module !== 'undefined') module.exports = { VIDEO_ENTRY_P5_22, SPELL_LIST_P5_22 };
