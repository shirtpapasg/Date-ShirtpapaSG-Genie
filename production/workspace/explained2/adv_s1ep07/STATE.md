# TheOneApp, ADVENTURE S1 EP7 "Whiteout on Kinabalu" (script v3): THE 2D BUILD. STATE

Built line for line from the approved script (vault `Plans/videos/Adventure/s1_ep07_kinabalu_script.md`) on the EP6 2D code
(`../adv_s1ep06/`, untouched). Rules: vault `Reference/Adventure-Rules.md`. **A preview: not uploaded, scheduled, merged or deployed.**
144 spoken lines, word for word, in order, same speakers (`check_script.py`: 0 mismatches). Story body 13:35 (814.7 s); 18 s slate first.

The four matched voice recipes were approved by the teacher (23 Dec, "Voices are good").

## The outputs (session scratchpad `adv_ep07/`; not committed)
`adventure_s1ep07_2d_full.mp4` (slate + body), `adventure_s1ep07_2d_body.mp4`, `adventure_s1ep07_2d_full_preview720.mp4`,
`adventure_s1ep07_2d_body.srt` (body times; add 18 s for the full file), `adventure_s1ep07_2d_chapters.txt` (full-file times).

## Stand-ins
- Every person is a code figure (`e7art.js`): Guide Joanis, Ayu, Siti, Mr Lee, the climbers, the rangers, the Gadget Seller (poncho,
  wide hat, face never drawn). Every set, prop and animal is code art (`e7sets.js` -> `bg7/`, `e7props.js`). Pip, Momo and Basil are the
  teacher's paintings; GLITCH is the code stand-in. The intro is a slate ("INTRO v5 GOES HERE"): `./make_full.sh intro_v5.mp4`.
- Guest voices. In `recipes_ep07.py`: Guide Joanis (a woman), Ayu, Mr Lee and the Gadget Seller are matched to the teacher's clips,
  approved by the teacher (23 Dec). Siti and the climber are the builder's stand-ins, unheard. Change an entry there and only
  that speaker's lines are recorded again. **Nobody has listened to this build at all** (words are machine-aligned).

## Files
`script.py`, `check_script.py`, `make_voice.py`, `recipes_ep07.py`, `build_tl.py`, `e7art.js` (people), `e7props.js` (props, paws, animals, weather),
`e7sets.js` + `bake7.js`, `e7art2.js` (shot helpers), `e7s1.js` (cold open, climb, flashback, title), `e7s2.js` (Act 1, ride 1),
`e7s3.js` (Act 2, ride 2, Act 3), `e7s4.js` (climax, close, forest, gate, sting), `e7fin.js` (shot list and end card), `page.html`,
`sound_cues.js`, `song.js`, `nudge_bubbles.py` (hand nudges after each bubble layout), `run_render.sh`, `finish.sh`, `make_full.sh`,
`make_slate.js`, the check tools, `qa/` (check outputs). Engine files copied unchanged from EP6.

## Rebuild
(`/dev/shm` is lost on a container restart: re-run from the start; the voices come out with slightly different timing.)

