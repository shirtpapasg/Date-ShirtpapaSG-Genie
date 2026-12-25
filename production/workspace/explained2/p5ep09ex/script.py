"""script.py: P5 EP9 "Melting, Freezing, Boiling: Melting Point, Boiling Point | Why Won't the Thermometer Budge? | P5 EP9", a NEW
TheOneApp, Explained episode for P5 EP9 (3 Dec 2026). The old P5 no. 7 on this topic ("Why Does Ice Stay At 0 °C While It Melts?",
Lfl_1J8Wgjo, now no. 9 in the app) stays live on YouTube; the app's no. 9 entry is edited in place (was: 'Lfl_1J8Wgjo'). Built line for line
from the build-ready script (vault Plans/videos/P5-new/p5_ep09_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe
end): the cold open at a void deck birthday party (Pip dips his can of drink into a party jug of ice water for one second: "Quick dip only!
Ice water is colder than zero. My drink would freeze solid!"; Basil and Momo come in; Heart: "Hello, I'm Heart! Hmm... why won't the
thermometer budge? Let's investigate!"); four Mark Sentence cards, each ALONE (card 1 after the ZOOM IN!, card 2 after the ride, card 3 after
the side by side, card 4 after the answer); the spot the mistake on Basil's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 2
(EP6 line 2, EP7 line 1, EP8 line 3): "Ice loses heat and melts at 0 °C." -> "Ice gains heat and melts at 0 °C."; Pip reads the mark
sentence strip; THE PAYOFF (Pip leaves his can standing in the ice water: 0 °C, a cold drink, no freezing); the like and subscribe line after
"Now you know!". No GLITCH; no costumes; no guest (the jug, the apparatus and the freezer are code art); the buddies wear no items. The ride
uses the shared SHRINK / POP! transition kit (../transitions.js), style "bubble" (Bubble Pop: the theme map's style for the water cycle, P5
EP9-14; the script names none), into a little cart on the heating graph's line.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it): card 1 (ice gains heat and changes into water
at 0 °C) PIP (he had it wrong, "ice water is colder than zero", and discovers it just before: "Um... stuck at zero, until the ice is gone!");
card 2 (water gains heat and changes into steam at 100 °C) BASIL (he asked in the ride: "Flat again! Is it broken?", and learnt: the water is
boiling); card 3 (boiling, liquid to gas) BASIL (he discovers it in the side by side just before: "Sooner, but never hotter than one
hundred."); card 4 (melting, solid to liquid) MOMO (she had it wrong, "about thirty", and says just before: "Thirty was way too warm.
Noted"). The script had Momo read all four. Never Heart.
THE SHELF AND THE READ-ALONG are the P5 list 9 (TheOneApp spell-words.js): WATER VAPOUR, MELTING, MELTING POINT, FREEZING, BOILING, STEAM,
BOILING POINT (the script's comb and read-along order); WATER VAPOUR, MELTING and MELTING POINT pop in the ZOOM IN!, BOILING in the ride,
FREEZING, BOILING POINT and STEAM in the side by side.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec: "Basil mouth not moving as he speaks"): a buddy who speaks in a shot is never drawn with keepPose,
so lib.js always swaps to the talking sprite (lip-sync) for the line.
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
KEYWORDS = ["Water vapour", "Melting", "Melting point", "Freezing", "Boiling", "Steam", "Boiling point"]   # = the P5 spelling list 9 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

Z0 = {"0 °C": "zero degrees-Celsius"}      # the cards and the strip show "0 °C"; the buddy says "zero degrees Celsius" (two tokens either way: the aligner pairs them)
Z100 = {"100 °C": "one-hundred degrees-Celsius"}
SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a void deck birthday party; a glass jug of water with ice cubes still floating, a lab thermometer in it (its reading
 #      hidden by a "?" tag), a card ONE HOUR LATER; Pip dips his can in for one second and whips it out (DUNK! ZIP!); WHY WON'T THE THERMOMETER
 #      BUDGE? from the first frame; Basil and Momo have come in (a cut); Heart arrives. No key word in the cold open.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", P, "Quick dip only! Ice water is colder than zero. My drink would freeze solid!", {"pre": .2, "post": .3, "kw": [["odip", "dip"], ["ocold", "colder"], ["ofreeze", "freeze"]]}),
 ("say", "o002", B, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Freeze? After an hour at a party, that water must be warm!", o(pre=.45, kw=[["ohour", "hour"], ["owarm", "warm"]])),
 ("say", "o004", B, "Two buddies, two guesses. Hmm.", o(pre=.45, post=.3, kw=[["oguess", "guesses"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... why won't the thermometer budge? Let's investigate!", o(pre=.3, post=.6, kw=[["hbudge", "budge"], ["hinv", "investigate"]])),
 # ---- the one pick: ice cubes still floating in a party jug after an hour: the thermometer reads?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Pip's party jug still has ice cubes floating in it, after an hour.", o(pre=.5, post=.3, kw=[["lice", "ice"], ["lhour", "hour"]])),
 ("say", "l103", H, "What does a thermometer in the water read?", o(pre=.5, post=.3, kw=[["lthermo", "thermometer"], ["lread", "read"]])),
 ("say", "l104", H, "Below zero, about thirty degrees, or zero degrees Celsius?", o(pre=.5, post=.3, kw=[["c1", "below"], ["c2", "about"], ["c3", "or"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Momo 2, Basil 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... ice is colder than zero, I think?", o(pre=.2, kw=[["p1um", "um"]])),
 ("say", "p102", M, "Two! An hour at a warm party? Thirty!", o(pre=.45, kw=[["p2warm", "warm"], ["p2thirty", "thirty"]])),
 ("say", "p103", B, "Three. Zero. There is still ice in it. Obviously.", o(pre=.45, kw=[["p3ice", "ice"], ["p3obv", "obviously"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto the beaker of crushed ice; three states (WATER VAPOUR pops); Momo: spooky!; the ice gains heat
 #      from the warmer surroundings; the reading rises to 0 and stays there while the ice is MELTING; MELTING POINT OF ICE: 0 °C; Pip; card 1 (Pip)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the beaker of crushed ice
 ("say", "z102", H, "Water exists in three states: solid ice, liquid water, and water vapour, a gas we cannot see.", o(pre=.4, post=2.2, term=["water vapour"], kw=[["zsolid", "solid"], ["zliquid", "liquid"], ["kwvap", "water", 2], ["zsee", "see"]])),
 ("say", "z103", M, "I can't see it. Spooky!", o(pre=.45, kw=[["zspooky", "spooky"]])),
 ("say", "z104", H, "Now, this crushed ice gains heat from the warmer surroundings.", o(pre=.5, post=.3, kw=[["zgain", "gains"], ["zsurr", "surroundings"]])),
 ("say", "z105", H, "Its reading rises to zero degrees Celsius, then stays there while the ice is melting.", o(pre=.5, post=2.2, term=["melting"], kw=[["zrise", "rises"], ["zstay", "stays"], ["kwmelt", "melting"]])),
 ("say", "z106", H, "Zero degrees Celsius is the melting point of ice.", o(pre=.5, post=2.0, term=["melting point"], kw=[["kwmp", "melting"]])),
 ("say", "z107", P, "Um... stuck at zero, until the ice is gone!", o(pre=.45, post=.3, kw=[["zstuck", "stuck"], ["zgone", "gone"]])),
 *card(1, "m101", "Ice gains heat and changes into water at 0 °C.", P, Z0),
 # ---- THE RIDE ALONG THE THERMOMETER LINE (camera move 2): the Bubble Pop shrink into a little cart on the heating graph's line; uphill (the ice
 #      gains heat), flat at 0 (MELTING), uphill to 100, flat again (CLUNK!; Basil: is it broken?), BOILING (big bubbles all through it); Pip:
 #      flat, up, flat!; the Bubble Pop POP! back; card 2 (Basil)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the thermometer reading, from ice to boiling water!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rice", "ice"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... is this a roller coaster?", o(pre=.4, kw=[["rcoaster", "coaster"]])),
 ("say", "r103", H, "Uphill first. The ice gains heat, and its temperature rises.", o(pre=.5, post=.2, kw=[["rup", "uphill"], ["rgain", "gains"], ["rrise", "rises"]], **RIDE)),
 ("say", "r104", M, "Why is it flat now?", o(pre=.45, kw=[["rflat", "flat"]])),
 ("say", "r105", H, "Zero degrees Celsius. The ice is melting.", o(pre=.5, post=.2, kw=[["rzero", "zero"], ["rmelt", "melting"]], **RIDE)),
 ("say", "r105b", H, "It still gains heat, but its temperature stays the same.", o(pre=.6, post=.2, kw=[["rstill", "still"], ["rsame", "same"]], **RIDE)),
 ("say", "r106", H, "Uphill again, all the way to one hundred degrees Celsius.", o(pre=.5, post=.2, kw=[["rup2", "uphill"], ["r100", "hundred"]], **RIDE)),
 ("say", "r107", B, "Flat again! Is it broken?", o(pre=.45, kw=[["rclunk", "flat"], ["rbroken", "broken"]])),
 ("say", "r108", H, "No! The water is boiling.", o(pre=.5, post=2.2, term=["boiling"], kw=[["kwboil", "boiling"]], **RIDE)),
 ("say", "r108b", H, "Big bubbles form all through it, and the temperature stays the same.", o(pre=.6, post=.2, kw=[["rbub", "bubbles"], ["rsame2", "same"]], **RIDE)),
 ("say", "r109", P, "Flat, up, flat! Time to go!", o(pre=.45, post=.3, kw=[["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(2, "m102", "Water gains heat and changes into steam at 100 °C.", B, Z100),
 # ---- SIDE BY SIDE: melting ice vs water in a freezer (FREEZING pops); Momo: melting point and freezing point!; a low flame vs a high flame
 #      (BOILING POINT pops); Basil: sooner, never hotter; the boiling beaker close: the clear gap (STEAM pops), the white mist higher up; card 3 (Basil)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Melting ice, and water in a freezer.", o(pre=.2, post=.3, kw=[["smelt", "melting"], ["sfreezer", "freezer"]])),
 ("say", "s102", H, "Water loses heat to the cold freezer. That is freezing, at zero degrees Celsius too.", o(pre=.5, post=2.2, term=["freezing"], kw=[["sloses", "loses"], ["kwfreeze", "freezing"], ["szero", "zero"]])),
 ("say", "s103", M, "So zero is the melting point, and the freezing point!", o(pre=.45, kw=[["smp", "melting"], ["sfp", "freezing"]])),
 ("say", "s104", H, "Next, a low flame and a high flame. The high flame reaches the boiling point sooner.", o(pre=.5, post=2.2, term=["boiling point"], kw=[["slow", "low"], ["shigh", "high"], ["kwbp", "boiling"], ["ssooner", "sooner"]])),
 ("say", "s105", B, "Sooner, but never hotter than one hundred.", o(pre=.45, kw=[["snever", "never"], ["shot", "hotter"]])),
 ("say", "s106", H, "Just above the boiling water, the steam cannot be seen.", o(pre=.5, post=2.2, term=["steam"], kw=[["sabove", "above"], ["kwsteam", "steam"]])),
 ("say", "s106b", H, "The white mist higher up is tiny water droplets.", o(pre=.6, post=.3, kw=[["smist", "mist"], ["sdrops", "droplets"]])),
 *card(3, "m103", "This process is called boiling, where a change in state from liquid to gas occurs.", B),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2 (EP6 line 2, EP7 line 1, EP8 line 3): "Ice loses heat and melts at 0 °C."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes! One: water boils at one hundred degrees Celsius.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: ice loses heat and melts at zero degrees Celsius.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: water loses heat and freezes at zero degrees Celsius.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Melting needs heat! Ice gains heat from the warmer surroundings, and melts.", o(pre=.2, kw=[["strike", "needs"], ["fixw", "gains"]])),
 ("say", "n105", B, "Oops. Gains heat. Not loses.", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", P, "Ice gains heat and changes into water at 0 °C.", o(pre=.5, post=.8, pron=Z0)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; the party jug at 0 °C (ICE STILL MELTING); YOU +1, Basil +1; Momo; card 4 (Momo)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what does the thermometer read? Number three: zero degrees Celsius!", o(pre=.2, kw=[["anumber", "number"], ["a3", "zero"]])),
 ("say", "a102", H, "While ice is still melting in the water, it stays at the melting point.", o(pre=.6, kw=[["amelt", "melting"], ["astay", "stays"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Thirty was way too warm. Noted, for my next drink.", o(pre=.5, kw=[["anoted", "noted"]])),
 *card(4, "m104", "This process is called melting, where a change in state from solid to liquid occurs.", M),
 # ---- THE PAYOFF: back at the party, Pip leaves his can standing in the ice water; the thermometer red-traced at 0 °C (TICK... DING!)
 ("scene", "payoff"), ("wait", .3), ("mark", "ycan"), ("wait", 1.4),
 ("say", "y101", P, "So THAT's how! Zero degrees while the ice melts. A cold drink, and no freezing!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yzero", "zero"], ["ycold", "cold"]])),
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
