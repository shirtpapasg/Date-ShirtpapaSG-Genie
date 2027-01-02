"""script.py: P4 EP18 "Temperature: Degree Celsius, Sense of Touch | Can Your Paws Measure Temperature? | P4 EP18", the sixteenth new-style
"TheOneApp, Explained" episode and the second with the cold open. Built line for line from the build-ready script v5 (vault
Plans/videos/P4-new/p4_ep18_explained_script.md, 30 Nov 2026): v4 the cold open (Pip "measures" the tap water with his paw at the Help Desk
by day: "Twenty degrees! My paw is as good as a thermometer."; Basil and Momo come in (Momo agrees, Basil doubts); Heart: "Hello, I'm
Heart! Hmm... can your paws measure temperature? Let's investigate!") replaces the hook, the trio beat and the welcome; THE PAYOFF before
"Tell someone at home!" (Pip reads a laboratory thermometer in the same bowl, bulb in, eye level: 30 °C, "So THAT's how!"). v3: the four
Mark Sentence cards spread out (card 1 after the ZOOM IN!, card 2 after the ride, card 3 after the side by side, card 4 after the answer),
all read by Pip, each opening with his own "Say it with me!". v5: the like and subscribe line after "Now you know!".
The spot the mistake: Basil's notes ("Read the thermometer as soon as the bulb goes in." -> "when the red liquid stops rising or falling"),
a different misconception from the cold open's (touch).
The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "heat" (Heat Wave: the teacher's theme map, heat = P4 EP18-22):
("mark", "shrinkmove") + the kit's shrink time, ("mark", "popmove") + the kit's pop time.
NO GLITCH; no costumes; no guest. Every line is the script's.
THE SHELF AND THE READ-ALONG are the P4 list 18 spelling comb (TheOneApp spell-words.js), five of no. 18's pairs verbatim: TEMPERATURE,
THERMOMETER, DEGREE CELSIUS, LABORATORY THERMOMETER, SENSE OF TOUCH, in the order first said where the shelf shows (TEMPERATURE in Heart's
cold-open line h004, in the welcome scene; THERMOMETER and DEGREE CELSIUS in z103; LABORATORY THERMOMETER in z104; SENSE OF TOUCH in s104).
Pip's "thermometer" in the cold open (o001) is said while the shelf is hidden (the hook), so its pop waits for z103.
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
KEYWORDS = ["Temperature", "Thermometer", "Degree Celsius", "Laboratory thermometer", "Sense of touch"]   # = P4 spelling list 18 (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v3): Pip's own "Say it with me!", then the card read by Pip, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", P, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, P, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN (v4): Pip at the Help Desk by day, one paw in the bowl of tap water (the middle bowl), very sure; CAN YOUR PAWS
 #      MEASURE TEMPERATURE? and SPLOSH! from the first frame; Pip says what and why (his wrong idea: his paw is as good as a thermometer);
 #      Basil and Momo come in (Momo agrees, Basil doubts); Heart arrives (the welcome + the call to investigate; TEMPERATURE pops on
 #      "temperature": the first time a key word is said where the shelf shows)
 ("scene", "hook"), ("wait", .12),
 ("say", "o001", P, "Paw in the tap water. Twenty degrees! My paw is as good as a thermometer.", {"pre": .2, "post": .3, "kw": [["osplosh", "paw"], ["otwenty", "twenty"], ["otherm", "thermometer"]]}),
 ("say", "o002", B, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh! Can my paws be thermometers too?", o(pre=.45, kw=[["ooh", "ooh"]])),
 ("say", "o004", B, "Hmm. Paws as thermometers?", o(pre=.45, post=.3)),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h004", H, "Hello, I'm Heart! Hmm... can your paws measure temperature? Let's investigate!", o(pre=.3, post=1.4, kw=[["kwtemp", "temperature"], ["hinv", "investigate"]])),
 # ---- the one pick: Basil, one paw in iced water and one in warm water; then both paws into the middle bowl
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Basil puts one paw in iced water, and one paw in warm water.", o(pre=.5, kw=[["piced", "iced"], ["pwarm", "warm"]])),
 ("say", "l103", H, "Then both paws go into the middle bowl. What will they feel?", o(pre=.5, kw=[["pmid", "middle"], ["pfeel", "feel"]])),
 ("say", "l104", H, "One: one warm, one cool. Two: both the same. Three: both cold.", o(pre=.5, post=.3, kw=[["c1", "one"], ["c2", "two"], ["c3", "three"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Pip 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. One warm, one cool. Paws aren't thermometers.", o(pre=.2)),
 ("say", "p102", P, "Two. Same water, same feeling. Logical.", o(pre=.45)),
 ("say", "p103", M, "Three! The iced paw makes everything feel cold!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the thermometer in the middle bowl; TEMPERATURE; THERMOMETER and DEGREE CELSIUS pop (z103);
 #      LABORATORY THERMOMETER pops (z104); the digital and the infrared thermometers; Momo: but HOW?; the three steps; card 1
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the thermometer in the middle bowl
 ("say", "z102", H, "Temperature is a measure of how hot or cold something is.", o(pre=.4, post=.3, kw=[["zhot", "hot"], ["zcold", "cold"]])),
 ("say", "z103", H, "We measure it with a thermometer, in degree Celsius.", o(pre=.6, post=2.6, term=["thermometer", "degree", "celsius"], kw=[["kwtherm", "thermometer"], ["kwdeg", "degree"]])),
 ("say", "z104", H, "This is a laboratory thermometer. It measures the temperature of liquids and gases.", o(pre=.5, term=["laboratory"], kw=[["kwlab", "laboratory"], ["zliq", "liquids"], ["zgas", "gases"]])),
 ("say", "z105", H, "A digital thermometer measures body temperature. An infrared one measures a surface.", o(pre=.6, kw=[["zdig", "digital"], ["zbody", "body"], ["zinf", "infrared"], ["zsurf", "surface"]])),
 ("say", "z106", M, "But HOW do we read it properly?", o(pre=.5, kw=[["zhow", "how"]])),
 ("say", "z107", H, "Step one: put the bulb fully into the liquid.", o(pre=.5, kw=[["st1", "one"], ["zbulb", "bulb"]])),
 ("say", "z108", H, "Step two: wait for the red liquid to stop rising or falling.", o(pre=.5, kw=[["st2", "two"], ["zstop", "stop"]])),
 ("say", "z109", H, "Step three: put your eye level with the bottom of its curved surface. Then read it.", o(pre=.5, post=.4, kw=[["st3", "three"], ["zeye", "eye"], ["zcurv", "curved"], ["zread", "read"]])),
 # ---- MARK SENTENCE CARD 1 of 4 (v3: after the ZOOM IN!); Pip reads it
 *card(1, "m101", "Temperature is a measure of how hot or cold something is."),
 # ---- THE RIDE UP THE RED LIQUID (camera move 2): the Heat Wave shrink into the glass tube just above the bulb; up in the warm water
 #      (WHOOSH!), Basil and Momo at 40 (DING!); down in the iced water (WHEEE!), the trio at 5; Pip: "Time to get out! POP!"; the kit's POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the red liquid!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit (../transitions.js, ../TRANSITIONS.md)
 ("say", "r102", P, "Um... it's a very narrow tube.", o(pre=.4, kw=[["rnarrow", "narrow"]])),
 ("say", "r103", H, "Into the warm water we go. The red liquid rises!", o(pre=.5, kw=[["rwarm", "warm"], ["rrise", "rises"]], **RIDE)),
 ("say", "r104", B, "Forty degrees Celsius! And it stopped.", o(pre=.45, kw=[["r40", "forty"], ["rstop", "stopped"]])),
 ("say", "r105", H, "Now into the iced water. The red liquid falls.", o(pre=.5, kw=[["riced", "iced"], ["rfall", "falls"]], **RIDE)),
 ("say", "r106", M, "Five degrees! Brrr! The same number for everyone!", o(pre=.45, kw=[["r5", "five"], ["rbrr", "brrr"], ["rsame", "same"]])),
 ("say", "r107", P, "Time to get out! POP!", o(pre=.45, post=.2, kw=[["pop", "pop"]])),   # his "POP!" cues the kit's POP! back
 ("mark", "popmove"), ("wait", 1.75 + .9),                          # the POP! BACK (the kit; not a camera move), then the trio at full size at the Help Desk
 # ---- MARK SENTENCE CARD 2 of 4 (v3: after the ride); Pip reads it
 *card(2, "m102", "Wait for the red liquid to stop rising or falling before reading the thermometer."),
 # ---- SIDE BY SIDE: three bowls, three thermometers (5, 30, 40 °C); the middle bowl (30 °C); Basil's two paws; SENSE OF TOUCH (pops) vs
 #      THERMOMETER; eye above vs eye level; then card 3
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Three bowls, three thermometers.", o(pre=.2, kw=[["sthree", "three"]])),
 ("say", "s102", H, "Both paws were in the same water: thirty degrees Celsius.", o(pre=.5, kw=[["ssame", "same"], ["s30", "thirty"]])),
 ("say", "s103", B, "But one paw said warm, and one paw said cool.", o(pre=.45, kw=[["swarm", "warm"], ["scool", "cool"]])),
 ("say", "s104", H, "Our sense of touch gives only a rough idea. It cannot tell the exact temperature.", o(pre=.5, post=.4, term=["touch"], kw=[["kwtouch", "sense"], ["srough", "rough"], ["sexact", "exact"]])),
 ("say", "s105", M, "And the eye must be level. From above, the reading is wrong!", o(pre=.45, kw=[["slevel", "level"], ["sabove", "above"], ["swrong", "wrong"]])),
 # ---- MARK SENTENCE CARD 3 of 4 (v3: after the side by side); Pip reads it
 *card(3, "m103", "Temperature can be measured using a thermometer in degree Celsius."),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, one mistake ("Read the thermometer as soon as the bulb goes in."); cross your arms (the
 #      ring); "as soon as the bulb goes in" struck through in red, "when the red liquid stops rising or falling" written under it in green
 #      (Pip says why); Basil shy; Momo reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes! One: temperature is measured in degree Celsius.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: read the thermometer as soon as the bulb goes in.", o(pre=.6, kw=[["l2", "two"], ["nsoon", "soon"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "The red liquid was still moving. Wait until it stops!", o(pre=.2, kw=[["strike", "still"], ["fixw", "wait"]])),
 ("say", "n105", B, "Oops. Too quick, even for me.", o(pre=.5)),
 ("say", "n106", M, "Wait for the red liquid to stop rising or falling before you read it.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Basil +1); Pip, then Momo; card 4
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what did Basil's paws feel? Number one: one warm, one cool!", o(pre=.2, kw=[["one", "number"], ["awc", "cool"]])),
 ("say", "a102", H, "The paw from the iced water felt warm. The paw from the warm water felt cool.", o(pre=.6, kw=[["aiced", "iced"], ["afw", "warm"], ["awarmw", "warm", 1], ["afc", "cool"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "The same water, two different feelings!", o(pre=.5)),
 ("say", "a105", M, "My paws are not thermometers. Noted!", o(pre=.5, kw=[["noted", "noted"]])),
 # ---- MARK SENTENCE CARD 4 of 4 (v3: after the answer); Pip reads it
 *card(4, "m104", "Our sense of touch cannot tell us exactly how hot or cold something is."),
 # ---- THE PAYOFF (v4): back at the Help Desk, the bowl of tap water: Pip puts a laboratory thermometer's bulb fully in (SPLOSH), the red
 #      liquid rises to 30 and stops, his eye level with it; DING! in the gap; then his line
 ("scene", "payoff"), ("wait", .3), ("mark", "ydip"), ("wait", 1.6), ("mark", "yding"),
 ("say", "y101", P, "So THAT's how! A thermometer, not a paw: thirty degrees Celsius, not twenty!", o(pre=.6, post=.9, kw=[["ytherm", "thermometer"], ["y30", "thirty"], ["y20", "twenty"]])),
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
