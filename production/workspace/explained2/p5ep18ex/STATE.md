# P5 EP18 "Plants, Fish and Humans: Tiny Openings, Gills, Lungs | How Does a Fish Breathe Underwater? | P5 EP18": the NEW TheOneApp, Explained episode for P5 EP18. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep18_explained_script.md` (v6) on the template `../p5ep17ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (1 Dec): "all the primary 5 videos will be put scheduled. One day upload 1 video from episode 3
onwards". Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never
speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground) and the 30 Nov app slot rule.
**Status: see "Result" at the end.**
There is NO old P5 video on this topic (no old no. 18): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app gets a
new `no: 18` entry (no `was`) right after no. 17 on the 'Respiratory System' shelf.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"water"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep18ex` entry only).
The places and props: new code art in `p5e18art.js` (every name ends in 518), loaded after `p5e17art.js`: the home kitchen counter
(`kitchen518`), Momo's crowded goldfish bowl (`bowl518`), the bag of goldfish she holds in her sitting painting (`heldBag518`), the goldfish
(`goldfish518`, side view, the gill cover lifted in a cut-away over red, feathery gills), the tank with 2, 4 and 8 goldfish and a NO BUBBLER chip
(`tank518`), the beaker of warm water with the leaf dropped in (`beaker518`, the leaf only from the drop on), the leaf surface magnified with its
tiny openings (`leafSurf518`, `opening518`), the ride sets (`rideMouth518`, `rideSwap518`, `rideTank518`, `streaks518`), the falling oxygen line
(`graph518`), the card pictures (`cardPic518`), Basil's easel (`easelB518`, three statements, line 2 wrong), the big tank with a bubbler and
Momo's net for the payoff (`heldNet518`). No logos anywhere. P5 words only: "tiny openings", never the secondary-school word; no gas is ever
drawn as visible (the leaf's bubbles are air bubbles, never labelled OXYGEN; the gases are words on chips and arrows).

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the kitchen counter; Momo (her sitting painting, noreact) tips a bag of goldfish into her crowded bowl (no
  bubbler), HOW DOES A FISH BREATHE UNDERWATER? and SPLOOSH! in frame 0. Momo: "More friends for Goldie! Water is water, so there's plenty for
  everyone."; Basil: "Momo, what are you doing?"; Pip: "Um... more fish, more bubbles. That helps, right?"; Basil: "Hmm. That bowl is getting
  crowded."; Heart (16.7 s): "Hello, I'm Heart! Hmm... how does a fish breathe underwater? Let's investigate!". No key word is said in the cold open.
- **The payoff:** a short WIDE in the kitchen (3:55, 1.8 s: the bowl with 2 fish, the big tank with a bubbler, Momo with her net,
  BLUB-BLUB!), then the MEDIUM by the big tank: Momo "So THAT's how! A bigger tank, a bubbler and fewer fish each. Happy gills!".
- **The spot the mistake is a different misconception** (cold open: water is water, there is plenty of oxygen for every fish; Basil's notes:
  plants take in only carbon dioxide). Momo (the cold-open buddy) picks her wrong idea (card 2, stays the same); Pip 1 (increases); Basil 3
  (right). Score YOU +1 and Basil +1 for card 3.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring and the arms-crossed ring the beds go to x0.1, the
  ticks and the bell stay at full level, the music returns after the bell. Measured (`qa/ring_music.txt`): ring 1 (40.67-46.67 s) music bus
  -43.4 dB (would be -23.4 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (192.08-197.08 s) music bus -43.4 dB (would be
  -23.4 dB: x0.10), ticks + bell -21.4 dB.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("Plants, fish and humans take in oxygen and give out carbon dioxide differently.") **Pip** (2:28, straight after Heart's "All three
    take in oxygen and give out carbon dioxide."): Pip learnt it in the ride ("Um... the oxygen was hiding in the water!"), he who had picked
    "more fish, more bubbles";
  - card 2 ("Plants use tiny openings on their leaves, fish use gills, and humans use lungs.") **Basil** (2:47, after the water and air beat):
    Basil learnt it in the beat before ("Different parts. Same job. Noted.").
  (The script's draft had Momo read both; the 1 Dec reader rule, binding in the brief, gives each card to the buddy who learnt it.)
- **MY NOTES with three statements**, one wrong, on **line 2** (EP16 line 2, EP17 line 3): 1 "A fish takes in oxygen through its gills."
  (correct), 2 "Plants take in only carbon dioxide." (the mistake: "only carbon dioxide." struck in red, the green rewrite; Heart: "Plants take
  in oxygen and give out carbon dioxide too, through their tiny openings!"), 3 "We take in oxygen from the air through our lungs." (correct).
  Basil reads all three (his notes) and is shy through the ring and the fix (keepPose only while silent; his talking painting on "Hmm. Plants
  too. Noted."). Pip reads the cream MARK SENTENCE strip.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Momo holding the bag or the net stays in her sitting
  (talking) painting with noreact; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on the video.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`, as EP17; checked on the stills).

## Other build decisions
- The ZOOM IN! (move 1, from the beaker close into the leaf): the beaker WIDE in the kitchen (the leaf drops in, PLINK!, WARM WATER), the beaker
  close (TINY BUBBLES, WHERE FROM?), the zoom through onto the leaf surface (three tiny openings red-traced; GASES MOVE / IN AND OUT; TINY OPENINGS
  pops), one opening in a round panel (OXYGEN IN, CARBON DIOXIDE OUT, THROUGH A TINY OPENING; CARBON DIOXIDE pops), Momo's close-up "Ooh! Like tiny
  doors on a leaf?", the goldfish cut-away (A GOLDFISH, GILL COVER; GILLS pops). Each insert on its own ground (cream | navy | plum | mint).
- The ride (Flow Rush, tint water, move 2): SHRINK! into the goldfish's mouth in the tank, in through the mouth (GLUG!), over the red feathery
  gills (SWOOSH!; DISSOLVED OXYGEN pops; oxygen in, carbon dioxide out as arrows and words, never dots), Pip "Um... the oxygen was hiding in the
  water!", out under the gill cover (WHOOSH!), inside the tank (Momo waves), POP! back to the kitchen.
- The side by side: PLANT · FISH · HUMAN columns (LUNGS pops), the three parts in round panels, all three: oxygen in, carbon dioxide out; Basil's
  close-up "Different parts. Same job. Noted."; WATER | AIR (the arrow from the water into the fish's mouth; the air arrow to the nose; OXYGEN FROM
  THE AIR).
- The answer: card 3 THE ANSWER; the falling oxygen line beside the tank of 8 (MORE FISH TAKE IN MORE); YOU +1, Basil +1; Momo's close-up "Ooh.
  The water was sharing its oxygen."
- The shelf is EXACTLY the new P5 spelling list 18 (TINY OPENINGS, CARBON DIOXIDE, GILLS, DISSOLVED OXYGEN, LUNGS) in the order first said;
  pops never over a face and never in the shelf corner; the read-along reads the same order (= the pop order) in three shots (each under 10 s).
- No line over 8 s (longest 6.04 s, s102).
- The upload description: the script's draft with the sentence about the secondary-school name for the tiny openings removed; the only
  standard cited is NGSS 4-LS1-1; no banned word in the description or the tags. Chapters re-timed from the built timeline (each scene start,
  rounded up to the second).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep18ex 1 0-279.327`
(from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are
links into /dev/shm/p5ep18ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links.
