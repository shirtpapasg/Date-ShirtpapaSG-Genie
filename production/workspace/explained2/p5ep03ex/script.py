"""script.py: P5 EP3 "Flower Parts and Pollination: Stamen, Pistil, Stigma | What Job Is This Bee Doing? | P5 EP3", a NEW TheOneApp,
Explained episode for P5 EP3 (1 Dec 2026; the old video qaNS254YqrA "Why Do Bees Visit Bright Flowers?" stays live). Built line for line
from the build-ready script (vault Plans/videos/P5-new/p5_ep03_explained_script.md, v6: cold open, cards never back to back, like-and-subscribe
end; v2: maize, not rice): the cold open in the school garden by day (Momo sets a little dish of sugar water at the foot of a maize plant: "A
sweet snack for the bees! Bees visit every flower, so they'll come here too."; Basil and Pip come in; Heart: "Hello, I'm Heart! Hmm... what job
is that bee doing? Let's investigate!"); the four Mark Sentence cards each ALONE (card 1 in the ZOOM IN! after the stamen line, card 2 after the
ZOOM IN!, card 3 after the ride, card 4 after the spot-the-mistake), read by Momo; the spot the mistake on Basil's notes ("Pollination is when
pollen grains move from the stigma to the anther." -> "are transferred from the anther to the stigma"); THE PAYOFF (a breeze carries pollen
from the maize tassel to the silks; Momo takes her dish away); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no
guest (the bee, the lily, the orchid, the sunbird, the grass and the maize are code art); the buddies wear no items. The ride uses the shared
SHRINK / POP! transition kit (../transitions.js), style "warp" (Sparkle Warp: reproduction, the theme map's P5 EP1-8 style), onto an anther.
THE SHELF AND THE READ-ALONG are P5 list 3 (TheOneApp spell-words.js): STAMEN, ANTHER, PISTIL, STIGMA, POLLEN GRAINS, POLLINATION (the
script's comb and read-along order; the shelf fills in the order first said: STAMEN (z102), ANTHER (z103), POLLEN GRAINS (z104), PISTIL (z106),
STIGMA (z106), POLLINATION (r107)).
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
KEYWORDS = ["Stamen", "Anther", "Pistil", "Stigma", "Pollen grains", "Pollination"]   # = P5 spelling list 3 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text):   # a Mark Sentence card (v6): Momo's own "Say it with me!", then the card read by Momo, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", M, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, M, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the school garden by day; Momo sets a little dish of sugar water at the foot of a maize plant (her plain pointing
 #      painting, the dish in her paw), a BEES WELCOME! sign beside it; a honeybee dusted in yellow on a lily in the next bed; WHAT JOB IS THIS
 #      BEE DOING? and BZZ? from the first frame; Basil and Pip have come in (a cut); Heart arrives. No key word in the cold open.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", M, "A sweet snack for the bees! Bees visit every flower, so they'll come here too.", {"pre": .2, "post": .3, "kw": [["osnack", "snack"], ["obees", "bees", 1], ["oevery", "every"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Ooh. Maybe butterflies will come too?", o(pre=.45, kw=[["obutter", "butterflies"]])),
 ("say", "o004", B, "For these tiny dull flowers? Hmm.", o(pre=.45, post=.3, kw=[["otiny", "tiny"], ["ohmm", "hmm"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what job is that bee doing? Let's investigate!", o(pre=.3, post=.6, kw=[["hbee", "bee"], ["hinv", "investigate"]])),
 # ---- the one pick: Momo's maize: by bees, by wind or by butterflies?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Momo's maize plant, or corn, has tiny dull flowers, with no scent and no sweet nectar.", o(pre=.5, post=.3, kw=[["lmaize", "maize"], ["ltiny", "tiny"], ["lscent", "scent"], ["lnectar", "nectar"]])),
 ("say", "l103", H, "Little yellow tips dangle out of each flower, in the breeze.", o(pre=.5, post=.3, kw=[["ltips", "tips"], ["ldangle", "dangle"], ["lbreeze", "breeze"]])),
 ("say", "l104", H, "How is it pollinated? By bees, by wind, or by butterflies?", o(pre=.5, post=.3, kw=[["c1", "bees"], ["c2", "wind"], ["c3", "butterflies"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Basil 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! Bees! Bees visit every flower!", o(pre=.2)),
 ("say", "p102", B, "Two. Wind. No colour, no scent, no snack for a bee. Obviously.", o(pre=.45)),
 ("say", "p103", P, "Three. Um... butterflies like little flowers?", o(pre=.45, post=.4, kw=[["p3um", "um"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto a lily cut in half on a white tile; STAMEN; card 1; ANTHER, FILAMENT; POLLEN GRAINS; Momo:
 #      the middle?; PISTIL, STIGMA, STYLE; OVARY, OVULES; Pip counts; card 2
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the cut lily
 ("say", "z102", H, "Round the middle stand thin stalks with little heads. Each one is a stamen, the male part.", o(pre=.4, post=2.4, term=["stamen"], kw=[["zstalks", "stalks"], ["kwstamen", "stamen"], ["zmale", "male"]])),
 *card(1, "m101", "The stamen is the male part of a flower."),
 ("say", "z103", H, "Its head is the anther. The thin stalk holding it up is the filament.", o(pre=.5, post=.6, term=["anther"], kw=[["kwanther", "anther"], ["zfil", "filament"]])),
 ("say", "z104", H, "The anther contains pollen grains. They contain the male reproductive cells.", o(pre=.5, post=1.2, term=["pollen grains"], kw=[["kwpollen", "pollen"], ["zcells", "cells"]])),
 ("say", "z105", M, "So what's in the very middle?", o(pre=.45)),
 ("say", "z106", H, "The pistil, the female part. On top, the sticky stigma. Below it, the style.", o(pre=.5, post=1.9, term=["pistil", "stigma"], kw=[["kwpistil", "pistil"], ["kwstigma", "stigma"], ["zstyle", "style"]])),
 ("say", "z107", H, "At the bottom is the ovary. The ovary contains ovules.", o(pre=.5, kw=[["zovary", "ovary"], ["zovules", "ovules"]])),
 ("say", "z108", P, "Male parts: anther and filament. Female parts: stigma, style and ovary.", o(pre=.45, post=.3, kw=[["zmalep", "male"], ["zfemp", "female"]])),
 *card(2, "m102", "The pistil is the female part of a flower."),
 # ---- THE RIDE ON A POLLEN GRAIN (camera move 2): the Sparkle Warp shrink onto an anther; ACHOO!; the bee (BZZZ!); the flight (WHOOSH!);
 #      the second lily's stigma (STICK!); POLLINATION; goodbye; the POP! back; card 3
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a pollen grain!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rgrain", "grain"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "It's so dusty up here! ACHOO!", o(pre=.4, kw=[["rachoo", "achoo"]])),
 ("say", "r103", H, "Here comes the bee! Pollen grains stick to its hairy body.", o(pre=.5, kw=[["rbee", "bee"], ["rstick", "stick"], ["rhairy", "hairy"]], **RIDE)),
 ("say", "r104", M, "We're flying! Wheee!", o(pre=.45, kw=[["rfly", "flying"]])),
 ("say", "r105", H, "The bee lands on another lily. Some pollen grains rub off, onto its sticky stigma.", o(pre=.5, kw=[["rlands", "lands"], ["rrub", "rub"], ["rsticky", "sticky"]], **RIDE)),
 ("say", "r106", P, "Um... we're stuck! It really is sticky!", o(pre=.45, kw=[["rstuck", "stuck"]])),
 ("say", "r107", H, "That is pollination. Pollen grains are transferred from the anther to the stigma.", o(pre=.5, post=1.9, term=["pollination"], kw=[["kwpollination", "pollination"], ["rtrans", "transferred"], ["ranther", "anther"], ["rstigma", "stigma"]], **RIDE)),
 ("say", "r108", B, "Transferred! Time to go!", o(pre=.45, post=.6, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(3, "m103", "Pollination occurs when pollen grains are transferred from the anther to the stigma."),
 # ---- SIDE BY SIDE: an orchid (animal-pollinated) vs grass (wind-pollinated)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. An orchid at the Singapore Botanic Gardens, and grass on the school field.", o(pre=.2, kw=[["sorchid", "orchid"], ["sgrass", "grass"]])),
 ("say", "s102", H, "Animal-pollinated flowers usually have colourful petals, a scent and nectar.", o(pre=.5, kw=[["spetals", "petals"], ["sscent", "scent"], ["snectar", "nectar"]])),
 ("say", "s103", H, "Wind-pollinated flowers are usually dull, with no scent and no nectar.", o(pre=.5, kw=[["sdull", "dull"], ["snoscent", "scent"], ["snonectar", "nectar"]])),
 ("say", "s104", M, "And look! Their anthers hang out, right in the breeze!", o(pre=.45, kw=[["shang", "hang"]])),
 ("say", "s105", H, "Their feathery stigmas catch the light pollen from the air.", o(pre=.5, kw=[["sfeather", "feathery"], ["slight", "light"]])),
 ("say", "s106", P, "Um... like those dangling maize flowers?", o(pre=.45, post=.3, kw=[["smaize", "maize"]])),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, one mistake ("Pollination is when pollen grains move from the stigma to the anther.")
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes! One: the stamen is the male part of a flower.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: pollination is when pollen grains move from the stigma to the anther.", o(pre=.6, kw=[["l2", "two"], ["nmove", "move"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Backwards! Pollen grains are made in the anther. They go from the anther to the stigma.", o(pre=.2, kw=[["strike", "backwards"], ["fixw", "go"]])),
 ("say", "n105", B, "Oops. Anther first. Then stigma.", o(pre=.5, kw=[["nfirst", "first"]])),
 ("say", "n106", P, "Pollination occurs when pollen grains are transferred from the anther to the stigma.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 *card(4, "m104", "The anther contains pollen grains."),
 # ---- THE ANSWER: card 2 lights; the maize tassel again; YOU +1, Basil +1; Momo; Basil
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, how is the maize plant pollinated? Number two: by wind!", o(pre=.2, kw=[["anumber", "number"], ["a2", "wind"]])),
 ("say", "a102", H, "No colour, scent or nectar, and its anthers hang out in the breeze.", o(pre=.6, kw=[["acolour", "colour"], ["ascent", "scent"], ["anectar", "nectar"], ["ahang", "hang"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Not every flower is for bees. Got it!", o(pre=.5, kw=[["agot", "got"]])),
 ("say", "a105", B, "Wind. As I said. Even with my notes backwards.", o(pre=.5, post=.3, kw=[["anotes", "notes"]])),
 # ---- THE PAYOFF: back in the school garden: a breeze sways the tassel, a puff of pollen drifts down to the silks (WHOOSH!); Momo takes her dish away
 ("scene", "payoff"), ("wait", .3), ("mark", "ybreeze"), ("wait", 1.4),
 ("say", "y101", M, "So THAT's how! The breeze carries the pollen grains to the silks. No snack needed!", o(pre=.5, post=.9, kw=[["ybreeze2", "breeze"], ["ysilks", "silks"], ["ysnack", "snack"]])),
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
