"""script.py: P4 EP2 "Plant System: Leaves, Stem, Roots, Absorb, Transport | Where Does a Plant Get Its Food? | P4 EP2", a NEW
TheOneApp, Explained episode for P4 EP2 (30 Nov 2026; the old story version GxL7QnGjaMc stays live). Built line for line from the build-ready
script (vault Plans/videos/P4-new/p4_ep02_explained_script.md, written to the v6 rules): the cold open in an HDB corridor by day (Basil presses
a biscuit into the soil of his potted sweet basil plant: "It eats from the soil, so... one biscuit!"; Pip and Momo come in; Heart: "Hello,
I'm Heart! Hmm... where does a plant get its food? Let's investigate!"); the four Mark Sentence cards each ALONE (card 1 after Momo's gases
line, card 2 after the roots, card 3 straight after the ride, card 4 after the answer), read by Pip; the spot the mistake on Momo's notes
("The stem only holds the plant upright." -> "holds the plant upright and transports water, mineral salts and food"); THE PAYOFF (Basil drops
the soil biscuit in the bin, the pot in the sun by the railing, waters the soil, eats a clean biscuit himself); the like and subscribe line
after "Now you know!". No GLITCH; no costumes; no guest (the plant has no face); the buddies wear no items (Pip has no goggles).
The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "flow" (Flow Rush), tint "water": a ride in a drop of water
from the soil, into a root, up the stem, into a leaf.
THE SHELF AND THE READ-ALONG are P4 list 2 (TheOneApp spell-words.js): LEAVES, STEM, TRANSPORT, ROOTS, ABSORB, MINERAL SALTS, in the order
first said (all six P4 no. 2's pairs verbatim, with Heart's clips).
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
KEYWORDS = ["Leaves", "Stem", "Transport", "Roots", "Absorb", "Mineral salts"]   # = P4 spelling list 2 (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v6): Pip's own "Say it with me!", then the card read by Pip, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", P, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, P, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: an HDB corridor by day; Basil presses a biscuit into the soil of his potted sweet basil plant (his plain pointing
 #      painting, the biscuit at his paw); WHERE DOES A PLANT GET ITS FOOD? and SQUISH! from the first frame; Pip and Momo have come in (a
 #      cut); Heart arrives. No key word is said here.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "Lunch for my basil plant! It eats from the soil, so... one biscuit!", {"pre": .2, "post": .3, "kw": [["olunch", "lunch"], ["osoil", "soil"], ["obiscuit", "biscuit"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "A biscuit? Do plants even eat biscuits?", o(pre=.45, kw=[["oeat", "eat"]])),
 ("say", "o004", P, "Hmm... maybe it's thirsty, not hungry?", o(pre=.45, post=.3, kw=[["othirsty", "thirsty"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... where does a plant get its food? Let's investigate!", o(pre=.3, post=1.0, kw=[["hfood", "food"], ["hinv", "investigate"]])),
 # ---- the one pick: where does a basil plant's food come from? 1 it makes its own, 2 from the soil, 3 the water we give it
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Basil's basil plant needs food. Where does its food come from?", o(pre=.5, post=.3, kw=[["lneeds", "needs"], ["lwhere", "where"]])),
 ("say", "l103", H, "One: it makes its own. Two: it comes from the soil.", o(pre=.5, post=.2, kw=[["c1", "one"], ["c2", "two"]])),
 ("say", "l104", H, "Three: it's the water we give it.", o(pre=.4, post=.3, kw=[["c3", "three"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Basil 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One. It makes its own, using light!", o(pre=.2)),
 ("say", "p102", B, "Two. From the soil. Obviously.", o(pre=.45)),
 ("say", "p103", P, "Three! Plants drink water all day. That's their food!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the basil plant, on a plain backdrop, its pot and soil cut away; a plant is a system; LEAVES
 #      (light streams onto them); the leaf's underside (tiny openings, gases in and out); card 1; STEM (holds it upright); TRANSPORT (the
 #      see-through stem); Basil: but WHAT happens down in the soil?; ROOTS (hold it firmly); ABSORB and MINERAL SALTS (the root tip); card 2
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the plant
 ("say", "z102", H, "A plant is a system. Its parts each have a job.", o(pre=.4, kw=[["zsystem", "system"], ["zjob", "job"]])),
 ("say", "z103", H, "First, the leaves. Leaves make food for the plant, using light.", o(pre=.5, post=.6, term=["leaves"], kw=[["kwleaves", "leaves"], ["zfood", "food"], ["zlight", "light"]])),
 ("say", "z104", M, "And tiny openings let gases in and out of the leaves!", o(pre=.45, kw=[["zopen", "openings"], ["zgases", "gases"]])),
 *card(1, "m101", "The leaves take in and give out gases through tiny openings."),
 ("say", "z105", H, "Next, the stem. The stem holds the plant upright, so its leaves can get light.", o(pre=.4, term=["stem"], kw=[["kwstem", "stem"], ["zupright", "upright"], ["zlight2", "light"]])),
 ("say", "z106", H, "Its second job: to transport water and food to all parts of the plant.", o(pre=.5, post=.6, term=["transport"], kw=[["kwtransport", "transport"], ["zwater", "water"], ["zfood2", "food"], ["zall", "all"]])),
 ("say", "z107", B, "But WHAT happens down in the soil?", o(pre=.45)),
 ("say", "z108", H, "Last, the roots. Roots hold the plant firmly in the ground.", o(pre=.5, term=["roots"], kw=[["kwroots", "roots"], ["zfirm", "firmly"]])),
 ("say", "z109", H, "Roots also absorb water and mineral salts from the soil.", o(pre=.5, post=3.4, term=["absorb", "mineral salts"], kw=[["kwabsorb", "absorb"], ["kwmineral", "mineral"], ["zsoil", "soil"]])),
 *card(2, "m102", "The roots hold the plant firmly in the ground and absorb water and mineral salts."),
 # ---- THE RIDE IN A DROP OF WATER (camera move 2): the Flow Rush shrink into a drop beside a root tip; the root absorbs it (SLURP!); up the
 #      stem like a lift (WHOOSH!); into a leaf, light, food made (TWINKLE!); the food goes from the leaves to all parts; POP! back; card 3
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop into a drop of water, everyone, and shrink!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Whoa! We're in the soil, right next to a root!", o(pre=.4, kw=[["rsoil", "soil"], ["rroot", "root"]])),
 ("say", "r103", H, "The root absorbs the water, with the mineral salts in it.", o(pre=.5, kw=[["rabsorbs", "absorbs"], ["rsalts", "salts"]], **RIDE)),
 ("say", "r104", B, "Going up! This stem is like a lift!", o(pre=.45, kw=[["rup", "up"], ["rlift", "lift"]])),
 ("say", "r105", H, "The stem transports water and mineral salts up to the leaves.", o(pre=.5, kw=[["rtransports", "transports"], ["rleaves", "leaves"]], **RIDE)),
 ("say", "r106", M, "We're in a leaf! It's using light to make food.", o(pre=.45, kw=[["rlight", "light"], ["rfood", "food"]])),
 ("say", "r107", H, "Then the stem transports the food from the leaves to all parts of the plant.", o(pre=.5, kw=[["rfood2", "food"], ["rall", "all"]], **RIDE)),
 ("say", "r108", P, "Time to get out! POP!", o(pre=.45, post=.9, kw=[["pop", "pop"]])),   # his "POP!" cues the kit's POP! back
 ("mark", "popmove"), ("wait", 1.75 + .9),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(3, "m103", "The stem holds the plant upright and transports water, mineral salts and food."),
 # ---- SIDE BY SIDE: ROOTS · STEM · LEAVES, two jobs each; Basil: no food from the soil?; FROM THE SOIL vs MADE IN THE LEAVES; Momo: a system
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Roots, stem and leaves: two jobs each.", o(pre=.2, kw=[["sside", "side"], ["sroots", "roots"], ["sstem", "stem"], ["sleaves", "leaves"], ["sjobs", "jobs"]])),
 ("say", "s102", B, "So the soil gives water and mineral salts. But no food?", o(pre=.45, kw=[["sfood", "food"]])),
 ("say", "s103", H, "That's right. From the soil: water and mineral salts. In the leaves: food is made.", o(pre=.5, kw=[["ssoil", "soil"], ["sleaves2", "leaves"], ["smade", "made"]])),
 ("say", "s104", M, "And all three parts work together. A plant is a system!", o(pre=.45, kw=[["stogether", "together"], ["ssystem", "system"]])),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, one mistake ("The stem only holds the plant upright."); cross your arms (the ring); struck
 #      through in red, rewritten in green (Pip says why: the ride); Momo shy; Basil reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: leaves make food for the plant.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: the stem only holds the plant upright.", o(pre=.6, kw=[["l2", "two"], ["nonly", "only"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "We rode up the stem! It transports water and food too.", o(pre=.2, kw=[["strike", "rode"], ["fixw", "transports"]])),
 ("say", "n105", M, "Oops. I forgot our ride already!", o(pre=.5)),
 ("say", "n106", B, "The stem holds the plant upright and transports water, mineral salts and food.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1; a plant makes its own food in its leaves; biscuits are for buddies; YOU +1, Momo +1; Pip; Basil (RIMSHOT); card 4
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, where does a plant get its food? Number one: it makes its own!", o(pre=.2, kw=[["anumber", "number"], ["a1", "one"]])),
 ("say", "a102", H, "A plant makes its own food in its leaves, using light. Biscuits are for buddies!", o(pre=.6, kw=[["afood", "food"], ["aleaves", "leaves"], ["alight", "light"], ["abisc", "biscuits"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "So water isn't food. The roots absorb it, and the stem carries it up!", o(pre=.5, kw=[["awater", "water"], ["aroots", "roots"], ["acarries", "carries"]])),
 ("say", "a105", B, "My plant makes its own lunch? Show-off!", o(pre=.5, kw=[["alunch", "lunch"]])),
 *card(4, "m104", "A plant makes its own food in its leaves, using light."),
 # ---- THE PAYOFF: back in the corridor; the soil biscuit into the bin, the pot in the sun by the railing (on the floor); he waters the soil
 #      (SPLOSH!) and eats a clean biscuit from the packet himself (CRUNCH!): "So THAT's how!"
 ("scene", "payoff"), ("wait", .3), ("mark", "ybin"), ("wait", 2.2),
 ("say", "y101", B, "So THAT's how! Light for the leaves, water for the roots. The biscuits are mine!", o(pre=.5, post=.9, kw=[["ylight", "light"], ["ywater", "water"], ["yroots", "roots"], ["ymine", "mine"]])),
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
