"""script.py: P6 EP3 "Photosynthesis: Chlorophyll, Tiny Openings | How Did the Tree Grow Without Eating Soil? | P6 EP3", the NEW TheOneApp,
Explained episode for P6 EP3 (10 Dec 2026), the first P6 run in this format. Built line for line from the build-ready script (vault
Plans/videos/P6-new/p6_ep03_explained_script.md, 30 Nov 2026, v6 format) on the template ../p5ep21ex/ (copied; never edited). It REPLACES the
old P6 no. 2 film "How Does A Leaf Make Food From Light?" (iOs97wrKzxY) IN THE APP ONLY (the new no. 3 entry, was: 'iOs97wrKzxY'); the old
film stays live on YouTube and is never deleted, hidden or moved here.
The cold open in the school garden (Basil spoons soil into a potted rain tree sapling as if feeding it, a bag of garden soil beside him;
DO TREES EAT SOIL? and SCOOP! from the first frame; Pip and Momo have come in; Heart: "Hello, I'm Heart! Hmm... do trees eat soil? Let's
investigate!"); the pick (the willow in its pot for five years: where did its food come from? 1 it made its own food (right: Pip), 2 it ate
the soil (Basil, the cold open's wrong idea), 3 from the water only (Momo)); ZOOM IN! on a leaf (CHLOROPHYLL, PHOTOSYNTHESIS, TINY OPENINGS,
CARBON DIOXIDE, OXYGEN); the ride up the stem into the leaf (Flow Rush, tint water, the README's P6 Ch 1 style); IN / OUT side by side; the
spot the mistake on PIP's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 2 ("Leaves take in oxygen and give out carbon
dioxide for photosynthesis." -> "Leaves take in carbon dioxide and give out oxygen."); line 1 the script's ("chlorophyll traps light for
photosynthesis"), line 3 written at build time from the side by side ("the soil gives a plant water and mineral salts"; it gives nothing of
the pick away); Momo reads the mark sentence strip (1.11's second sentence, as the script); THE PAYOFF (the same garden, Basil puts the
soil bag away, waters the sapling (GLUG!) and turns it to the sunshine: "So THAT's how! Light, water and air. You make your own lunch,
little tree!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the scientist of the willow story is
never shown or named); the buddies wear no items and never run.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact reads it; the script's draft had Basil read all three): card 1 (1.10, "Light is
absorbed by a green substance called chlorophyll, which is usually found in leaves.") MOMO (her pick was "from the water only": the leaf's
green chlorophyll and the light are what she learns here); card 2 (1.9, "Photosynthesis is a process whereby plants use water, carbon dioxide
and light to produce sugar and oxygen.") PIP (he asked it in the ride: "so the food is made from water, air and light?"); card 3 (1.12,
"Plants use light, water and carbon dioxide to produce sugar and oxygen during photosynthesis.") BASIL (his pick, "it ate the soil", just put
right). Cards 1 and 2 are read in two breaths (the script), two voice lines each, the card held whole. Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS (the script's spell-words.js comb no. 3), in the order first said:
CHLOROPHYLL (z102), PHOTOSYNTHESIS (z103), TINY OPENINGS (z104), CARBON DIOXIDE and OXYGEN (z106). No key word is said in the cold open.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line; Basil's garden spoon (cold open) and watering can (payoff) are held only in his sitting (talking) painting.
P6 words (README, binding): "tiny openings", never stomata; never particles, molecules or atoms; masses only as "mass", no numbers.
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
KEYWORDS = ["Chlorophyll", "Photosynthesis", "Tiny openings", "Carbon dioxide", "Oxygen"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 3), in the order first said (= the pop order)

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact. text2: the sentence's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the school garden: Basil spoons soil into a potted rain tree sapling (SCOOP!), a bag of garden soil beside him;
 #      DO TREES EAT SOIL? from the first frame; Pip and Momo have come in (a cut); Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", B, "Lunchtime, little tree! Plants eat soil. More soil, more tree. Obviously.", {"pre": .2, "post": .5, "kw": [["olunch", "lunchtime"], ["osoil", "soil"], ["omore", "more"], ["oobv", "obviously"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh, maybe it just drinks lots of water?", o(pre=.45, kw=[["owater", "water"]])),
 ("say", "o004", P, "Um... I've never seen a tree chew.", o(pre=.45, post=.3, kw=[["ochew", "chew"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... do trees eat soil? Let's investigate!", o(pre=.3, post=1.2, kw=[["hsoil", "soil"], ["hinv", "investigate"]])),
 # ---- the one pick: the willow in its pot for five years: where did its food come from?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Long ago, a scientist grew a willow tree in a pot of soil for five years, and only watered it.", o(pre=.5, post=.4, kw=[["lwillow", "willow"], ["lpot", "pot"], ["lfive", "five"], ["lwatered", "watered"]])),
 ("say", "l103", H, "The tree gained a lot of mass. The soil's mass hardly changed. Where did the food come from?", o(pre=.5, post=.5, kw=[["ltree", "tree"], ["lsoil", "soil's"], ["lwhere", "where"]])),
 ("say", "l104", H, "It made its own, it ate the soil, or it came from the water only?", o(pre=.5, post=.4, kw=[["c1", "made"], ["c2", "ate"], ["c3", "came"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 2, Momo 3, Pip 1: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "Two. It ate the soil. Trees are hungry. Obviously.", o(pre=.2)),
 ("say", "p102", M, "Three! Water! It got watered every day!", o(pre=.45)),
 ("say", "p103", P, "One. Um... it made its own food. The soil stayed the same.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the trio by the sapling; ZOOM IN on a leaf (the dive into one green leaf); the leaf glowing green
 #      (CHLOROPHYLL pops); light trapped in the green (PHOTOSYNTHESIS pops); card 1 (Momo); the underside: rows of tiny openings
 #      (TINY OPENINGS pops); Momo: tiny doors!; CARBON DIOXIDE in, OXYGEN out (both pop)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN on a leaf!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"], ["zleaf", "leaf"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into one green leaf
 ("say", "z102", H, "A leaf is green because of a green substance called chlorophyll.", o(pre=.4, post=2.4, term=["chlorophyll"], kw=[["zgreen", "green"], ["kwchl", "chlorophyll"]])),
 ("say", "z103", H, "Chlorophyll traps light, so the leaf can make food. This is photosynthesis.", o(pre=.5, post=2.4, term=["photosynthesis"], kw=[["ztrap", "traps"], ["zfood", "food"], ["kwphoto", "photosynthesis"]])),
 *card(1, "m101", "Light is absorbed by a green substance called chlorophyll,", M, "which is usually found in leaves."),
 ("say", "z104", H, "Now turn the leaf over. See these tiny openings?", o(pre=.4, post=2.4, term=["tiny", "openings"], kw=[["zturn", "turn"], ["kwtiny", "tiny"]])),
 ("say", "z105", M, "Ooh! Tiny doors!", o(pre=.45, post=.3, kw=[["zdoors", "doors"]])),
 ("say", "z106", H, "Carbon dioxide from the air goes in through them, and oxygen comes out.", o(pre=.45, post=2.4, term=["carbon", "oxygen"], kw=[["kwco2", "carbon"], ["zin", "in"], ["kwox", "oxygen"], ["zout", "out"]])),
 # ---- THE RIDE UP THE STEM (camera move 2): the sapling in its pot; the Flow Rush shrink into the roots (tint water); the trio on a water
 #      drop riding up the stem (WHOOSH!); inside the leaf: water arrives, carbon dioxide drifts in through a tiny opening; the green glows,
 #      SUGAR chips form, OXYGEN drifts out (FIZZ!); a sugar chip, oxygen out into the air; Pip and Momo by a sugar chip; Basil: time to go!
 #      (they wave); the Flow Rush POP! back; card 2 (Pip)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride up the stem into the leaf!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rstem", "stem"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Whoa! We're going up with the water!", o(pre=.4, kw=[["rup", "up"]])),
 ("say", "r103", H, "Water comes up from the roots. Carbon dioxide comes in from the air.", o(pre=.5, post=.4, kw=[["rwater", "water"], ["rco2", "carbon"], ["rair", "air"]])),
 ("say", "r104", H, "The chlorophyll traps the light, and the leaf makes sugar and oxygen!", o(pre=.45, post=.4, kw=[["rtrap", "traps"], ["rsugar", "sugar"], ["rox", "oxygen"]])),
 ("say", "r105", H, "The sugar is the plant's food. The oxygen goes out into the air.", o(pre=.45, post=.4, kw=[["rfood", "food"], ["rout", "out"]])),
 ("say", "r106", P, "Um... so the food is made from water, air and light?", o(pre=.45, post=.3, kw=[["rlight", "light"]])),
 ("say", "r107", B, "Time to go. Hold on!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(2, "m102", "Photosynthesis is a process whereby plants use water, carbon dioxide and light", P, "to produce sugar and oxygen."),
 # ---- SIDE BY SIDE: what goes in and what comes out (IN: water, carbon dioxide, light · OUT: sugar, oxygen); the roots in the soil
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: what goes in, and what comes out.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sin", "in"], ["sout", "out"]])),
 ("say", "s102", H, "In: water, carbon dioxide and light.", o(pre=.5, post=.4, kw=[["sw", "water"], ["sc", "carbon"], ["sl", "light"]])),
 ("say", "s103", H, "Out: sugar and oxygen.", o(pre=.5, post=.4, kw=[["ss", "sugar"], ["so", "oxygen"]])),
 ("say", "s104", M, "And no soil on either side!", o(pre=.45, post=.3, kw=[["snosoil", "soil"]])),
 ("say", "s105", H, "The soil gives the plant water and mineral salts. But the food is made in the leaves.", o(pre=.5, post=.4, kw=[["sroot", "soil"], ["smin", "mineral"], ["sfood", "food"], ["sleaves", "leaves"]])),
 ("say", "s106", B, "So soil is a drink and some salts. Not lunch. Noted.", o(pre=.45, post=.4)),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2: "Leaves take in oxygen and give out carbon dioxide for photosynthesis."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes. One: chlorophyll traps light for photosynthesis.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: leaves take in oxygen and give out carbon dioxide for photosynthesis.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: the soil gives a plant water and mineral salts.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The other way round! In photosynthesis, carbon dioxide goes in and oxygen comes out.", o(pre=.2, kw=[["strike", "other"], ["fixw", "carbon"]])),
 ("say", "n105", P, "Um... the other way round. Got it.", o(pre=.5)),
 ("say", "n106", M, "Leaves also take in carbon dioxide and give out oxygen through tiny openings found on them.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; the willow and the soil bars again (SUGAR in the leaves); plain-line arrows from the air and the roots into
 #      the tree; card 3 (Basil); YOU +1, Pip +1; Basil: trees do not eat soil
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, where did the tree's food come from? Number one: it made its own!", o(pre=.2, kw=[["anumber", "number"], ["a1", "one"], ["aown", "own"]])),
 ("say", "a102", H, "It made sugar from water, carbon dioxide and light. The soil hardly changed.", o(pre=.6, kw=[["asugar", "sugar"], ["asoil", "soil"]])),
 ("say", "a103", H, "Most of its new mass came from the air and the water!", o(pre=.5, kw=[["amass", "mass"], ["aair", "air"], ["awater", "water"]])),
 *card(3, "m103", "Plants use light, water and carbon dioxide to produce sugar and oxygen during photosynthesis.", B),
 ("say", "a104", H, "Picked one? You win a point, and so does Pip!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", B, "Hmm. Trees do not eat soil. Noted.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: back in the school garden (a cut): Basil puts the soil bag away, waters the sapling (GLUG!) and turns it to the sunshine
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", B, "So THAT's how! Light, water and air. You make your own lunch, little tree!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ylight", "light"], ["ywater", "water"], ["yair", "air"], ["ylunch", "lunch"]])),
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
