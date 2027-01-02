# P4 EP1 v2 build state (for a resume after a restart)
P4 EP1 **v2, "The Great Void Deck Race"** (Systems: bike, body, tree), ONE video, **7:16.2** (was 7:10.3 before Uncle Lim's longer Singlish lines; P4 max 8:00) (the story to 6:41, then the read-along,
"Now you know!", 4.6 s of outro with Chilli, and a 6 s blooper after the end card). Script approved by the teacher on 26 Nov 2026 ("OK to
the EP1 v2 script"): `../p4/p4_ep01_script.md` (v2; every spoken line word for word: `script.py`). Built by one Opus agent on 26 Nov 2026.
**NOT uploaded**: the main session shows the teacher first. It REPLACES the old P4 EP01 FOvUezOZJbo (never deleted) and supersedes the v1
build `../p4ep01/` (left as it was).

## Decisions on the script's open questions (the teacher did not object)
- **Fix cards 2 and 3 swapped:** card 2 = ALL THREE PARTS BACK (Pip, right), card 3 = CHAIN + BRAKES, skip the bell (Momo, near miss). Every
  reference follows: Pip's pitch "Fix two: put all three parts back. I made a checklist." comes second (so the checklist tease follows it),
  Momo's "Fix three: ..." third; picks Basil 1, Pip 2, Momo 3; the lock-in; card 2 READY TO RIDE!, card 3 NOT SAFE YET; "That's my fix
  three!"; "Picked fix two? You win a point, and so does Pip!"; the app moments; the chapters.
- Length kept (no cuts); slapstick, both talk-to-camera moments and Heart's trailer voice kept as written.
- **The teacher's toot (26 Nov, via the coordinator):** after "Slowly, slowly." Basil slumps over his bars, a tiny toot (sound only), Momo:
  "Was that the bike?" Basil (deadpan): "Yes." (r703m, r703b; the only gag of that kind).

## The build model
Engine copied from `../p4ep01/` (lib.js with stayOf / carryIn / the melt fixes, common.js, main.js, render.js, song.js "Scoop Parade"
family). New files: `artv2.js` (Uncle Lim, his roadster, head-on and rear views, the snail, pigeons, ice box, stools, ball, crown, clipboard,
flag, ribbon, comic-book sound words, battle-cry letters, the sets vdv2 / rampv2 / gardenv2 (baked) and the scrolling runaway track),
`p1.js` (helpers + cold open to picks), `p2.js` (flashback, runaway, race), `p3.js` (look-closer to blooper), `new_poses.py`, `thumbP4v2.js`.
- **Items** (`items_options.js`, loaded live with `window.ITEM_OPT = { pip: "B", momo: "N", basil: "A" }`, switchable in page.html): Pip's
  lilac helmet + goggles + chin strap (B; anchors added for pointing / arms_crossed / waving), Momo's magnifier on a **teal polka-dot neckerchief** (option N, 26 Nov: the cord (A) read like a second smile; the scarf is tied
  at the neck below the cheek fur, a ring at its tip holds the magnifier; fitted per pose, flipped too; sheet scratchpad p4items/momo_cord_fix.jpg), Basil's re-pinned badge (A) **plus Basil's bike helmet** (`window.BASIL_HELMET`, on all episode: he rides):
  Pip's helmet shell in sun-orange over his crown spines, the side spines showing below the rim, chin straps down the cheeks to the jaw
  corners (a strap across a lizard's face reads as a mouth), measured per pose (BASILH). His back view wears a matching helmet (code-drawn).
- **The bikes**: Basil's bike = artp4 bikeP4 (drive side, sprocket on the back hub, chain tangent; centred as bike_options found); the
  four-pictures fix became the five pictures (PEDALS → FRONT GEAR → CHAIN → BACK GEAR → BACK WHEEL) with centred icons. Riders sit on the
  SADDLE only: head-on with a cardboard race plate (it hides Basil's sitting legs), from behind (his back view on the saddle), the
  snail-cam (only his tail shows), or riderless. Uncle Lim is code-drawn, so his feet are on the pedals.
- **Basil's back view**: the teacher's NEW coloured back painting (26 Nov, `poses/basil_v2_back.png`), copied by `new_poses.py` (the ride-off,
  the victory lap, the journey's last rider). Pip's and Momo's coloured backs exist too and are unused here.

## New emotion paintings: switchable by name (lib.js resolvePose / NEWPOSE_FALLBACK)
The scenes ask for `pip_embarrassed, pip_panic, pip_proud, pip_angry, pip_dizzy, pip_ride, momo_facepalm, momo_laugh, momo_unimpressed,
momo_horrified, basil_deadpan, basil_shocked, basil_laugh, basil_shrug, basil_hero` (as "panic/oops" = new name / today's stand-in). When the
teacher's painting is in `characters/sprites/poses/` (`<who>_<pose>.png` or the v2 cast's `<who>_v2_<pose>.png`), run `python3 new_poses.py`
and re-render: no code change. Stand-ins now: deadpan/unimpressed → sit, shocked/horrified/dizzy → surprised, shrug/embarrassed/facepalm →
oops, panic → thinking, proud → arms crossed, angry → pointing, hero → arms crossed + wind lines, momo laugh → cheer with a giggle shake,
basil laugh → laughing. pip_ride: Pip rides alongside in the victory lap when present. **Before using a new painting, measure its helmet /
goggles / magnifier / badge anchors** (items_options.js PIPH, MOMOH, BASH, BASILH): an unmeasured pose shows no item (no helmet).

## Voices
All lines recorded and aligned (`voice.log`, `voice2.log`; not aligned: none). Heart af_heart .90, buddies 12% slower (Character Voice Kit).
Ritual voices copied from v1. **Heart's trailer voice** (r701): her own recording pitched down 3 semitones + a hall reverb (make_voice.py
`trailer_fx`). **New guest voice: Uncle Lim** (`vm.CHARACTERS["lim"]`: bm_george .45 + am_michael .55, speed .96 (x.88), formant .95,
median 112 Hz, range 1.15; measured median F0 114 Hz). Test clip for the teacher: `../pron_clips/UncleLim_p4ep01v2_voice_test.mp3`.
"I told you s..." is spoken as "sss..." (pron), cut off.

## Pacing
810 spoken words, **7:10.3 = 113 words a minute** (series range 105-117), voice on 66%. The script's 6:30 estimate assumed the v1 ratio;
with every line kept the series pace puts it at about 7:10 (the gaps were tightened from 7:27: .8 s between lines, about 1.2 s between scenes).

## Checks (from explained2/)
- `qa/ghost_scan.txt`: no buddy ghosting. `qa/facing_scan.txt`: no backwards movers (FACES notes on every mover: bikes, Uncle Lim, the snail,
  pigeons, the YOU link; mirrored where they travel left). `qa/flicker_scan.txt`: no POP / GONE; the JUMP lines left are the deliberate camera
  cuts inside a scene (bell: three-shot → from behind → the front; brakes: the low angle on the front wheel; runaway: four shots; ride: the lap →
  the rain tree), each checked by eye. `qa/overlap.txt` (popfix2 overlap.js at 5 fps): no buddy over a label, card or another buddy's face that
  matters (the runs left are the riders sitting ON the journey's chain links, the ice behind Basil in the box, and a blurred backdrop).
- Every 2.5 s of the video checked as stills (`qa/sweep/` sheets in the scratchpad) and fixed: bubbles over labels, the refrain strip
  doubling the bubble, comic words over faces, the trailer push-ins (now letterbox panels), the split screen's clip, crowded two-shots.

## Fix pass 2 (26 Nov 2026, after the coordinator's review; NOT uploaded)
- **Uncle Lim redrawn** (`limv2.js`, loaded after artv2.js; it replaces artv2's limStand / limRideV2 / limFrontRideV2 / limRearRideV2):
  head on a neck, shoulders, two arms with mitten hands, a checked short-sleeved shirt with folds and shading, khaki shorts, knees, sandals.
  Riding: seat ON the saddle, BOTH hands on the grips (far arm and leg darker, behind the frame), feet ON the pedals (two-bone legs solved per
  pedal, turning with the cranks); ringing: near hand on the bell. Sips only when stopped: the near hand lifts the kopi bag (straw at his
  lips), the far hand stays on the bar; his kopi otherwise rides in the basket. Standing: hands at his sides / the bag in one hand / a sip /
  a wave. Head-on and rear views: both mittens on the grips. He does not sip while he talks (race). Sheet: scratchpad p4items/uncle_lim_redraw.jpg.
- **Uncle Lim speaks light Singlish** (teacher: "lacking the singlish element"): r703 "Slowly, slowly lah. Where got need to rush?", e1303 "Aiyoh,
  boy. Slowly, slowly also can win one, mah. Every part working together!". Particles shaped by `../sg_pron.py shape_particles` (short, level then
  falling, a small pause before; "Aiyoh" = EYE-yoh with a fall): see ../PRONUNCIATION.md. Test clip re-made: ../pron_clips/UncleLim_p4ep01v2_voice_test.mp3.
- **The ice box (runaway D)**: Momo shoves the box in and stays right of it (box + 340, h 340); Pip runs in from the LEFT after the bonk and
  stops left of the crown stool facing Basil (430, h 330). overlap.js 166-186: no buddy over another buddy's face.

## Upload (the main session, after the teacher's OK)
`upload.json` (key `explained-p4-ep01-v2`; replaces FOvUezOZJbo, retire_old; playlists PLK9BW3T6kXx4 and PLPfEuT7l4KjI, both `after`
FOvUezOZJbo), `thumb.jpg` (LOST TO A SNAIL?!) + `qa/thumb_320.jpg`, chapters `production/youtube/chapters_p3.json` key `P4EP01V2`,
`app_moments.json` (videos.js P4 entry no. 1, 9 moments), `p4ep01v2.srt`. Heart mystery hint #2 logged in SecondBrain
`Plans/videos/P4-new-direction.md` (5:30.69-5:30.89, frames 9921-9926 = 6 frames, checked in the video after the fix-pass-2 render).

## Render (26 Nov 2026)
One full render of the final code (after the review fixes: the stop-3 / runaway bike without its chain, the cold open's labels clear of the
battle cry, the SYSTEM bubble clear of the key word, spacing at the bell / ice box / rain tree, the journey riders leaving before the
pull-out, the cards rising in front at the picks, the coloured back view). `p4ep01v2.mp4`: see the numbers in the main report / finish.log
(`out/finish.log`): 1920x1080, 30 fps, 12910 frames = 7:10.3, decode 0 errors, -16.0 LUFS, true peak -1.9 dBTP. `sheet.png` (30 stills),
`p4ep01v2.srt`, `qa/key_frames.jpg`, `qa/review_opening_0-30.mp4` and `qa/review_runaway.mp4` (960 px, with sound, 30 s each: not committed),
`thumb.jpg` + `qa/thumb_320.jpg`. Intermediates (chunks, the silent video) deleted; `out/mix_p1.wav` kept for a splice.

## Render, fix pass 2 (26 Nov 2026, 16:12 UTC)
One full render of all the fix-pass-2 code (flock): `p4ep01v2.mp4` 1920x1080, 30 fps, **13086 frames = 7:16.2** (well under P4's 8:00),
decode 0 errors, -16.0 LUFS, true peak -1.9 dBTP; 831 words, 114 wpm. `p4ep01v2.srt` carries the new Singlish lines. `sheet.png`,
`qa/key_frames.jpg` (12), review clips (960 px, sound, not committed): `qa/review_opening_0-30.mp4`, `qa/review_runaway.mp4` (153.45-183.45,
the ice box), **new** `qa/review_race_lim.mp4` (196.4-226.4, "Slowly, slowly lah. Where got need to rush?") and `qa/review_finish_lim.mp4`
(386.6-407.6, "Aiyoh, boy. ..."). Scans re-run on the final code: no ghosting; no backwards movers; flicker 10 JUMPs, all deliberate camera
cuts, no POP/GONE; overlap.js (5 fps, whole video): **no buddy over another buddy's face** (the shrink riders were re-ordered: Basil drawn first,
a little further back on the chain). Hint #2 checked in the video at frames 9921-9926.

## Fix pass 3: faces (26 Nov 2026, after the main session's still check; NOT uploaded)
- **Race split screen (3:21-3:27):** Uncle Lim's bubble is one line, drawn in the empty space right of his helmet with its tail pointing
  down-left to him (`say("r703", 1490, 372, ...)`): never over his head or the WINNER pill. Momo sits behind his bike (the right panel is
  drawn as backdrop, Momo, then Uncle Lim) and a little further left (x 240), so the roadster reads clearly.
- **New check `../qa/face_cover_scan.js`** (from explained2/: `NODE_PATH=$(npm root -g) node qa/face_cover_scan.js p4ep01v2 1 0-437`): bubbles,
  pills, cards, words, comic words AND buddy sprites (by their painted alpha) against EVERY face: the buddies' and the code-drawn
  characters' (Uncle Lim's head, the snail, Chilli, the YOU link). Skips a buddy's own items and faces under a full-frame dim layer.
  Result: `qa/face_cover_scan.txt`.
- Fixed from it: CLINK! (1:24) below Pip's face; SPROING! (1:52) above the faces; snail-cam "squelch." off the snail; the replay pill
  ("it looks exactly the same") above the snail; the tease (2:09-2:13) snail moved where it shows (it was wholly behind Momo); the brakes
  YOUR TURN! pill clear of Pip's helmet and Momo's ears; Momo's "But WHY..." bubble (2:25) off Pip's head; Pip in the ice-box shot at 470
  (off the snail); Basil's look-closer bubbles (4:03, 4:14) off his helmet; the see-saw card (4:10-4:13) left so Uncle Lim's face shows;
  the chain-ride tag "You: one link of a bike chain" fades before the riders pass under it; the finish snail starts right of Pip; the
  outro (7:06-7:10) Momo 1470 / Basil 1795 so Chilli shows on the desk and Momo no longer covers Basil.
- Left by design (eye-checked): Pip's own CHECKLIST clipboard at her chest; the pick cards rising past the faces (56.0-56.2 s); the
  trailer push-in panel (3:05); the side-by-side cards springing in over the dimmed race (one frame); runners passing the snail; the
  THINK card over the dimmed scene; Chilli hopping in behind the buddies (0.4 s each); the heart inset on Basil's chest (his face clear).
- **Splice** (scratchpad ghost/msplice.sh + nyk/tools/verify.py): spans 80-90, 110-150, 170-210, 240-280, 380-400, 410-end re-rendered;
  VERIFY OK (13086 frames, decode 0, audio bit-identical, every packet outside the spans bit-identical). -16.0 LUFS, -1.9 dBTP. Scans
  after: no ghosting, no backwards movers, flicker 10 JUMPs (camera cuts) no POP/GONE, overlap.js no face, face_cover_scan as above.
  srt unchanged; hint #2 frames 9921-9926 untouched (outside the spans).

## Fix pass 4: the teacher's painted Momo (27 Nov 2026; NOT uploaded)
- The teacher painted Momo with the neckerchief and a GOLD MEDAL ("i got the pose of the collar fixed"): five paintings in
  `../characters/teacher_momo_neckerchief_2026-11-27/` (arms_crossed, thinking, pointing, cheer, surprised). Cut out by
  `../characters/sprites/poses.py` (set `momo_nk`, on momo_v2's sitting set: same scale and feet line; `WHO=momo_nk python poses.py <poses>`;
  the cheer painting faced the other way and is mirrored, FLIPX) -> `poses/momo_nk_<pose>.png`. Checked against each momo_v2 twin (onion
  sheet: same head top, feet line and body centre; scratchpad p4items/momo_nk_vs_v2.jpg). `nk_poses.py` scales them into `spr/momo_nk_<pose>.png`
  and points the manifest's momo_<pose> entries at them (the v2 sprites stay on disk). horrified/surprised and laugh/cheer use them too.
- items_options.js option N: no code overlay on the five painted poses (MOMO_PAINTED); the others (sit, oops, waving) keep the code-drawn
  neckerchief with the painting's gold medal (`medalP`: short black strap, small ring, 48 px gold disc, two shines) instead of the magnifier.
- The magnifier is a hand-held prop (`momoMagHeld`), drawn only when a scene passes `{ mag: true }` to Momo in her pointing pose: after
  b404 (81.5-83.2 s, she points at the bell with it) and after l803 (236.9-238.3 s, at the chain in the look-closer). Her pointing poses
  there were lengthened to hold it.
- **Render (27 Nov, 02:02-02:18 UTC):** a full re-render to a NEW file (`out/run_render_nk.sh`: the new video + the verified file's own
  audio stream, copied), checked with verify.py against the verified mp4 before replacing it: VERIFY OK (13086 frames = 7:16.2, decode 0,
  audio packets bit-identical, streams identical; frames before 10.17 s bit-identical, Momo enters there). -16.0 LUFS, -1.9 dBTP; srt
  unchanged; timings unchanged. Scans on the final code: no ghosting, no backwards movers, flicker 10 JUMPs (the camera cuts) no POP/GONE,
  overlap.js no face, face_cover_scan the same 68 runs as before (all reviewed, by design). Before/after sheet: scratchpad
  p4items/momo_painted_before_after.jpg; key frames, sheet.png and the four review clips refreshed.

## Fix pass 5: the teacher's painted Uncle Lim (27 Nov 2026; NOT uploaded)
- Paintings: `../characters/teacher_uncle_lim_2026-11-27/` (8 views; the three standing ones repainted by the teacher in LONG trousers,
  `*_trousers.jpg`, used exactly as painted). **One outfit, long green trousers**: only the head-on ride (`lim_ride_front.jpg`, shorts) was
  edited, by `../characters/lim/trousers.py` -> `../characters/lim/lim_ride_front_trousers.png` (each shin's skin covered by a trouser leg:
  the convex hull, the shorts' green, a 5 px outline where it does not meet the shorts, a crease). Sheet: scratchpad p4items/lim_trousers_edit.jpg.
  Switching back to shorts would be `SRC` in cut_lim.py (the original jpgs) + a re-cut; the riding side and rear views exist in trousers only.
- Cut-outs: `../characters/lim/cut_lim.py` -> `cut/lim_<view>.png` + `cut/lim.json` (cutout.cutout flood, enclosed paper cleared, the helmet
  shell restored where the flood leaked in, the painted spokes cleared inside the tyres). ONE scale: the helmet 140 local units wide in
  every standing / head-on / rear view; the three side views fitted to the code roadster (rear and front wheel centres on RD.RA / RD.FA,
  tyres on the ground line; their helmets come out 124-143). `lim_sprites.py` copies them to `spr/lim_<view>.png` + manifest entries.
- limv2.js (the end): with `LIM_PAINTED = true` limRideV2 / limStand / limFrontRideV2 / limRearRideV2 draw the paintings. Side view: code
  spokes + rim + hub turning with the distance (the crank's wheel angle, as the code roadster) BEHIND the painting; the painted tyre stays.
  **He coasts (option b)**: crank and feet still (a two-bone pedal cycle cut from the painted leg would not look clean at this size); no body
  bob (the painted tyres must stay on the ground). Views: side (riding, looking ahead; the "side" painting has no bell, so a small code bell
  sits on its bar), look (the WINNER split screen and his line r703), sidesip (stopped and sipping: the cold open, the ice box, after r703;
  never while he talks), front (race trailer), back (victory lap), stand (look-closer, finish, e1303), sip (a pause: look-closer, before
  e1301), wave (the finish's clap). Ring: the bell wobbles + a small sparkle; the sound as before.
- QA: `limHeadBox` marks his face for qa/face_cover_scan.js (no pixels).
- **Render (27 Nov, about 03:00-03:15 UTC):** full re-render to a new file, checked against the fix-pass-4 mp4 before replacing it:
  VERIFY OK (13086 frames = 7:16.2, decode 0, audio packets bit-identical, streams identical; frames before 10.37 s bit-identical).
  -16.0 LUFS, -1.9 dBTP; srt and timings unchanged. Scans: no ghosting, no backwards movers, flicker 10 JUMPs (camera cuts) no POP/GONE,
  overlap.js no face, face_cover_scan the same 68 by-design runs (Uncle Lim's face only under the trailer push-in panel at 3:05, as
  before). Every Lim scene checked as stills at full size. Before/after: scratchpad p4items/lim_painted_before_after.jpg.

## Fix pass 6: Momo's scarf everywhere (27 Nov 2026; after the teacher's "All these, check momo's scarf" on the live video; NOT uploaded)
- The cause: Momo's TALKING set (spr/momo_sit_*: her arms-crossed painting with the lip-sync mouths, about 275 s of the video, e.g. the
  picks "Team high-five!") and the oops / waving poses still had the code-drawn neckerchief, flat and high, its knot past her outline.
- Audit (scratchpad v2b/momoaudit.js, every frame at 5 fps, every call path): Momo draws only these sprites: momo_sit_{closed,half,wide,
  blink,half_blink,wide_blink} (talking), arms_crossed, thinking, pointing, cheer, surprised (the teacher's paintings; hero/horrified/laugh/
  facepalm/unimpressed resolve to them or to sit/oops), oops, waving. No back view of Momo is on screen.
- `nk_talk.py`: the teacher's momo_nk_arms_crossed IS the talking painting plus the neckerchief (template match .998), so the painted
  scarf, knot, tails, strap and medal (the pixels where the two paintings differ, big pieces only, below the mouth) are laid on every
  talking state -> spr/momo_nkt_sit_<state>.png; and on oops (+48, +8 by her chin) and waving (+14, +20) -> spr/momo_nkt_<pose>.png.
  The manifest points momo_sit_* / momo_oops / momo_waving at them. items_options.js: MOMO_PAINTED now also holds sit, oops and waving, so
  no code-drawn neckerchief is drawn anywhere (medalP stays for reference). The magnifier prop (b404, l803) is unchanged.
- Contact sheet of every scene Momo is in, by pose (63 stills, cropped to her): scratchpad p4items/momo_all_scenes.jpg, checked by eye.
- **Pigeons (teacher: "add sound effects of pigeon")**: designed in song.js (no pigeon in the series sfx library): `cooRoo` (a soft two-part
  "hoo ... ROO-oo", "oo" formants, the throaty trill), `wings` (band-passed noise claps, 9-12 beats a second per bird, flocks overlapped),
  pecks = the series' ep05_peck.wav. Placed (sound_cues.js, the pigeon block) on the probed frames: the bay (pecks, a coo), the bell
  ride-off (pecks, a coo; the flock takes off at the FLAP 1:28.0; three land on Basil 1:29.0; a coo at the helmet gag), the runaway
  (pecks; take-off 2:37.6), the race (they hop aside 3:16.4; a coo), the think card (one lands 5:08.0; a coo), the bell inset (takes off
  5:30.3), the victory lap (hops), the blooper (two landings, a coo). A coo or peck only where no line is spoken. Levels measured against a
  buddy line: coo about -16 dB, wing beats about -13 dB. The pigeon on Basil's cheek (bell, 1:29-1:39) now sits on his shoulder.
- **The low SAD TROMBONE** (teacher: "when the joke is out, put a funny low music tune instead"; and "3:34 too"): `../kit/sad_trombone.js`
  synthesizes it (four plunger-muted brass notes D3 C#3 C3 B2, the last held with a widening wobble; nothing sampled); `node
  kit/sad_trombone.js` writes the reusable ../../sau/sfx/sad_trombone.wav (2.4 s) and sad_trombone_quick.wav (0.65 s). In P4 EP1 four
  flops, each in the pause after the punchline, about 6-9 dB under a buddy line: 1:28.6 (the pigeons land on the bell-less Basil, 1.7 s),
  2:12.3 ("Because it's LIGHTER!", 0.95 s), 3:29.4 (the toot: "Was that the bike?" "Yes.", 0.59 s: the pause is short) and 3:33.1 (after
  Momo's "Your bike didn't even move.", 0.5 s). All five sad kazoos are gone (the battle cries no longer collapse into one).
- **Runners** (teacher: "how can momo run with arm folded?"): a buddy who runs keeps free paws, even while talking (keepPose), with a hop:
  cold-open entries (Momo, Pip), the bell jog-up (Momo, Pip: surprised), the runaway A-D (all three: surprised; Momo's k608 and k611 and
  Basil's k609 no longer switch to the arms-crossed talking sprite; Pip worried for "It can't stop!"). **Pip's painted RUN cycle** (teacher,
  27 Nov, characters/teacher_run_2026-11-27/; cut by poses.py set pip_run on Pip's sitting scale; `run_poses.py` -> spr/pip_run_a/b):
  lib.js `{ run: "left"|"right" }` alternates A/B every .135 s with a hop on the stride, mirrored for leftward runs, no pose pop; used for
  Pip in every run above. Momo's and Basil's run paintings will drop in the same way (run_poses.py), the free-paws pose stands in until then.
- **Pip shocked at the runaway (2:34)**: he keeps his shocked, wide-eyed look through "The bike! It's rolling away!" (his run frames there).
- **Render**: the full re-render (the scarf) to a new file, VERIFY OK against fix pass 5 (13086 frames, audio bit-identical at that step);
  then 0-20, 80-100 and 150-180 s spliced (msplice + verify.py: VERIFY OK, packets outside the spans bit-identical); then the new mix muxed
  (video packets identical, md5 b4dc8c41). **Audio changed (the sfx bed: the game bus; the music and ambience unchanged; the voice stem
  bit-identical: md5 0acae4446f4fdfdbbd6c4bcd3e3fcef8 before and after, song.js VOICEHASH)**. 7:16.2, -16.0 LUFS, true peak -1.8 dBTP,
  decode 0. Scans: no ghosting, no backwards movers, flicker 10 JUMPs (camera cuts) no POP/GONE, overlap.js no face, face_cover_scan the same
  by-design set. Review: scratchpad p4items/pigeons_sfx.mp4, sad_trombone.mp4, pip_run.mp4, pip_shocked.jpg, momo_all_scenes.jpg (64).

## Fix pass 7: Momo's and Basil's painted runs (27 Nov 2026; NOT uploaded)
- The teacher's run paintings (characters/teacher_run_2026-11-27/): momo_run_a / momo_run_b (painted facing LEFT, worried, sweat drops,
  neckerchief and medal painted in) and basil_run_a (facing right, helmet and badge painted in; his B is still to come). The _alt files are
  not used. Cut by poses.py (sets momo_run on momo_v2's sitting scale, basil_run on basil_v2's), `run_poses.py` -> spr/<who>_run_<a|b>.png.
  **B is registered to A by the head** (run_poses.py: template match of A's upper body in B over scales; Momo .991 at x.975, Pip .994), so
  the head does not jump when the frames swap.
- lib.js run: Momo's frames are mirrored for a rightward run (painted facing left); Basil (A only) runs with a hop: a rise on the stride,
  a slight squash on landing, a small rock; when basil_run_b arrives, run_poses.py picks it up and he alternates like Pip and Momo.
- Used on every run (no code items on the run frames): cold-open entrances, the bell jog-up (facing left), runaway A-C (all three, facing
  right), runaway D (Basil runs to the ice box, Momo shoves it in facing left, Pip runs in facing right).
- Render: full re-render to a new file; VERIFY against fix pass 6 (audio bit-identical). Scans: no ghosting, no backwards movers, flicker 10
  JUMPs (camera cuts) no POP/GONE, overlap.js no face, face_cover_scan the same by-design set. Clips: scratchpad p4items/momo_run.mp4,
  basil_run.mp4; qa/review_runaway.mp4 and key frames refreshed.

## Fix pass 8: arm-swapping runs + the loud pigeon KOOs (27 Nov 2026; NOT uploaded)
- Teacher: "Use the left and right hand swap scene. At least 2 alternating poses per pet buddies." Run pairs now: Pip run_a <-> run_b (as
  before), **Momo momo_run_a <-> momo_run_b_alt** (arms swapped, knee up; its motion lines erased in poses.py SOLO, her sweat drops put back,
  the paper hole by her tail cleared; momo_run_b dropped), **Basil basil_run_a <-> basil_run_a_alt** (his back arm behind / in front of his
  belly). Sheet: scratchpad p4items/run_pairs.jpg (A, B and an onion of both, per buddy).
- Registration (run_poses.py): SIFT features of A's head matched in B (RANSAC scale + shift): Pip 0.993, Momo 0.975, Basil 1.001; then the
  landing frame B is stood ON the ground (its lowest opaque row = the feet line).
- lib.js run: RUNSTEP .165 s; from run0 frame A holds .2 s, then B/A alternate; A = the stride with a hop arc; B = the landing, both feet
  down, a slight squash; a 4-degree forward lean in the direction of travel; at runEnd the usual pose-swap glide back (no pop). Every run
  call passes run0 (and runEnd where the run ends in the shot).
- Pip's arm change reads only moderately at video size (in both frames one paw reaches forward; the other moves hip -> chest): a proper
  swapped pair from the teacher would read better.
- Pigeons (teacher: "make the pigeon 'koo' loud. It will be funny"): `pigeonkoo` in song.js (the coo-roo, a touch higher, soft-clipped,
  at about voice level). Bell (1:35-1:39): "koo!" in the gap after Heart's b407 (95.83 s), Basil: "I have made some new friends.", the
  helmet pigeon answers "KOO-ROO!" (98.05 s, it turns as it coos); blooper: "koo..." (431.96) then "KOO!" (432.22), before "I'll keep the
  bell.". Each with a big comic word in sync (the old small "coo." is gone). The soft coo that sat inside Basil's b408 and the one at the
  end of v1005 are removed. The blooper's cheek pigeon now lands on his shoulder (his face clear).
- **Render (27 Nov):** full re-render to a new file, VERIFY OK against fix pass 7 (13086 frames, audio packets bit-identical); then the KOO
  spans 90-100 s and 430-end spliced (msplice + verify.py: VERIFY OK, packets outside the spans bit-identical); then the new mix muxed
  (video packets unchanged, md5 2f10fede). Audio: only the sfx bed changed (the loud KOOs in, two soft coos out); the voice stem
  bit-identical (md5 0acae4446f4fdfdbbd6c4bcd3e3fcef8). Measured: KOOs -17.0 / -16.0 / -14.4 / -14.2 dB RMS vs the lines around them
  -19.4 / -17.3 / -17.7 (at voice level or a touch above). 7:16.2, -16.0 LUFS, true peak -1.8 dBTP, decode 0. Scans: no ghosting, no
  backwards movers, flicker 10 JUMPs (camera cuts) no POP/GONE, overlap.js no face, face_cover_scan the same by-design set. Clips: scratchpad
  p4items/pip_run.mp4, momo_run.mp4, basil_run.mp4, pigeon_koo.mp4, run_pairs.jpg; qa/review_runaway.mp4 and the key frames refreshed.

## Audio-only remix: humour sfx loud (27 Nov 2026; teacher on the live P4 EP1 7OBnZam5Xzs: "humour are ok. Just make the sound effects for humour louder. Dont be shy."; NOT uploaded)
- No video re-render: `p4ep01v2_loud.mp4` = the fix-pass-8 video stream copied (packets md5 2f10fedec074671175dbe3a58f0ce312, identical) +
  the new mix. The voice stem is bit-identical (md5 0acae4446f4fdfdbbd6c4bcd3e3fcef8). Decode 0 errors; 13086 frames, 7:16.2.
  -16.0 LUFS, true peak -2.4 dBTP. `p4ep01v2.mp4` (fix pass 8) is kept as it was; the main session decides which goes live.
- `../kit/humour_sfx.js` (new, the series default; SERIES_FORMAT 9): the 51 comic events here (4 sad trombones, the KOOs and flaps, CLINK,
  SPROING, KER-SPLOOSH, WHOOSH, CLANG, CLATTER, BOING, BONK, squelch, toot, the snail-cam whirr, rimshots, slurps, whiffs, brrr, the CLAP)
  are each rendered alone, measured and set 3 dB above the dialogue around them (gains +2 to +30 dB; never quieter than before) on their
  own bus, ducked under the voice (so never over a word), peak-limited; the beds duck under them. Measured in the mix: the sad trombones
  +4 to +7 dB, the KOOs +3 to +7, CLINK +2, SPROING +4, BOING +7, KER-SPLOOSH +5, toot +2 (dB re the lines around them). The scene-change
  whooshes, the bell, chain clicks, wheels and ambience are unchanged. Dialogue in the final mix moves by a median -0.6 dB (the loudness
  normalisation to -16 LUFS; range -1.3 to +0.7). `out/humour_report.json` (HUMOUR_REPORT=1) lists every event's gain.
- Review: scratchpad p4items/loud_humour.mp4 (30 s: the pigeons and the sad trombone at the bell, the snail-cam replay and "LIGHTER!"
  trombone, the toot and the 3:33 trombone).

## Fix pass 9: bubbles next to their speaker, one 214 per set (28 Nov 2026; the teacher on P4 EP2, "yes" to the same fix on EP1; LIVE EP1 = XkBQqzYyMdM = `p4ep01v2_loud.mp4`; NOT uploaded)
The teacher on EP2: "bring the speech bubble closer to the characters" / "speech bubbles too far off" / "one block number 214 will do",
then yes to fixing EP1 too. EP1 had bubbles parked at fixed spots near the top (`_BUBAT`) and 214 on every pillar (vdp4/vdv2 3, rampv2 3,
the runaway track's every pillar). Built on the live version (fix pass 8 + the loud-humour mix: scarf, runs, KOOs, trombones, trousers).
- **Bubbles:** the P4 EP2 engine copied in: lib.js bubble()/say() (o.bkey / o.who, the layout's spot and wrap), main.js bg() + bgMarks()
  (data-obst), page.html (../kit/bubbles.js + bubplace_p1.js), limv2.js limHeadBox data-face="lim", artv2.js snailV2 an invisible
  data-face="snail" box, build_part.sh runs `../kit/bubble_layout.js`. 76 of 77 say() pages placed (the chant u1300 has no speaker on
  screen); 75 moved more than 40 px (57 more than 150 px; mean 258 px); tails 22-60 px; 10 pages wrapped narrower.
  Lines without a say() bubble (battle cries, refrains, "Um...", comic words) are unchanged.
- **Scene items moved to make room:** p3.js the THINK card's small fix card 3 up (y 520 -> 330) so Pip's v1007 bubble sits just above his
  head, not on "cannot move" (the old bubble covered Pip's chin); p2.js the bell label "bell: warns people you are coming" 140 px right
  (off the 214); p2.js runaway D: x2said("k610"), so "It can't stop!" ends at the cut instead of lingering beside Basil.
- **214, one per set:** void deck (vdp4 -> vdv2) the middle pillar (`VD_PLAQUE_X = 1080`, as EP2); the ramp the middle pillar
  (`RAMP_PLAQUE_X = 900`, artp4.js; plaque x 916-1004, y 220-280); the runaway track ONE world pillar (`TRACK_PLAQUE = 1` in artv2.js
  trackV2: centre of the wall when the shot starts, it scrolls off to the left), with its own data-obst mark. BG_OBST marks vdp4, vdv2,
  rampv2. bg/vdp4.png, vdv2.png, rampv2.png re-baked (bake.js; _grain.png and manifest.js restored from before the bake).
- **Render:** `out/run_fix.sh` (layout, then a full picture render on the shared lock with chunks + joined video in RAM:
  `RENDER_OUT=/dev/shm/p4ep01fix`, render.js reads it; Chromium /dev/shm as in EP2), muxed with the LIVE file's audio stream COPIED.
- **Result (28 Nov, two full renders of 860 s each; the second after the bell label moved):** `p4ep01v2_fix.mp4` 1920x1080, 30 fps,
  13086 frames = 7:16.2 (as live), decode 0 errors; audio stream md5 732ed80971ee808d71dee27d6d643bcd = the live file's (bit-identical);
  -16.0 LUFS, true peak -2.4 dBFS (as before). blackdetect: none. freezedetect (1.5 s): 3.4 s and 310 s (the THINK countdown) as on the
  live file, plus 220.3 s for 1.6 s (the bike comparison cards, pedals turning: frame-to-frame motion equal to the live file's, the
  detector's edge). face_cover_scan (5 fps, whole video): no speech bubble on any face; the old bubble runs (141.4 s "What they said." on
  Pip, 320.6 s v1007 on Momo / Pip / the snail) are gone; the rest are the by-design runs (cards, CHECKLIST, buddies over the snail).
  **Disk was tight (3.1 GB free, keep 3 GB): the fixed file is in RAM at /dev/shm/p4ep01fix/p4ep01v2_fix.mp4 until room is made;**
  then move it here. The live cut stays as `p4ep01v2_loud.mp4` (XkBQqzYyMdM).
- Review (scratchpad `p4ep01_fix_review/`, not committed): index.html, 720p preview in 3 parts (13.3 / 14.1 / 10.9 MB), before/after
  stills (5:37 void deck, 2:26 ramp, 2:39 runaway), 76-bubble contact sheets. Upload as a NEW video only after the teacher's OK.
- **Uploaded 28 Nov (the teacher's "ok"):** `p4ep01v2_fix.mp4` is live as c4ZDCAD2vPM (config `upload_fix.json`); it replaces XkBQqzYyMdM in both playlists (XkBQqzYyMdM stays public with a NEW VERSION line). TheOneApp #284.

## v3: RE-STAGED for the teacher's 28 Nov rules (the director; 28 Nov 2026; NOT uploaded)
The teacher chose "Fix EP1 and EP2" after setting the 28 Nov rules (`../SERIES_FORMAT.md` 6y/6z, `../MOTION_GUIDE.md` 3, the vault's
House-Rules). Script, voices, music and timing are EXACTLY the live c4ZDCAD2vPM's: the v3 file carries `p4ep01v2_fix.mp4`'s audio stream
copied bit for bit; only the picture changes. Result: `/dev/shm/p4ep01v3/p4ep01v3.mp4` (RAM). Review: scratchpad `p4ep01_v3_review/`.
- **The 10-second rule (THE DIRECTOR):** the shared kit from P4 EP2 v4 (`../kit/director.js`, `census.js`, `plan_shots.py`, `preview.js`,
  `staging_check.py`; see `../p4ep02/STATE.md` v4) with this folder's `shots_cfg.py`: AUTO scenes (cold after the pull-back, fix cards,
  bell, chain, brakes, runaway's end, race, the look-closer at Uncle Lim's bike and at Basil's body (the panel whole for Heart), the
  turned-round chain, system, words, finish); LOCK windows (the cold open's freeze and pull-back, the ride-off from behind and the round
  face close-up, the runaway's four rolling-bike shots, Heart's trailer, the THINK card); hand-placed shots (the split-screen race: close
  on Basil's half, then Uncle Lim's half for his line; a slow push-in on the THINK card's silent countdown; the words card; the
  read-along; "Now you know!"). `qa/shotlist.txt`: **79 director shots** (+ the base staging's own cuts). Same engine hooks as EP2 v4:
  main.js dirFrame (+ window._T), page.html, common.js finePrint / lib.js speeded through DHUD, screen-fixed name tags (none when the
  feet are below the frame), say(): a finished line's bubble ends at the next cut, tpill outlines.
- **Bike helmets only while cycling (`helmets.js`):** Basil wears his orange helmet only on the bike: the ride-off from behind (bell scene),
  the whole race (from "Helmets on"'s scene: he sits on the bike throughout), the victory lap; otherwise his badge, bare-headed (the cold
  open's ice box, the bay, the runaway, the look-closers...). Pip never rides in EP1: goggles only (items option C) everywhere. **Pip's
  painted run frames had the helmet painted on**: `pip_run_nohelmet.py` (heart-tts venv python, cv2) takes the helmet, goggles and chin
  strap off (the strap in-painted) and sets on the head of the teacher's own "surprised" painting (same scale, eyes on the run face's eyes,
  faded into the neck); items_options.js PIPH run_a / run_b give it the option-C goggles. The originals: `spr/pip_run_a_helmet.png`,
  `pip_run_b_helmet.png`. Uncle Lim (a human guest) keeps his own painted helmet.
- **Side characters only for their moment (`guests.js`):** Uncle Lim is on screen only while Momo says "Your race with Uncle Lim starts in
  three minutes!" (the pull-back reveals him; he leaves on the cut), the flashback ride past the bay, the race, the victory lap, and his
  "Slowly, slowly also can win one, mah." (he leaves on the cut after it). Gone from the fix cards' and title's background, the runaway's
  end, the look-closer at his bike (the bike stays) and the push into the chain.
- **No mirrored words:** lib.js buddy0 passes the sprite's real facing (mid-turn too) to the items, so Basil's P4 LAB badge never reads
  mirrored (it did for .4 s at 284 s). **Contrast:** tpill white words on colour get an ink outline. The safety caption at the runaway's
  end moved right (1400, 1040) off the snail.
- Rebuild: `prep_v3.sh`, then `run_v3.sh` (audio copied from `p4ep01v2_fix.mp4`).
- **Result (28 Nov, 11:35-11:55 UTC render):** `/dev/shm/p4ep01v3/p4ep01v3.mp4` (273.2 MB, RAM; the disk had 3082 MB free, so it stays in
  RAM: copy it here only when there is room, BEFORE a reboot) 1920x1080, 30 fps, 13086 frames = 7:16.2 (as live), decode 0 errors; audio
  stream md5 732ed80971ee808d71dee27d6d643bcd = the live p4ep01v2_fix.mp4's (bit-identical); -16.0 LUFS, -2.4 dBTP; **hold_check: longest
  9.0 s (0-9 s: the cold open's tight shot and PAUSED freeze, LOCKed), 0 holds over 10 s, 262 picture changes** (live: 22.0 s, 12 over);
  blackdetect: none. staging_check on the final picture: Uncle Lim only in his moments, 0 mirrored words, no bike helmet outside the riding
  windows. face_cover_scan: the live cut's by-design runs + one frame (399.2 s) of Uncle Lim's bubble edge. facing_scan: no backwards
  movers. Stills every 2.5 s (preview) and every 5 s (final) checked by eye. NOT uploaded: upload as a NEW video replacing c4ZDCAD2vPM
  after the teacher's "OK" (upload_fix.json is the metadata model).
- **v3 uploaded 28 Nov (~13:55 UTC, the teacher's "Ok" to replace c4ZDCAD2vPM):** a container restart at ~13:12 UTC wiped /dev/shm, so
  `run_v3.sh` re-rendered the file first (committed code, no change): 273,200,423 bytes, 13086 frames = 7:16.2, decode 0 errors, audio
  md5 732ed80971ee808d71dee27d6d643bcd, hold_check 262 picture changes / longest 9.0 s (0-9 s) / 0 over 10 s: the same numbers as the
  reviewed render. Live as **oVgwxdDzXqQ** (https://youtu.be/oVgwxdDzXqQ), public, Made for Kids, Education, English (config
  `upload_v3.json`: c4ZDCAD2vPM's title, description with chapters, tags; same timing). Thumbnail **`thumb_v3.jpg`** (`thumbP4v3.js`:
  thumb.jpg showed Basil in his bike helmet in the ice box, off the bike; now bare-headed with his P4 LAB badge as in the v3 cold open,
  the pigeon on his head; `qa/thumb_v3_320.jpg`). It replaces c4ZDCAD2vPM at position 1 in PLK9BW3T6kXx4 and PLPfEuT7l4KjI
  (oVgwxdDzXqQ, tNLnE7X8zk8, 8mQZiunF-W8, ...). c4ZDCAD2vPM STAYS PUBLIC with a NEW VERSION line; XkBQqzYyMdM's, 7OBnZam5Xzs's,
  22u5mW_m9y8's and FOvUezOZJbo's NEW VERSION lines now point to oVgwxdDzXqQ. Chapters: key oVgwxdDzXqQ in `chapters_p3.json`.
  TheOneApp #288 (P4 no. 1), merged (a211894), not deployed. The mp4 is only in RAM (`/dev/shm/p4ep01v3/p4ep01v3.mp4`).

## v4: CUT, DON'T PAN (the cut-based director; 28 Nov 2026; NOT uploaded yet)
The teacher: "I do not like the panning camera shots... Stop doing that." and, for EP1, "episode 1 too. Remove the panning scene". Same
kit as `../p4ep02/STATE.md` v5 (`../kit/`, `prep_v4.sh`, `run_v4.sh`). Script, voices, music and timing are EXACTLY the live oVgwxdDzXqQ's:
the v4 file carries `p4ep01v2_fix.mp4`'s audio stream copied bit for bit. Result: `/dev/shm/p4ep01v4/p4ep01v4.mp4` (RAM).
- **The 2 moves (shots_cfg.py MOVES):** (1) the mock-epic moment (teacher: "this scene where it sets an entirely serious tone, one something
  comical is also well done"): the solemn slow push on the KING OF THE VOID DECK crown in the trailer's letterbox inset under ONE CROWN.
  (185.7-188.3; bars, insets and captions untouched); (2) the ride along the chain inside the bike (262.0-273.7, the journey, out to the whole
  wheel). Everything else is still: the runaway's following camera, the cold open's pull-back, the tree pull-back, the look-closer pushes,
  the dive into the chain and the pull-out are cuts.
- The race: the split screen stays whole while Uncle Lim rides (ring ring!, squeak, zoom. stay in), then his half for r703, then close on
  Basil's half for the slump. The THINK card: the card, then closer for the countdown (a cut). "ring ring!" in the ride (p3.js) moved off
  Basil's face. Name tags: none when the feet are below the frame (lib.js).
- **Result (render 28 Nov, 18:58-19:15 UTC):** 180,853,879 bytes, 13086 frames = 7:16.2, decode 0 errors; audio md5 (packets)
  732ed80971ee808d71dee27d6d643bcd = the live file's; -16.0 LUFS, -2.4 dBTP. **115 shots; moving shots: 2 (the listed MOVES)** (live v3: 83);
  camera_motion_check on the video: 1 flag, 0-9 s (the 0.12 s 3 % zoom-punch on the PAUSED freeze, a comic beat, not a pan);
  **hold_check: longest 9.0 s (0-9 s), 0 over 10 s**. staging_check all OK (26 sound-words: 0 cut, 0 on a face). face_cover_scan: v3's
  by-design runs (the snail hiding, the pick cards, the checklist). facing: no backwards movers. Every cut and a still every 2.5 s checked by eye.
  Review: scratchpad `p4ep01_v4_review/`.
- **Upload: NOT done** (the permission check refused it; the teacher pre-approved). To finish: `python3 explained_upload.py
  ../workspace/explained2/p4ep01v2/upload_v4.json` (replaces oVgwxdDzXqQ), re-point c4ZDCAD2vPM's, XkBQqzYyMdM's, 7OBnZam5Xzs's, 22u5mW_m9y8's
  and FOvUezOZJbo's NEW VERSION lines, chapters_p3.json, TheOneApp videos.js (P4 no. 1).
