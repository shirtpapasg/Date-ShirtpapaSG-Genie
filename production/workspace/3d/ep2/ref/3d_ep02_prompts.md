---
title: Adventure S1 EP2 in 3D, prompts for the 3D window
updated: 2026-12-05
---

# S1 EP2 "The Nature Trail Mix-Up" in 3D: prompts for the 3D window

These prompts are written for the "TheOneApp 3D" window, which builds in Blender in the cloud.

- **The rules:** [[Adventure-Rules]].
- **The sets:** [[Plans/videos/Adventure/3d_settings_prompts_s1|3d_settings_prompts_s1]].
- **The published 2D version is the reference:** https://youtu.be/H5DjK4orW34 (13:00).
- **Where the shot list and timings are:** Genie branch `claude/theoneapp-adventure`, folder `production/workspace/explained2/adv_s1ep02/`.
  - `STATE.md`: the shot table, 184 shots with start times.
  - `tl_p1.json`: line times.
  - `cues_p1.json`: every sound cue, with times and the music mood ranges.

## Prompt A: textures on the sets

```text
EP2 textures. Give every surface in SET_Garden (and SET_VoidDeck, SET_LogInside, SET_SoilTunnel, SET_SoilMicro) a proper material. No flat plain colours. Stay in the soft cartoon style: painted-looking, gentle detail, no grime, no photo-real dirt.

GROUND AND PATHS
- Paving on the trail: warm grey square pavers with thin grass lines between them, slight colour variation per paver (noise), soft bevelled edges.
- Grass: a bright, soft green (#8CCB6E family) with a gentle two-tone noise, and darker clumps near walls, trees and beds. Add short grass-blade particles only along edges and around pots (keep the stage floor clean for the actors).
- Soil beds: rich dark brown with small rounded crumbs, a few pebbles and dead-leaf bits.
- Pond: glossy, clear, light-blue water with soft ripples, a darker centre and a pale stone rim.

PLANTS
- Leaves: a two-tone green with a lighter central vein, slightly glossy on top, soft subsurface so the sun glows through them. Each species keeps its own green (hibiscus deep green, rain tree yellow-green, ferns fresh green, moss bright lime and velvety).
- Bark and log: warm brown, with soft vertical grooves (painted, not photo). The log's broken end is lighter and crumbly.
- Mushrooms: a tan-brown cap with soft speckles and a cream underside with gills. White threads are matte cream.
- Flowers: hibiscus red with a yellow centre; lotus soft pink; frangipani white with a yellow centre.

BUILDINGS AND OBJECTS
- HDB blocks: cream and pastel paint, with slight weathering only as soft colour shifts. Windows are dark glass with a light frame; ledges a lighter cream; a coloured top stripe.
- Void deck: terrazzo floor (cream with grey and rust flecks), pillars cream and pale blue, ceiling white.
- Wood (signposts, benches, shed, crates, planter beds): light honey wood with soft painted grain and rounded edges. The shed is in light green paint over wood, a little worn at the edges.
- Metal (lamp posts, tap, bins, the microscope): soft satin paint, never chrome-mirror.
- Signs and boards: plain light card or painted wood, blank (words are added later as text objects).

LIGHT CHECK
- After texturing, re-render CAM_WIDE, CAM_POND, CAM_LOG and CAM_SHED. Check that nothing looks plastic-flat or too shiny, and that the grass and leaves still read as soft and cartoon.
- Send me before/after pairs.
```

## Prompt B: fix the four cold open faults

