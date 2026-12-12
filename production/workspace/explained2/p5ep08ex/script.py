"""script.py: P5 EP8 "A New Plant Moves In: Competition, Resources, Graph Trends | Where Did the Other Plants Go? | P5 EP8", a NEW TheOneApp,
Explained episode for P5 EP8 (3 Dec 2026; no old video on this topic: there is no old P5 no. 8). Built line for line from the build-ready
script (vault Plans/videos/P5-new/p5_ep08_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open in
an HDB corridor by day (Pip squeezes one more seedling into a small pot already crammed with seedlings: "One more! More plants, more friends.
They help each other grow!"; Momo and Basil come in; Heart: "Hello, I'm Heart! Hmm... what happens when plants live close together? Let's
investigate!"); two Mark Sentence cards each ALONE (card 1 after the ZOOM IN!, card 2 after the answer); the spot the mistake on Momo's
notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 3 this time (EP6 line 2, EP7 line 1): "The plants compete for food, water and
space." -> "water, sunlight, mineral salts and space"; Basil reads the mark sentence; THE PAYOFF (Pip gives each seedling a pot of its own);
the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (plant C, the plants that grew there first, the bulbul
and the volunteers are code art); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style
"warp" (Sparkle Warp: reproduction, the theme map's P5 EP1-8 style; the script names none), onto a falling raindrop.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it): card 1 (plant C grows faster, sun and shade)
BASIL ("Fast, tough, and everywhere. Wow.": he discovered it, after picking "the same: there's room for everyone"; the script had Pip);
card 2 (as plant C increases, the other plants decrease) PIP ("Um... so more plants don't always help each other.": he had it wrong). Never Heart.
THE SHELF AND THE READ-ALONG are the new P5 list 8 (TheOneApp spell-words.js): COMPETITION, RESOURCES, MINERAL SALTS, INCREASES, DECREASES,
RESTORATION (the script's comb and read-along order); MINERAL SALTS pops at Momo's pick, RESOURCES and COMPETITION in the ride, INCREASES,
DECREASES and RESTORATION in the side by side.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec: "Basil mouth not moving as he speaks"): a buddy who speaks in a shot is never drawn with keepPose,
so lib.js always swaps to the talking sprite (lip-sync) for the line.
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
KEYWORDS = ["Competition", "Resources", "Mineral salts", "Increases", "Decreases", "Restoration"]   # = the new P5 spelling list 8 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text, who=B):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it (card 1 Basil: "Fast, tough, and
    # everywhere. Wow."; card 2 Pip: "Um... so more plants don't always help each other.")
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0))]

NP = {"pron": {"NParks": "En-Parks"}}
SEQ1 = [
 # ---- 0:00 THE COLD OPEN: an HDB corridor by day; Pip squeezes one more seedling into a small pot crammed with seedlings (SQUISH!); WHERE DID THE
 #      OTHER PLANTS GO? from the first frame; Momo and Basil have come in (a cut); Heart arrives. No key word pops in the cold open.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", P, "One more! More plants, more friends. They help each other grow!", {"pre": .2, "post": .3, "kw": [["omore", "more"], ["ogrow", "grow"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Don't worry. There's room for everyone. Obviously.", o(pre=.45, kw=[["oroom", "room"]])),
 ("say", "o004", M, "Hmm. That pot looks very crowded.", o(pre=.45, post=.3, kw=[["ocrowd", "crowded"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what happens when plants live close together? Let's investigate!", o(pre=.3, post=.6, kw=[["hclose", "close"], ["hinv", "investigate"]])),
 # ---- the one pick: a fast-growing new plant moves into a patch of land: twelve weeks later?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "A fast-growing new plant moves into a patch of land.", o(pre=.5, post=.3, kw=[["lnew", "new"], ["lland", "land"]])),
 ("say", "l103", H, "Twelve weeks later, what happens to the plants that were there first?", o(pre=.5, post=.3, kw=[["lweeks", "weeks"], ["lfirst", "first"]])),
 ("say", "l104", H, "More, because plants help each other? Fewer? Or the same?", o(pre=.5, post=.3, kw=[["c1", "more"], ["c2", "fewer"], ["c3", "same"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Basil 3, Momo 2)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... more plants, more friends? They help each other.", o(pre=.2, kw=[["p1um", "um"]])),
 ("say", "p102", B, "Three. The same. There's room for everyone. Obviously.", o(pre=.45, kw=[["p2obv", "obviously"]])),
 ("say", "p103", M, "Two! Fewer! The new plant grabs the water and the mineral salts!", o(pre=.45, post=2.2, term=["mineral salts"], kw=[["p3grab", "grabs"], ["kwmin", "mineral"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto the new shrub; plant C: GROWS FAST, SUN · SHADE, JUICY FRUITS · MANY TINY SEEDS; Momo:
 #      hundreds?; the bulbul eats the berries and drops the seeds; DISPERSED BY ANIMALS; Basil: fast, tough, everywhere; card 1 (Basil)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the new shrub
 ("say", "z102", H, "Let's call the newcomer plant C. It grows faster than the plants around it.", o(pre=.4, post=.3, kw=[["zc", "C"], ["zfast", "faster"]])),
 ("say", "z103", H, "It grows well in the sun, and in the shade too.", o(pre=.5, post=.3, kw=[["zsun", "sun"], ["zshade", "shade"]])),
 ("say", "z104", H, "It has many small, juicy fruits. Each one holds hundreds of tiny seeds.", o(pre=.5, post=.3, kw=[["zjuicy", "juicy"], ["zseeds", "seeds"]])),
 ("say", "z105", M, "Hundreds? In one little berry?", o(pre=.45, kw=[["zhund", "hundreds"]])),
 ("say", "z106", H, "Birds eat the juicy fruits, and drop the seeds all over the land.", o(pre=.5, post=.3, kw=[["zbirds", "birds"], ["zdrop", "drop"]])),
 ("say", "z107", H, "That is seed dispersal by animals. Soon, plant C is everywhere.", o(pre=.5, post=.3, kw=[["zanim", "animals"], ["zevery", "everywhere"]])),
 ("say", "z108", B, "Fast, tough, and everywhere. Wow.", o(pre=.45, post=.3, kw=[["zb1", "fast"], ["zb2", "tough"], ["zb3", "everywhere"], ["zwow", "wow"]])),
 *card(1, "m101", "Plant C can grow faster than the plants around it, and grow well in sunny and shaded areas.", B),
 # ---- THE RIDE ON A RAINDROP (camera move 2): the Sparkle Warp shrink onto a falling raindrop; past plant C's wide leaves shading the small
 #      plants (SUNLIGHT); Momo: they need sunlight too!; into the soil (SPLOOSH!): its roots crowd round; Basil: no space (SQUISH!); the four
 #      chips; Pip: plant C wins the competition; the Sparkle Warp POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a raindrop into the plot!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rdrop", "raindrop"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... hold on tight!", o(pre=.4, kw=[["rtight", "tight"]])),
 ("say", "r103", H, "Plant C's big leaves spread wide, and shade the small plants below.", o(pre=.5, post=.2, kw=[["rleaves", "leaves"], ["rshade", "shade"]], **RIDE)),
 ("say", "r104", M, "Hey! The little plants need sunlight too!", o(pre=.45, kw=[["rsun", "sunlight"]])),
 ("say", "r105", H, "Down in the soil, its roots spread everywhere, and take in more water and mineral salts.", o(pre=.5, kw=[["rsoil", "soil"], ["rroots", "roots"], ["rwater", "water"], ["rsalts", "mineral"]], **RIDE)),
 ("say", "r106", B, "And there is no space left to grow. Crowded!", o(pre=.45, kw=[["rspace", "space"], ["rcrowd", "crowded"]])),
 ("say", "r107", H, "Plants compete for these resources: water, sunlight, mineral salts and space.", o(pre=.5, post=2.2, term=["resources"], kw=[["kwres", "resources"], ["r4a", "water"], ["r4b", "sunlight"], ["r4c", "mineral"], ["r4d", "space"]], **RIDE)),
 ("say", "r108", P, "Plant C wins the competition! Time to go!", o(pre=.45, post=2.0, kw=[["kwcomp", "competition"], ["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: two plots on one graph (PLOT A, OTHER PLANTS, PLANT C); Pip: opposite ways!; INCREASES / DECREASES; forest restoration
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Two plots, counted every three weeks.", o(pre=.2, post=.3, kw=[["splots", "plots"], ["sweeks", "weeks"]])),
 ("say", "s102", H, "Plot A has no plant C. It keeps about ten plants, all twelve weeks.", o(pre=.5, post=.3, kw=[["sa", "A"], ["sten", "ten"]])),
 ("say", "s103", H, "Plot B has plant C. Its other plants fall: nine, seven, four, two.", o(pre=.5, post=.3, kw=[["sb", "B"], ["s9", "nine"], ["s7", "seven"], ["s4", "four"], ["s2", "two"]])),
 ("say", "s104", H, "And plant C rises: three, eight, fifteen, twenty-two.", o(pre=.5, post=.3, kw=[["sr3", "three"], ["sr8", "eight"], ["sr15", "fifteen"], ["sr22", "twenty-two"]])),
 ("say", "s105", P, "Um... two lines, going opposite ways!", o(pre=.45, kw=[["sopp", "opposite"]])),
 ("say", "s106", H, "As the number of plant C increases, the number of the other plants decreases.", o(pre=.5, post=2.6, term=["increases", "decreases"], kw=[["kwinc", "increases"], ["kwdec", "decreases"]])),
 ("say", "s107", H, "People can help! In forest restoration, NParks teams remove plant C,", o(pre=.5, post=.1, term=["restoration"], kw=[["kwrest", "restoration"], ["sremove", "remove"]], **NP)),
 ("say", "s107b", H, "and replant the plants that grew there first.", o(pre=.6, post=.5, kw=[["sreplant", "replant"], ["sfirst", "first"]])),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50% guessing"),
 #      one wrong, this time LINE 3 (EP6 line 2, EP7 line 1): "The plants compete for food, water and space."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: plant C's seeds are dispersed by animals.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: plant C grows well in sunny and shaded areas.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: the plants compete for food, water and space.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Plants make their own food! They compete for water, sunlight, mineral salts and space.", o(pre=.2, kw=[["strike", "food"], ["fixw", "compete"]])),
 ("say", "n105", M, "Oops. Not food. Sunlight and mineral salts!", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", B, "Plant C grows faster, so it gets more water, sunlight, mineral salts and space than the plants around it.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; plot B at week twelve; YOU +1, Momo +1; Pip; Basil; card 2 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happened to the plants that were there first? Number two: fewer!", o(pre=.2, kw=[["anumber", "number"], ["a2", "fewer"]])),
 ("say", "a102", H, "Plant C got more of the water, sunlight, mineral salts and space.", o(pre=.6, kw=[["amore", "more"], ["a4", "water"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "Um... so more plants don't always help each other.", o(pre=.5, kw=[["aalw", "always"]])),
 ("say", "a105", B, "Not enough room for everyone. Noted.", o(pre=.5, kw=[["aroom", "room"], ["anoted", "noted"]])),
 *card(2, "m102", "As the number of plant C increases, the number of the other plants around it decreases.", P),
 # ---- THE PAYOFF: back on the corridor, the seedlings in a row of small pots, one each, in the sun; Pip waters them (SPLISH!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yplant"), ("wait", 1.4),
 ("say", "y101", P, "So THAT's how! One pot each: water, light, mineral salts and space for all!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yeach", "each"], ["yall", "all"]])),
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