`mkdir -p /dev/shm/adv_s1ep07/{voice,out}` -> `python3 ../adv_s1ep02/make_walk_cycles.py /dev/shm/advwalk` -> `python3
../kit/synth_sfx.py /dev/shm/advsfx` -> `/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node
bake7.js` -> `node dump_cues.js` -> `python3 cue_check.py` -> `SFX_DIR=/dev/shm/advsfx node song.js 1` -> `python3 counter_check.py` ->
`node ../kit/bubble_layout.js . 1` -> `python3 nudge_bubbles.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3
../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> (from explained2/) `node qa/face_cover_scan.js adv_s1ep07 1 0-806`
-> `node cutcheck.js <dir>; python3 cutcheck.py <dir>` -> `node textbox_check.js` -> `./run_render.sh` -> `./make_full.sh`.
Node commands need `NODE_PATH=$(npm root -g)`.

## Checks and what they still flag
- cue_check PASS. counter_check: GLITCH's three wrong ideas answered within 5 s; c16 (the Gadget Seller) is answered later (z13).
- shot_rules: no cut inside a line, no cropping, longest shot 10.0 s, 2 camera moves. Flags: c14, c18, z16, z17 (the speaker is not
  "in shot": GLITCH's hatch close-up and the faceless villain, as scripted); ride 2 opens on its move.
- face_cover_scan: GLITCH under his own "COST: AYU" readout (about 507-508 s, as scripted); single samples: a card over Basil at 396 s, Basil over Pip and "POP!" at
  437 s, "PHWEEE!" over a climber at 671 s.
- cutcheck: 7 cuts under the 35 % threshold (body times about 209, 213, 233, 327, 343, 386, 421 s): same grey rock either side.
- textbox_check PASS.

## Open faults
- Some close-up inserts still show only paws and forearms reaching in from the frame edge (tapered and bent now, but long in places,
  e.g. the red-marker shot at about 5:13).
- The piggyback shot (about 11:09) is drawn with her arms in front of Basil; her arms cross the sides of his face.
- Single-sample overlaps in face_cover_scan (about 396, 437, 671 s).
- Three engine files copied from EP6 had a model name in a header comment; only that word was removed. `lib.js` (this folder's copy) now
  swaps a speech bubble's sentences without the old one fading over the new one.

## Not checked
- Script's "checks before building": the fifty-stroke spoon magnet was NOT tested in real life; Laban Rata being south of the summit
  plateau was NOT checked on a map; the legend and animal facts were not re-checked by this build.
- No listening pass; no independent QA; motion was judged from stills (one per shot plus spot times), not by watching the video.

## 23 Dec rebuild (teacher's art review): what changed
- **People rig rebuilt** (`e7art.js` `pp`, `evac`, side view `side:1`, `HANDW`): hips on every pose, sleeves joined to the torso (no shoulder rings), hands sized to the forearm that wrap what they hold. Anyone who travels is drawn side-on facing the way they go (`fileW`, `bearers`, `wk` for the buddies' approved walk).
- **Banned and deleted**: `reachLimb`, `pawArm`, `pawsOn`, `clampArm`, `gloveArm` (tube arms from far off, loose paws laid over a painting). Use `pawIn` / `handIn` / `gripIn` / `pawAt` / `handAt` / `gripAt` (a SHORT forearm in from the nearest frame edge, body not in frame, head-only portrait `budHead`), `g3H` (GLITCH's own two arms) or a person's own rig arm. A painted buddy never gets drawn paws on top of its painted paws (Adventure-Rules section 7).
- **Dragon mural** (`e7sets.js` `buildDragon`), **the Earth** (`e7earth.js`, generated by `make_earth.js` from Natural Earth coastlines; `earthP` in `e7props.js`), **cap + needle are one rigid thing** (`capRaft`, `raft`, `mugTop`).
- **Storm countdown bar**: one switch, `STORM_CLOCK` in `e7art2.js`: `"always"` | `"onchange"` (about 4 s each time the number drops) | `"off"`. Now `"onchange"`.
- **Voices**: all synthesised from the recipes (no outside recordings). Ayu speed .92 with per-line `emo` in `script.py`; the Gadget Seller's recipe (with its own `eq`, applied in `make_voice.py` before levelling) in `recipes_ep07.py`. `voice_ext/<line id>.wav` still replaces a synthesised line if a recording is ever dropped in (folder empty now).
- Script: 144 lines (a06b, b01b, b02b, x03b, x04b, x04c, x04d added; b12/b13 reworded). Body 823.8 s.
- Still tools: `figtest.js` (one drawing), `ss.js` (stills at page-expression times), `ssheet.py` (tile them), `repshot.py` (swap a shot's code), `msheet.txt` (the model sheet).
- Known left-overs: shot_rules (iv) "speaker not in the shot" for the paws-only inserts (by design: the head portrait is the speaker); face-cover 3 short runs (132 s bubble over the small guide, 513 s COST: AYU on GLITCH's screen as scripted, 550 s Momo beside Basil); cutcheck 11 soft cuts on the grey summit rock.
- **Insert limbs (the short-forearm rule)**: `limbcheck.js` lists every paw / hand / gripper insert whose visible forearm (wrist to frame edge) is longer than `LIMBF` (1.4) paw-widths; it must print 0. A shot that would break it is filmed closer automatically (`framed` / `frameSolve` in `e7props.js`, once per shot, labels and portraits kept unzoomed). Add it to the checks before every render. `regen_stills.sh` rebuilds the checks, contact sheets and after-stills.
- **Gadget Seller's voice**: five real recordings in `voice_ext/` (c16, c17, c18, z16, z17 .wav, git-ignored; copies outside the repo). His synthesis recipe is unused while they are there.
- **Seated figures (the rig rule)**: a figure sitting and facing us has a wide pelvis on the ground, both thighs coming forward out of it to raised knees, and the legs drawn OVER the body (`person()` in `e7art.js`, `pose: "sit"`; `hang: 1` for someone carried on a seat). `limbcheck.js` also prints a SEAT CHECK line (every seated figure: pelvis, two thighs, legs over the body); it must report 0.
- **Re-rendering only some shots**: `render.js` keeps finished chunks (300 frames each) in `$RENDER_OUT/chunks_p1`; stop the run before the join, delete the chunks that cover the changed shots, and `./run_render.sh` renders only the missing ones.
- **Chapters**: `python3 make_chapters.py [intro seconds]` writes `out/chapters.txt` in full-file times from the timeline.

## The v2 people (23 Dec 2026): upright, about 4.15 heads tall (IN EVERY SHOT since the re-staging, see the last section)
The teacher: "Use this character body proportion", then two crops as THE references (a man standing with a cup; a man kneeling, reaching
down). Take the build only, never the look. `person2()` / `cast2()` in e7art2.js draw every human from one build in head-diameters:
round head straight on the body (no neck); the body ONE soft trapezoid (the jacket: 1.5 tall, 0.6 wide at the shoulders to 0.84 at the hem,
side view; 0.68 to 0.9 front), UPRIGHT (stand leans -3 degrees, walk +2) and bending only where the pose does (kneel tilts 40 degrees as one
shape, the head stays nearly upright); under the hem a trouser-coloured seat (the hips, part "pelvis") that both legs grow from with no
outline between: standing, the hem covers it; seated, kneeling and carried it shows. Legs 0.33 wide, one soft curve when straight, no knee
mark; hem to sole 1.7; shoes 0.57 x 0.45. One sleeve per arm in the jacket's own flat colour, outline open at the shoulder (no ring), the
elbow bends when the hand is near (the arm keeps its length), small mitten with a thumb (`handN / handF: "point" | "pinch"`, `aimN / aimF`).
ONE thin line everywhere (B2OL 3.6; b2thin() thins the heads' ink to match). Do NOT go back to a bean, a belly, or a default hunch.
HEAD: the teacher asked for the head 15% smaller ("then it will look just nice"): B2HEAD = .85. The build unit (B2H px, "heads" in older
notes and in the scan) is the OLD head diameter and stays fixed; no other size moved. Crown to sole is now 4.0 units = 4.7 heads.
SIDE VIEW APPROVED by the teacher (23 Dec): do not change its proportions or look. Front view was rejected once ("missing shoulder
joints": the arms were lines inside one slab). Front-on now: the body is the torso between the arms (0.68 to 0.8 wide); each sleeve leaves
the body's top line, rounds the shoulder as one curve (no disc) and hangs OUTSIDE the torso; the inner sleeve line stops short of the armpit.
Teacher's markup: shoulder pivots at the body's top outer corners, arms straight down OUTSIDE the body, an elbow pivot halfway down each
arm (two equal bones, rounded corner; pivots are never drawn: `joints: 1` shows dots on the model sheet only, the scan flags it in a shot).
`q: 1` on stand / walk = a three-quarter view (near shoulder outside the body, far arm mostly hidden; the head stays in profile). The scan's
SHOULDER rule checks the front sleeves; sheet = model_sheet_v2_front.png (msheet2f.txt).
Identities come from PPL and head6 / headSide as before. Poses: stand, standF, walk (ph, slope), sit, chair, sitF (legs out towards us,
soles showing), kneel, carried; lying = stand with `rot: -90, lying: 1, on: "stretcher"`. The bandage (`strap`) turns with the shin.
- AN ARM NEVER STRETCHES: shoulder to mitten centre is capped at B2ARM = 1.06 heads (sleeve + mitten = 1.2). A farther target is clamped and
  warned about in the console: move or lean the body. Carriers, helpers and rope hands must be staged within reach.
- A figure not standing on the ground names what holds it up (`on: "seat" | "hands" | "stretcher"`). A thing that moves in a shot is declared
  with `b2obj(name, x, y, r)` so the scan can ask for a hand on it. Siti's grey skin is the summit cold tint only (`grey: 1`).
- `B2K(h)` is the scale of a figure h px tall, `B2W(X, Y, h, p, flip)` turns a screen point into the figure's own coordinates.
- `./mk_v2.sh [outdir]` draws the model sheet (msheet2.txt) and the four test stagings (v2tests/*.txt), runs the scans on them, then the
  self-test.
- b2scan.js measures from the record of what the rig DREW (every part goes through put(): kind, geometry, layer), not from flags:
  ARM, LIMBS, PELVIS, SEAT, SUPPORT, HOLD, FACING, SLIDE (rules in the file's header). `node b2scan.js exprs <files>` / `shots` / `selftest`.
  `selftest` draws v2tests/bad/<RULE>_*.txt, one deliberately broken figure each (via `_test` faults or bad staging), and every one must
  fail its rule. `shots` finds nothing until shots call cast2. Still to write for step 3: needle-turns-with-its-float, the painted
  buddies' paws, and the open-shoulder / thumb rules are by construction only (not measured).
- The fix list for the re-staging is the independent review: secondbrain Plans/videos/Adventure/s1_ep07_art_review.md (sections A to H).
(Superseded: the shots are re-staged, see the next section.)

## Re-staging with the v2 people (23 Dec 2026): STILLS GATE, NOT RENDERED
Every drawn human in all 191 shots is now `person2`. **No render has been made of this state**: the pre-render stills gate (House-Rules)
is waiting for a pass. Do not run `run_render.sh` before the gate sheets are passed. Body 814.7 s, 144 lines.
- **Helpers** (e7art2.js unless said): `P2(t, who | climber number, X, Y, h, o)` draws one v2 person (o: pose, lean, tilt, flip, mood,
  shut, `wN / wF` hand targets in screen px, `uN / uF` in build units, `handN / handF`, `heldN / heldF` + `HELD()`, `strap`, `pack`, `on`,
  `noArmN` then the same call with `onlyArm` to draw the near arm over someone in between). `U2(h)` = one build unit in px for a figure h
  tall; `AT2(X, Y, h, [ux, uy])` = a screen point from build units. Old calls (`pp / pw / evac`) go through the adapter `v2opts`.
  `handsOn()` redraws the mittens over a held thing. `OBS(svg)` marks a subject as an obstacle for the bubble layout (bubbles keep off it).
  `CP(C, [x, y])` (e7s4.js) maps a set point to the screen for `C = cam6(cx, cy, z)`. `bearers()` (e7s4.js): two stretcher bearers facing
  the way they walk, both fists on the poles; `ledgeCast()`: the fixed ledge group. `battInset()` (e7s3.js): the round "up on the rock"
  inset that keeps the batteries in the picture while the nail is down the crack.
- **Traps**: kneel `lean` is ADDED to the pose's own 40 degrees (use a negative lean for an upright helper). `framed()` (e7props.js)
  re-frames insert shots automatically, so a prop near the frame edge can fall out of frame: look at a still. An arm target beyond 1.06
  units is clamped and warned about: move the body. Painted buddies get no drawn limbs on a painted body: paws-only inserts + `budHead`.
  Grave Basil is `keepPose` on his worried painting (he does not lip-sync there). The buddies' walk cycles only exist smiling.
- **Cast**: climbers 1 to 4 are the roped party everywhere; 5 and 6 (green) are the stretcher bearers; Siti wears Mr Lee's blue jacket
  from 61 on; Ayu's ankle is bare until the kit comes out (a01), bandaged after.
- **Science rules in the pictures**: two touching batteries and two wires are in frame whenever the electromagnet works (inset in the
  crack); the karabiner falls as the wire leaves the battery; the spoon compass hangs level; a needle on water always has its float.
- **Gate tools**: `node gate.js <dir> [i0 i1]` writes one mid-shot still and the widest arm/walk frame per shot; `python3 gate_sheet.py
  <dir>` tiles them 12 a sheet with shot number, time and scene (`mid_NN.jpg`, `wide_NN.jpg`). `COLS=n node shf.js <outdir>
  <shot>@f1,f2 ...` = chosen fractions of chosen shots on one sheet. `python3 repshot.py <patch>` swaps a shot's code.
- **New scan** `node rulescan.js`: PAW-COUNT (more than two limbs of one owner), PAW-BODY (a drawn paw with the same buddy's painted body),
  PAW-LOOSE, NEEDLE (needle on water without its float); note-OWNER lists paw inserts with no portrait of the owner (not a failure).
  Run it with `node b2scan.js shots`, `node limbcheck.js`, and (from explained2/) `node qa/facing_scan.js adv_s1ep07 1`.
- **Checklist**: `REVIEW_CHECKLIST.md` (every numbered item of the independent art review: done / partly / not done / disagreed).
- Scan results at the gate: see the hand-over report; known flags are the paws-only "speaker not in shot" lines, the party entering
  frame in 167, clipped portrait boxes (74, 152), soft cuts on grey rock, GLITCH under his own readout (scripted).
- **Round 2 of the gate** (coordinator's list): 163 is a support stance (pose `limp` in B2POSE: far leg stands, strapped near foot held up);
  165 Ayu points; 79 the approved kneel at a small crack; 162 wider, a puller at the lip, climbers in the `chair` pose with feet on the wall;
  `ropeFile` members may carry `armOver: [ux, uy]` (near arm round the one ahead, drawn last; the far fist keeps the rope);
  nudge_bubbles.py keeps every bubble page at least 96 px from the top edge.
