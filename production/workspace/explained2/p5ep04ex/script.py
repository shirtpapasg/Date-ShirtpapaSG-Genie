"""script.py: P5 EP4 "Fertilisation in Plants: Ovule to Seed, Ovary to Fruit | Where Do Seeds Come From? | P5 EP4", a NEW TheOneApp,
Explained episode for P5 EP4 (1 Dec 2026; the old video 4eCBoyLL3OE "From Flower To Fruit: Where Do Seeds Come From?" stays live). Built
line for line from the build-ready script (vault Plans/videos/P5-new/p5_ep04_explained_script.md, v6: cold open, cards never back to back,
like-and-subscribe end): the cold open in an HDB corridor by day (Basil plucks a white chilli flower off his potted chilli plant, a little
paper bag marked SEEDS: "Pollinated! The seeds come first, so I'll collect them now. Obviously."; Pip and Momo come in; Heart: "Hello, I'm
Heart! Hmm... where do seeds and fruits come from? Let's investigate!"); the three Mark Sentence cards each ALONE (card 1 after the ride, card 2
in the side by side straight after Momo's "So the chilli WAS the ovary!", card 3 after the side by side), read by Basil; the spot the mistake
on Pip's notes ("After fertilisation, the ovule develops into a fruit." -> "... into a seed."), Momo reads the mark sentence; THE PAYOFF (weeks
later on the corridor: a red chilli hangs where a flower was; Basil holds up another, cut open on a plate: the seeds inside); the like and
subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the chilli plant, its flowers and fruits are code art); the buddies wear
no items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "warp" (Sparkle Warp: reproduction, the theme
map's P5 EP1-8 style; the script names none), onto a pollen grain on the stigma.
THE SHELF AND THE READ-ALONG are P5 list 4 (TheOneApp spell-words.js): FERTILISATION, OVULE, OVARY, MALE REPRODUCTIVE CELL, FEMALE REPRODUCTIVE
CELL, SEED, FRUIT (the script's comb and read-along order); each pops where the script's shelf note puts it: FERTILISATION in the pick (l102),
OVARY and OVULE (z103), MALE and FEMALE REPRODUCTIVE CELL (z104) in the ZOOM IN!, SEED in the ride (r106), FRUIT in the side by side (s102).
SEQ items as P4 EP3: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name)."""
import re
H, P, B, M, G = "heart", "pip", "basil", "momo", "glitch"
CUTS = set()
CHANT = [("System!", "Function!")]; CHANT_CAPS = ([1.0], [1.2])   # not used; make_voice imports them
PRON = {}
D = {"pre": .45, "post": .35}
def o(**k): return {**D, **k}

RIDE = {"speed": .88, "soft": True, "gap": .6}
slug = lambda w: re.sub(r"[^a-z]+", "_", w.lower()).strip("_")
def kwrecap(words):
    out = [("scene", "kwrecap"), ("say", "h860", H, "Let's read today's key words together! Ready?", {"pre": .7, "post": .5})]
    for w in words:
        k = slug(w)
        out += [("say", "hk_" + k, H, w + ".", {"pre": 0}), ("unison", "uk_" + k, w + ".", {"pre": .25, "post": .4, "quiet": True})]
    return out + [("say", "h864", H, "Well done!", {"pre": .2, "post": .7})]
NYK = [("scene", "nyk"),
 ("unison", "u1300", "Say it with us!", {"pre": .7}), ("wait", .8),
 ("say", "h1304a", H, "Ready?", {"pre": 0}),
 ("say", "h1304o", H, "One!", {"pre": .45}),
 ("say", "h1304t", H, "two!", {"after": ["h1304o", 1.0]}),
 ("say", "h1305", H, "Now you know!", {"after": ["h1304t", 1.0], "shout": True}),
 ("unison", "u1305", "Now you know!", {"sync": True, "crowd": "h1305"}),
 # the teacher, 30 Nov ("yes, add the subscribe line", then "do some amazing animation for the like and subscribe line too"): one Heart line to
 #   the grown-ups under the shared LIKE / bell / SUBSCRIBE beat (../subscribe_end.js, ../SUBSCRIBE.md)
 ("say", "h1306", H, "Grown-ups, if this helped, like and subscribe for the next adventure!", {"pre": 2.0, "post": .3, "kw": [["klike", "like"], ["ksub", "subscribe"]]}),
 ("wait", 2.6)]
