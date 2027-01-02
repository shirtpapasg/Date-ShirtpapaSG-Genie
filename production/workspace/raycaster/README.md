# Neon Mop-Up: a tiny raycasting arena engine

An original prototype: a neon training arena where you zap rogue cleaning robots with a light-beam.
No blood, no borrowed maps, sprites, sounds or names. Vanilla JavaScript, no npm packages in the game.

The whole engine plus the page (the "core bundle") is **7,782 bytes gzipped**, against a budget of 12 KB
(12,288) and a stretch goal of 8 KB (8,192). Maps, sprites and sounds are separate files fetched at run time.

## Run it

```
node tools/gen-assets.mjs     # writes assets/ (maps, sprite sheets, sound patches, manifest)
node tools/build.mjs          # writes dist/ (index.html with the engine inlined, plus a copy of assets/)
cd dist && python3 -m http.server 8000
```

Open http://localhost:8000. It must be served over HTTP, because the engine fetches its assets;
opening the file directly from disk will not work.

Other commands:

| Command | What it does |
|---|---|
| `node tools/size.mjs` | Prints raw / minified / gzipped bytes per file and for the core bundle. Exits with code 1 if the bundle is over 12 KB. |
| `node tools/cuts.mjs` | Rebuilds the bundle with one thing removed at a time and prints the measured saving. |
| `node qa/run.mjs` | Serves `dist/`, plays the game in headless Chromium, saves screenshots and `qa/results.json` (about 4 minutes). `node qa/run.mjs shots` is the 25 second version. |
| `node qa/bench.mjs "?bench=1&secs=10&q=1"` | Runs one bench configuration and prints the JSON. |

## Controls

| | Desktop | Phone |
|---|---|---|
| Move | W A S D (arrow up / down also walk) | left thumb: drag from where it lands |
| Look | mouse (click the view to capture it), or arrow left / right | right thumb: drag sideways |
| Zap | mouse button or Space | hold the right thumb down |
| Other | R restart, M mute, F frame graph, Esc releases the mouse and pauses | the small "F · ms" button toggles the frame graph |

You win by clearing four waves. Sweepers rush you and bump; sprayers keep their distance, glow for a moment
(the telegraph) and then fire a slow orb you can sidestep. Battery cells top the shield up.

URL switches: `?map=1` picks the map, `?q=0..5` pins the render resolution (0 is sharpest),
`?bench=1&secs=10` runs the benchmark, `?demo=1` lets an autopilot play a full game.

## Architecture

Everything is in `src/engine.js` (about 430 lines with comments), in this order:

```
                  assets/manifest.json
                          |
        +-----------------+------------------+
        |                 |                  |
   maps/*.json     sprites/*.png      audio/patches.json
        |                 |                  |
        v                 v                  v
   +---------+      +-----------+      +-----------+
   |  WORLD  |      |  ASSETS   |      |   AUDIO   |
   | grid,   |      | tiles[] = |      | WebAudio  |
   | player, |      | Uint32    |      | voices    |
   | robots  |      | texels    |      | + music   |
   +----+----+      +-----+-----+      +-----^-----+
        |                 |                  |
 INPUT  v                 v                  |
 keys, +-----------------------+   +---------+---------+
 mouse,|       CORE LOOP       |   |   SIM  tick()     |
 touch |  requestAnimationFrame+-->|   fixed 60 Hz:    |
 ----->|  accumulator: 0..6    |   |   move, beam, AI, |
       |  ticks per frame      |   |   waves, pickups  |
       |          |            |   +-------------------+
       |          v            |
       |  RENDERER render(a)   |   a = leftover fraction of a tick,
       |  floor/ceiling rows   |   used to interpolate positions
       |  wall columns (DDA)   |
       |  sprites (depth buf)  |   +-------------------+
       |  beam + view-model    +-->|  DEBUG            |
       |  putImageData         |   |  frame ring (240) |
       +-----------------------+   |  graph, bench,    |
                                   |  resolution scale |
                                   +-------------------+
```

- **Core loop.** One `requestAnimationFrame` callback. Time since the last frame goes into an accumulator;
  the simulation runs in fixed 1/60 s ticks (at most 6 per frame, so a stall cannot snowball). Rendering
  happens once per display frame and blends each position between the last two ticks, so motion is smooth
  on 60, 90, 120 and 144 Hz screens. Mouse look is applied immediately rather than per tick, which keeps
  aiming latency at its minimum.
