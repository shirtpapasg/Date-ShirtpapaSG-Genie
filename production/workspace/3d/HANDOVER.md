# Handover note: TheOneApp 3D (Blender)

Written 6 Dec 2026 at the end of a very long session, for the session that takes over. Read this first, then
`ADVENTURE_RULES.md`, `buddies/faced/README.md` and the vault note `Apps/theoneapp-3d.md`.

The person is a Singapore primary-science teacher (YouTube channel and app "TheOneApp"). This window is only for the
**3D animation in Blender**. Two other sessions own the 2D "Explained" and "Adventure" work: do not touch their files
(reading the Adventure branch is allowed).

---

## 1. Standing rules (the teacher's own, still in force)

**How to talk to the teacher**
- Short, plain messages. A bare "ok" answers only the main question asked.
- Say which model is being used at the start of each task ("Using Sonnet", "Using Fable 5.2").
- **Use the simplest model that does the job.** The teacher was unhappy that small questions were answered on Fable.
  Routine steps and how-to answers are Sonnet work. Say so before starting a step that needs a stronger model.
- **Measure, do not judge by eye.** Every position, size and surface check is to be measured and the numbers reported.
- Report faults plainly, including your own mistakes.
- End every reply with:
  (cancelled 9 Dec 2026: the teacher said the review links are not useful in this chat. Do NOT end replies with them.)

**Characters**
- Heart (host) is **voice only** in 3D. Buddies: Pip (grey chinchilla), Momo (orange cat), Basil (green lizard). GLITCH is the robot.
- The buddies wear NO items. Characters appear only as the teacher's own paintings; never invent or redraw a character
  without the teacher's explicit OK. A 3D model of a buddy is a redraw: propose it, show stills, get the OK first.
- No character (monster, Dr Hoax, and so on) is drawn or modelled before the teacher approves its design.

**Content**
- Correct science at the pupils' level, in the Singapore primary syllabus wording, and in the same words the
  "TheOneApp Explained" series teaches (`production/workspace/P5/plan/definitions_p5.md`, `P6/plan/definitions_p6.md`).
- High-contrast text, correctly spelled; nothing frozen; 1920x1080 at 60 fps (3D picture at 30 fps in a 60 fps file);
  loudness about -16 LUFS, true peak <= -1 dBTP. Do not re-normalise or cut the published soundtrack.

**Money and safety**
- Higgsfield credits: spend only after showing the cost and getting an explicit OK; submit each job once, never retry.
  Balance on 6 Dec 2026: **8.95 credits**. The teacher plans 1,000 a month (renews on the 4th), keeping 150 until the last 5 days.
- **Renting a graphics card always needs its own explicit OK**, every time. One rental was started by mistake and stopped in 2 s.
- Never ask for secrets in chat; never commit passwords, keys or tokens; the teacher's email is private.
- Never deploy theoneapp.sg; never upload, retitle, change visibility of, or delete any YouTube video without an explicit OK.

**Repository**
- Genie repo: commit and push on branch `claude/theoneapp-3d` only, folder `production/workspace/3d/`, draft PR #5.
  No force-push; never run git gc/repack; never commit mp4, wav, m4a, or any file over 50 MB.
- Vault (`/home/user/secondbrain`): `git pull --rebase origin main`, then `git push origin HEAD:main`. Keep the project
  note `Apps/theoneapp-3d.md` and one journal line a day in `Progress/Journal/YYYY-MM-DD.md`.
- Keep 3 GB free on /; render scratch lives outside the repo in `/home/user/render_scratch/` (it is lost when the
  container is replaced: everything worth keeping is already in the repo).
- Background shell jobs are stopped at 2 hours: run long renders in parts (frames already made are skipped).

---

## 2. Where things stand

