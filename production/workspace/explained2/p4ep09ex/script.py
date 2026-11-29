"""script.py: P4 EP9 "Solid, Liquid or Gas? Definite Shape, Definite Volume, Compressed | P4 Science", the seventh new-style "TheOneApp,
Explained" episode (about 3:39). Built line for line from the build-ready script (vault Plans/videos/P4-new/p4_ep09_explained_script.md,
29 Nov 2026; the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live", later EP15).
Modelled on P4 EP8 Explained (../p4ep08ex): the same hook, pick, ZOOM IN!, ride, side by side, answer, card and close. NO GLITCH in this
episode (the hook's quick beat is the trio's: Pip "is it safe?", Heart "no needles, caps on"); no costumes; no guest.
The ride ends on Heart's "Water cannot be compressed like air. POP!" (the POP! sound-word on that word).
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
KEYWORDS = ["Solid", "Liquid", "Gas", "Definite shape", "Definite volume"]   # = the 9B spelling list (TheOneApp spell-words.js), in the order they are first said: the shelf and the read-along

SEQ1 = [
 # ---- 0:00 THE HOOK: two capped syringes (one of air, one of water), a hand on each plunger, WHICH ONE CAN YOU SQUASH? (Heart at 0.3 s)
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "Two syringes. Caps on.", {"pre": .1, "post": .1, "kw": [["caps", "caps"]]}),
 ("say", "h002", H, "Which one can you squash?", o(pre=.6, post=.2, kw=[["squash", "squash"]])),
 # ---- the quick trio beat (no GLITCH): Pip careful, Heart reassures
 ("say", "p001", P, "Um... is it safe?", o(pre=.45)),
 ("say", "h005", H, "Plastic syringes, no needles, caps on. Safe!", o(pre=.45, post=.2, kw=[["needles", "needles"], ["capson", "caps"], ["safe", "safe"]])),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's sort matter into its three states.", o(pre=.5, post=.5)),
 # ---- the one pick: push the plungers: which one goes in? the air, the water, or both?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "Push the plungers. Which one goes in?", o(pre=.5, kw=[["push", "push"]])),
 ("say", "l102b", H, "The air, the water, or both?", o(pre=.5, kw=[["c1", "air"], ["c2", "water"], ["c3", "both"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Momo 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. Air. You squash air every time you pump a tyre. Obviously.", o(pre=.2)),
 ("say", "p102", M, "Two! Water! It's so splashy and squishy!", o(pre=.45)),
 ("say", "p103", P, "Three. Both. Neither one is hard like a solid.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the desk; SOLID (the block in a cup, then a box), LIQUID (200 ml from a tall glass into a
 #      wide bowl), GAS (the air from a small balloon into a big box: a soft glow stands in for the invisible air)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the desk
 ("say", "z102", H, "Matter comes in three states: solid, liquid and gas.", o(pre=.4, post=2.6, term=["solid"], kw=[["solid", "solid"], ["liquid", "liquid"], ["gas", "gas"]])),
 ("say", "z103", H, "First, a wooden block. In a cup, or in a box, it keeps its shape.", o(pre=.6, kw=[["wooden", "wooden"], ["incup", "cup"], ["inbox", "box"], ["keeps", "keeps"]])),
 ("say", "z104", H, "A solid has a definite shape and a definite volume.", o(pre=.6, post=2.0, term=["definite"], kw=[["dshape", "shape"], ["dvol", "volume"], ["kwds", "definite"], ["kwdv", "definite", 1]])),
 ("say", "z105", M, "But WHAT does definite mean?", o(pre=.5)),
 ("say", "z106", H, "Fixed. It doesn't change by itself.", o(pre=.5, kw=[["fixed", "fixed"], ["change", "change"]])),
 ("say", "z107", H, "Now, two hundred millilitres of water, from a tall glass into a wide bowl.", o(pre=.6, kw=[["hundred", "hundred"], ["tall", "tall"], ["wide", "wide"]])),
 ("say", "z108", H, "A liquid has a definite volume, but no definite shape.", o(pre=.6, post=2.0, term=["no definite shape"], kw=[["lvol", "volume"], ["lshape", "shape"], ["kwnds", "no"]])),
 ("say", "z109", P, "Um... it takes the shape of its container!", o(pre=.5)),
 ("say", "z110", H, "Now some air, from a small balloon into a big box.", o(pre=.6, kw=[["balloon", "balloon"], ["bigbox", "box"]])),
 ("say", "z111", H, "A gas has no definite shape and no definite volume. It spreads out to fill its container.", o(pre=.6, kw=[["gshape", "shape"], ["gvol", "volume"], ["spreads", "spreads"], ["gfill", "fill"]])),
 ("say", "z112", B, "So a gas fills any container you give it!", o(pre=.5)),
 # ---- THE RIDE INTO THE SYRINGE OF AIR (camera move 2): inside the barrel, the air all round the trio; the plunger slides in (CREAK!): the
 #      same air squashed into a smaller space: COMPRESSED; let go: it springs back (BOING!); next door, the water syringe will not move
 #      (CLUNK!); POP! back to size
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, into the syringe of air!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: through the cap into the barrel
 ("say", "r102", P, "Um... it's roomy in here.", o(pre=.4)),
 ("say", "r103", H, "The air fills the whole syringe. Now, the plunger is pushed in.", o(pre=.5, kw=[["fills", "fills"], ["pushed", "pushed"]], **RIDE)),
 ("say", "r104", M, "It's getting cosy!", o(pre=.45)),
 ("say", "r105", H, "The same air is squashed into a smaller space. The air is compressed.", o(pre=.5, post=2.0, kw=[["squashed", "squashed"], ["compressed", "compressed"]], **RIDE)),
 ("say", "r106", B, "Let go! Let go!", o(pre=.45)),
 ("say", "r107", H, "Let go, and the plunger springs back.", o(pre=.5, kw=[["springs", "springs"]], **RIDE)),
 ("say", "r108", H, "Now, next door, the syringe of water.", o(pre=.5, kw=[["nextdoor", "door"], ["rwater", "water"]], **RIDE)),
 ("say", "r109", P, "It won't move at all!", o(pre=.45)),
 ("say", "r110", H, "Water cannot be compressed like air. POP!", o(pre=.5, post=.3, kw=[["cannot", "cannot"], ["pop", "pop"]], **RIDE)),
 # ---- SIDE BY SIDE: the same 200 ml in a tall glass and a wide bowl; the two syringes after the push; a bicycle tyre being pumped
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Let's put them side by side. First, the water.", o(pre=.2, kw=[["sfirst", "first"]])),
 ("say", "s102", H, "Tall glass or wide bowl: the same two hundred millilitres.", o(pre=.6, kw=[["stall", "tall"], ["swide", "wide"], ["same", "same"]])),
 ("say", "s103", H, "Now the syringes, after the push.", o(pre=.6, kw=[["after", "after"]])),
 ("say", "s104", M, "The air one went in. The water one didn't!", o(pre=.5)),
 ("say", "s105", H, "That's why you can pump more air into a tyre that is already full of air.", o(pre=.5, kw=[["pump", "pump"], ["tyre", "tyre"], ["full", "full"]])),
 ("say", "s106", B, "Told you. Tyres!", o(pre=.5)),
 # ---- THE ANSWER: the pick and the score (YOU +1, Basil +1)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which plunger goes in? Number one: the air!", o(pre=.2, kw=[["one", "one"], ["aair", "air"]])),
 ("say", "a102", H, "A gas can be compressed. Water keeps its definite volume.", o(pre=.6, kw=[["acomp", "compressed"], ["akeeps", "keeps"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Water's not squishy after all!", o(pre=.5)),
 ("say", "a105", P, "And the solid kept its shape the whole time.", o(pre=.45, post=.6, kw=[["kept", "kept"]])),
 # ---- THE WORDS THAT EARN MARKS: the P3 MARK SENTENCE cards are back (the teacher, 29 Nov, EP9: "i also do not like the latest 'Say it with
 #      me' layout"): one sentence a card; the buddy beside it says "Say it with me!", then reads the card; the reader rotates (Pip, Momo, Basil, Pip)
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "m102", P, "Say it with me!", o(pre=.45)), ("wait", .6),
 ("say", "m103", P, "A solid has a definite shape and a definite volume.", o(pre=.2, post=.6)),
 ("say", "m102m", M, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m104", M, "A liquid has a definite volume but no definite shape. It takes the shape of its container.", o(pre=.2, post=.6)),
 ("say", "m102b", B, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m105", B, "A gas has no definite shape and no definite volume.", o(pre=.2, post=.6)),
 ("say", "m102p", P, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m106", P, "A gas can be compressed.", o(pre=.2, post=1.2)),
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