```text
EP2 cold open: fix all four faults you found, then check the whole cold open again.

1. First, list the four faults back to me in one line each (shot number, time, what is wrong, the cause).

2. The black shot and the dark shape: the hibiscus bush between the camera and GLITCH.
   - Do NOT just hide it for those shots. A bush that vanishes between cuts is a continuity error that children notice.
   - Move that hibiscus out of the camera's line of sight to GLITCH for the WHOLE scene (to the side of the path, or behind the signpost), and keep it in the same new place in every shot.
   - Then check the STAGE rule: nothing taller than 0.3 m between any camera and the actors.

3. Fix the other faults the same way, at their cause, for the whole scene, not by hiding things per shot.

4. Then check every cold open shot (STATE.md shots 1-14, 0:00-1:03, and the title card, shot 15) against these rules:
   - every buddy and GLITCH fully visible, head to feet in wide and medium shots; nothing in front of a face;
   - no black or near-black frame (check the average brightness of every frame);
   - every character standing on the ground with a contact shadow, never floating or sunk into the floor;
   - the same props in the same places from shot to shot (continuity);
   - each shot's length and start time matching STATE.md, so the published soundtrack still fits;
   - the hook in the first 5 s: Basil in the flower pot with the PLANT · WATER DAILY sign (its orange ? from frame 0) and the watering can sprinkling him;
   - every wrong sign in the reveal (shot 10) carrying its orange ? from its first frame;
   - the counter-example (shot 12, Momo, 0:47) coming straight after GLITCH's RULE 1 line, with the "BUT WAIT!" pill and the inset of Basil running off with her biscuit; the NEW IDEA (shot 13, Pip) with the big orange ? landing on RULE 1.

5. Send me a frame sheet of the cold open (one frame per shot, labelled with the shot number and time) and a list: fault, fix, checked.
```

## Prompt C: music and sound effects from the published episode

```text
EP2 sound: use the published episode's soundtrack, so the 3D version sounds exactly like the 2D one (H5DjK4orW34).

WHERE IT IS
- Google Drive folder "TheOneApp Adventure 3D - EP2 sound" (id 1288th4ntOlFvHSvlDzUTQR_X5MHqZnBL), in the teacher's Drive. Read it with the Google Drive connector.
- It holds 3 pieces and a manifest. Join them with: cat adventure_s1ep02_soundtrack.m4a.part* > adventure_s1ep02_soundtrack.m4a
- Check the sha256 against adventure_s1ep02_soundtrack_manifest.txt.
- The file: AAC 48 kHz stereo, 13:00.2, mixed to -16 LUFS. It is the FULL mix: voices + music + ambience + sound effects.

HOW TO USE IT
- Keep every shot at the same start time and length as the 2D episode (STATE.md, 184 shots). Then the whole soundtrack fits with no editing: put it on the timeline at 0:00 and render.
- The timings are in Genie branch claude/theoneapp-adventure, folder production/workspace/explained2/adv_s1ep02/:
  - tl_p1.json: when each line is spoken and who says it. Use this for lip-sync: the speaking character's mouth moves only during their line.
  - cues_p1.json: every sound effect, with its time ("ev": t = seconds, k = sound name), plus the music mood ranges ("R": theme, lite, tense, party, wonder, calm, deck, park). Match the action to the cue, for example:
    - "whoosh" and "slam" at the reveal and title;
    - "boing" when the grasshopper hops;
    - "rollrumble" when the earthworm passes;
    - "trx_warp_shrink" and "trx_warp_pop" for the rides.
- Check sync at 5 points: Momo's first line (1.625 s), the title slam (63.665 s), the ride-1 shrink (320.451 s), the earthworm rumble (337.478 s) and the MISSION COMPLETE stamp (731.699 s).
- Loudness stays -16 LUFS; do not re-normalise or compress it again.
- Output 1920x1080 at 60 fps with this audio.

IF A SHOT MUST CHANGE LENGTH
- Do not cut the soundtrack yourself. Tell me which shots change and by how much.
- The 2D session will rebuild the music, sound effects and voices (they are made by code in song.js and the voice kits) and send separate stems: dialogue, music, ambience and effects.
```

## Prompt D: per-scene props for EP2