### A. Stories (finished for now)
- The teacher rejected the old human and robot villains. Every villain is now a **monster-type creature in a natural
  setting**, caused by Dr Shortcut (P5) or Dr Hoax (P6). The monster is helped, never beaten. Pip, Momo and Basil solve it
  with that episode's science. The buddies **win clearly** and **defeat the mastermind directly, in public**, without
  injuring him. He blames the buddies and never reflects (he turns good only at the end of P6).
- **Crisis Map v2 is APPROVED** (6 Dec 2026): `buddies/TheOneApp_Crisis_Map_v2_monsters.pdf`
  (built by `buddies/crisis_map_v2_gen.py` from `buddies/EPISODES_P5_MONSTERS.md` and `EPISODES_P6_MONSTERS.md`;
  short list in `buddies/VILLAINS_AS_MONSTERS.md`).
- Teacher's rulings: spores stay out of P5 EP7; tides (P6 EP18) and graphite (P5 EP23) may be mentioned but a rescue
  must not depend on them; chase scenes in P5 EP4, 10, 11, 16.
- **Still to be written:** P5 EP27 and EP28, P6 EP21, P6 EP25 to EP30. The teacher has not said whether to draft them
  or wait for an outline. Ask.
- The older cast files (`CAST_MASTER_PLAN.md`, `P5_P6_cast_credits.md`, `START_PHRASES.md`, `cast_queue.json`) describe the
  OLD villains and are marked superseded. The start phrases ("Start phrase 1" ...) still stand as the way the teacher
  approves a batch, but the cast and the credit figures must be redone for the monsters.
- Dr Shortcut's design sheet is approved (`buddies/DrShortcut/`). Hunyuan3D v3 is available on Higgsfield; its price
  has not been checked.

### B. EP2 cold open in 3D (rendered, to be re-rendered)
- All 15 shots were rendered and joined to the published soundtrack: 67 s, -16.0 LUFS, -3.7 dBTP, no frozen stretch.
  Script `ep2/cold_open.py` (modes `frames`, `compose`, `saveblend`). The two sync points (1.625 s, 63.665 s) were not measured.
- The teacher would not commit because of the faces (lines round the mouth, ugly eyes). **It must be re-rendered once
  all three buddies have their new faces.** The cold open still uses the OLD models in `buddies/final/`.
- Set and prop faults the teacher asked to be fixed "after the cold open": Set 7 crack edges; Set 8 snout, bite edge,
  soil layers; Set 9 caustics, dullness, tag board, root hair; black patches on pavers in the garden set; texture
  SET_VoidDeck; fat notebook swap; water drops drawn badly; GLITCH still carries the "stand-in" label.
- Rendering is slow here (about 13 s a picture at 4 samples; the cold open took about 8 hours).

### C. The buddies' faces (the current work)

**The method the teacher approved, worked out on Momo:**
1. **Blank-face model.** The model carries no eyes, eyebrows or mouth.
2. **Clear the stored shading.** Higgsfield models carry custom normals that keep the old eyes and mouth visible in the
   light however much the surface is smoothed. This was the hidden cause of many failed attempts. Always clear it.
3. **Paint the skin by measurement** from the teacher's reference sheet and blue guide drawings, in clean distinct
   colours with sharp edges (the teacher rejected blended, "smeared" paint).
4. **Stick the face on as flat pictures** (eyes from the eye sheet; eyebrows and mouths drawn by script), laid on the
   skin through a second set of skin coordinates named `FaceUV`. Nothing is modelled. Any eyes + any eyebrows + any mouth.
5. All placement is in **face units**: D = distance between the eye centres, u across from the nose line, v down from the eye line.
6. The teacher marks corrections with **blue circles and lines on a screenshot**; measure them and apply exactly.

