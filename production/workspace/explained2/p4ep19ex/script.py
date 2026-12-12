"""script.py: P4 EP19 "Heat and Temperature: Form of Energy, Gains Heat, Loses Heat | Which Cup Is Hotter? | P4 EP19", the seventeenth
new-style "TheOneApp, Explained" episode and the third with the cold open. Built line for line from the build-ready script v6 (vault
Plans/videos/P4-new/p4_ep19_explained_script.md, 30 Nov 2026): v4 the cold open (Momo at the Help Desk by day, two cocoas just poured from
the same pot: she slides the big mug towards herself: "The small cup has all the heat squeezed in. Too hot!"; Pip and Basil come in (Basil:
"Bigger is hotter", Pip doubts); Heart: "Hello, I'm Heart! Hmm... which cup is hotter? Let's investigate!") replaces the hook, the trio beat
and the welcome; THE PAYOFF before "Tell someone at home!" (Momo puts a thermometer in each cup: 60 °C and 60 °C, "So THAT's how!"). v6: the
four Mark Sentence cards each ALONE (card 1 inside the ZOOM IN! straight after "Temperature is a measure of how hot or cold an object is.",
card 2 after the ZOOM IN!, card 3 after the ride, card 4 after the side by side), all read by Basil, each opening with his own "Say it with
me!". v5: the like and subscribe line after "Now you know!".
The spot the mistake: Pip's notes ("Temperature is a form of energy." -> "Heat is a form of energy."), a different misconception from the
cold open's (a smaller amount is hotter).
The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "heat" (Heat Wave: the teacher's theme map, heat = P4 EP18-22):
("mark", "shrinkmove") + the kit's shrink time, ("mark", "popmove") + the kit's pop time.
NO GLITCH; no costumes; no guest; the buddies wear no items. Every line is the script's.
THE SHELF AND THE READ-ALONG are the P4 list 19 spelling comb (TheOneApp spell-words.js), five pairs verbatim from existing combs (no. 18's
temperature, no. 19's form of energy / gains heat / loses heat, no. 20's surroundings): TEMPERATURE, FORM OF ENERGY, GAINS HEAT, LOSES HEAT,
SURROUNDINGS, in the order first said where the shelf shows (TEMPERATURE in Heart's pick line l103; FORM OF ENERGY in z103; GAINS HEAT in
z104; LOSES HEAT in z105; SURROUNDINGS in the ride, r103, in a ride shot that keeps the shelf).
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
KEYWORDS = ["Temperature", "Form of energy", "Gains heat", "Loses heat", "Surroundings"]   # = P4 spelling list 19 (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v6): Basil's own "Say it with me!", then the card read by Basil, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", B, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, B, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN (v4): Momo at the Help Desk by day, two cocoas just poured from the same pot (by an adult); she slides the big mug
 #      towards herself, the small cup pushed away; WHICH CUP IS HOTTER? and SLIDE! from the first frame; Momo says what and why (her wrong
 #      idea: the small cup has all the heat squeezed in); Pip and Basil come in (Basil: bigger is hotter; Pip doubts); Heart arrives
 ("scene", "hook"), ("wait", .8),   # the first frame: Momo (her pointing painting, a paw on the big mug's handle) has just slid it to herself (SLIDE!); she speaks after it
 ("say", "o001", M, "The big mug for me! The small cup has all the heat squeezed in. Too hot!", {"pre": .2, "post": .3, "kw": [["oslide", "big"], ["osmall", "small"], ["ohot", "hot"]]}),
 ("say", "o002", P, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Wrong way round. Bigger is hotter. Obviously.", o(pre=.45, kw=[["obig", "bigger"]])),
 ("say", "o004", P, "Um... are you two sure?", o(pre=.45, post=.3)),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h004", H, "Hello, I'm Heart! Hmm... which cup is hotter? Let's investigate!", o(pre=.3, post=1.0, kw=[["hcup", "cup"], ["hinv", "investigate"]])),
 # ---- the one pick: both drinks from the same pot a minute ago; which has the higher temperature? (TEMPERATURE pops: the first time it is
 #      said where the shelf shows)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Both drinks were poured from the same hot pot, a minute ago.", o(pre=.5, kw=[["ppot", "pot"], ["pmin", "minute"]])),
 ("say", "l103", H, "Which has the higher temperature? The big mug, the same, or the small cup?", o(pre=.5, post=1.2, term=["temperature"], kw=[["kwtemp", "temperature"], ["c1", "big"], ["c2", "same"], ["c3", "small"]])),
 ("say", "l104", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Pip 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. The big mug. More cocoa, more hot.", o(pre=.2)),
 ("say", "p102", P, "Two. The same. They came from the same pot.", o(pre=.45)),
 ("say", "p103", M, "Three! The small cup! All the heat is squeezed in!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the big mug's thermometer (its number still hidden); TEMPERATURE; card 1 (straight after
 #      it); HEAT: A FORM OF ENERGY (pops); the cold milk in hot water: GAINS HEAT (pops), LOSES HEAT (pops); Momo: but WHERE?; from the hot
 #      water; temperature vs heat; card 2
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the big mug's thermometer
 ("say", "z102", H, "Temperature is a measure of how hot or cold an object is.", o(pre=.4, post=.3, kw=[["zhot", "hot"], ["zcold", "cold"]])),
 # ---- MARK SENTENCE CARD 1 of 4 (v6: straight after Heart's "Temperature is a measure of how hot or cold an object is."); Basil reads it
 *card(1, "m101", "Temperature is a measure of how hot or cold an object is."),
 ("say", "z103", H, "Heat is different. Heat is a form of energy.", o(pre=.5, post=2.4, term=["energy"], kw=[["zheat", "heat"], ["kwform", "form"]])),
 ("say", "z104", H, "Here, cold milk sits in hot water. When an object gains heat, its temperature increases.", o(pre=.6, post=2.0, term=["gains"], kw=[["zmilk", "milk"], ["kwgain", "gains"], ["zinc", "increases"]])),
 ("say", "z105", H, "When an object loses heat, its temperature decreases.", o(pre=.6, post=2.0, term=["loses"], kw=[["kwlose", "loses"], ["zdec", "decreases"]])),
 ("say", "z106", M, "But WHERE did the milk's heat come from?", o(pre=.5, kw=[["zwhere", "where"]])),
 ("say", "z107", H, "From the hot water! The water loses heat, and the milk gains it.", o(pre=.5, kw=[["zwl", "loses"], ["zmg", "gains"]])),
 ("say", "z108", H, "Temperature is what we measure. Heat is what makes it change.", o(pre=.5, post=.4, kw=[["zmeas", "measure"], ["zchg", "change"]])),
 # ---- MARK SENTENCE CARD 2 of 4 (after the ZOOM IN!); Basil reads it
 *card(2, "m102", "Heat is a form of energy that causes temperature to change."),
 # ---- THE RIDE OUT OF THE COCOA (camera move 2): the Heat Wave shrink onto the cocoa's surface; the trio ride a wiggly heat line up off the
 #      cocoa; heat lines spread out in all directions into the air and the table (its SURROUNDINGS pops; WHOOSH!); the cocoa's thermometer
 #      drops 60 -> 40 (TICK-TICK...); the iced milo gains heat from the warm air (FWOOSH!), its thermometer rises 5 -> 15; "Time to get
 #      out! POP!"; the kit's POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the heat out of the cocoa!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit (../transitions.js, ../TRANSITIONS.md)
 ("say", "r102", P, "Um... where are we going?", o(pre=.4, kw=[["rwhere", "where"]])),
 ("say", "r103", H, "Out into the air, and down into the table. Its surroundings!", o(pre=.5, post=2.2, term=["surroundings"], kw=[["rair", "air"], ["rtable", "table"], ["kwsurr", "surroundings"]], **RIDE)),
 ("say", "r104", B, "The cocoa's thermometer is dropping. Sixty... fifty... forty!", o(pre=.45, kw=[["r60", "sixty"], ["r50", "fifty"], ["r40", "forty"]])),
 ("say", "r105", H, "The cocoa loses heat, so its temperature decreases.", o(pre=.5, kw=[["rloses", "loses"], ["rdec", "decreases"]], **RIDE)),
 ("say", "r106", M, "Now there's an iced drink! The heat is flowing in!", o(pre=.45, kw=[["riced", "iced"], ["rflow", "flowing"]])),
 ("say", "r107", H, "The iced drink gains heat from its surroundings, so its temperature increases.", o(pre=.5, kw=[["rgains", "gains"], ["rinc", "increases"]], **RIDE)),
 ("say", "r108", P, "Time to get out! POP!", o(pre=.45, post=.2, kw=[["pop", "pop"]])),   # his "POP!" cues the kit's POP! back
 ("mark", "popmove"), ("wait", 1.75 + .9),                          # the POP! BACK (the kit; not a camera move), then the trio at full size at the Help Desk
 # ---- MARK SENTENCE CARD 3 of 4 (after the ride, where the iced drink gains heat); Basil reads it
 *card(3, "m103", "When an object gains heat, its temperature increases."),
 # ---- SIDE BY SIDE: the two cups, the "?" tags flip: 60 °C and 60 °C; Pip delighted; the cooling graph (60 -> 30, ROOM TEMPERATURE); the
 #      warming graph (5 -> 30); the two graphs side by side (LOSES HEAT | GAINS HEAT); then card 4
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. The big mug and the small cup.", o(pre=.2, kw=[["sbig", "big"], ["ssmall", "small"]])),
 ("say", "s102", P, "Sixty and sixty! The same temperature!", o(pre=.45, kw=[["s60", "sixty"], ["ssame", "same"]])),
 ("say", "s103", H, "Hot cocoa left on the table loses heat. It cools to room temperature.", o(pre=.5, kw=[["sloses", "loses"], ["sroom", "room"]])),
 ("say", "s104", H, "An iced drink gains heat. It warms up to room temperature.", o(pre=.5, kw=[["sgains", "gains"], ["sroom2", "room"]])),
 ("say", "s105", M, "One goes down, one goes up. Both end at room temperature!", o(pre=.45, kw=[["sdown", "down"], ["sup", "up"], ["send", "end"]])),
 # ---- MARK SENTENCE CARD 4 of 4 (after the side by side); Basil reads it
 *card(4, "m104", "When an object loses heat, its temperature decreases."),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, one mistake ("Temperature is a form of energy."); cross your arms (the ring); "Temperature"
 #      struck through in red, "Heat" written under it in green (Basil says why); Pip shy; Momo reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: temperature is a measure of how hot or cold something is.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: temperature is a form of energy.", o(pre=.6, kw=[["l2", "two"], ["nform", "form"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", B, "Temperature is what we measure. Heat is the energy that changes it.", o(pre=.2, kw=[["strike", "temperature"], ["fixw", "heat"]])),
 ("say", "n105", P, "Oops. Heat is the energy!", o(pre=.5)),
 ("say", "n106", M, "Heat is a form of energy.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Pip +1); Momo, then Basil
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which is hotter? Number two: the same!", o(pre=.2, kw=[["two", "number"], ["asame", "same"]])),
 ("say", "a102", H, "Both came from the same pot, so both are at sixty degrees Celsius.", o(pre=.6, kw=[["apot", "pot"], ["a60", "sixty"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Small doesn't mean hotter. Same pot, same temperature!", o(pre=.5)),
 ("say", "a105", B, "Bigger isn't hotter. I'll allow it. Now, cocoa?", o(pre=.5, kw=[["acocoa", "cocoa"]])),
 # ---- THE PAYOFF (v4): back at the Help Desk, the same two cups: a thermometer goes into each (SPLOSH), both read 60 and stop; DING! in the
 #      gap; then Momo's line (she takes the small cup and blows on it gently)
 ("scene", "payoff"), ("wait", .3), ("mark", "ydip"), ("wait", 1.6), ("mark", "yding"),
 ("say", "y101", M, "So THAT's how! Sixty and sixty: same pot, same temperature. Any cup will do!", o(pre=.6, post=.9, kw=[["y60", "sixty"], ["yany", "any"]])),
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
