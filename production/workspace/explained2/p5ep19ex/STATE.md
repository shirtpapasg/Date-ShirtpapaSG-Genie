# P5 EP19 "The Circulatory System: Heart, Blood Vessels, Blood | What Is Your Heart Pumping? | P5 EP19": the NEW TheOneApp, Explained episode for P5 EP19. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep19_explained_script.md` (v6) on the template `../p5ep18ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (1 Dec): "all the primary 5 videos will be put scheduled. One day upload 1 video from episode 3
onwards". Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never
speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground) and the 30 Nov app slot rule.
**Status: see "Result" at the end.**
There is NO old P5 video on this topic (no old no. 19): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app gets a
new `no: 19` entry (no `was`) right after no. 18 on the 'Respiratory System' shelf.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"blood"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep19ex` entry only).
The places and props: new code art in `p5e19art.js` (every name ends in 519), loaded after `p5e18art.js`: the school field before PE with a
bench (`BG.field519`, `FIELD519`), Basil's water bottle and sandwich (`bottle519`, `sandwich519`; held in his sitting painting:
`heldBottle519`, `heldSandwich519`), the heart as an ORGAN (`heart519`: maroon, rounded, two short blood vessels at the top, it beats; never a
love-heart symbol, never chambers or valves), the circulatory system in a neutral body outline (`body519`: the heart, the red blood vessels to
the head, the fingers and the toes, the faint lungs, flow chevrons), a drop of blood with word riders (`drop519`, `riders519`, `tag519`), one
blood vessel cut away (`vesselCut519`), the blood's loop (`loop519`), the ride sets (`rideTube519`, `rideLung519`, `rideHeart519`,
`rideMuscle519`), the card pictures (`cardPic519`) and Pip's easel (`easelP519`, three statements, line 1 wrong). No logos anywhere. P5 words
only: "blood vessels", never the secondary-school names of the three kinds; no chambers; no gas drawn as visible (the gases are words on chips,
arrows and word riders on the drop, never dots).

## THE COLD OPEN AND THE PAYOFF
- **Basil's action:** frame 0: the school field before PE; Basil (his sitting painting, noreact) big on the bench taking a huge deep breath
  (white breath lines rush in, HUFF!), his water bottle and sandwich pushed far along the bench; WHAT IS YOUR / HEART PUMPING? in frame 0.
  Basil: "Deep breaths only. Blood carries only oxygen, so no water needed. Obviously."; Pip: "Basil, what are you doing?"; Momo: "Ooh! I breathe
  in air, so my blood carries air!"; Pip: "Um... what about your lunch?"; Heart (17.0 s): "Hello, I'm Heart! Hmm... what is your heart pumping?
  Let's investigate!". (BLOOD pops on Basil's first line: the script's choice, the first time the key word is said.)
- **The payoff:** a short WIDE on the field (4:05: Basil on the bench drinks his water, GLUG!, Pip and Momo cheering), then the MEDIUM: Basil
  close with his sandwich: "So THAT's how! Oxygen, digested food and water, all carried by the blood!".
- **The spot the mistake is a different misconception** (cold open: blood carries only oxygen, or carries air; Pip's notes: the lungs pump
  blood). Basil (the cold-open buddy) picks his wrong idea (card 3, only oxygen); Momo 2 (air); Pip 1 (right). Score YOU +1 and Pip +1 for card 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring and the arms-crossed ring the beds go to x0.1, the
  ticks and the bell stay at full level, the music returns after the bell. Measured (`qa/ring_music.txt`): ring 1 (39.58-45.58 s) music bus
  -43.3 dB (would be -23.3 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (201.39-206.39 s) music bus -43.6 dB (would be
  -23.6 dB: x0.10), ticks + bell -21.4 dB.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("The human circulatory system is made up of heart, blood vessels and blood.") **Pip** (1:34): he asked about the heart in the
    beat before ("Um... is it about the size of my fist?");
  - card 2 ("Blood flows from the lungs to the heart.") **Basil** (2:01): he found the red river from the lungs ("Red walls. A red river.
    Obviously.");
  - card 3 ("Blood is then pumped by the heart to the rest of the body through the blood vessels.") **Momo** (2:14): she saw the blood
    pumped out to the body ("Ooh! We are at a leg muscle!");
  - card 4 ("From these body parts, the blood then flows back to the heart.") **Pip** (2:36): he got the way back ("Um... round and round!
    Time to go!"). Pip reads cards 1 and 4, never back to back (Basil and Momo between).
- **MY NOTES with three statements**, one wrong, on **line 1** (EP17 line 3, EP18 line 2): 1 "The lungs pump blood around the body." (the
  mistake: "lungs pump" struck in red, the green rewrite "The heart pumps blood around the body."; Heart: "The heart pumps blood! In the lungs,
  oxygen enters the blood."), 2 "The heart, blood vessels and blood make up the circulatory system." (correct), 3 "Blood flows from the lungs to
  the heart." (correct). Pip reads all three (his notes) and is shy through the ring and the fix (keepPose only while silent; his talking
  painting on "Um... oops. Heart, not lungs."). Momo reads the cream MARK SENTENCE strip.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Basil holding the bottle or the sandwich stays in his
  sitting (talking) painting with noreact; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on the video.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`, as EP18; checked on the stills).

