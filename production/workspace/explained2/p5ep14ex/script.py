"""script.py: P5 EP14 "Plant Transport: Water-Carrying Tubes, Roots | How Does Water Climb a Celery Stalk? | P5 EP14", a NEW TheOneApp,
Explained episode for P5 EP14 (3 Dec 2026). There is no old P5 video on plant transport: the app gets a NEW no. 14 entry (no `was`) on a new
'Plant Transport System' shelf. Built line for line from the build-ready script (vault Plans/videos/P5-new/p5_ep14_explained_script.md,
v3-v5: cold open, cards spread out, like-and-subscribe end): the cold open at the void deck Help Desk (Pip stands a white rose, its stem split in
two by an adult, one half in a cup of blue water and one in red, yesterday's celery stalk in red water beside it: "Blue water, red water. Blue
and red make purple. Purple petals, here we come!"; Momo and Basil come in; Heart: "Hello, I'm Heart! Hmm... how does water climb up a stem?
Let's investigate!"); THREE Mark Sentence cards, each ALONE (card 1 after the ZOOM IN!, card 2 after the spot-the-mistake fix, card 3 after
the answer); the spot the mistake on MOMO's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 1 (EP10 line 1, EP11 line 2, EP12
line 3, EP13 line 2): "Roots absorb food from the soil." -> "Roots absorb water and mineral salts from the soil."; Basil reads the mark
sentence strip (3.5, as the script); THE PAYOFF (next morning: Pip stands a second white rose in one cup of purple water, its petals purple:
"So THAT's how! Mix the colours first. The tubes carry purple water up!"); the like and subscribe line after "Now you know!". No GLITCH; no
costumes; no guest (the celery, the roses, the plants and the jars are code art); the buddies wear no items. The ride uses the shared SHRINK /
POP! transition kit (../transitions.js), style "bubble" (Bubble Pop: the theme map's style for water, P5 EP9-14; the script names none).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it): card 1 (3.1, the transport system) PIP (he asks
in the ZOOM IN!: "Um... like tiny drinking straws?"); card 2 (3.3, water-carrying tubes carry water and mineral salts) MOMO (her notes said
roots absorb food; she learns it is water and mineral salts: "Oops. Not food. For once!"); card 3 (3.4, from the roots to all parts) BASIL
(he said flowers don't drink; he learns it in the answer: "Flowers do drink. Through tubes. Noted."). The script had Pip read all three.
Never Heart.
THE SHELF, THE READ-ALONG AND THE COMB are the P5 list 14 (TheOneApp spell-words.js), in the order first said (the shelf pops in that order
and the read-along reads it in the same order): ABSORB (z102, the droop clue), WATER-CARRYING TUBES and TRANSPORT SYSTEM (z105), MINERAL
SALTS (z105b) in the ZOOM IN!, AVERAGE and RELIABLE (s106) in the side by side. (The script listed transport system first; the build keeps the
order first said, so the shelf, the read-along and the comb are one list.)
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s): z105 + z105b (the tubes; water and mineral salts).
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
KEYWORDS = ["Absorb", "Water-carrying tubes", "Transport system", "Mineral salts", "Average", "Reliable"]   # = the P5 spelling list 14 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    # a sentence too long for one line under 8 s (2.14) is read as two lines, line_id and line_id + "b" (the card shows the one sentence; P5 EP7)
    po = {"pron": pron} if pron else {}
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck Help Desk; Pip stands a white rose (its stem split in two by an adult) with one half in a cup of blue
 #      water and one in red; yesterday's celery stalk in red water beside it, its leaves tinged red; HOW DOES WATER CLIMB A CELERY STALK? from
 #      the first frame (PLOP!); Momo and Basil have come in (a cut); Heart arrives. No key word pops.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", P, "Blue water, red water. Blue and red make purple. Purple petals, here we come!", {"pre": .2, "post": .3, "kw": [["oblue", "blue"], ["ored", "red"], ["opurple", "purple"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Flowers don't drink, Pip. It'll stay white. Obviously.", o(pre=.45, post=.3, kw=[["owhite", "white"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... how does water climb up a stem? Let's investigate!", o(pre=.3, post=.6, kw=[["hclimb", "climb"], ["hinv", "investigate"]])),
 # ---- the one pick: the split rose stem, blue and red: what colour do the petals turn?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Pip's white rose: its stem is split in two.", o(pre=.5, post=.3, kw=[["lsplit", "split"]])),
 ("say", "l103", H, "One half stands in blue water, the other in red. What colour do the petals turn?", o(pre=.5, post=.3, kw=[["lblue", "blue"], ["lred", "red"], ["lpet", "petals"]])),
 ("say", "l104", H, "All purple, still white, or part blue and part red?", o(pre=.5, post=.3, kw=[["c1", "purple"], ["c2", "white"], ["c3", "part"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Basil 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... blue and red make purple?", o(pre=.2, kw=[["p1pur", "purple"]])),
 ("say", "p102", B, "Two. Still white. Flowers don't drink. Obviously.", o(pre=.45, kw=[["p2white", "white"]])),
 ("say", "p103", M, "Three! Part blue, part red! Each half drinks its own colour!", o(pre=.45, post=.4, kw=[["p3part", "part"]])),
 # ---- ZOOM IN! (camera move 1): first the droop clue (two pots; watered, its roots ABSORB the water; a clock card A FEW HOURS LATER); then
 #      the dive onto the celery stalk, cut across: a ring of red dots under a magnifying glass; WATER-CARRYING TUBES, TRANSPORT SYSTEM,
 #      MINERAL SALTS pop; Pip: like tiny drinking straws?; the stalk cut lengthwise: red lines up into the leaves; card 1 (Pip)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. First, a clue: a plant left without water droops.", o(pre=.2, post=.3, kw=[["zclue", "clue"], ["zdroop", "droops"]])),
 ("say", "z102", H, "Water it, and its roots absorb the water. A few hours later, it stands up again.", o(pre=.5, post=2.0, term=["absorb"], kw=[["zwater", "water"], ["kwabs", "absorb"], ["zhours", "hours"]])),
 ("say", "z103", H, "So how does it get up there? ZOOM IN!", o(pre=.5, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the celery stalk, cut across
 ("say", "z104", H, "Cut across the stalk, and look with a magnifying glass. Little red dots, in a ring!", o(pre=.4, post=.3, kw=[["zcut", "cut"], ["zglass", "magnifying"], ["zdots", "dots"], ["zring", "ring"]])),
 ("say", "z105", H, "These are water-carrying tubes, in the plant's transport system.", o(pre=.5, post=2.0, term=["water-carrying", "transport"], kw=[["kwwct", "water-carrying"], ["kwts", "transport"]])),
 ("say", "z105b", H, "They carry water and mineral salts.", o(pre=.5, post=2.0, term=["mineral"], kw=[["zwat", "water"], ["kwmin", "mineral"]])),
 ("say", "z106", P, "Um... like tiny drinking straws?", o(pre=.45, post=.3, kw=[["zstraw", "straws"]])),
 ("say", "z107", H, "A bit like straws! They run up the stalk, into the leaves.", o(pre=.5, post=.4, kw=[["zup", "up"], ["zleaves", "leaves"]])),
 *card(1, "m101", "Substances such as food and water are transported to different parts of a plant through a transport system.", P),
 # ---- THE RIDE UP A WATER-CARRYING TUBE (camera move 2): the Bubble Pop shrink into the damp soil by a root (SQUELCH!); the root absorbs water
 #      and mineral salts (SLURP!); into a tube, up the stem (WHOOSH!); into a leaf and a petal; Basil: tubes go everywhere; the whole plant
 #      glowing along its tubes; Pip: all parts, time to go!; the POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the water up a plant, from the roots!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "We're in the soil! It's damp down here.", o(pre=.4, kw=[["rsoil", "soil"], ["rdamp", "damp"]])),
 ("say", "r103", H, "The roots absorb water and mineral salts from the soil.", o(pre=.5, post=.3, kw=[["rroots", "roots"], ["rabs", "absorb"]])),
 ("say", "r104", H, "Into a water-carrying tube, and up the stem we go!", o(pre=.5, post=.3, kw=[["rtube", "tube"], ["rstem", "stem"]])),
 ("say", "r105", H, "Up into the leaves, and even into the petals of the flowers.", o(pre=.5, post=.3, kw=[["rleaves", "leaves"], ["rpetals", "petals"]])),
 ("say", "r106", B, "Water-carrying tubes go everywhere!", o(pre=.45, kw=[["revery", "everywhere"]])),
 ("say", "r107", H, "Water is transported by water-carrying tubes from the roots to all parts of a plant.", o(pre=.5, post=.4, kw=[["rroots2", "roots"], ["rall", "all"]])),
 ("say", "r108", P, "Um... all parts! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: the split celery stalk, RED HALF | BLUE HALF; the leaves close: NO PURPLE; Basil: no mixing; the fair test, FEW LEAVES |
 #      MANY LEAVES (18 ML vs 42 ML); three runs and the AVERAGE row: AVERAGE and RELIABLE pop
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. A celery stalk split in two: one half in red water, one in blue.", o(pre=.2, post=.3, kw=[["sside", "side"], ["sred", "red"], ["sblue", "blue"]])),
 ("say", "s102", H, "Red tubes on one side, blue tubes on the other. And no purple!", o(pre=.5, post=.3, kw=[["sredt", "red"], ["sbluet", "blue"], ["snop", "purple"]])),
 ("say", "s103", B, "No mixing. Each tube keeps its own colour.", o(pre=.45, post=.3, kw=[["smix", "mixing"]])),
 ("say", "s104", H, "Next, a fair test. Two plants: one with few leaves, one with many leaves.", o(pre=.5, post=.3, kw=[["sfair", "fair"], ["sfew", "few"], ["smany", "many"]])),
 ("say", "s105", H, "In one day, few leaves took in eighteen millilitres. Many leaves, forty-two.", o(pre=.5, post=.3, kw=[["s18", "eighteen"], ["s42", "forty-two"]])),
 ("say", "s106", H, "To be sure, repeat the experiment and find the average. That makes the result more reliable.", o(pre=.5, post=2.2, term=["average", "reliable"], kw=[["srep", "repeat"], ["kwavg", "average"], ["kwrel", "reliable"]])),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 1 (EP10 line 1, EP11 line 2, EP12 line 3, EP13 line 2): "Roots absorb food from the soil."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: roots absorb food from the soil.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: water-carrying tubes run through the roots, stem and leaves.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: a plant has a transport system.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "A plant makes its own food in its leaves! Roots absorb water and mineral salts.", o(pre=.2, kw=[["strike", "plant"], ["fixw", "roots"]])),
 ("say", "n105", M, "Oops. Not food. For once!", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", B, "Water is absorbed by the roots and transported up the stem and leaves by the water-carrying tubes.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 *card(2, "m102", "There are water-carrying tubes, which transport water and mineral salts in plants.", M),
 # ---- THE ANSWER: card 3 lights; the rose part blue, part red, each colour traced down to its own half; YOU +1, Momo +1; Basil: noted;
 #      card 3 (Basil)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what colour do the petals turn? Number three: part blue, part red!", o(pre=.2, kw=[["anumber", "number"], ["a3", "three"]])),
 ("say", "a102", H, "Each set of water-carrying tubes carries its own coloured water up to the petals.", o(pre=.6, kw=[["aeach", "each"], ["apet", "petals"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", B, "Flowers do drink. Through tubes. Noted.", o(pre=.5, post=.3, kw=[["anoted", "noted"]])),
 *card(3, "m103", "Water is transported by water-carrying tubes from the roots to all parts of a plant.", B),
 # ---- THE PAYOFF: next morning at the Help Desk: Pip stands a second white rose in one cup of purple water; its petals purple (TA-DA!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.4),
 ("say", "y101", P, "So THAT's how! Mix the colours first. The tubes carry purple water up!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ymix", "mix"], ["ypurple", "purple"]])),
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
