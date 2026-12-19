"""script.py: P5 EP13 "Water for Life: Conserve Water, Water Pollution | Does a Running Tap Really Matter? | P5 EP13", a NEW TheOneApp,
Explained episode for P5 EP13 (3 Dec 2026). There is no old P5 video on water conservation or water pollution: the app gets a NEW no. 13
entry (no `was`). Built line for line from the build-ready script (vault Plans/videos/P5-new/p5_ep13_explained_script.md, v3-v5: cold open,
cards spread out, like-and-subscribe end): the cold open in the school washroom (Basil brushes his teeth with the tap running full, his
toothbrush drawn in his TALKING painting's paws, foam on the brush: "Tap stays on! Turning it on and off wastes more water. Obviously."; Pip and
Momo come in; Heart: "Hello, I'm Heart! Hmm... does a running tap really matter? Let's investigate!"); THREE Mark Sentence cards, each ALONE
(card 1 after the ZOOM IN!, card 2 after the side by side, card 3 after the answer); the spot the mistake on Pip's notes, THREE statements
(teacher, 1 Dec), the wrong one on LINE 2 (EP10 line 1, EP11 line 2, EP12 line 3): "The water cycle never stops, so we do not need to save
water." -> "Clean water is limited, so we need to conserve water."; Momo reads the mark sentence strip (2.18, as the script); THE PAYOFF
(Basil brushes with the tap off and rinses from a cup: "So THAT's how! Tap off while I brush, one cup to rinse. Water saved!"); the like and
subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the washroom, the sinks, the reservoir, the waterworks, the ponds and
the litter are code art); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style
"bubble" (Bubble Pop: the theme map's style for Matter / water, P5 EP9-14; the script names none), onto a drop in the reservoir.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it): card 1 (2.18a, water for life processes) MOMO
(in the ZOOM IN! she finds she needs water too: "And I need my water bottle at recess!"); card 2 (2.19, littering pollutes water bodies) BASIL
(he learns it at the drain: "Bin it, never drop it. Noted."); card 3 (2.18b, conserve water) BASIL (his wrong idea in the cold open and the
pick; he learns it in the answer: "Turning it off doesn't waste more. Noted."). The script had Basil read all three. Never Heart.
THE SHELF, THE READ-ALONG AND THE COMB are the P5 list 13 (TheOneApp spell-words.js), in the order first said (the shelf pops in that order
and the read-along reads it in the same order): LIFE PROCESSES (z102, the ZOOM IN!), LIMITED and CONSERVE (r106, the ride: "Clean, fresh water
is limited. So we need to conserve it."), LITTERING and WATER POLLUTION (s105), WATER BODIES (s105b) in the side by side.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec: "Basil mouth not moving as he speaks"): a buddy who speaks in a shot is never drawn with keepPose,
so lib.js always swaps to the talking sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s; the picture may cut between them): r103 + r103b (the
reservoir; the pipes), s105 + s105b (littering; the drains to the water bodies).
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
KEYWORDS = ["Life processes", "Limited", "Conserve", "Littering", "Water pollution", "Water bodies"]   # = the P5 spelling list 13 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    # a sentence too long for one line under 8 s (2.14) is read as two lines, line_id and line_id + "b" (the card shows the one sentence; P5 EP7)
    po = {"pron": pron} if pron else {}
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the school washroom; Basil at a sink brushing his teeth, the tap running full (GUSH!), foam on the brush;
 #      DOES A RUNNING TAP REALLY MATTER? from the first frame; Pip and Momo have come in (a cut); Heart arrives. No key word pops.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "Tap stays on! Turning it on and off wastes more water. Obviously.", {"pre": .2, "post": .3, "kw": [["otap", "tap"], ["ooff", "off"], ["omore", "more"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "It's only two minutes. A tiny bit more water, at most.", o(pre=.45, kw=[["omins", "minutes"], ["otiny", "tiny"]])),
 ("say", "o004", P, "Um... it's all going down the drain.", o(pre=.45, post=.3, kw=[["odrain", "drain"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... does a running tap really matter? Let's investigate!", o(pre=.3, post=.6, kw=[["htap", "tap"], ["hinv", "investigate"]])),
 # ---- the one pick: two minutes of brushing, the tap running vs turned off between rinses: how much more water?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Two minutes of brushing. Basil leaves the tap running. Pip turns it off between rinses.", o(pre=.5, post=.3, kw=[["lmins", "minutes"], ["lrun", "running"], ["loff", "off"]])),
 ("say", "l103", H, "How much more water does the running tap use?", o(pre=.5, post=.3, kw=[["lhow", "how"], ["luse", "use"]])),
 ("say", "l104", H, "About four times as much, about the same, or just a tiny bit more?", o(pre=.5, post=.3, kw=[["c1", "four"], ["c2", "same"], ["c3", "tiny"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 3, Basil 2, Pip 1)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "Three. A tiny bit more. It's only two minutes!", o(pre=.2, kw=[["p1tiny", "tiny"]])),
 ("say", "p102", B, "Two. The same. Turning it on and off wastes more. Obviously.", o(pre=.45, kw=[["p2same", "same"]])),
 ("say", "p103", P, "One. Um... four times? The water runs the whole time.", o(pre=.45, post=.4, kw=[["p3four", "four"]])),
 # ---- ZOOM IN! (camera move 1): the dive from the washroom sink onto one drop falling from the tap; then water for life, one idea at a time:
 #      LIFE PROCESSES pops (the drop and its panels: a plant, a fish, a pupil); plants: the roots absorb it; seeds: germination; animals: stay
 #      alive, fish live in it; Momo: my water bottle; bench 2.6: 9 OUT OF 10 vs 2 OUT OF 10; card 1 (Momo)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out why it matters. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto one drop falling from the tap
 ("say", "z102", H, "All living things need water to carry out life processes.", o(pre=.4, post=2.0, term=["life", "processes"], kw=[["zall", "living"], ["kwlife", "life"]])),
 ("say", "z103", H, "Plants need water to grow and make food. Their roots absorb it from the soil.", o(pre=.5, post=.3, kw=[["zgrow", "grow"], ["zroots", "roots"], ["zabs", "absorb"]])),
 ("say", "z104", H, "Seeds need water for germination.", o(pre=.5, post=.3, kw=[["zseed", "seeds"], ["zgerm", "germination"]])),
 ("say", "z105", H, "Animals need water to stay alive. Some, like fish, live in water.", o(pre=.5, post=.3, kw=[["zalive", "alive"], ["zfish", "fish"]])),
 ("say", "z106", M, "And I need my water bottle at recess!", o(pre=.45, post=.3, kw=[["zbottle", "bottle"]])),
 ("say", "z107", H, "On the bench, a watered plant scores nine out of ten for health. Without water, only two.", o(pre=.5, post=.4, kw=[["znine", "nine"], ["ztwo", "two"]])),
 *card(1, "m101", "All living things need water to carry out life processes for survival.", M),
 # ---- THE RIDE FROM THE RESERVOIR TO THE TAP (camera move 2): the Bubble Pop shrink onto a drop in the reservoir (SPLOSH!); the reservoir,
 #      the waterworks, the pipes (WHOOSH!); out of the running tap and down the drain (GLUG-GLUG!); Basil: all that way, for nothing!; back at
 #      the reservoir: LIMITED and CONSERVE pop; Pip: save every drop!; the POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a drop from the reservoir to the tap!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... it is a long way.", o(pre=.4, kw=[["rlong", "long"]])),
 ("say", "r103", H, "Rain fills the reservoir.", o(pre=.5, post=.2, kw=[["rrain", "rain"], ["rres", "reservoir"]])),
 ("say", "r103b", H, "The water is cleaned, then sent through pipes to our homes.", o(pre=.5, post=.3, kw=[["rclean", "cleaned"], ["rpipes", "pipes"], ["rhomes", "homes"]])),
 ("say", "r104", H, "Then out of the tap and, if no one uses it, straight down the drain.", o(pre=.5, post=.3, kw=[["rtap", "tap"], ["rdrain", "drain"]])),
 ("say", "r105", B, "All that way, for nothing!", o(pre=.45, kw=[["rway", "way"]])),
 ("say", "r106", H, "Clean, fresh water is limited. So we need to conserve it.", o(pre=.5, post=2.4, term=["limited", "conserve"], kw=[["rfresh", "fresh"], ["kwlim", "limited"], ["kwcons", "conserve"]])),
 ("say", "r107", P, "Save every drop! Time to go!", o(pre=.45, post=.4, kw=[["rsave", "save"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a pond with litter | a pond cleared of litter; the light blocked; bench 2.7: 3 vs 8 OUT OF 10; Momo; LITTERING and WATER
 #      POLLUTION pop; the drain to the reservoir, the river and the sea: WATER BODIES pops; Basil: bin it; card 2 (Basil)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. A pond with litter floating on it, and a pond cleared of litter.", o(pre=.2, post=.3, kw=[["sside", "side"], ["slitter", "litter"], ["scleared", "cleared"]])),
 ("say", "s102", H, "The litter blocks the sunlight that the water plants need to make food.", o(pre=.5, post=.3, kw=[["sblocks", "blocks"], ["splants", "plants"]])),
 ("say", "s103", H, "On the bench, plants in the littered pond score three out of ten. In the cleared pond, eight.", o(pre=.5, post=.3, kw=[["sthree", "three"], ["seight", "eight"]])),
 ("say", "s104", M, "Clear the litter, and the plants grow well again!", o(pre=.45, post=.3, kw=[["sgrow", "grow"]])),
 ("say", "s105", H, "Littering causes water pollution.", o(pre=.5, post=2.3, term=["littering", "pollution"], kw=[["kwlitt", "littering"], ["kwpoll", "water"]])),
 ("say", "s105b", H, "Litter near drains can end up in our reservoirs and other water bodies.", o(pre=.5, post=2.0, term=["bodies"], kw=[["sdrains", "drains"], ["sres", "reservoirs"], ["kwbod", "water"]])),
 ("say", "s106", B, "Bin it, never drop it. Noted.", o(pre=.45, post=.3, kw=[["sbin", "bin"]])),
 *card(2, "m102", "Human activities such as littering can pollute our water bodies.", B),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2 (EP10 line 1, EP11 line 2, EP12 line 3): "The water cycle never stops, so we do not need to
 #      save water."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: all living things need water to carry out life processes.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: the water cycle never stops, so we do not need to save water.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: human activities such as littering can pollute our water bodies.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The water cycle moves water round, but clean, fresh water is limited. We need to conserve it!", o(pre=.2, kw=[["strike", "but"], ["fixw", "limited"]])),
 ("say", "n105", P, "Oops. Every drop counts.", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", M, "As water is important, we need to conserve water.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; the two jugs (8.0 L vs 2.0 L); YOU +1, Pip +1; more ways to save (habit cards); Basil: noted; card 3 (Basil)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, how much more water? Number one: about four times as much!", o(pre=.2, kw=[["anumber", "number"], ["a1", "four"]])),
 ("say", "a102", H, "On the bench, eight litres with the tap running. Only two with it turned off.", o(pre=.6, kw=[["aeight", "eight"], ["atwo", "two"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", H, "More ways to save: shorter showers, a half-flush, and rainwater for the plants. That's water conservation!", o(pre=.6, kw=[["ashower", "showers"], ["aflush", "half-flush"], ["arain", "rainwater"], ["acons", "conservation"]])),
 ("say", "a105", B, "Turning it off doesn't waste more. Noted.", o(pre=.5, post=.3, kw=[["anoted", "noted"]])),
 *card(3, "m103", "As water is important, we need to conserve water.", B),
 # ---- THE PAYOFF: back in the washroom, Basil brushes with the tap off, a cup of water by him; he rinses from the cup (SWISH!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yoff"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! Tap off while I brush, one cup to rinse. Water saved!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ycup", "cup"], ["ysaved", "saved"]])),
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
