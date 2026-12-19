# P5 EP4 "Fertilisation in Plants: Ovule to Seed, Ovary to Fruit | Where Do Seeds Come From? | P5 EP4": the NEW TheOneApp, Explained episode for P5 EP4. STATE (1 Dec 2026)
Built line for line from the build-ready script (vault `Plans/videos/P5-new/p5_ep04_explained_script.md`, v6: cold open, cards never back to
back, like-and-subscribe end): the cold open in an HDB corridor by day (Basil plucks a white chilli flower off his potted chilli plant, a
little paper bag marked SEEDS in his other paw: "Pollinated! The seeds come first, so I'll collect them now. Obviously.") and its payoff (weeks
later on the corridor: red chillies hang where the flowers were; Basil holds up half a chilli, cut open by an adult, the seeds inside, the other
half on a plate on a stool: "So THAT's how! I waited. Fertilised, then a chilli, with the seeds inside!"); the three Mark Sentence cards each
alone (card 1 after the ride, card 2 in the side by side straight after Momo's "So the chilli WAS the ovary!", card 3 after the side by side),
read by Basil; the spot the mistake on Pip's notes ("After fertilisation, the ovule develops into a fruit." -> "... develops into a seed.");
Momo reads the mark sentence; the like and subscribe end beat; no GLITCH; no guest (the chilli plant, its flowers and fruits are code art). The
teacher (30 Nov): "continue working on the primary 5 TheOneApp Explained episodes to replace the old ones", then "i need a full replacement of
all the primary 5 and 6 videos". The buddies wear NO items (the script's "goggles whole" and Momo's "magnifier up" are out of date: Pip plain,
Momo her plain thinking painting).
**Status: see "Result" at the end.**
Copied from `../p5ep03ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open recipe with
a held prop, the subscribe beat, `noitems.js`, the 60 fps `render.js`, lib.js buddy0 `o.held`); `p5e03art.js` kept (its pollen grain, tile,
tweezers, magnifier and path helpers are reused) and the new `p5e04art.js` added after it. Never edited: p4ep* and the other p5ep* folders.
Shared files used, not changed: `../transitions.js` + `../transitions_sfx.js` (style **"warp", Sparkle Warp**: the script names no transition,
so the theme map's style for reproduction, P5 EP1-8, as P5 EP1 and EP3), `../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed
(backward compatible): `../thumb_p4ex.js` (a new `p5ep04ex` entry only).
The place: P4 EP2's HDB corridor (`BG.cor02`, ep02art.js, drawn live) with the pot's gradients. New code art in `p5e04art.js` (see its header):
the potted chilli plant (`chilliPlant54`: a terracotta pot, a woody green stem forking into branches, pointed oval leaves, and at each of six
flower spots a white chilli flower nodding on its stalk, the bare stalk where one was picked ("s"), a young green chilli, a ripe red chilli or a
withering flower), the hanging flower side view (`flowerHang54`: five pointed white petals spread like a star, the purple-blue anther cone round
the style, the stigma just below it, a green calyx on top; `o.u` 0..1 the petals fall and the OVARY below the calyx swells into the chilli;
`o.wither`), the chilli flower cut in half on a white tile (`cutFlower54`: petals in section, stamens with purple anthers, the STIGMA with
pollen grains on it, the long STYLE, the OVARY cut open with the OVULES on its middle column; `o.glow` a soft glowing dot from a pollen grain
down the style to one ovule, NO pollen tube; `CF54` + `cfPartD54` give each part's outline for the red traces), the cells (`grainBig54` a
pollen grain with its blue MALE reproductive cell, `ovuleBig54` an ovule with its orange FEMALE reproductive cell; `o.male`, `o.fuse`: the
blue cell moves in and the two become one, a glow ring), the chilli cut open (`chilliCut54`: the red wall, the pale middle, the seeds on it),
the SEEDS bag (`seedsBag54`), the held props (`heldFlower54` in Basil's pointing and thinking paintings, `heldHalf54` the cut half in his
pointing painting), the three card pictures (`cardPic54`), the compare table (`table54` FLOWERING PLANTS | HUMANS) and Pip's easel (`easelP54`).

## THE COLD OPEN AND THE PAYOFF (how P5 EP4 builds them)
- **Basil's action is plucking a white flower off his potted chilli plant to collect its seeds.** His plain POINTING painting: the curled
  fingers under the pointing finger (sprite px 588, 258 of `spr/basil_pointing.png`) pinch the picked flower by its stalk; his lower paw (px
  370, 418) holds the little paper bag marked SEEDS; drawn inside the painting's own transform (lib.js buddy0 `o.held`, `p5e04art.js
  heldFlower54`), so they move with him. He stands on the corridor floor beside the pot; `s1.js basilPick` solves his size and place from the
  flower's spot on the plant (the stub left on the branch, FL54[2]) and the floor line, never by eye. In the wide (shot 2) his plain THINKING
  painting holds the flower at his chin, peering into it (px 452, 218), the bag in the lower paw. `keepPose` while he holds them.
- **script.py:** scene `hook` = `("wait", .8)`, o001 Basil, o002 Pip "Basil, what are you doing?", o003 Momo ("Ooh! And the pollen landed, so a
  chilli is coming too!"), o004 Pip ("Um... are you sure it's ready?"); scene `welcome` = Heart's h005 ("Hello, I'm Heart! Hmm... where do seeds
  and fruits come from? Let's investigate!"). The shelf is hidden in the hook; no pop in the cold open, the pick's wide or the payoff (the
  script's shelf note puts each pop: FERTILISATION in the pick (l102), OVARY and OVULE (z103) and the two cells (z104) in the ZOOM IN!, SEED in
  the ride (r106), FRUIT in the side by side (s102)). "seeds" (Basil) and "fruits" (Heart) are said in the cold open as the script has them.
- **Frame 0 (shot 1, INS):** the corridor by door 1 (blurred), the chilli plant big at the right, Basil plucking the flower, the stub on the
  branch, the SEEDS bag in his paw; WHERE DO SEEDS / COME FROM? slammed in by frame 0 and PLUCK! in the air from frame 0.
- **The others arrive by a cut** (shot 2 WIDE: Pip and Momo already standing in the corridor, Basil peering into the flower), Momo close-up
  (shot 3), Pip close-up (shot 4), then Heart's wide (shot 5: the picked flower and the bag on the floor by the pot).
- **The payoff:** a short WIDE in the corridor (red chillies on the plant, Basil holding up the cut half, Pip and Momo, TA-DA!), then the MEDIUM
  (the script's shot 55): Basil with the cut half (the seeds facing us), the other half on a plate on a stool, WEEKS LATER and "the SEEDS,
  inside!" chips; he speaks the line.
- **The spot the mistake is a different misconception** (the cold open: the seeds come first (card 3); Pip's notes: the ovule becomes the
  fruit); Basil (the cold-open buddy) picked his wrong idea (card 3), Momo card 2, Pip right (card 1).