| Buddy | Blank model | Face | State |
|---|---|---|---|
| **Momo** | `buddies/blank/Momo_blank_remade.blend` | `buddies/faced/Momo_faced.blend` | Skin, eyes approved. Mouths and eyebrows called "amazing". Done unless the teacher says otherwise |
| **Pip** | `buddies/blank/Pip_blank_remade.blend` (the teacher's own reworked file) | `buddies/faced/Pip_faced.blend` | Eyes on the teacher's circles; closed and happy eyes kept; eyebrows 50% thinner and as long as the eye. Awaiting a final "ok" |
| **Basil** | `buddies/blank/Basil_blank_arms.blend` | none | Arms cut free into `Arm.L` / `Arm.R` with shoulder and elbow joints; centre point on his mirror line. **The teacher is smoothing the body and eye areas and will send the file back** |

Every agreed measurement and the exact rebuild commands are in **`buddies/faced/README.md`**. Do not move anything the
teacher approved there.

**Scripts (all in `production/workspace/3d/`, run as `python3 -I script.py ...`):**
- `buddy_blank.py` first blanking of a painted model · `buddy_blank_finish.py` clear stored shading and write the face frame (nose found by its pink colour)
- `buddy_find_eyes.py`, `buddy_flatten_eyes.py`, `buddy_smooth_spots.py` surface work · `buddy_blank_check.py` measures bumps and renders a grey surface view
- `buddy_face_paint.py` Momo's skin paint from the reference measurements · `buddy_nose_paint.py` a clean rounded-triangle nose
- `buddy_face_stick.py` builds the eye, eyebrow and mouth stickers and renders the sets (settings by environment variables)
- `buddy_centre_symmetry.py` puts a model's centre point on its measured mirror plane, so the X mirror in Sculpt Mode works
- `free_arms.py`, `buddy_split_arms.py`, `fit_arms.py` separate two-joint arms · `buddy_closeups.py` close-up renders

---

## 3. What to do next, in order

1. **Wait for the teacher's Basil file.** When it arrives: copy it to its own folder, open with `use_scripts=False`,
   measure it (`buddy_blank_check.py` style), clear the stored shading and write the face frame with
   `buddy_blank_finish.py` (it expects a `Body` object; Basil's is now named `Body`; the old eye places are in
   `buddies/blank/Basil_blank_face.json`). Check the arms and the jaw still work after the teacher's sculpting.
2. **Basil's face.** Ask for his reference sheet and blue marks. His skin was only partly blanked (teal eye patches and
   outlines remain; his mouth line is a real jaw with the shape key `JawOpen`, so mouth stickers may not suit him: ask).
   Eye sheet: `buddies/ref_eyes/basil_eye_sheet_bigger.jpg` (pupils 15% bigger, as the teacher asked for Momo and Basil).
3. **Get the final "ok" on Pip**, then copy the three faced models into use.
4. **A face switch for scenes.** `buddy_face.set_eyes()` drives the OLD eye panels. A new `set_face(name, eyes, mouth, brows)`
   is needed that composes the three sticker atlases (`buddies/faced/*_stickers.png`) into the image `<Name>Face`.
   The compose code is inside `buddy_face_stick.py` (`set_face`).
5. **Re-render the EP2 cold open** with the new faces, then measure the two sync points, loudness and frozen frames.
6. **Fix the set and prop faults** listed above.
7. Then EP2 scene by scene, then EP3.
8. **Monster designs:** only when the teacher asks. Each design needs two pictures: with the face (for approval) and
   blank-faced (for the 3D model). The teacher says ChatGPT gives better 3D models than the Higgsfield ones: if a model
   arrives from there (.glb, .fbx, .obj, .blend), measure it against ours and say honestly which is better.

---

## 4. Things that went wrong, so they are not repeated

- **Old eye positions are not reliable.** The split of the old eye panel put Momo's eyes 4 to 6 cm out, and Pip's
  centre 7 to 13 mm off his nose. Always build the face frame from the nose and the head, measured on the model.
- **"Most forward point" is not the nose**: whisker tips stick out further. Find the nose by its pink colour.
- **Script smoothing of a face can make it worse** (Pip twice). The teacher's hand sculpting was better. Prefer handing
  the file over, with the centre point fixed and the stored shading cleared.