KEYWORDS = ["Fertilisation", "Ovule", "Ovary", "Male reproductive cell", "Female reproductive cell", "Seed", "Fruit"]   # = P5 spelling list 4 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text):   # a Mark Sentence card (v6): Basil's own "Say it with me!", then the card read by Basil, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", B, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, B, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: an HDB corridor by day; Basil plucks a white chilli flower off his potted chilli plant (his plain pointing painting,
 #      the flower in his paw), a little paper bag marked SEEDS by the pot; WHERE DO SEEDS COME FROM? and PLUCK! from the first frame; Pip and
 #      Momo have come in (a cut); Heart arrives. No key word pops in the cold open (the shelf is hidden there).
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "Pollinated! The seeds come first, so I'll collect them now. Obviously.", {"pre": .2, "post": .3, "kw": [["opoll", "pollinated"], ["oseeds", "seeds"], ["ocollect", "collect"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh! And the pollen landed, so a chilli is coming too!", o(pre=.45, kw=[["ochilli", "chilli"]])),
 ("say", "o004", P, "Um... are you sure it's ready?", o(pre=.45, post=.3, kw=[["oready", "ready"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... where do seeds and fruits come from? Let's investigate!", o(pre=.3, post=.6, kw=[["hseeds", "seeds"], ["hinv", "investigate"]])),
 # ---- the one pick: a chilli flower pollinated but not fertilised: what happens next?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Like Basil's flower, a chilli flower is pollinated. But fertilisation does not take place.", o(pre=.5, post=1.9, term=["fertilisation"], kw=[["lpoll", "pollinated"], ["kwfert", "fertilisation"]])),
 ("say", "l103", H, "What happens next? No chilli, a chilli with seeds, or seeds with no chilli?", o(pre=.5, post=.3, kw=[["c1", "no"], ["c2", "with"], ["c3", "seeds", 1]])),
 ("say", "l104", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Momo 2, Basil 3; Momo says hers first)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "Two! The pollen landed, so we get a chilli!", o(pre=.2)),
 ("say", "p102", B, "Three. Seeds first, chilli later. Obviously.", o(pre=.45)),
 ("say", "p103", P, "One. Um... pollen landing isn't the last step. Something else must happen.", o(pre=.45, post=.4, kw=[["p3um", "um"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto a chilli flower cut in half on a white tile; the stigma with pollen grains; OVARY, OVULE; MALE and
 #      FEMALE REPRODUCTIVE CELL; Momo: how do they meet?; the soft glow down the style (no tube drawn); FERTILISATION (ZING!); Basil: fuse
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the cut chilli flower
 ("say", "z102", H, "Pollen grains have landed on the stigma. That is pollination. But it is not the end.", o(pre=.4, post=.3, kw=[["zpollen", "pollen"], ["zstigma", "stigma"], ["zpoll", "pollination"], ["zend", "end"]])),
 ("say", "z103", H, "Down here is the ovary. Inside it are the ovules.", o(pre=.5, post=3.4, term=["ovary", "ovules"], kw=[["kwovary", "ovary"], ["kwovule", "ovules"]])),
 ("say", "z104", H, "Each pollen grain has a male reproductive cell. Each ovule has a female reproductive cell.", o(pre=.5, post=2.0, term=["male reproductive cell", "female reproductive cell"], kw=[["kwmale", "male"], ["kwfemale", "female"]])),
 ("say", "z105", M, "So how do they meet?", o(pre=.45)),
 ("say", "z106", H, "The male reproductive cell travels down the style, to an ovule.", o(pre=.5, kw=[["ztravel", "travels"], ["zstyle", "style"], ["zovule", "ovule"]])),
 ("say", "z107", H, "Fertilisation occurs when the male and female reproductive cells fuse.", o(pre=.5, post=.4, kw=[["zfert", "fertilisation"], ["zfuse", "fuse"]])),
 ("say", "z108", B, "Fuse. They join into one. Neat.", o(pre=.45, post=.3, kw=[["zjoin", "join"]])),
 # ---- THE RIDE TO AN OVULE (camera move 2): the Sparkle Warp shrink onto a pollen grain on the stigma; down the style (WHOOSH!); the ovary, its
 #      ovules; the two cells fuse (ZING!); every ovule its own fertilisation; goodbye; the Sparkle Warp POP! back; card 1
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride with a male reproductive cell!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... which way is down?", o(pre=.4, kw=[["rdown", "down"]])),
 ("say", "r103", H, "Down the style we go!", o(pre=.5, kw=[["rgo", "go"]], **RIDE)),
 ("say", "r104", M, "Into the ovary! Look at all the ovules!", o(pre=.45, kw=[["rovary", "ovary"], ["rovules", "ovules"]])),
 ("say", "r105", H, "This ovule holds a female reproductive cell. The two cells fuse. Fertilisation!", o(pre=.5, kw=[["rholds", "holds"], ["rfuse", "fuse"], ["rfert", "fertilisation"]], **RIDE)),
 ("say", "r106", H, "Every ovule needs its own fertilisation, to become a seed.", o(pre=.5, post=3.4, term=["seed"], kw=[["revery", "every"], ["kwseed", "seed"]], **RIDE)),
 ("say", "r107", B, "One ovule, one fertilisation. Time to go!", o(pre=.45, post=.6, kw=[["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(1, "m101", "Fertilisation occurs when the male and female reproductive cells fuse."),
 # ---- SIDE BY SIDE: the flower vs a few weeks later; the petals fall, OVARY -> FRUIT; OVULE -> SEED; Momo; card 2; plants and humans; card 3
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. The flower, and the same flower a few weeks later.", o(pre=.2, kw=[["sflower", "flower"], ["slater", "later"]])),
 ("say", "s102", H, "The petals wither and fall. The ovary develops into a fruit.", o(pre=.5, post=3.4, term=["fruit"], kw=[["spetals", "petals"], ["sovary", "ovary"], ["kwfruit", "fruit"]])),
 ("say", "s103", H, "And each fertilised ovule develops into a seed, inside the fruit.", o(pre=.5, kw=[["sovule", "ovule"], ["sseed", "seed"], ["sinside", "inside"]])),
 ("say", "s104", M, "So the chilli WAS the ovary!", o(pre=.45, post=.3, kw=[["swas", "was"]])),
 *card(2, "m102", "After fertilisation, the ovule develops into a seed and the ovary develops into a fruit."),
 ("say", "s105", H, "In flowering plants and in humans, a male reproductive cell fuses with a female one.", o(pre=.5, kw=[["splants", "plants"], ["shumans", "humans"], ["sfuses", "fuses"]])),
 ("say", "s106", H, "But only plants need pollination first. And only plants disperse seeds.", o(pre=.5, kw=[["spoll", "pollination"], ["sdisp", "disperse"]])),
 ("say", "s107", P, "Um... the same fertilisation, different parts.", o(pre=.45, post=.3, kw=[["ssame", "same"], ["sparts", "parts"]])),
 *card(3, "m103", "The process of fertilisation occurs in the sexual reproduction in both humans and flowering plants."),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, one mistake ("After fertilisation, the ovule develops into a fruit.")
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: fertilisation occurs when the male and female reproductive cells fuse.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: after fertilisation, the ovule develops into a fruit.", o(pre=.6, kw=[["l2", "two"], ["nfruit", "fruit"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The ovule becomes the seed. The ovary becomes the fruit.", o(pre=.2, kw=[["strike", "ovule"], ["fixw", "seed"], ["novary", "ovary"]])),
 ("say", "n105", P, "Oops. Ovule, seed. Ovary, fruit.", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", M, "After fertilisation, the ovule develops into a seed and the ovary develops into a fruit.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; the flower withers and drops; YOU +1, Pip +1; Momo; Basil
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, pollinated but not fertilised? Number one: no chilli. The flower withers.", o(pre=.2, kw=[["anumber", "number"], ["a1", "chilli"], ["awither", "withers"]])),
 ("say", "a102", H, "No fertilisation, so no seed and no fruit.", o(pre=.6, kw=[["anofert", "fertilisation"], ["anoseed", "seed"], ["anofruit", "fruit"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Pollination isn't enough. It needs fertilisation too!", o(pre=.5, kw=[["aneeds", "needs"]])),
 ("say", "a105", B, "Seeds first, chilli later... was wrong. Noted.", o(pre=.5, post=.3, kw=[["anoted", "noted"]])),
 # ---- THE PAYOFF: weeks later on the corridor: a red chilli hangs where a flower was; Basil holds up another, cut open on a plate: the seeds inside
 ("scene", "payoff"), ("wait", .3), ("mark", "ytada"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! I waited. Fertilised, then a chilli, with the seeds inside!", o(pre=.5, post=.9, kw=[["ywaited", "waited"], ["ychilli", "chilli"], ["yseeds", "seeds"]])),
 # ---- THE CLOSE (the P3 ritual)
 ("scene", "home"), ("wait", .2),
 ("say", "c901", H, "Tell someone at home!", o(pre=.2, post=.5)),
 *kwrecap(KEYWORDS),
 *NYK,
]
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G)})
