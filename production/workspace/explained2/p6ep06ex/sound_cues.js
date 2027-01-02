// sound_cues.js: P6 EP6 Explained "Kinetic Energy: Speed, Mass" (10 Dec 2026), built on P6 EP3's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one). Earlier: P6 EP3 Explained "Photosynthesis: Chlorophyll, Tiny Openings" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
//   · the micro-world pad ALONE: the ride · a soft calm bed under the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN! on top)
//   · calm: the close · the BLAST on "Now you know!" · calm again under the like and subscribe beat to the end
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => { const v = TL.marks[k]; if (v === undefined) console.error("no mark", k); return v; };
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b, LA = A, LB_ = B;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds (music under the whole episode)
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 + .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open: RUMBLE! (each MRT train passing on the viaduct: a low roll), Basil (softpop), Momo (softpop), Pip (hmm), a rimshot after Momo's "so heavy!"; Heart arrives (a soft pop)
  for (let i = 0; i < 60; i++) { const t0 = RUMBLET(i) - .1; if (t0 > S.welcome.t1) break; E(Math.max(.05, t0), "rollrumble"); }
  E(B("o001b") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(B("o004") + .1, "rimshot"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the two trains (SAME SPEED, PACKED, EMPTY: tagpops; a whoosh as they run); the cards light; the lock-in; the picks
  E(LA("l102") - .1, "whoosh"); E(mk("lsame") - .1, "tagpop", 1); E(mk("lpacked") - .1, "tagpop", 2); E(mk("lempty") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "rimshot"); E(B("p102") + .1, "hmm"); E(B("p103") + .1, "softpop", 2);
  // ---- ZOOM IN! (move 1): ZOOM! (the dive: whooshbig); the four chips (cardpops; ENERGY IS NEEDED: a tagpop); the fan (whirr) and the bird
  //      (WE CANNOT SEE ENERGY, WE SEE WHAT IT DOES: tagpops); the wheel (a roll; the red ring: a marker; KINETIC ENERGY); Pip (hmm); the train
  //      standing still (STANDING STILL, ONLY MOVING OBJECTS: tagpops; a roll as it moves off)
  E(mk("move") - .02, "whooshbig"); ["ztrain", "zpeople", "zanimals", "zmach"].forEach((k, i) => E(mk(k) - .1, "cardpop", i % 3)); E(mk("zwork") - .1, "tagpop", 1);
  E(LA("z103b") - .2, "whirr", 2.0);   /* v2: on the fan insert (z103 is Momo's sparkles guess) */ E(mk("zsee") - .1, "tagpop", 2); E(mk("zdoes") - .1, "tagpop", 3);
  E(LA("z104") - .2, "rollrumble"); E(mk("zwheels") + .05, "marker"); E(mk("zke") - .1, "tagpop", 1); E(B("z105") + .1, "hmm");
  E(mk("zstill") - .1, "tagpop", 2); E(mk("zonly") - .1, "tagpop", 3);   /* v2: the train stays standing: no rumble */
  // ---- the ride (move 2): the Spark Zap SHRINK in; WHOOSH! (the track rushing); Basil (softpop); SPEED UP, MORE KINETIC ENERGY (a rise; tagpops);
  //      SLOWS DOWN (the brakes: a squeak), LESS KINETIC ENERGY; STOPPED, NO KINETIC ENERGY; Momo (cheer hit); Pip (softpop); POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(RA() + .3, "whoosh"); E(B("r102") + .1, "softpop", 1);
  E(LA("r103") - .1, "rise", 1); E(mk("rspeed") - .1, "tagpop", 1); E(mk("rke") - .1, "tagpop", 2);
  E(mk("rslows") - .1, "tagpop", 1); E(mk("rslows") + .3, "brakesqueak"); E(mk("rless") - .1, "tagpop", 2);
  E(mk("rstop") - .1, "tagpop", 3); E(mk("rnone") - .1, "tagpop", 1); E(B("r106") + .1, "cheerhit"); E(B("r107") + .1, "softpop", 2);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: SIDE BY SIDE, SAME SPEED, DIFFERENT MASS; MORE MASS, PASSENGERS; the bars (a rise; the red trace: a marker); Pip (hmm);
  //      Momo (softpop); the bowling lanes: the roll, CRASH! (the pins), MORE MASS, KNOCKS DOWN MORE PINS
  E(mk("sside") - .1, "tagpop", 1); E(mk("ssame") - .1, "tagpop", 2); E(mk("smass") - .1, "tagpop", 3);
  E(mk("smore") - .1, "tagpop", 1); E(mk("spass") - .1, "tagpop", 2); E(LA("s103") - .1, "rise", 1); E(mk("sbar") - .05, "marker"); E(mk("ske") - .1, "tagpop", 3);
  E(B("s104") + .1, "hmm"); E(B("s105") + .1, "softpop", 2);
  E(LA("s106"), "rollrumble"); E(mk("sbmass") - .1, "tagpop", 1); E(mk("sknock") - .15, "clatter"); E(mk("sknock") - .15, "slam", 2); E(mk("sknock") - .1, "tagpop", 2);
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 1 stamp; the bars (SAME SPEED, MORE MASS, MORE KINETIC ENERGY: tagpops); the braking (a squeak; MORE BRAKING TO STOP);
  //      SPEED, MASS (tagpops); the coin; Basil (a cheer hit after "Noted.")
  E(mk("a1") + .2, "stamp"); E(mk("asame") - .1, "tagpop", 1); E(mk("amass") - .1, "tagpop", 2); E(mk("ake") - .1, "tagpop", 3);
  E(LA("a103c") - .1, "brakesqueak");   /* v2: the trains brake on "Look at the brake lines" */ E(mk("abrake") - .1, "tagpop", 1); E(mk("aspeed") - .1, "tagpop", 2); E(mk("amass2") - .1, "tagpop", 3);
  E(mk("coin") - .05, "coin", 1); E(B("a106") + .1, "cheerhit");
  // ---- the payoff: the ruler lifts (a clack), ROLL! (a roll), CRASH! (the full truck into its cup: a clatter and a slam); SAME SPEED, MORE MASS,
  //      MORE KINETIC ENERGY (tagpops); a cheer hit after Basil's line
  E(mk("yta"), "clang"); E(GO() + .05, "rollrumble"); E(HIT606(), "clatter"); E(HIT606(), "slam", 2);
  E(mk("yspeed") - .1, "tagpop", 1); E(mk("ymass") - .05, "tagpop", 2); E(mk("yke") - .05, "tagpop", 3); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