- **Renderer.** A software framebuffer: a `Uint32Array` over an `ImageData`, drawn at low resolution and
  scaled up by CSS with `image-rendering: pixelated`.
  - Floor and ceiling: one world-space row per scan line in 16.16 fixed point. Fog is constant along a row,
    so the five colours a row can contain are shaded once and the inner loop is two masks and a compare.
  - Walls: one DDA ray per column. The 32 texels of that texture column are fog-shaded once into a small
    cache and the pixel loop only copies.
  - Sprites: sorted far to near, clipped per column against the wall depth buffer.
- **World / sim.** A byte grid. Movement is axis-by-axis so bodies slide along walls. Robots with a clear
  line to the player hold a preferred distance and circle; robots without one walk downhill on a
  breadth-first distance field that is rebuilt only when the player enters a new cell. The beam is a hitscan:
  the nearest robot within its radius of the aim ray and in front of the wall.
- **Resolution scaling.** Six pixel-count steps from 640x360 down to 192x108 (at 16:9; the buffer always
  takes the window's shape so pixels stay square). If smoothed sim + render time goes over 55% of the
  display's frame period the engine drops a step; under 20% it climbs one.

**Why Canvas 2D and not WebGL.** A raycaster draws vertical strips and horizontal rows, which a typed array
does well. WebGL would need shader source, buffer setup and a texture upload path in the bundle (my estimate
is 1.5 to 2.5 KB gzipped, not measured), and would give a second code path to test. The software renderer
averaged under 1 ms per frame here at 640x360 (worst frame 5.3 ms), so there was no speed problem to solve.

**Why synth patches and not WAV files.** All 12 sound effects plus the music voice are 418 bytes gzipped as
patch data, and the player for them is part of the 7.8 KB. The same effects as 8-bit 22 kHz WAV would be
roughly 60 KB (an estimate: about 3 seconds of audio in total; I did not build them). The cost: sounds are
simple beeps, sweeps and noise bursts, not recordings.

## Asset formats

Adding a map or a sprite sheet is an edit to `assets/` only. The engine knows one file name: `manifest.json`.
The source of truth is `tools/gen-assets.mjs`, which also validates every map (closed border, all floor
reachable, spawn points and camera tour not inside walls) so a broken map fails at build time.

**`assets/manifest.json`**

```
maps    [{ name, file }]              one menu button each
sheets  [{ file, size }]              PNG sheets cut into size x size tiles. Tiles are numbered across
                                      sheets in order: walls.png is 0..3, bots.png is 4..15. Add new
                                      sheets at the end so existing numbers stay valid. Size must be a
                                      power of two. Fully transparent pixels are see-through.
audio   "audio/patches.json"
kinds   [{ name, frames: [idleA, idleB, charging, pop], size, hp, speed, keep, range, charge, shot,
           dmg, score }]              keep = preferred distance in cells; shot = orb speed, 0 = bump
cell, orb, gun                        tile numbers for the battery, the enemy orb and the view-model
```

**`assets/maps/*.json`**

```
grid    array of strings. "." is floor, "1".."9" is a wall using tile walls[n-1]. Border must be solid.
walls   tile numbers for the wall digits
start   [x, y, angle]                 in cells, y grows downward, angle in radians
fog, fogK                             fog colour [r,g,b] and strength
floor   [[r,g,b],[r,g,b]]  line [r,g,b]  ceil [r,g,b]  cline [r,g,b]     floor checker, grid lines, ceiling
spawns  [[x,y]...]                    robot entry points (one is always at least 4 cells from the player)
cells   [[x,y]...]                    battery positions, refilled each wave
waves   [[[kind, count]...]...]       one list per wave
tour    [[x,y]...]                    the camera path used by ?bench=1 and ?demo=1
music   MIDI note numbers, 0 = rest
```

**`assets/audio/patches.json`**: `sfx` maps a name to a list of voices. A voice is
`{ w, f: [startHz, endHz], d, v, t }`: oscillator type (or `"noise"`, where `f` is a playback-rate sweep),
duration in seconds, peak gain, optional start offset. `music` gives the step length and the voice used for
the map's notes.

## Sizes (measured, `node tools/size.mjs`)

```
file                                   raw minified  gzipped
src/index.html                        2427     2388     1137
src/engine.js                        26296    12645     6675
CORE BUNDLE  dist/index.html         28723    15023     7782      budget 12288, stretch 8192
assets (6 files, not in the budget)            8972     6727
```

How it stays small: no libraries; the HUD, menus and crosshair are plain HTML and CSS rather than drawn
text; one `shade` function does all fog; one `cast` function serves the renderer, enemy line of sight and the
beam; one `voice` function plays every sound and the music. `tools/build.mjs` is a home-made minifier (no
minifier package is installed here): it strips comments and whitespace and renames every identifier that is
not a property. Properties are not renamed, which is why entity fields have short names in the source.

## Where to cut size first

Ranked by bytes saved. "Measured" rows come from `node tools/cuts.mjs` (gzipped core bundle with that one
thing removed; full bundle 7,782). "Estimated" rows were not built.

| # | Cut | Saves (gz bytes) | How known | What you lose |
|---|---|---|---|---|
| 1 | Frame graph + bench mode together | 871 | measured | All pacing tools. Ship them in a dev build only. |
| 2 | The `<style>` block | 682 | measured | Not a real option (page is unstyled); it shows CSS is 9% of the bundle. Dropping the glow shadows and button styling would get perhaps 150 to 200 of it (estimated). |
| 3 | Bench mode only | 385 | measured | `?bench=1`, `?demo=1`, the scripted camera. |
| 4 | Frame graph only | 307 | measured | The F overlay. |
| 5 | Touch controls | 241 | measured | Phones. |
| 6 | Help paragraph on the title screen | 177 | measured | On-screen instructions. |
| 7 | Music sequencer | 88 | measured | The background arpeggio (sound effects stay). |
| 8 | Resolution scaling | 84 | measured | Automatic quality steps (`?q=` still works). |
| 9 | Robot separation | 60 | measured | Robots can overlap into one sprite. |
| 10 | The `window.__s` test hook | about 45 | estimated | The QA script's view into the game. |
| 11 | Ceiling grid (flat ceiling colour) | about 40 | estimated | Some of the look. |
| – | All of 1, 3 to 5, 7 to 9 at once | 1,359 (leaves 6,423) | measured | This is the floor without rewriting the engine. |
| – | Turning identifier renaming off | costs 612 | measured | Nothing; this is what the renamer buys. |

Not counted above because it is not in the bundle: `walls.png` is 3,764 bytes, mostly from the random grain
added to each wall texture. Removing the grain would shrink it a lot (estimated, not tried).

## Verifying frame pacing

**What was measured here.** This container has no GPU and no screen. The numbers below are from headless
Chromium 158 with software rendering, at a 960x540 window, device scale factor 1. They show that the engine's
own work is small; they do not show how it feels on your hardware.

`?bench=1&secs=10` (scripted camera, no input, 10 seconds after a half-second warm-up):

| Map | Resolution | Avg FPS | 1% low | Worst frame | Frames over 16.7 / 33 ms | Sim + render avg / p99 / worst |
|---|---|---|---|---|---|---|
| Charging Bay | automatic 640x360 | 60 | 59.52 | 16.8 ms | 0 / 0 | 0.86 / 2.9 / 5.3 ms |
| Supply Loop | automatic 640x360 | 60 | 59.52 | 16.8 ms | 0 / 0 | 0.87 / 1.6 / 4.9 ms |
| Charging Bay | fixed q0 640x360 | 60 | 59.52 | 16.8 ms | 0 / 0 | 0.86 / 2.8 / 5 ms |
| Supply Loop | fixed q0 640x360 | 60 | 59.52 | 16.8 ms | 0 / 0 | 0.9 / 1.6 / 4.1 ms |
| Charging Bay | fixed q1 480x270 | 60 | 59.52 | 16.8 ms | 0 / 0 | 0.55 / 2.2 / 3.1 ms |
| Supply Loop | fixed q1 480x270 | 60 | 59.52 | 16.8 ms | 0 / 0 | 0.56 / 1.3 / 2.5 ms |
| Charging Bay | fixed q3 320x180 | 60 | 59.52 | 16.8 ms | 0 / 0 | 0.28 / 0.7 / 1 ms |
| Supply Loop | fixed q3 320x180 | 60 | 59.52 | 16.8 ms | 0 / 0 | 0.33 / 1 / 2 ms |

The raw JSON for every run is in `qa/results.json`. Numbers move a little from run to run. "1% low 59.52" is one 16.8 ms frame: browser timers round to 0.1 ms, so
60 Hz frames read as 16.6, 16.7 or 16.8.

Two honest caveats from the test run:

- Headless Chromium's frame clock ticks at 60 Hz with nothing to wait for, so "60 FPS, zero late frames"
  mostly says the engine never took longer than one frame. The useful number is sim + render time per frame.
- While pointer lock is held, this headless browser delivered only 12 to 48 frames in 2 seconds
  (three runs; about 120 expected). With the
  lock stubbed out the same game ran at a steady 60. I believe this is an artefact of headless pointer lock,
  but I could not check mouse-look pacing on a real screen. Please check it yourself (below).

**How you verify on your own laptop or phone.**

1. In-game graph. Press F (or tap "F · ms"). Bars are the last 240 frame times; the two lines are 16.7 ms
   and 33.3 ms. Green is on time, yellow missed one 60 Hz refresh, red missed two. The text shows average
   FPS, 1% low (the average of the slowest 1% of frames, as FPS), the worst frame, the counts over 16.7 and
   33 ms, the render resolution and the engine's own time per frame. The "over" counts allow 1 ms of timer
   jitter (they trip at 17.7 and 34.3 ms). On a 120 Hz screen every bar should sit near 8.3 ms.
2. Bench mode. Open `http://localhost:8000/?bench=1&secs=20`. When it finishes the result is on screen and
   in `window.__bench` (type that in the DevTools console). Add `&map=1` for the other map and `&q=0` to
   `&q=5` to pin the resolution; without `q` the automatic scaling runs and `scaleChanges` tells you how
   often it stepped. Compare `avgFps` with your screen's refresh rate, and look at `over16_7`, `over33`
   and `cpuP99Ms`.
3. Chrome DevTools, Performance panel. Record 10 seconds of play. In the Frames track look for dropped
   (red) or partially presented frames; in the Main track each frame's task should be a thin sliver
   (`frame` with `render` inside). Use the CPU throttle (4x or 6x slowdown) to imitate a weak phone and
   watch the resolution step down in the graph text.
4. On a phone: same page over your Wi-Fi (`python3 -m http.server` then `http://<laptop-ip>:8000`), tap the
   "F · ms" button. For a full trace, use `chrome://inspect` remote debugging from the laptop.

## What the QA run checks

`node qa/run.mjs` (results in `qa/results.json`, log in `qa/run-log.txt`): title and both maps load;
W moves; arrows turn; robots spawn; F and the button toggle the graph; R restarts; real pointer lock pauses
when lost and Resume continues; emulated touch thumbs move, turn and stop; standing still loses; the demo
autopilot wins both maps; bench runs; no console errors, warnings, page errors or failed requests.

Screenshots (all at device scale factor 1): `qa/01-title.png`, `qa/02-play-charging-bay.png`,
`qa/03-play-supply-loop.png`, `qa/04-frame-graph.png`, `qa/05-phone-touch.png`, `qa/06-phone-portrait.png`,
`qa/07-lose.png`, `qa/08-win.png`, `qa/09-bench-result.png`. `qa/preview-*.png` are enlarged sprite sheets.

## Known limits

- Difficulty was softened once after the tests showed a player who stands still loses in 12 seconds (now
  16). Nobody has played it, so the balance is a guess.
- Never run on a real GPU, a real phone or by a human hand. Feel (mouse sensitivity, difficulty, touch
  thumb comfort) is tuned by reasoning and by the autopilot, not by play.
- Sound was never heard: the test browser has no audio output. The code path runs without errors only in
  the tests that click a button (audio starts on a user gesture).
- Portrait phones work but the view is narrow; landscape is better.
- The minifier is simple by design. Engine code must not use regex literals, template strings, destructuring
  or shorthand properties; the build throws on the first two.
- Only the full build is play-tested. Of the cut-down variants, "without music / touch / autoscale /
  separation" passed the quick smoke run once; "without graph" and "without bench" are only syntax-checked.
