"""script.py: P4 EP11 "How to Measure Volume: Measuring Cylinder, Eye Level, Displacement | P4 Science", the ninth new-style
"TheOneApp, Explained" episode (script about 4:04 before the key-word pops and the card holds). Built line for line from the build-ready
script v2 (vault Plans/videos/P4-new/p4_ep11_explained_script.md, 30 Nov 2026: + the spot-the-mistake beat, Momo's notes).
Modelled on P4 EP10 Explained (../p4ep10ex): the same hook, pick, ZOOM IN!, ride, side by side, spot the mistake, answer, Mark Sentence
cards and close, the key-word shelf. NO GLITCH; no costumes; no guest.
THE SHELF AND THE READ-ALONG are the 11B spelling list (TheOneApp spell-words.js), which can hold only words that already have Heart's
spelling clips (the Heart clip kit was not there on 30 Nov): VOLUME, MEASURING CYLINDER, MILLILITRE, CUBIC CENTIMETRE, WATER LEVEL (no. 11's
word + sentence pairs). EYE LEVEL (its only clip says "the top of the red liquid") and DISPLACES (no clip) stay plain labels.
The one change of words, so every shelf word is said where it pops: s103 "Now before and after. Fifty, then eighty." became "Now the water
level, before and after. Fifty, then eighty." (WATER LEVEL pops there; the ride, where the level rises, hides the shelf).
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
        k = slug(w); out += [("say", "hk_" + k, H, w + ".", {"pre": 0}), ("unison", "uk_" + k, w + ".", {"pre": .25, "post": .4, "quiet": True})]
    return out + [("say", "h864", H, "Well done!", {"pre": .2, "post": .7})]
NYK = [("scene", "nyk"),
 ("unison", "u1300", "Say it with us!", {"pre": .7}), ("wait", .8),
 ("say", "h1304a", H, "Ready?", {"pre": 0}),
 ("say", "h1304o", H, "One!", {"pre": .45}),
 ("say", "h1304t", H, "two!", {"after": ["h1304o", 1.0]}),
 ("say", "h1305", H, "Now you know!", {"after": ["h1304t", 1.0], "shout": True}),
 ("unison", "u1305", "Now you know!", {"sync": True, "crowd": "h1305"}),
 ("wait", 4.0)]
KEYWORDS = ["Volume", "Measuring cylinder", "Millilitre", "Cubic centimetre", "Water level"]   # = the 11B spelling list (TheOneApp spell-words.js), in the order they pop: the shelf and the read-along

SEQ1 = [
 # ---- 0:00 THE HOOK: a bumpy rock on a thin string lowered into a tall measuring cylinder (SPLOOSH!), HOW MUCH SPACE DOES THIS ROCK TAKE UP?
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "A bumpy rock.", {"pre": .1, "post": .1, "kw": [["rock", "rock"]]}),
 ("say", "h002", H, "How much space does it take up?", o(pre=.6, post=.2, kw=[["space", "space"]])),
 # ---- the quick trio beat (no GLITCH): Basil sure (a ruler), Pip careful
 ("say", "p001", B, "Easy. I'll measure it with my ruler!", o(pre=.45, kw=[["ruler", "ruler"]])),
 ("say", "p002", P, "Um... which side?", o(pre=.45, post=.2)),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's measure volume with water.", o(pre=.5, post=.5)),
 # ---- the one pick: the water at 50, the rock in, 80: the rock's volume is 80, 50 or 30 millilitres?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "The water is at fifty. We lower the rock in, and it rises to eighty.", o(pre=.5, kw=[["w50", "fifty"], ["lower", "lower"], ["w80", "eighty"]])),
 ("say", "l102b", H, "What is the rock's volume? Eighty, fifty, or thirty millilitres?", o(pre=.5, kw=[["c1", "eighty"], ["c2", "fifty"], ["c3", "thirty"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Pip 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. Eighty. The number at the top. Obviously.", o(pre=.2)),
 ("say", "p102", P, "Two. Fifty? The water we started with.", o(pre=.45)),
 ("say", "p103", M, "Three! Thirty! The rise is the rock!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the cylinder's scale; VOLUME, the MEASURING CYLINDER, MILLILITRES, 1 ml = 1 cubic
 #      centimetre, the scale's steps, the curved surface (read the bottom), EYE LEVEL
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the cylinder
 ("say", "z102", H, "Volume is the amount of space an object occupies.", o(pre=.4, post=1.4, term=["volume"], kw=[["kwvol", "volume"], ["vspace", "space"], ["occupies", "occupies"]])),
 ("say", "z103", H, "A measuring cylinder measures the volume of a liquid, in millilitres.", o(pre=.6, post=2.0, term=["measuring cylinder"], kw=[["kwmc", "measuring"], ["liquid", "liquid"], ["kwml", "millilitres"]])),
 ("say", "z104", H, "One millilitre is the same as one cubic centimetre.", o(pre=.6, post=1.6, term=["cubic centimetre"], kw=[["onemil", "millilitre"], ["kwcc", "cubic"]])),
 ("say", "z105", H, "Each mark on the scale is a step. Count the marks carefully.", o(pre=.6, kw=[["step", "step"], ["count", "count"]])),
 ("say", "z106", P, "Um... the water's surface is curved!", o(pre=.5, kw=[["curved0", "curved"]])),
 ("say", "z107", H, "Yes! Read it at the bottom of the curved surface.", o(pre=.5, kw=[["bottom", "bottom"], ["curved", "curved"]])),
 ("say", "z108", H, "And always read it with your eye level with the water.", o(pre=.6, kw=[["eye", "eye"], ["withwater", "water"]])),
 ("say", "z109", M, "But WHY at eye level?", o(pre=.5)),
 ("say", "z110", H, "Look from above or below, and the reading looks wrong. We'll compare soon!", o(pre=.5, post=.4, kw=[["above", "above"], ["below", "below"], ["soon", "compare"]])),
 # ---- THE RIDE ON THE ROCK (camera move 2): shrink onto the rock; down into the water (SPLOOSH!); the water moves aside and rises (GLUG!);
 #      fully under, the level stops at 80 (DING!); the rock displaces 30 ml (POP! back to size)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop onto the rock, everyone, and shrink!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: onto the rock
 ("say", "r102", P, "Um... is this rock waterproof?", o(pre=.4)),
 ("say", "r103", H, "Down we go, into the water!", o(pre=.5, kw=[["down", "down"], ["into", "water"]], **RIDE)),
 ("say", "r104", B, "The water's moving out of our way!", o(pre=.45, kw=[["moving", "moving"]])),
 ("say", "r105", H, "The rock occupies space. It pushes the water aside.", o(pre=.5, kw=[["occ2", "occupies"], ["pushes", "pushes"]], **RIDE)),
 ("say", "r106", M, "And the water has nowhere to go but up!", o(pre=.45, kw=[["up", "up"]])),
 ("say", "r107", H, "The rock must be fully under the water. Now read the new level.", o(pre=.5, post=.3, kw=[["fully", "fully"], ["newlvl", "read"]], **RIDE)),
 ("say", "r108", H, "The rock displaces thirty millilitres of water. POP!", o(pre=.5, post=.5, kw=[["displaces", "displaces"], ["pop", "pop"]], **RIDE)),
 # ---- SIDE BY SIDE: three eyes (from above, eye level, from below); the water level before and after (50, 80): 80 - 50 = 30 ml = 30 cm3;
 #      a big rock and a small rock in two cylinders
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "First, where to look. Three eyes, one cylinder.", o(pre=.2, kw=[["s3eyes", "three"]])),
 ("say", "s102", H, "From above, or from below, the reading is wrong. At eye level, it's right.", o(pre=.5, kw=[["sabove", "above"], ["sbelow", "below"], ["seye", "eye"]])),
 ("say", "s103", H, "Now the water level, before and after. Fifty, then eighty.", o(pre=.6, post=1.4, kw=[["kwwl", "water"], ["before", "before"], ["s50", "fifty"], ["s80", "eighty"]])),
 ("say", "s104", M, "Eighty take away fifty is thirty!", o(pre=.5, kw=[["s30", "thirty"]])),
 ("say", "s105", H, "Now a big rock and a small rock, in two cylinders.", o(pre=.5, kw=[["big", "big"], ["small", "small"]])),
 ("say", "s106", B, "The big one made the water go higher!", o(pre=.5)),
 ("say", "s107", H, "It displaces more water, so it has a bigger volume.", o(pre=.5, post=.4, kw=[["more", "more"], ["bigger", "bigger"]])),
 # ---- SPOT THE MISTAKE (v2, 30 Nov): Momo's MY NOTES easel, one mistake (read the TOP of the curved surface); cross your arms (the 5 s
 #      ring); "top" struck through in red, "bottom" written above it in green; Basil reads the mark sentence; YOU +1 (the buddies score
 #      nothing on a buddy's mistake)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: volume is measured in millilitres.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: read at eye level, at the top of the curved surface.", o(pre=.5, kw=[["l2", "two"], ["top", "top"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "Um... the water curves up at the glass. Read the bottom!", o(pre=.2, kw=[["strike", "curves"], ["glass", "glass"], ["fixw", "bottom"]])),
 ("say", "n105", M, "Oops. The bottom, not the top!", o(pre=.5)),
 ("say", "n106", B, "Read a measuring cylinder at eye level, at the bottom of the curved surface.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Momo +1)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what is the rock's volume? Number three: thirty millilitres!", o(pre=.2, kw=[["three", "three"], ["thirty", "thirty"]])),
 ("say", "a102", H, "Eighty is the water and the rock. Fifty is the water alone.", o(pre=.6, kw=[["a80", "eighty"], ["a50", "fifty"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", B, "So eighty was the water AND the rock.", o(pre=.5)),
 ("say", "a105", P, "After, take away before!", o(pre=.45, post=.6)),
 # ---- THE WORDS THAT EARN MARKS: the P3 MARK SENTENCE cards, one sentence a card, all read by Momo (one "Say it with me!" first); each
 #      card holds about 2.5 s after its sentence (post 3.0 x .75 + the next pre)
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "m102m", M, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m103", M, "Volume is the amount of space an object occupies.", o(pre=.2, post=3.0)),
 ("say", "m104", M, "Volume is measured in millilitres or cubic centimetres.", o(pre=.5, post=3.0)),
 ("say", "m105", M, "Read a measuring cylinder at eye level, at the bottom of the curved surface.", o(pre=.5, post=3.0)),
 ("say", "m106", M, "The volume of the rock is the volume of water it displaces.", o(pre=.5, post=3.0)),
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