- **Skin coordinates can lie outside 0..1 and in tiny pieces**; rasterise with a margin of a texel or two.
- **Symmetrize and Set Origin scrambled a model that has shape keys** (Basil exploded into spikes). Tell the teacher to
  use only the X mirror button, with Dyntopo and Remesh off.
- **Basil as one piece**: raising an arm 60 degrees or more crumpled the skin. That is why his arms were separated.
- A picture sent while a job is running may arrive on screen only, not as a file. Say so if a measurement had to be read off it.
- The teacher sculpts on a laptop without a number pad and is new to Blender: give short, exact steps.
- This session cost a great deal of usage. Keep replies short, do not re-render whole sets for a small change, and
  render only the tiles that changed.

---

## 5. Suggested first message for the new session

> Read `production/workspace/3d/HANDOVER.md` on branch `claude/theoneapp-3d` and the vault note `Apps/theoneapp-3d.md`.
> Then tell me in five lines where we are and what you need from me. Use Sonnet unless a step needs more.

## Update 10 Dec 2026: game-ready buddies approved for use

The teacher's goal is now "usable characters in a 3D RPG game", the same models serving game and videos. Higgsfield remade
each buddy as a T-pose model with a skeleton; faces, tails, jaw and paint were done here. On 10 Dec 2026 the teacher said
"can start using the pet buddies already". **Start from `buddies/game/ready/README.md`** (current files) and
`buddies/game/README.md` (every measurement, command and lesson). Rules learned that still bind: measure, never judge by
eye, and say so when a value had to be read off a picture; a 3D model request needs front and back views with every
feature visible in both, and no T-pose side view; tidy every .blend with `buddies/game/game_tidy_for_teacher.py` and
render it once before sending; ask a plain "Shall I spend N credits to ...?" before any Higgsfield spend.

## Standing rule from the teacher (10 Dec 2026): drawings of every side before a 3D model

