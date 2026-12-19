"""script.py: P6 EP1 "Energy for Life: Life Processes, Sugar, Calories | Why Does a Mould Need Food? | P6 EP1", the FIRST TheOneApp,
Explained episode of the new Primary 6 run (10 Dec 2026). It replaces the old P6 no. 1 film "Does Mould Need Food? Why Every Living Thing
Eats" (wPL3zDC7OF8) IN THE APP ONLY (an in-place edit of that videos.js entry, was: 'wPL3zDC7OF8'); the old film stays live on YouTube and
is never deleted or hidden (the teacher: "do not delete the old videos as they have views on YouTube"). Built line for line from the
build-ready script (vault Plans/videos/P6-new/p6_ep01_explained_script.md, 30 Nov: the cold open, the pick, ZOOM IN!, the ride into a leaf,
the side by side, the spot the mistake, the answer, four spread-out Mark Sentence cards, the payoff, the close and the like-and-subscribe end):
the cold open at the class SCIENCE CORNER (Pip lifts the bread out of the mould's covered dish with tongs, a pellet just dropped in the
hamster's bowl, the hamster running on its wheel; DOES A MOULD NEED FOOD? from the first frame; Momo and Basil have come in by a cut; Heart:
"Hello, I'm Heart! Hmm... does a mould need food? Let's investigate!"); FOUR Mark Sentence cards, each ALONE (card 1 after "Yes! The mould
grows and reproduces...", card 2 after "The plant makes sugar in its leaves...", card 3 after "The hamster cannot make food...", card 4 after
"How much energy is in our food?..."); the spot the mistake on MOMO's notes, THREE statements (teacher, 1 Dec; the script has two lines, the
third, "Three: plants make sugar by photosynthesis.", is written at build time from the ride and gives nothing of the pick away), the wrong
one on LINE 2: "When I am asleep, I need no energy at all." -> "Even when I am asleep, I need energy."; Pip reads the mark sentence strip (1.2,
the script's); THE PAYOFF (the science corner again: Pip puts the bread back with his tongs, the lid goes back on: CLICK!). No GLITCH, no
costumes, no guest (the hamster, the dishes, the plant and the canteen are code art and never speak); the buddies wear no items and never
run. The ride uses the shared SHRINK / POP! kit (../transitions.js), style "flow" (Flow Rush), tint "water": the P6-new README's proposed
map (Ch 1 flow; TRANSITIONS.md has no P6 theme yet: FLAG 5).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Basil read all four):
card 1 (1.1) PIP (he asked "so it grows, with no moving at all?" and learnt the mould grows and reproduces); card 2 (1.3 a) BASIL (he worked it
out in the ride: "A plant makes its own lunch. Noted."); card 3 (1.3 b) BASIL (his z104 "So the hamster needs energy to run. Easy.");
card 4 (1.4 a) MOMO (her pick, "A bigger lunch, a bigger mould!", just confirmed). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P6 comb no. 1 (script: spell-words.js), in the comb's order on the shelf and in the
read-along: ENERGY, LIFE PROCESSES, REPRODUCING, PHOTOSYNTHESIS, SUGAR, CALORIES. They POP in the order first said (LIFE PROCESSES and
REPRODUCING z102, ENERGY z103, SUGAR and PHOTOSYNTHESIS z108, CALORIES a103), each into its own comb slot. No key word in the cold open.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec). Every speech bubble starts with a capital letter (lib.js say()).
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
KEYWORDS = ["Energy", "Life processes", "Reproducing", "Photosynthesis", "Sugar", "Calories"]   # = the P6 comb no. 1 (the script's spell-words.js), in the comb's order (= the shelf slots and the read-along)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the class science corner: Pip lifts the bread out of the mould's covered dish with tongs, a pellet just dropped in
 #      the hamster's bowl (PLOP!), the hamster on its wheel (WHIRR!); DOES A MOULD NEED FOOD? from the first frame; Momo and Basil have come
 #      in (a cut); Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", P, "Food for the hamster: it runs! None for the mould: it never moves!", {"pre": .2, "post": .5, "kw": [["ofood", "food"], ["oruns", "runs"], ["onone", "none"], ["omoves", "moves"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Bread out means more room to spread. Obviously.", o(pre=.45, kw=[["oroom", "room"]])),
 ("say", "o004", M, "Ooh, but that mould keeps getting bigger!", o(pre=.45, post=.3, kw=[["obig", "bigger"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... does a mould need food? Let's investigate!", o(pre=.3, post=1.2, kw=[["hmould", "mould"], ["hinv", "investigate"]])),
 # ---- the one pick: two covered dishes of the same mould, 1 g and 4 g of bread: after four days, which mould covers more area?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Two covered dishes of the same mould. One has one gram of bread, one has four grams.", o(pre=.5, post=.4, kw=[["lone", "gram"], ["lfour", "grams"]])),
 ("say", "l103", H, "After four days, which mould covers more area?", o(pre=.5, post=.5, kw=[["ldays", "days"], ["larea", "area"]])),
 ("say", "l104", H, "Both the same, the four-gram dish, or the one-gram dish?", o(pre=.5, post=.4, kw=[["c1", "both"], ["c2", "four-gram"], ["c3", "one-gram"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Basil 3, Momo 2: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... the same. A mould never moves, so it needs no food.", o(pre=.2)),
 ("say", "p102", B, "Three. Less bread, more room to spread. Obviously.", o(pre=.45)),
 ("say", "p103", M, "Two! A bigger lunch, a bigger mould!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the trio by the two dishes; ZOOM IN! (the dive towards the mould dish); the three life-process chips
 #      (LIFE PROCESSES, REPRODUCING pop); joined to ENERGY (ENERGY pops); Basil: the hamster needs energy to run; the mould's threads spread
 #      (a time-lapse); Pip: grows with no moving?; the patch spreads to a new spot; card 1 (Pip); the trio by a potted plant on the sunny
 #      windowsill (SUGAR, PHOTOSYNTHESIS pop)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive towards the mould dish
 ("say", "z102", H, "Living things carry out life processes, such as moving, growing and reproducing.", o(pre=.4, post=2.4, term=["life", "processes", "reproducing"], kw=[["kwlp", "life"], ["zmove", "moving"], ["zgrow", "growing"], ["kwrep", "reproducing"]])),
 ("say", "z103", H, "Every life process needs energy.", o(pre=.5, post=2.4, term=["energy"], kw=[["kwen", "energy"]])),
 ("say", "z104", B, "So the hamster needs energy to run. Easy.", o(pre=.45, kw=[["zrun", "run"]])),
 ("say", "z105", H, "Now look at the mould. Its fuzzy threads grow and spread over the bread.", o(pre=.5, post=.4, kw=[["zthreads", "threads"], ["zspread", "spread"]])),
 ("say", "z106", P, "Um... so it grows, with no moving at all?", o(pre=.45, post=.3)),
 ("say", "z107", H, "Yes! The mould grows and reproduces. Both need energy.", o(pre=.45, post=.4, kw=[["zrepro", "reproduces"], ["zboth", "both"]])),
 *card(1, "m101", "Living things need energy to carry out life processes such as moving, growing and reproducing.", P),
 ("say", "z108", H, "And plants? They make sugar, by photosynthesis. Come and see!", o(pre=.45, post=2.6, term=["sugar", "photosynthesis"], kw=[["kwsug", "sugar"], ["kwphot", "photosynthesis"]])),
 # ---- THE RIDE INTO A LEAF (camera move 2): the potted plant in the sun; the Flow Rush shrink into a leaf (tint water); the trio tiny on a
 #      water drop in the stream (WHOOSH!); light, water and carbon dioxide come in; SUGAR forms; the sugar streams to a bud and a flower;
 #      Basil and Pip by a sugar piece; the trio wave; the Flow Rush POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride into a leaf!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rleaf", "leaf"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! It's so green in here!", o(pre=.4, kw=[["rgreen", "green"]])),
 ("say", "r103", H, "Light pours in. Water flows up from the roots. Carbon dioxide comes in from the air.", o(pre=.5, post=.4, kw=[["rlight", "light"], ["rwater", "water"], ["rco2", "carbon"]])),
 ("say", "r104", H, "The leaf uses water, carbon dioxide and light to make sugar.", o(pre=.45, post=.4, kw=[["ruses", "uses"], ["rsugar", "sugar"]])),
 ("say", "r105", H, "That sugar gives the plant energy, to grow and to reproduce.", o(pre=.45, post=.4, kw=[["rgives", "gives"], ["rgrow", "grow"], ["rrepro", "reproduce"]])),
 ("say", "r106", B, "A plant makes its own lunch. Noted.", o(pre=.45, post=.3, kw=[["rlunch", "lunch"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a plant and an animal; card 2 (Basil) after the plant, card 3 (Basil) after the hamster
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a plant and the hamster.", o(pre=.2, post=.4, kw=[["sside", "side"], ["splant", "plant"], ["sham", "hamster"]])),
 ("say", "s102", H, "The plant makes sugar in its leaves. That sugar is its energy.", o(pre=.5, post=.4, kw=[["sleaves", "leaves"], ["sen", "energy"]])),
 *card(2, "m102", "The energy that plants need comes from the sugar produced during photosynthesis.", B),
 ("say", "s103", H, "The hamster cannot make food. Its energy comes from the food it eats.", o(pre=.5, post=.4, kw=[["scannot", "cannot"], ["seats", "eats"]])),
 *card(3, "m103", "The energy that animals need comes from the food they eat.", B),
 ("say", "s104", M, "And the mould gets its energy from the bread!", o(pre=.4, post=.3, kw=[["sbread", "bread"]])),
 ("say", "s105", H, "Different living things get their energy in different ways. But every one needs it!", o(pre=.5, post=.4, kw=[["sways", "ways"], ["severy", "every"]])),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2: "When I am asleep, I need no energy at all."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes. One: living things need energy for their life processes.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: when I am asleep, I need no energy at all.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: plants make sugar by photosynthesis.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Even asleep, your heart beats and you breathe. That needs energy!", o(pre=.2, kw=[["strike", "asleep"], ["nbeat", "beats"], ["nbreathe", "breathe"], ["fixw", "needs"]])),
 ("say", "n105", M, "Ooh... even asleep. Got it.", o(pre=.5)),
 ("say", "n106", P, "Living things need energy to carry out life processes.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; the two dishes after four days (about 1.1 and 4.4 square centimetres, red-traced); the canteen and a snack
 #      label (CALORIES pops); card 4 (Momo); two snack labels; YOU +1, Momo +1; Pip: the mould needs food too
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which mould covers more area? Number two: the four-gram dish!", o(pre=.2, kw=[["anumber", "number"], ["a2", "two"], ["a4g", "four-gram"]])),
 ("say", "a102", H, "More food, more energy. In four days, it covers about four times the area.", o(pre=.6, kw=[["amore", "more"], ["adays", "days"], ["atimes", "times"]])),
 ("say", "a103", H, "How much energy is in our food? It is measured in calories.", o(pre=.5, post=2.4, term=["calories"], kw=[["afood", "food"], ["ameas", "measured"], ["kwcal", "calories"]])),
 *card(4, "m104", "The amount of energy in food is measured in calories.", M),
 ("say", "a104", H, "Food with more calories gives us more energy.", o(pre=.5, kw=[["acal", "calories"], ["aen", "energy"]])),
 ("say", "a105", H, "Picked two? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a106", P, "Um... the mould needs food too. Got it.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: the science corner again (a cut): a short WIDE (WHIRR!), then the MEDIUM: Pip puts the bread back in the mould's dish
 #      with his tongs; the lid goes back on (CLICK!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", P, "So THAT's how! Moving or not, living things need energy. Bread for you, mould!", o(pre=.5, post=1.3, kw=[["yhow", "how"], ["ymove", "moving"], ["yen", "energy"], ["ybread", "bread"]])),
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
