"""script.py: P5 EP16 "Respiratory System: Nose, Windpipe, Lungs, Nitrogen | What Is Most of the Air You Breathe? | P5 EP16", the NEW
TheOneApp, Explained episode for P5 EP16 (3 Dec 2026). The OLD P5 no. 16 on the same topic (Xsq8cdiGUzs "Air Is Only About 21% Oxygen.
What's The Rest?") stays live, public, in its playlists and in the app, untouched; the app gets a NEW entry no. '16B' right after it on the
'Respiratory System' shelf. Built line for line from the build-ready script (vault Plans/videos/P5-new/p5_ep16_explained_script.md, v3-v6:
cold open, cards spread out, like-and-subscribe end, cards never back to back): the cold open on a park hilltop by day (Basil screws the lid
onto an empty-looking glass jar of fresh air and holds it up: "Fresh hilltop air, in a jar. Pure oxygen. That's what breathing is for.
Obviously."; Pip and Momo have come in; Heart: "Hello, I'm Heart! Hmm... what is most of the air you breathe? Let's investigate!"); FOUR
Mark Sentence cards, each ALONE (cards 1 and 2 inside the ride, each after its own line; cards 3 and 4 in the answer); the spot the mistake
on PIP's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 2 (EP13 line 2, EP14 line 1, EP15 line 3): "The mouth is part of
the respiratory system." -> "The mouth is part of the digestive system."; the third (correct) line written at build time: "Three: the
windpipe lets air move between the nose and the lungs." (definition 4.4, the windpipe's job); Momo reads the mark sentence strip (4.2, as the
script); THE PAYOFF (a short WIDE on the hilltop: Basil sticks a label on his jar (STICK!); then the MEDIUM: "So THAT's how! Mostly
nitrogen, about a fifth oxygen. My jar, labelled right!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no
guest (the jar, the body outline and the ride are code art); the buddies wear no items. The ride uses the shared SHRINK / POP! transition
kit (../transitions.js), style "flow" (Flow Rush: the theme map's style for plant and human systems, P5 EP15-21; the script names none),
tint "water" (the pale blue reads as air; the "blood" tint is kept for the circulatory system).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script had Basil read all four): card 1
(4.3a, air enters through the nose) BASIL (he discovers the nose in the ride: "Nose hairs. Catching dust. Very tidy."); card 2 (4.3b, the
windpipe and into the lungs) PIP (he discovers the lungs: "Um... it's so spongy in here!"); card 3 (4.1a, air is made up of different gases)
MOMO (she thought air was mostly carbon dioxide (cold open, pick 3); the answer just before shows carbon dioxide is only a small part of the
rest); card 4 (4.1b, the four gases) BASIL (he thought air was pure oxygen; "Mostly nitrogen. All this time. Noted."). Never Heart.
THE SHELF, THE READ-ALONG AND THE COMB are the P5 list '16B' (TheOneApp spell-words.js), in the order first said (the shelf pops in that
order and the read-along reads it in the same order): OXYGEN (o001, Basil's "Pure oxygen."), CARBON DIOXIDE (o003, Momo's line), NITROGEN
(l103, the pick), RESPIRATORY SYSTEM (z101), NOSE (z103), WINDPIPE and LUNGS (z105, the first time each is said), WATER VAPOUR (a103).
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s).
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
KEYWORDS = ["Oxygen", "Carbon dioxide", "Nitrogen", "Respiratory system", "Nose", "Windpipe", "Lungs", "Water vapour"]   # = the P5 spelling list 16B (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    # a sentence too long for one line under 8 s (2.14) is read as two lines, line_id and line_id + "b" (the card shows the one sentence; P5 EP7)
    po = {"pron": pron} if pron else {}
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a park hilltop by day; Basil screws the lid onto an empty-looking glass jar of fresh air and holds it up (TWIST!);
 #      WHAT IS MOST OF THE AIR YOU BREATHE? from the first frame; Pip and Momo have come in (a cut); Heart arrives. OXYGEN pops at Basil's
 #      "Pure oxygen.", CARBON DIOXIDE at Momo's line (the script's shelf note).
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "Fresh hilltop air, in a jar. Pure oxygen. That's what breathing is for. Obviously.", {"pre": .2, "post": 1.6, "kw": [["ojar", "jar"], ["kwoxy", "oxygen"], ["obreath", "breathing"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh! I thought air was mostly carbon dioxide.", o(pre=.45, post=3.0, term=["carbon"], kw=[["kwco2", "carbon"]])),
 ("say", "o004", P, "Um... is air really just one gas?", o(pre=.45, post=.3, kw=[["ogas", "gas"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what is most of the air you breathe? Let's investigate!", o(pre=.3, post=.6, kw=[["hmost", "most"], ["hinv", "investigate"]])),
 # ---- the one pick: which gas makes up most of the air in Basil's jar?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Basil's jar holds air, a mixture of gases. Which gas makes up most of it?", o(pre=.5, post=.3, kw=[["ljar", "jar"], ["lmix", "mixture"], ["lmost", "most"]])),
 ("say", "l103", H, "Nitrogen, oxygen, or carbon dioxide?", o(pre=.5, post=2.6, term=["nitrogen"], kw=[["c1", "nitrogen"], ["c2", "oxygen"], ["c3", "carbon"]])),
 ("say", "l104", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 2, Momo 3, Pip 1)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "Two. Oxygen. That's what breathing is for. Obviously.", o(pre=.2, kw=[["p2o", "oxygen"]])),
 ("say", "p102", M, "Three! Carbon dioxide! It's everywhere!", o(pre=.45, kw=[["p3c", "carbon"]])),
 ("say", "p103", P, "One. Um... nitrogen? I think oxygen is only part of it.", o(pre=.45, post=.4, kw=[["p1n", "nitrogen"]])),
 # ---- ZOOM IN! (camera move 1): the body outline, the respiratory system lit (RESPIRATORY SYSTEM pops); the trio beside the big outline,
 #      ZOOM IN! (the dive onto the nose); the nose lit (NOSE pops; FILTERS · WARMS · MOISTENS); Momo: a tiny air cleaner?; Heart: a bit like
 #      that; the windpipe lit (WINDPIPE pops; LUNGS pops at its first saying, the end of the same line); the two lungs lit
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Every breath goes through your respiratory system.", o(pre=.2, post=3.0, term=["respiratory"], kw=[["zbreath", "breath"], ["kwresp", "respiratory"]])),
 ("say", "z102", H, "Let's look at each part. ZOOM IN!", o(pre=.5, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the nose
 ("say", "z103", H, "First, the nose. It lets air in, and it filters, warms and moistens the air.", o(pre=.4, post=.4, term=["nose"], kw=[["kwnose", "nose"], ["zin", "in"], ["zfil", "filters"], ["zwarm", "warms"], ["zmoist", "moistens"]])),
 ("say", "z104", M, "Ooh! Like a tiny air cleaner?", o(pre=.45, post=.3, kw=[["zclean", "cleaner"]])),
 ("say", "z104b", H, "A bit like that!", o(pre=.45, post=.2)),
 ("say", "z105", H, "Next, the windpipe. Air moves through it, between the nose and the lungs.", o(pre=.5, post=3.4, term=["windpipe", "lungs"], kw=[["kwwind", "windpipe"], ["zbetw", "between"], ["kwlungs", "lungs"]])),
 ("say", "z106", H, "And the two lungs, one on each side of the chest.", o(pre=.5, post=.4, kw=[["ztwo", "two"], ["zeach", "each"]])),
 # ---- THE RIDE: A BREATH OF AIR (camera move 2): the Flow Rush shrink at the nostril; the trio tiny among nose hairs, grey dust caught
 #      (SNIFF!); swept in with the air through the nose (WHOOSH!); card 1 (Basil); down the ringed windpipe and into a lung (WHOOOSH!); Pip
 #      and Momo bouncing on the soft lung (SQUISH!); card 2 (Pip); a tiny blood vessel by an air space: OXYGEN in, CARBON DIOXIDE out; out
 #      with the breath; Momo: Wheee! Time to go!; the Flow Rush POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a breath of air in!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Nose hairs. Catching dust. Very tidy.", o(pre=.4, kw=[["rhairs", "hairs"], ["rdust", "dust"]])),
 ("say", "r103", H, "Air enters the body through the nose.", o(pre=.5, post=.4, kw=[["renters", "enters"], ["rnose", "nose"]])),
 *card(1, "m101", "Air enters the body through the nose.", B),
 ("wait", .25),
 ("say", "r104", H, "The air then passes through the windpipe and into the lungs.", o(pre=.2, post=.4, kw=[["rwind", "windpipe"], ["rlungs", "lungs"]])),
 ("say", "r105", P, "Um... it's so spongy in here!", o(pre=.45, post=.3, kw=[["rspongy", "spongy"]])),
 *card(2, "m102", "The air then passes through the windpipe and into the lungs.", P),
 ("wait", .25),
 ("say", "r106", H, "In the lungs, oxygen from the air enters the blood, and carbon dioxide is removed.", o(pre=.2, post=.4, kw=[["roxy", "oxygen"], ["rblood", "blood"], ["rco2", "carbon"], ["rremoved", "removed"]])),
 ("say", "r107", H, "Then we breathe out, back up the windpipe and out through the nose!", o(pre=.5, post=.3, kw=[["rout", "out"], ["rup", "up"], ["rnose2", "nose"]])),
 ("say", "r108", M, "Wheee! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: the air OUTSIDE THE NOSE vs PAST THE NOSE (two clear panels); the dust outside, caught on the nose hairs (FILTERS);
 #      the thermometers and DRY vs MOISTER chips (WARMS · MOISTENS); Basil: a filter and a heater, in my face
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: the air outside your nose, and the air past your nose.", o(pre=.2, post=.3, kw=[["sside", "side"], ["sout", "outside"], ["spast", "past"]])),
 ("say", "s102", H, "Outside, there is dust. Past the nose, the dust is caught. The nose filters the air.", o(pre=.5, post=.3, kw=[["sdust", "dust"], ["scaught", "caught"], ["sfilt", "filters"]])),
 ("say", "s103", H, "Outside, the air may be cool and dry. Past the nose, it is warmer and moister.", o(pre=.5, post=.3, kw=[["scool", "cool"], ["sdry", "dry"], ["swarm", "warmer"], ["smoist", "moister"]])),
 ("say", "s104", B, "A filter and a heater. In my face. Noted.", o(pre=.45, post=.4, kw=[["sfilter", "filter"], ["sheater", "heater"]])),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2 (EP13 line 2, EP14 line 1, EP15 line 3): "The mouth is part of the respiratory system."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: the nose filters, warms and moistens the air.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: the mouth is part of the respiratory system.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: the windpipe lets air move between the nose and the lungs.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 # quality pass (12 Dec): n104 re-worded (the audit: the old line and the mouthless faces implied we cannot breathe through the mouth); the
 # respiratory system as nose, windpipe and lungs is said by Momo's n106 right after, so it is not said twice here
 ("say", "n104", H, "The mouth belongs to the digestive system! Air enters mainly through the nose, which filters it. Air can also come in through the mouth.", o(pre=.2, kw=[["strike", "mouth"], ["fixw", "digestive"], ["nnose", "nose"]])),
 ("say", "n105", P, "Um... oops. The mouth is for food.", o(pre=.5, kw=[["nfood", "food"]])),
 ("say", "n106", M, "The human respiratory system is made up of nose, windpipe and lungs.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; the jar beside the 100-square grid (78 NITROGEN, 21 OXYGEN); the last square close: OTHER GASES (WATER
 #      VAPOUR pops); card 3 (Momo); YOU +1, Pip +1; Basil: noted; card 4 (Basil)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which gas makes up most of the air? Number one: nitrogen!", o(pre=.2, kw=[["anumber", "number"], ["a1", "nitrogen"]])),
 ("say", "a102", H, "About seventy-eight parts in every hundred are nitrogen. About twenty-one are oxygen.", o(pre=.6, kw=[["a78", "seventy-eight"], ["anit", "nitrogen"], ["a21", "twenty-one"], ["aoxy", "oxygen"]])),
 ("say", "a103", H, "The rest are other gases, such as carbon dioxide and water vapour.", o(pre=.6, post=3.4, term=["vapour"], kw=[["arest", "rest"], ["aco2", "carbon"], ["kwwv", "water"]])),
 *card(3, "m103", "We breathe in air, which is made up of different gases.", M),
 ("wait", .25),
 ("say", "a104", H, "Picked one? You win a point, and so does Pip!", o(pre=.2, kw=[["coin", "point"]])),
 ("say", "a105", B, "Mostly nitrogen. All this time. Noted.", o(pre=.5, post=.3, kw=[["anoted", "noted"]])),
 *card(4, "m104", "Some of these gases are nitrogen, oxygen, carbon dioxide and water vapour.", B),
 # ---- THE PAYOFF: a short WIDE on the hilltop: Basil sticks a label on his jar (STICK!); then the MEDIUM
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! Mostly nitrogen, about a fifth oxygen. My jar, labelled right!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ynit", "nitrogen"], ["yoxy", "oxygen"], ["yjar", "jar"]])),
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
