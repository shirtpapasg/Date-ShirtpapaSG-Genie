# The SHRINK / POP! transition kit (`transitions.js`, `transitions_sfx.js`)

Made 30 Nov 2026 after the teacher saw P4 EP13's plain cut back from the firefly ("I need a transition that is way more amazing and
impressive"). It replaces the old `zoomThrough` dive and the plain-cut POP! in every episode with a ride.
Preview: `transitions_preview/` (P4 EP13's real firefly ride re-rendered with each style; `./run_preview.sh`).

## The three styles (one per episode; keep the same style for both moments)

| style | SHRINK IN (camera move 2) | POP! BACK (no camera move) |
|---|---|---|
| `"warp"` A, Sparkle Warp (1.6 s / 1.5 s) | a squash, then each buddy zips into the target on a rainbow sparkle trail, shrinking to a speck; the camera dives through a swirling colour tunnel with speed lines; a colour shockwave opens on the ride | sparkles swirl into the riders; BURST: a colour shockwave rushes out with the big world inside it; the riders shoot out on trails, tiny to full size, land with a squash; confetti stars |
| `"ray"` B, Shrink Ray (1.7 s / 1.6 s) | a lens pops up on the target and fires a glowing beam (behind the buddies, never over a face); they shrink with a boing-boing wobble and are pulled down the beam; the camera pushes through the lens | a lens pops up round the riders, its light spins; it opens like an iris onto the big world; each rider boings out with a big squash-and-stretch bounce; confetti stars |
| `"bubble"` C, Bubble Pop (1.7 s / 1.6 s) | soap bubbles blow up round the buddies, shrink and float wobbling into the target; the camera dives into a big bubble there, which pops into the ride; each rider lands in a little bubble that pops | the little world shrinks into a wobbling soap bubble in the big world, stretches, POP! (droplets, a 0.35 s camera kick); the riders shoot out to full size and land with a squash |

Each has its own synthesized sound (`transitions_sfx.js`: whooshes, sparkle runs, pops, boings, thumps; the series' own synth, no files).

## How an episode uses it (one call per moment, with a style name)

1. `page.html`: `<script src="../transitions.js"></script>` after `../kit/stage.js` and before `s1.js` (it wraps `buddy()` so it can lift the
   painted buddies out of a picture).
2. `script.py`: leave the gap the transition needs between two lines (cuts only between lines):
   `("mark", "shrinkmove"), ("wait", 1.85)` after Heart's "Shrink down...!" line, and end the last ride line on its cue ("Time to fly
   home!", with no voiced "POP!": the transition IS the pop), then `("mark", "popmove"), ("wait", 1.75)`.
3. The shot list (`s2.js`): the two pictures are plain functions WITHOUT the HUD and without speech bubbles; their buddies drawn with
   `stageCast` in screen coordinates (as every staged shot does).
   ```js
   const TRS = "warp";   // this episode's style
   TRX.shot("shrink", TRS, MK("shrinkmove"), { src: hedgeSrc, dst: shotOnFF, at: hedgeFF(), scene: "ride" }),   // kind MOVE: camera move 2
   { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", ... render: (t) => shotOnFF(t) + say("r102", ...) + HUD(t) },
   ...
   TRX.shot("pop", TRS, MK("popmove"), { src: shotOnFF0, dst: sideWideBare, scene: "ride" }),   // kind INS, away: still framings
   // the next shot (the next scene's WIDE, buddies at full size) starts at MK("popmove") + TRX.dur(TRS, "pop")
   ```
   `o.at` = the screen point of the thing to ride in `src`; `o.from` (optional) = where the riders burst from (default: the middle of
   the riders in `src`). `o.word` changes SHRINK! / POP!. Both shots carry `away: 1`, so the key-word shelf slides aside for the ride
   and slides back in on the shot after the POP! (as before).
4. `sound_cues.js`: `{ const c = TRX.cue("shrink", TRS, MK("shrinkmove")); E(c.t, c.k); }` and the same with `"pop"` and `MK("popmove")`
   (in place of the old "shrink" / "bloop" / "boing" cues of those moments).
5. `song.js`, after the one-shot table `P` is filled:
   `Object.assign(P, require('../transitions_sfx')(I, { SR, game: () => game, verb, m }));`

## The rules it keeps
- Camera moves: only the SHRINK IN moves the camera (the dive = the episode's move 2). The POP! BACK keeps both pictures still (an iris
  or a burst reveals the next shot; only the riders, rings and confetti move; style C's 0.35 s kick is a shake, not a move).
  `qa/camera_motion_check.py` on the preview: one moving shot per style (the dive), none at the POP!.
- Faces: SHRINK! / POP! go to the spot furthest from every face (`TRX.wordSpot`); the ray's beams run behind the buddies; bubbles are
  clear film; only small, fast confetti and thin rings cross a face. Run `qa/face_cover_scan.js` as usual.
- The buddies stay their painted sprites (scaled, squashed, stretched, tilted; never redrawn); Pip's goggles ride inside his sprite group,
  so they stay whole. Basil keeps whatever plain painted pose the shot gives him.
- At most one soft white-yellow glow per transition (no strobing, never red). Everything keeps moving (no frozen frame).