Teacher: "remember all characters need to have 3 credits spent on a drawing on all sides, front back and side views".
- Every new character gets FRONT, BACK and SIDE drawings (from the teacher's own paintings) before its 3D model is made,
  and the teacher sees them first. Budget she named: 3 credits. Price seen so far: 1.5 credits per picture, so three
  separate pictures are 4.5; say so and ask before the third.
- Side view lesson still holds (Pip's trunk): never give the model maker a T-pose side view with an arm seen end-on.
  Draw the side view with the arms left out (or down at the sides), and use it for the profile: nose, belly, hair, tail.
- Uncle Lim: front and back made (3 credits) and the model was submitted from those two BEFORE this rule was stated;
  his side view is not made yet.

## Finale drafts written (10 Dec 2026)

The teacher said "yes" to drafting the nine unwritten episodes. Drafts are appended at the END of
`buddies/EPISODES_P5_MONSTERS.md` (P5 EP27, EP28) and `buddies/EPISODES_P6_MONSTERS.md` (P6 EP21, EP25 to EP30), each
under a heading "DRAFT for the teacher's review". NOT accepted yet. Their science lines are not from the Explained
plan (none exists for them here) and need her check. The crisis map PDF still says "still to be written": change it
only when she accepts the drafts.

## Standing rule from the teacher (10 Dec 2026): massive stakes

Teacher on the finale drafts: "similar to the previous crisis map, the 'outcome' and 'consequences' are not massive
enough that threatens the people's live hood or might result in death. This will make the show a bit 'lame'".
Rule: in every episode the outcome threatens people's lives or their livelihood, against a clock, and the breakdown
has an "If the buddies fail" line. Applied to the nine drafts (draft 2). The 49 accepted episodes have NOT had this
pass yet: asked whether she wants it.

Added the same day: "then the ending must come back and impact Dr Hoax and Dr Shortcut". Rule: the disaster the
mastermind causes must rebound on him personally (his own life or livelihood is caught in it, the buddies' fix is what
saves him, and he pays in public). Each breakdown has a "How it comes back on ..." line. Applied to the nine drafts
(draft 3). The 49 accepted episodes have had neither pass.

Stakes pass on the 49 accepted episodes (10 Dec 2026, teacher: "yes"): PROPOSALS only, in
`buddies/STAKES_PASS_P5.json` (26) and `buddies/STAKES_PASS_P6.json` (23): for each episode a new "problem", "fail"
(If the buddies fail), "back" (How it comes back on him) and "ending_add". Review PDF built by
`buddies/stakes_pass_pdf.py OUT.html` then printed to PDF. Written by two helper agents, every line read and a few
softened by this session. The accepted episode files are NOT changed: merge the lines in, and rebuild the crisis map
with all 58 episodes, only after the teacher accepts them. Some proposals add new facts (sponsors, storms, deadlines)
and a few are livelihood-only (P5 EP18, EP24): she has been told.

## Crisis Map version 3, all 58 episodes (10 Dec 2026)

Teacher: "accepted, rebuild the crisis map with all 58 episodes. However, we will need the other characters involved
in the story. Ensure the dialogues of every character serves it's purpose, no unnecessary speeches", then "also come
up with the script for each character so we know which are the characters that need to be designed for each episode,
be it animals or humans".
- Stakes lines merged into the 49 episodes; the nine finale episodes marked ACCEPTED. Both episode files now hold, for
  every episode, also "Other characters" (2 to 4 people, each with a purpose and one line) and "Key lines" (Heart,
  Basil wrong idea, Momo, Pip, Basil change of mind, the mastermind; MIRROR, Dr Shortcut and Heart extra in P6 EP25 to
  EP30). Source data: `buddies/CAST_P5.json`, `buddies/CAST_P6.json` (written by two helper agents, sampled and
  checked by this session; the cast and key lines are NOT yet accepted by the teacher).
- `buddies/TheOneApp_Crisis_Map_v3_all_58_episodes.pdf` (17 pages, A3 landscape) built by
  `buddies/crisis_map_v3_gen.py OUT.html`, printed to PDF. Version 2 PDF and generator removed.
- `buddies/TheOneApp_Characters_to_design.pdf`: per episode the monster and the people. 186 speaking people in all,
  all human: far too many to design one by one; a small company of reusable townspeople was recommended to her.
- Dialogue rule: every line does one job (stakes or deadline, wrong idea, clue question, concept, change of mind,
  instruction that moves the plan, or the defeat). Uncle Lim placed in P5 EP8, EP20, EP27 and P6 EP3, EP5, EP12, EP17.
- Full word-for-word scripts are NOT written. Proposed: one sample script (P5 EP1) for her to fix the format first.
- GLITCH in 3D started: front view v1 made (1.5 credits) but it came out in the painting's three-quarter pose with one
  arm raised, not a straight front view: not usable. See `glitch/`. Asked before any redo.

## State on 11 Dec 2026 (GLITCH live, otters built here)

- **GLITCH is approved and live.** Method note: views -> model -> automatic skeleton (5 credits on the existing
  model) -> `glitch/glitch_rigid_weights.py` (rigid parts, wheels cut free, bridge faces removed) ->
  `glitch_round_wheels.py` -> `glitch_face.py` -> `glitch_make_game_file.py`. Working file
  `glitch/Glitch_game_v8_actions.blend`; game file `buddies/game/ready/Glitch_game_ready.glb` with Idle, Roll, Wave,
  Point, Oops. He rolls, he does not walk (teacher: "He should roll."). Details in `glitch/README.md`.
- **Free route for simple and some lead animals.** The teacher chose "(free)" for the otters after a test:
  `otter/otter_pup_build.py` builds the pup from joined shapes with a 27-bone skeleton
  (`otter/OtterPup_v2_skeleton.blend`). Design approved ("ok, just keep and add skeleton"). Next: the mother,
  changing faces and blink, actions. Higgsfield stays for characters that need painted fur, and always asks first.
- Adventure EP4 "The Kranji Flood Rescue": all speaking characters are ready; its script (v1) and the rain hoods
  still wait for the teacher's OK.

- **Free route for EP4 animals (11 Dec 2026).** Built here from shapes, faceless, with a skeleton: otter pup and
  mother (approved, with EP4 actions), grey heron (approved, storm flight and close-up wing set), fruit bat
  (approved), monitor lizard (eye stickers only). Teacher's rule for the animals still to build: "Just put the eyes
  will do" (eye stickers only, no mouth or eyebrow stickers). Folders `otter/`, `heron/`, `bat/`, `lizard/`.
- **Monster idea (trial, not yet accepted):** `buddies/MONSTER_FORMAT_TRIAL_3_EPISODES.md` and PDF: the cool monster
  is a light projection made by Dr Shortcut ("fear sells"); the real animal stays the victim; one Primary 4 light
  clue and one season clue per episode; reveal in the P5 finale; he helps honestly in P6. Teacher is checking it.

- **Character sizes approved by the teacher (11 Dec 2026, "great. This works").** Table in
  `buddies/game/ready/README.md`, line-up `buddies/game/ready/Sizes_lineup_v4.jpg`. Buddies and GLITCH 850 to 879 mm,
  otter mother 1,040, otter pup 498, hen 465, frog 331, fruit bat 719, heron 1,232, monitor lizard 1,751 long,
  fish / mudskipper / terrapin about 620 to 650 long, sea star 439 across, goat 1,266, Uncle Lim 1,700.
  Made with `buddies/game/game_resize.py` (one root empty per file; nothing applied). Use the SIZED files in scenes.
  Still to do: game GLBs at the new sizes; scale the distances in the walk, roll, otter-action and heron-flight
  scripts; hen and goat still wait for an explicit OK; insects, spider, snake, crocodile, farmers not built.

## STANDING RULE for Adventure stories (teacher, 11 Dec 2026)

"This is about TheOneApp Adventure. It should be an adventure. Nothing about the textbook classification anymore. The
concepts are used to solve a problem and save the day, not sorting." Before this she said: "why are we doing the
sorting episode again and again. It seems really boring", "episode 1 to 3 are already sorting plants", "why sort
animals again???". So no Adventure episode sorts, names groups, or asks "is it a fish / bird / insect". Science is a
tool that removes an obstacle. Textbook coverage belongs to TheOneApp Explained.
EP4 script v1 (the six shelter rooms) is therefore NOT to be built. Draft replacement outline:
`ep4_outline/EP4_monster_in_the_flood_DRAFT_v3.md` (+ PDF): she called two rescue outlines "way too boring" and chose direction A, a monster in the flood (the crocodile, who turns out to be a mother saving her young). Waiting for her verdict. The scripts and season plan belong to
the Adventure window; Season 1 EP1 to EP5 all share the sorting plot and need the same rethink there.
Status of the cast (all built, sized, moving, approved): see `animals/README.md`, `buddies/game/ready/README.md`,
`people/README.md`.

## EP4 "The Monster in the Flood": script DRAFT v1 written (11 Dec 2026)

`ep4_outline/EP4_monster_in_the_flood_SCRIPT_v1.md` and PDF: 111 rows, 9:19, awaiting the teacher's approval. Build no
scene before she approves it. Teacher asked "how will dr shortcut comes in?": the script brings him in as a hooded,
unnamed Salesman (lightning-bolt badge) whose QUICKDRAIN pipe floods the farms and nest; this is a PROPOSAL, and it
needs her OK (and a model of him) because the Adventure season plan has no Dr Shortcut in Season 1. Checked: estuarine
crocodile mothers carry hatchlings to water in the mouth, and flooded nests kill the eggs (Australian Museum,
Queensland government). Open science caveat told to her: Singapore nights are warm, so "cold and slow" is exaggerated.

## EP5 outline DRAFT v1 (11 Dec 2026)

`ep5_outline/EP5_ghost_of_camp_pulau_OUTLINE_DRAFT_v1.md` and PDF: "The Ghost of Camp Pulau" (fungi and bacteria, no sorting, the Salesman's fan spreads spores). A proposal awaiting the teacher; the Adventure plan files are untouched.

## EP4 script APPROVED, v2 (11 Dec 2026)

Teacher: "EP4 script is good. Can the salesman be the undercover for Dr Shortcut, trying to find out more about the pet buddies". `ep4_outline/EP4_monster_in_the_flood_SCRIPT_v3.md` (v3 adds Basil's lab-coat joke, teacher: "let it be a joke where basil asked how can he fit that labcoat under that salesman shirt?") adds his camera, notebook and the closing reveal from behind. Scenes may now be built from v3. The Salesman still needs drawings and a model (credits: ask first).

## STANDING RULE (teacher, 11 Dec 2026): every model sent to Higgsfield is BARE

Teacher: "whenever models are sent to higgsfield, it must be bear so it can be reused multiple times in various
costumes and designs". And: "just make sure Dr Shortcut can be wearing multiple costumes and appears in many episodes,
making it worthwhile". So: a Higgsfield model is always a base body (plain clothes, hair, no coat, hat, glasses,
badge or other accessories). Costumes and accessories are built and fitted here, free. The hooded Salesman model
(job f39a3883, 35 credits) was sent before this rule, on my misreading of "this is fine"; see `salesman/README.md`.

## EP4 OVERNIGHT BUILD (teacher, 12 Dec 2026, 00:15 SGT)

Teacher: "salesman approved, build the EP4 props", then "do not need to ask for approval for this episode anymore. go
ahead and built, then render. I want to see it ready in the morning 8am". So for EP4 only: no approval stops. I told
her plainly what 8 a.m. can be: a FIRST CUT of the whole script (about 5 or 6 pictures a second, 960x540 enlarged,
captions for lines, no voices, no talking mouths), not the finished 1920x1080 at 60. No graphics card rented (that
rule needs its own OK). Props: `ep4_props/ep4_props.py OUTDIR` → eleven `.blend` files and `props_sheet.jpg`.

## STANDING RULE (teacher, 12 Dec 2026): no slow push-in

"you are making the same mistakes where the shots are slowly panning into the characters. I warned you about this."
Shots hold still. Never add a slow creep, push-in or zoom on the characters. A camera may move only to follow action.
Her fuller rule, later the same day: "The scene shots can pan to the whichever directions if there is a need to, be it a fast
panning, or chasing scene where the camera direction is following a running characters etc. But do not make unnecessary slow
closing in shots as it makes the scene very lousy. I want a few shots where the scenes are taken from the angle of the
'mistaken' characters, for this case, the crocodile". So: pans and follow shots are fine when the action needs them; no slow
closing-in; every episode gets a few point-of-view shots from the mistaken character (EP4: shots 22, 50, 53, the crocodile).

## STANDING RULE (teacher, 12 Dec 2026): NO enlargement of any model without her permission

"strictly no enlargement in ALL models without my permission.. Add this into the md file"
Cause: to make Pip's arms reach round the otter pup I enlarged his arms 1.8 times, and he looked muscular.
Rule: never scale up, lengthen, thicken or stretch any model or any part of a model (body, limb, head, prop) beyond its
approved size, for any reason, in any shot, unless the teacher has said yes to that exact change. If a pose cannot be
reached at the approved sizes, pose it as far as the real limbs go and tell her; do not resize to make it work.
Shrinking is not covered by her words, but ask before any resize that she has not seen.

PERMISSION (teacher, 12 Dec 2026): "yes, lengthen Pip's arms for the pup shots only". Pip's arms are 1.8 times longer, same thickness, ONLY in the EP4 shots where he carries the otter pup (shots 100 to 104 and any other shot using `pupP`). This is not a general permission.

## STANDING RULES (teacher, 12 Dec 2026): focus, close-ups, few characters per shot

"try to reduce on these shots where many characters are shown. The most, include 2 to 3 characters in a scene. Use close up
during speech to draw audience closer to these characters". "there must be 'focus' in a scene. What's the focus? usually is
the one speaking".
- Every shot has ONE focus, usually the speaker. A spoken line is played on a close-up of the speaker, not on a wide or crowd shot.
- At most two to three characters in a shot. Wide shots with everyone are only for a brief establishing moment or action.

## STANDING RULE (teacher, 14 Dec 2026): save tokens in this chat
"i realised the token consumption is crazy. optimised the usage for this chat."
- Replies short: result, faults, next step. No long recaps or lists of everything done.
- Look at pictures only when needed: one small contact sheet (about 1200 px wide), not several large ones. No viewing every test frame.
- Command output trimmed (grep, tail, cut); never print whole files or long logs.
- Test the fewest shots that prove a fix; no repeat tests of things already shown to work.
- No unrequested extras (PDFs, zips, extra copies) unless asked.

## STANDING RULE (teacher, 17 Dec 2026): longer micro-journeys, self-discovered science
"before you continue new episodes, I have some feedbacks about the micro-journey pet buddies are undergoing. I realised they are way too short. Also, ALL scientific concepts are to be self-realised instead of told directly by hearts. It must have 2-3 ways of conversations between the buddies or heart herself. Include the socratic way of learning by the buddies instead. If episodes requires to be 1-2 minutes longer, it is ok, as long as it serve it's purpose"
- The shrunk-down micro-journey must be a real stretch of the story, not a quick insert.
- Heart never states a science fact outright. The buddies reach each concept themselves: notice, ask, guess, test, conclude.
- Each concept is a 2-3 way exchange (buddies with each other, or with Heart asking questions). Heart and the buddies question in the Socratic way ("What do you notice?", "Why might that be?", "How could we check?").
- Episodes may run 1-2 minutes longer if every extra line serves the story or the learning.
- Applies to NEW episodes only (EP5 onwards). EP4 stays as scripted (teacher, 17 Dec 2026: "New episodes only").
- Teacher, same day: "improve on the quality of the animation and design process of the microscopic landscape. Wow me with good visuals, sound effects moving forward."
  The shrunk-down (microscopic) world is a showpiece from now on: designed as its own detailed set (giant leaf veins, water droplets that magnify and refract, pollen, moss forests, soil grains, light shafts, depth of field), richer motion (wind, drifting particles, bobbing droplets), and its own sound design (amplified drips, buzzing wings, crackling leaves, a distinct "tiny world" music cue). Test it in a short clip before using it in an episode.

## QUALITY BAR (teacher, 17 Dec 2026): "this is the acceptable quality"
The teacher's own Higgsfield render of EP4 Part 1 (hf_20261213_134201, 45 s, 1920x1080, 24 fps, with sound, about -19 LUFS), made from
`ep4_film/higgsfield_prompts/` Part 1. Sheet: `ep4_film/higgsfield_prompts/Part01_teacher_reference_sheet.jpg`. Cinematic lighting, film-like
characters, real lightning and reflections. The Blender cut is NOT acceptable; episodes are made on Higgsfield from now on, written with the
new writing process (story plan, Socratic discovery map, micro-journey design, script in clips with prompts, cost check, test first).

## PRONUNCIATION (teacher, 17 Dec 2026)
- Basil is said "bay-zo". In every text-to-speech script write it as "Bay-zo".

## STANDING RULE (teacher, 17 Dec 2026): name the models
- Start every reply with the Claude model serving it (e.g. "Using Opus 5.5.").
- When a task uses a Higgsfield model, also name it at the start (e.g. "Music: ElevenLabs Music v2.5; voices: Eleven v4"), with its credit cost.
