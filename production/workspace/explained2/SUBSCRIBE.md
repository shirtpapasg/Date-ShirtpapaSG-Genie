# The like and subscribe end beat (`subscribe_end.js`)

Made 30 Nov 2026 for P4 EP17 Explained (the teacher: "yes, add the subscribe line", then "do some amazing animation for the like and
subscribe line too"). Every Explained episode from P4 EP17 on ends with it, right after "Now you know!".

## What it shows (one staged WIDE, about 4.5 s of animation, under Heart's line)
Heart, to the grown-ups: **"Grown-ups, if this helped, like and subscribe for the next adventure!"** (Heart's series voice recipe).
1. LIKE: a giant thumbs-up button bounces in above Pip; Pip hops and boops it (pointing pose); it squashes, turns blue (LIKED!), a sparkle ring.
2. The bell: a big gold bell drops in above Momo; Momo hops and taps it; it swings and rings, music notes float up.
3. SUBSCRIBE: a big red button pops in above Basil; Basil hops and pushes it; it squashes and turns grey SUBSCRIBED ✓, confetti stars.
Then the three cheer in a short burst and wave (never a held raised arm). Painted poses only; icons above the heads (no face covered);
one soft glow per beat (under 3 a second, never red); the burst behind turns, the buttons breathe, the bell's swing dies away.

## How an episode uses it (four lines)
1. `page.html`: `<script src="../subscribe_end.js"></script>` after `../kit/stage.js` (next to `../transitions.js`), before `s1.js`.
2. `script.py`, at the end of NYK, after the "Now you know!" unison:
   `("say", "h1306", H, "Grown-ups, if this helped, like and subscribe for the next adventure!", {"pre": 2.0, "post": .3, "kw": [["klike", "like"], ["ksub", "subscribe"]]}), ("wait", 2.6)]`
   (pre 2.0 keeps the NOW YOU KNOW! card on screen about 2 s; the beat's shot then runs about 7 s, under the 10 s rule).
3. The shot list (s3.js, after the NOW YOU KNOW! card):
   `const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };` (LIKE is booped on "like")
   `SUBX.shot(gapCut("u1305", "h1306"), { scene: "nyk", ...SUBT() }),`
4. `sound_cues.js`: `for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);` and keep a bed under the line to the end, e.g.
   `add("calm", A("h1306") - .6, TL.END);` (the sounds are the series' own one-shots: softpop, click, cheerhit, bellting, tagpop, confetti).

Options: `o.bg(t)` an episode background (default a turning teal burst), `o.xs` the three columns, `o.iconY`, `o.feetY`, `o.h`.
Checks as usual: `qa/shot_rules.py` (the shot is a WIDE with a new subject after the NOW YOU KNOW! card), `qa/face_cover_scan.js`,
`qa/hold_check.py`, and the mix has music to the end.