## Other build decisions
- The ZOOM IN! (move 1, from the body outline onto the chest): the body outline (the heart, the blood vessels, the blood lit; CIRCULATORY SYSTEM
  and BLOOD VESSELS pop), the trio by the big outline on the stage ("Let's look closer. ZOOM IN!"), the zoom through onto the chest, the maroon
  heart red-traced (THUMP-THUMP!; HEART, IN THE CHEST, A STRONG MUSCLE; PUMPS pops), Pip's close-up with the heart in a round panel (FIST-SIZED?),
  the blood vessels branching to the fingers and the toes (TUBES, TO EVERY PART), one blood vessel cut away (BLOOD, FLOWS INSIDE). Each insert on
  its own ground.
- The ride (Flow Rush, tint blood, move 2): SHRINK! onto a drop of blood (SPLOOSH!), Basil "Red walls. A red river. Obviously.", at the lungs
  (OXYGEN IN, CARBON DIOXIDE OUT as arrows and word riders), into the heart (THUMP-THUMP!, LUNGS -> HEART), out to the body (WHOOSH!, HEART ->
  BODY), at a leg muscle (OXYGEN, DIGESTED FOOD and WATER hop off, CARBON DIOXIDE hops on), back darker (WHEEE!, BODY -> HEART -> LUNGS), Pip
  "Um... round and round! Time to go!", POP! back to the stage.
- The side by side: two blood vessels cut away (FROM THE LUNGS bright red | FROM THE BODY darker red), two round panels (MORE OXYGEN | MORE
  CARBON DIOXIDE), the two drops (BOTH GASES, DIFFERENT AMOUNTS, BOTH RED!), Basil's close-up "Same blood. A different load. Noted.".
- The answer: card 1 THE ANSWER; a drop at a muscle (OXYGEN, DIGESTED FOOD and WATER go in; CARBON DIOXIDE CARRIED AWAY); AIR, a mix of gases,
  only OXYGEN rides the drop (ONE GAS FROM THE AIR, NOT THE AIR ITSELF); YOU +1, Pip +1; Momo's close-up "Ooh. Oxygen, not air. Got it.".
- The shelf is EXACTLY the new P5 spelling list 19 (BLOOD, HEART, DIGESTED FOOD, CIRCULATORY SYSTEM, BLOOD VESSELS, PUMPS) in the order first
  said; pops never over a face and never in the shelf corner; the read-along reads the same order (= the pop order) in three shots (each under 10 s).
- No line over 8 s (longest 6.42 s, a101).
- The upload description: the script's draft with the sentence naming the three kinds of blood vessels removed (banned words); the standards
  cited are NGSS MS-LS1-3 (body systems interacting) and 4-LS1-1 (internal structures that support survival); no banned word in the description
  or the tags. Chapters re-timed from the built timeline (each scene start, rounded up to the second).
- Global names: `SY` and `BW` clash with `ep9art.js` (loaded on the same page), so this episode's are `SY19` and `BW19`.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep19ex 1 0-289.914`
(from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are
links into /dev/shm/p5ep19ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links.

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`probe.js` under the render lock; cleared from RAM after the review), viewed in rounds, plus a page-error
smoke pass every 0.25 s. Found and fixed before the render: the big question text over the logo and the score (fitted and moved); the body
outline under the shelf (moved left, smaller); Pip's fist panel under the shelf (moved); the lung chips on the logo and the score (moved down);
the side by side's right column under the shelf (columns moved left); the green rewrite clipped on the easel (the clip widened); Basil and Pip
overlapping in the spot MEDIUM (re-spaced); the riders at the muscle hopping before the shot and over the label (re-timed, the label moved);
Pip and Momo overlapping in the cold-open and payoff WIDEs (re-spaced); a stray straight red trace on the blood-vessel cut-away (a capsule trace).
RENDER_REVIEW

## THE PRE-UPLOAD CHECKLIST
CHECKLIST

## Result
RESULT