```text
EP2 props, scene by scene (from the EP2 script and the 184-shot list in STATE.md). Build each as a separate, named object. Keep the cartoon style, keep signs blank (words added later as text objects), and keep every STAGE clear. Tell me which ones already exist in your sets.

COLD OPEN (0:00-1:04), SET_Garden
- Basil's big terracotta flower pot (fits Basil sitting).
- A blank sign on a string for Basil's chest ("PLANT · WATER DAILY").
- A watering can with water drops.
- The NATURE TRAIL DAY banner (blank) on the start arch.
- 6 arrow signposts.
- Pip's fat nature notebook with drawings poking out, plus 10 loose drawing pages that can flutter.
- GLITCH's signs, one on each item in the reveal:
  - a grasshopper on a leaf (the grasshopper is its own object: green, cute, can hop);
  - the mushroom log;
  - a red-leaf plant (in a pot);
  - Basil;
  - 1-2 more.
- A biscuit (for the inset of Basil running off with Momo's biscuit).

ACT 1 (1:04-4:20)
- Basil's water bottle.
- The rain tree (hero).
- A two-column board on legs: SAME | DIFFERENT (blank).
- 4 big wooden crates with lids (later labelled PLANTS, ANIMALS, FUNGI, BACTERIA), able to slide.
- 12 picture cards to drop in the crates: hibiscus, rain tree, grass, cat, grasshopper, bird, mushroom, earthworm, moss and others.
- A pot cut-away of a hibiscus showing the roots.
- UNCLE LIM'S TABLE (B-plot): a stone table with 4 identical kopi cups and saucers; one cup has a small chip on its rim (hero detail, visible in a close-up only). Reading glasses for Uncle Lim.

ACT BREAK 1 AND ACT 2 (4:20-7:45)
- The mushroom log in full sun on the hot path (dry, drooping mushrooms), then in the shade under the rain tree (perky).
- A spray bottle (Momo sprinkles the log).
- A big leaf GLITCH holds like an umbrella.
- An earthworm peeking out of the soil (small, normal size).
- A dark cupboard (door opens), with a pale, thin bean seedling in a pot and the log with new small mushrooms.
- White paper with a mushroom cap and a ring of brown spore dust (the spore print).
- 2 photo frames side by side (the bean in the dark, the mushroom in the dark).
- Ride 1 uses SET_LogInside and SET_SoilTunnel.

ACT BREAK 2 AND ACT 3 (7:45-10:28)
- The TRAIL MAP board, with a BACTERIA box that can be torn off and taped back.
- A sign stuck in the soil bed: NOTHING LIVING HERE (blank).
- A garden scoop of brown soil.
- A magnifier, a ruler and a microscope (child-friendly, blue and white) on a small table.
- Ride 2 uses SET_SoilMicro.
- Uncle Lim again, at the cups.

CLIMAX AND THE END (10:28-13:00)
- A crowd of families at the trail start (simple background figures; Grandpa Chinchilla waves).
- Uncle Lim's mop bucket, upside down on the moss patch.
- THE MOSS PATCH: bright green velvety moss on a stone, with a pale yellow square where the bucket stood. Make the pale square a separate object.
- Pip's big checklist board.
- The last sign MOSS · PLANT (blank).
- A small map printer (it prints) and a stack of printed trail maps (blank, with 4 boxes).
- For the like-and-subscribe beat: 3 big round buttons (LIKE, a bell, SUBSCRIBE), blank, which can be pressed, plus confetti.
- For the blooper: a printer spitting out maps, each with Basil's face (use a flat card for the face).
- For the sting: GLITCH's little charging dock at dusk.

SCREEN GRAPHICS (NOT 3D)
These stay as 2D overlays, made by the 2D pipeline and composited on top: the pick board and cards, the score bar, the clock cards, the P3 LOG cards, the orange ? marks, the BUT WAIT! and NEW IDEA pills, the word cards and the MISSION COMPLETE stamp. Leave room for them; do not model them.

When done: a checklist of every prop (exists / built / missing) and one render per scene group with the props in place.
```
