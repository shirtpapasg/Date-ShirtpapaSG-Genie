"""script.py: P4 EP13 "Sources of Light: Natural and Man-Made | Which Things Make Their Own Light? | P4 Science", the eleventh new-style
"TheOneApp, Explained" episode (script about 4:11 before the key-word pops and the card holds). Built line for line from the build-ready
script v3 (vault Plans/videos/P4-new/p4_ep13_explained_script.md, 30 Nov 2026: + the spot-the-mistake beat, Pip's notes; v3: the five
Mark Sentence cards SPREAD through the episode: cards 1 and 2 at the end of ZOOM IN! (before its lead-in "Um... and fireflies?"), cards 3
and 4 after the side by side, card 5 after the answer; all five read by Basil (the script's reader); each card opens with its reader's own
"Say it with me!" (the brief, 30 Nov: one "Say it with me!" per card)).
Modelled on P4 EP12 Explained (../p4ep12ex): the same hook, pick, ZOOM IN!, ride, side by side, spot the mistake, answer, Mark Sentence
cards and close, the key-word shelf. NO GLITCH; no costumes; no guest.
THE SHELF AND THE READ-ALONG are the 13B spelling list (TheOneApp spell-words.js), the script's six comb words, each said in the episode,
in the order first said: SOURCE OF LIGHT, FIREFLY, ENERGY, NATURAL, LIGHTNING, MAN-MADE (no. 13's word + sentence pairs verbatim: Heart's
clips already in the app). The script's read-along named four; the shelf, the read-along and the comb are one list of six (the brief), so
the read-along reads all six. Every other line is the script's.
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
KEYWORDS = ["Source of light", "Firefly", "Energy", "Natural", "Lightning", "Man-made"]   # = the 13B spelling list (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v3): its own "Say it with me!", then the card read by Basil, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", B, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, B, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE HOOK: the void deck at night: the full Moon over the blocks, a mirror flashing on a pillar, a firefly by the hedge, a torch
 #      beam; WHICH ONES MAKE THEIR OWN LIGHT?
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "Tonight, lots of things are shining.", {"pre": .1, "post": .1, "kw": [["shining", "shining"]]}),
 ("say", "h002", H, "But which ones make their own light?", o(pre=.6, post=.2, kw=[["hown", "own"]])),
 # ---- the quick trio beat (no GLITCH): Pip switches on a torch (CLICK!), the beam lights the desk
 ("wait", .35), ("mark", "click"), ("wait", 1.0),
 ("say", "p001", P, "Um... much better.", o(pre=.3, post=.3)),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's sort out every light we can find.", o(pre=.5, post=.5)),
 # ---- the one pick: which one is a source of light: the Moon, a mirror, or a firefly?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "Which one is a source of light?", o(pre=.5, post=2.2, term=["source of light"], kw=[["kwsrc", "source"]])),
 ("say", "l102b", H, "The Moon, a mirror, or a firefly?", o(pre=.5, post=2.4, term=["firefly"], kw=[["c1", "moon"], ["c2", "mirror"], ["c3", "firefly"], ["kwff", "firefly"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Basil 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! The Moon! It glows every night!", o(pre=.2)),
 ("say", "p102", B, "Two. A mirror. It's so bright. Obviously.", o(pre=.45)),
 ("say", "p103", P, "Three. A firefly. It makes its own light.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the torch: LIGHT IS A FORM OF ENERGY, SOURCE OF LIGHT, NATURAL, MAN-MADE, the mirror
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto Pip's torch
 ("say", "z102", H, "Light is a form of energy. It lets us see.", o(pre=.4, post=1.6, term=["energy"], kw=[["kwen", "energy"], ["see", "see"]])),
 ("say", "z103", H, "This torch gives out its own light. It is a source of light.", o(pre=.6, kw=[["zown", "own"], ["zsrc", "source"]])),
 ("say", "z104", H, "Some sources of light are natural. People didn't make them.", o(pre=.6, post=1.6, term=["natural"], kw=[["kwnat", "natural"], ["people", "people"]])),
 ("say", "z105", H, "The Sun, the stars, and lightning are natural sources of light.", o(pre=.6, post=1.8, term=["lightning"], kw=[["zsun", "sun"], ["zstars", "stars"], ["kwlit", "lightning"]])),
 ("say", "z106", M, "But WHAT about the ones people make?", o(pre=.5)),
 ("say", "z107", H, "Those are man-made sources: a torch, a lamp, a candle flame.", o(pre=.5, post=1.8, term=["man-made"], kw=[["kwman", "man-made"], ["ztorch", "torch"], ["zlamp", "lamp"], ["zcandle", "candle"]])),
 ("say", "z108", B, "And my mirror? It's super bright!", o(pre=.5)),
 ("say", "z109", H, "A mirror gives out no light of its own. It only bounces light back.", o(pre=.5, post=.3, kw=[["zno", "no"], ["bounce", "bounces"]])),
 # ---- MARK SENTENCE CARDS 1 and 2 of 5 (v3: the end of ZOOM IN!, before its lead-in into the ride); Basil reads them
 *card(1, "m101", "Light is a form of energy."),
 *card(2, "m102", "A source of light gives out its own light."),
 ("say", "z110", P, "Um... and fireflies?", o(pre=.5)),
 ("say", "z111", H, "Let's go and see!", o(pre=.4, post=.2)),
 # ---- THE RIDE WITH A FIREFLY (camera move 2): shrink onto a firefly's back; over a mangrove at night; its tail blinks; a tree full of
 #      fireflies; a deep-sea fish with its own light; POP! back to size
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a firefly!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: onto the firefly's back
 ("say", "r102", P, "Um... does it know where it's going?", o(pre=.4)),
 ("say", "r103", H, "Off we fly, over a mangrove at night.", o(pre=.5, kw=[["fly", "fly"], ["mangrove", "mangrove"]], **RIDE)),
 ("say", "r104", M, "Its tail is glowing! On, off, on!", o(pre=.45, kw=[["on1", "on"], ["off", "off"], ["on2", "on", 1]])),
 ("say", "r105", H, "A firefly makes its own light. It's a living source of light.", o(pre=.5, kw=[["rown", "own"], ["living", "living"]], **RIDE)),
 ("say", "r106", B, "Look! The whole tree is twinkling!", o(pre=.45)),
 ("say", "r107", H, "Fireflies are natural sources of light. Nobody made them glow.", o(pre=.5, kw=[["rnat", "natural"], ["nobody", "nobody"]], **RIDE)),
 ("say", "r108", H, "Far away, in the deep sea, some animals make their own light too.", o(pre=.5, kw=[["deep", "deep"], ["animals", "animals"]], **RIDE)),
 ("say", "r109", P, "Wow. Time to fly home! POP!", o(pre=.5, post=.5, kw=[["pop", "pop"]])),
 # ---- SIDE BY SIDE: SUN vs LAMP, LIGHTNING vs TORCH, NATURAL vs MAN-MADE, FIREFLY vs CANDLE FLAME; the dark-box test: FIREFLY (a source of
 #      light) vs MIRROR (not a source)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Let's sort them, side by side.", o(pre=.2, kw=[["sort", "sort"]])),
 ("say", "s102", H, "The Sun, and a lamp. Lightning, and a torch.", o(pre=.5, kw=[["ssun", "sun"], ["slamp", "lamp"], ["slit", "lightning"], ["storch", "torch"]])),
 ("say", "s103", M, "Natural on this side, man-made on that side!", o(pre=.5, kw=[["snat", "natural"], ["sman", "man-made"]])),
 ("say", "s104", H, "A firefly, and a candle flame.", o(pre=.5, kw=[["sff", "firefly"], ["scan", "candle"]])),
 ("say", "s105", H, "Now, the dark box test. A firefly, and a mirror.", o(pre=.5, kw=[["box", "box"], ["bff", "firefly"], ["bmir", "mirror"]])),
 ("say", "s106", P, "The firefly glows. The mirror can't be seen at all!", o(pre=.5, kw=[["glows", "glows"], ["seen", "seen"]])),
 ("say", "s107", B, "So my mirror was just borrowing light.", o(pre=.5, post=.3)),
 # ---- MARK SENTENCE CARDS 3 and 4 of 5 (v3: after the side by side); Basil reads them
 *card(3, "m103", "The Sun, the stars, lightning and fireflies are natural sources of light."),
 *card(4, "m104", "A torch, a lamp and a candle flame are man-made sources of light."),
 # ---- SPOT THE MISTAKE (v2): Pip's MY NOTES easel, one mistake ("A shiny spoon is a source of light."); cross your arms (the ring);
 #      "is" struck through in red, "is not" written above it in green; Momo reads the mark sentence; YOU +1 (the buddies nothing)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: light is a form of energy.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: a shiny spoon is a source of light.", o(pre=.5, kw=[["l2", "two"], ["spoon", "spoon"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "A spoon gives out no light of its own. It only bounces light back.", o(pre=.2, kw=[["strike", "spoon"], ["fixw", "no"], ["nbounce", "bounces"]])),
 ("say", "n105", P, "Oops. Shiny doesn't mean it makes light.", o(pre=.5)),
 ("say", "n106", M, "A source of light gives out its own light.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Pip +1)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which one is a source of light? Number three: the firefly!", o(pre=.2, kw=[["three", "three"], ["aff", "firefly"]])),
 ("say", "a102", H, "The Moon and the mirror give out no light of their own.", o(pre=.6, kw=[["amoon", "moon"], ["amir", "mirror"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Wait. The Moon isn't a source of light?", o(pre=.5)),
 ("say", "a105", H, "It reflects light from the Sun. That's our next adventure!", o(pre=.5, post=.3, kw=[["asun", "sun"], ["next", "next"]])),
 # ---- MARK SENTENCE CARD 5 of 5 (v3: after the answer); Basil reads it
 *card(5, "m105", "The Moon and a mirror are not sources of light."),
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
