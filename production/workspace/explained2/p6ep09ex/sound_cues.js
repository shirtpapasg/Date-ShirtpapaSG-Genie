// sound_cues.js: P6 EP9 Explained "Energy Conversion: Chains, Chemical, Electrical" (23 Dec 2026), built on P6 EP8's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one).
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
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.torch.t0 + .1, S.crank.t0 - .2); add("wonder", S.crank.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.chains.t0 + .1);
  add("lite", S.chains.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);
  // ---- the cold open: SQUEAK! (the marker writes itself), Momo's guess (softpop), Pip (hmm); Heart arrives (a soft pop)
  E(.35, "marker"); E(mk("ostep") - .1, "marker"); E(mk("obatt") - .1, "tagpop", 1);
  E(B("o002") + .1, "softpop", 2); E(mk("ofirst") - .1, "tagpop", 1); E(B("o003") + .1, "softpop", 1); E(mk("omiddle") - .1, "tagpop", 2); E(B("o004") + .1, "hmm"); E(SCN.boardhello.t0 + .05, "softpop", 1);
  // ---- the pick: the torch (tagpops on its labels); the cards light; the lock-in; the picks
  E(mk("lon") - .3, "tagpop", 1); E(mk("lon") - .1, "tagpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 1); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the dive; the battery out (a fall marker), back; the switch CLICK! off and on; the gap; the thermometer (a rise)
  E(mk("move") - .02, "whooshbig"); E(mk("zwhere") - .1, "tagpop", 1); E(B("z102b") + .1, "hmm"); E(mk("ztest") + .2, "marker"); E(mk("znoglow") - .1, "tagpop", 1);
  E(mk("zoff") - .1, "tagpop", 1); E(mk("zgives") - .1, "tagpop", 2); E(mk("zgoes") - .1, "tagpop", 1); E(mk("zchanges") - .1, "tagpop", 2); E(mk("zconv") - .1, "tagpop", 1);
  E(mk("zstore") - .1, "tagpop", 1); E(B("z103b") + .1, "hmm"); E(mk("zswoff") + .05, "clack"); E(mk("zempty") - .1, "tagpop", 1); E(mk("zdraw") - .1, "paper");
  E(mk("zchem") - .1, "tagpop", 1); E(mk("zstored") - .1, "tagpop", 2); E(mk("zcpe") - .1, "tagpop", 1); E(mk("zstarts") - .1, "tagpop", 2);
  E(mk("zswon") + .05, "clack"); E(B("z104b") + .1, "hmm"); E(mk("zwires") - .05, "marker"); E(mk("znow") - .1, "tagpop", 1); E(mk("zgap") + .3, "marker");
  E(mk("zbar2") - .1, "tagpop", 1); E(mk("zbulboff") - .1, "tagpop", 2); E(mk("zclosed") - .1, "tagpop", 1); E(mk("zinto") - .1, "tagpop", 2);
  E(B("z105b") + .1, "hmm"); E(mk("ztherm") - .05, "marker"); E(mk("zwas") + .4, "rise", 1); E(mk("zrise") - .1, "tagpop", 1); E(mk("zgains") - .1, "tagpop", 2);
  E(mk("zlh") - .1, "tagpop", 1); E(mk("zboth") - .1, "tagpop", 2); E(mk("zheat") - .1, "tagpop", 1); E(mk("zrelay") - .1, "tagpop", 1); E(mk("zthree") - .1, "tagpop", 2); E(mk("zarrows") - .1, "tagpop", 3); E(mk("zchain") - .1, "tagpop", 1);
  // ---- the ride (move 2): the Spark Zap SHRINK in; WHIRR!; ZAP!; the bar rises; the handle stops (a fall); POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); }
  E(RA() + .3, "whirr", 1.2); E(mk("rfind") - .1, "tagpop", 1); E(B("r103b") + .1, "hmm"); E(mk("rhandle") - .05, "marker"); E(mk("rturn") - .1, "tagpop", 1); E(mk("rke") - .1, "tagpop", 2);
  E(mk("rparts") - .1, "tagpop", 1); E(B("r104b") + .1, "hmm"); E(mk("rbar"), "blip"); E(mk("rstill") - .1, "tagpop", 1); E(mk("rrise") - .1, "rise", 1); E(mk("rconvert") - .1, "tagpop", 1); E(mk("ree") - .1, "tagpop", 2);
  E(mk("rlights") - .1, "tagpop", 1); E(mk("rle") - .1, "tagpop", 2); E(B("r106b") + .1, "hmm"); E(mk("rstop") + .1, "marker"); E(mk("rfade") - .1, "tagpop", 1); E(mk("rnone") - .1, "tagpop", 2);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); }
  // ---- side by side: the chains build (tagpops per chip); the radio; the fan's hum and the thermometer (a rise); the count
  E(S.chains.t0 + .2, "marker"); E(B("s102b") + .1, "hmm"); ["sb1", "sb2", "sb3", "sh1", "sh2", "sh3"].forEach((k, i) => E(mk(k) - .15, "tagpop", 1 + (i % 3)));
  E(mk("send") - .1, "tagpop", 1); E(mk("sstart") - .1, "tagpop", 2); E(mk("splug") - .1, "tagpop", 1); E(B("s103b") + .1, "hmm"); E(mk("smoving") - .05, "marker");
  E(mk("smusic") - .1, "tagpop", 1); E(mk("sr1") - .1, "tagpop", 2); E(mk("sfan") - .1, "tagpop", 1); E(mk("sspin") - .1, "tagpop", 1); E(B("s104d") + .1, "hmm");
  E(mk("stherm") + .3, "rise", 1); E(mk("shear") - .1, "tagpop", 1); E(mk("swarm") - .1, "tagpop", 2); E(mk("sf3") - .1, "tagpop", 1); E(mk("snotuse") - .1, "tagpop", 2);
  E(mk("severy") - .1, "tagpop", 1); E(mk("sorder") - .1, "tagpop", 2); E(B("s106b") + .1, "hmm"); E(mk("scount") - .05, "marker");
  ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].forEach((k, i) => E(mk(k) - .1, "cardpop", i % 3)); E(mk("ssix") - .1, "tagpop", 1); E(mk("skind") - .1, "tagpop", 2);
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike; the slingshot (TWANG! a whoosh); the green rewrite; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("ncheck") - .1, "tagpop", 1); E(mk("nno") - .1, "tagpop", 1); E(mk("nband") - .1, "tagpop", 1); E(mk("nepe") - .1, "tagpop", 2); E(mk("nway") - .1, "tagpop", 1);
  E(GO(), "whoosh"); E(GO() + FLY, "softpop", 2); E(mk("nflies") - .1, "tagpop", 1); E(mk("nke") - .1, "tagpop", 2);
  E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting"); E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: card 3 (stamp); the crosses; the arrows traced; IS CONVERTED TO; the coin
  E(mk("achange") - .1, "tagpop", 1); E(mk("a3") + .3, "stamp"); E(mk("acards") - .1, "tagpop", 1); E(mk("askip") - .1, "marker"); E(mk("astart") - .1, "marker");
  E(B("a103b") + .1, "hmm"); E(mk("abetween") - .05, "marker"); E(mk("aform") - .1, "tagpop", 1); E(mk("aconv") - .1, "tagpop", 2); E(mk("aevery") - .1, "tagpop", 1); E(mk("aeach") - .1, "tagpop", 2);
  E(mk("coin") - .05, "coin", 1); E(B("a106") + .1, "softpop", 1);
  // ---- the payoff: the rub-out (a soft whoosh), SQUEAK! chips, a cheer hit
  E(PYA() + .1, "whoosh"); ["y1", "y2", "y3"].forEach((k) => E(mk(k) - .1, "marker")); E(mk("y3") + .4, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 2; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
