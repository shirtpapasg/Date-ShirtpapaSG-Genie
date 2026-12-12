"""script.py: P5 EP10 "Condensation: Water Vapour, Cooler Surface | Where Do the Drops on a Cold Can Come From? | P5 EP10", a NEW
TheOneApp, Explained episode for P5 EP10 (3 Dec 2026). There is no old P5 video on condensation: the app gets a NEW no. 10 entry (no `was`).
Built line for line from the build-ready script (vault Plans/videos/P5-new/p5_ep10_explained_script.md, v3-v6: cold open, cards spread out,
like-and-subscribe end): the cold open at a kopitiam marble table (Momo tucks a paper napkin under each of two drinks, her own steel bottle and
Basil's cold can from the fridge: "Napkins for everyone! Every bottle on a table drips, so I'm ready!"; Pip and Basil come in; Heart: "Hello,
I'm Heart! Hmm... where do the drops on a cold can come from? Let's investigate!"); three Mark Sentence cards, each ALONE (card 1 after the
ride, card 2 after the side by side, card 3 after the answer); the spot the mistake on Pip's notes, THREE statements (teacher, 1 Dec), the
wrong one on LINE 1 this time (EP7 line 1, EP8 line 3, EP9 line 2): "The droplets on the cold beaker leaked out through the glass." -> "The
droplets on the cold beaker came from water vapour in the air."; Momo reads the mark sentence strip (2.9); THE PAYOFF (droplets form only on
the cold can; Momo moves both napkins under it); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the can,
the bottles, the beaker set-up, the lids and the soup are code art); the buddies wear no items (Momo's magnifier is gone: a magnifying glass
moves in on its own as code art). The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "bubble" (Bubble Pop: the
theme map's style for the water cycle, P5 EP9-14; the script names none), into the warm air beside a huge cold can.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it): card 1 (water vapour loses heat -> water
droplets) BASIL (he had it wrong, "it's been sweating all day", and discovers it in the ride just before: "Drops out of nowhere! Well, out of
the air."); card 2 (mist is tiny water droplets) BASIL (he discovers it just before: "So mist is water you can see. Water vapour, you
cannot."); card 3 (condensation, gas to liquid) BASIL (he had it wrong, and says just before: "Cans don't sweat. Water vapour condenses.
Noted."). The script had Basil read all three, and Basil is the learner in each beat. Never Heart.
THE SHELF AND THE READ-ALONG are the P5 list 10 (TheOneApp spell-words.js): WATER VAPOUR, COOLER SURFACE, LOSES HEAT, CONDENSATION, WATER
DROPLETS (the script's comb and read-along order); WATER VAPOUR and LOSES HEAT pop at Pip's pick (his reason, voiced as its own line p103b so
it is filmed in its own shot), COOLER SURFACE, WATER DROPLETS and CONDENSATION in the ride.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec: "Basil mouth not moving as he speaks"): a buddy who speaks in a shot is never drawn with keepPose,
so lib.js always swaps to the talking sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break (no line over 8 s; the picture may cut between them): z102/z102b, z103/z103b, z105/z105b.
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
KEYWORDS = ["Water vapour", "Cooler surface", "Loses heat", "Condensation", "Water droplets"]   # = the P5 spelling list 10 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

Z0 = {"0 °C": "zero degrees-Celsius"}      # the cards and the strip show "0 °C"; the buddy says "zero degrees Celsius" (two tokens either way: the aligner pairs them)
Z100 = {"100 °C": "one-hundred degrees-Celsius"}
SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a kopitiam marble table; Momo tucks a paper napkin under each of two drinks (her steel bottle, Basil's cold can);
 #      WHERE DO THE DROPS ON A COLD CAN COME FROM? from the first frame (SWISH!); Pip and Basil have come in (a cut); Heart arrives. No key word.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", M, "Napkins for everyone! Every bottle on a table drips, so I'm ready!", {"pre": .2, "post": .3, "kw": [["onap", "napkins"], ["odrip", "drips"], ["oready", "ready"]]}),
 ("say", "o002", P, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Mine is fresh from the fridge. Very refreshing.", o(pre=.45, kw=[["ofridge", "fridge"], ["orefresh", "refreshing"]])),
 ("say", "o004", P, "Um... does every bottle really drip?", o(pre=.45, post=.3, kw=[["oevery", "every"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... where do the drops on a cold can come from? Let's investigate!", o(pre=.3, post=.6, kw=[["hdrops", "drops"], ["hinv", "investigate"]])),
 # ---- the one pick: two identical steel bottles, one from the fridge, one on the table all day: where do droplets form outside?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Two metal bottles, like Momo's. One has just come out of the fridge.", o(pre=.5, post=.3, kw=[["ltwo", "two"], ["lfridge", "fridge"]])),
 ("say", "l103", H, "The other has been on the table all day. Where will droplets form outside?", o(pre=.5, post=.3, kw=[["lday", "day"], ["lwhere", "where"]])),
 ("say", "l104", H, "Only on the cold bottle, on both, or only on the one from the table?", o(pre=.5, post=.3, kw=[["c1", "only"], ["c2", "both"], ["c3", "only", 1]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 2, Basil 3, Pip 1); Pip's reason voiced as its own line (WATER VAPOUR and LOSES HEAT pop there)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "Two! Both! Every bottle on a table gets drops!", o(pre=.2, kw=[["p1both", "both"]])),
 ("say", "p102", B, "Three. The table one. It's been sweating all day. Obviously.", o(pre=.45, kw=[["p2sweat", "sweating"], ["p2obv", "obviously"]])),
 ("say", "p103", P, "One. Um... only the cold one.", o(pre=.45, kw=[["p3cold", "cold"]])),
 ("say", "p103b", P, "The water vapour in the air loses heat to it.", o(pre=.5, post=2.6, kw=[["kwvap", "water"], ["kwloses", "loses"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto the wet side of the cold can; the drops are liquid water but the can is sealed; AB 2.3: ice and
 #      blue water in a covered beaker, the droplets outside are clear (Momo); they came from the air: water vapour, a gas, cannot be seen; Basil
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the wet side of the cold can
 ("say", "z102", H, "These drops are liquid water. But the can is sealed.", o(pre=.4, post=.2, kw=[["zliquid", "liquid"], ["zsealed", "sealed"]])),
 ("say", "z102b", H, "So where did they come from?", o(pre=.5, post=.3, kw=[["zwhere", "where"]])),
 ("say", "z103", H, "Let's test it: ice and blue water in a covered beaker.", o(pre=.5, post=.2, kw=[["zice", "ice"], ["zblue", "blue"], ["zcover", "covered"]])),
 ("say", "z103b", H, "What colour are the droplets outside?", o(pre=.5, post=.3, kw=[["zcolour", "colour"], ["zout", "outside"]])),
 ("say", "z104", M, "Clear! Not blue at all!", o(pre=.45, kw=[["zclear", "clear"]])),
 ("say", "z105", H, "So they did not leak out of the beaker.", o(pre=.5, post=.2, kw=[["zleak", "leak"]])),
 ("say", "z105b", H, "They came from the air around it.", o(pre=.5, post=.3, kw=[["zair", "air"]])),
 ("say", "z106", H, "The air has water vapour in it: water as a gas. It cannot be seen.", o(pre=.5, post=.3, kw=[["zvap", "water"], ["zgas", "gas"], ["zseen", "seen"]])),
 ("say", "z107", B, "Invisible water? All around us? Wow.", o(pre=.45, post=.3, kw=[["zinv", "invisible"], ["zwow", "wow"]])),
 # ---- THE RIDE ON THE WARM AIR (camera move 2): the Bubble Pop shrink into the air beside the huge cold can; Pip still can't see any water
 #      vapour (WHOOSH!); Momo: brrr!; the water vapour touches the COOLER SURFACE, loses heat to it (wiggly arrows into the can); it condenses
 #      into WATER DROPLETS, gas to liquid (PLINK! PLINK!); Basil pokes a droplet (BOING!); Pip: CONDENSATION!; the POP! back; card 1 (Basil)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and float on the warm air, towards the cold can!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rfloat", "float"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... I still can't see any water vapour.", o(pre=.4, kw=[["rsee", "see"]])),
 ("say", "r103", M, "Brrr! That can is so cold!", o(pre=.45, kw=[["rbrrr", "brrr"], ["rcold", "cold"]])),
 ("say", "r104", H, "The water vapour touches the cooler surface of the can, and loses heat to it.", o(pre=.5, post=2.2, term=["cooler surface"], kw=[["rtouch", "touches"], ["kwcool", "cooler"], ["rloses", "loses"]])),
 ("say", "r105", H, "It condenses into water droplets. A gas changes into a liquid!", o(pre=.5, post=2.2, term=["water droplets"], kw=[["rcond", "condenses"], ["kwdrop", "water"], ["rgas", "gas"], ["rliq", "liquid"]])),
 ("say", "r106", B, "Drops out of nowhere! Well, out of the air.", o(pre=.45, kw=[["rpoke", "drops"], ["rair", "air"]])),
 ("say", "r107", P, "That's condensation! Time to go!", o(pre=.45, post=2.0, kw=[["kwcond", "condensation"], ["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(1, "m101", "When water vapour loses heat, it changes into water droplets.", B),
 # ---- SIDE BY SIDE: a warm lid and a cold lid over the same hot water (about 8 / about 30 droplets); Momo; the lower its temperature, the more
 #      heat lost; hot soup: the clear gap just above it (water vapour, cannot be seen), the white mist higher up (tiny water droplets); Basil; card 2
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Two lids over the same hot water: one warm, one cold.", o(pre=.2, post=.3, kw=[["swarm", "warm"], ["scold", "cold"]])),
 ("say", "s102", H, "The warm lid collects about eight droplets. The cold lid, about thirty!", o(pre=.5, post=.3, kw=[["s8", "eight"], ["s30", "thirty"]])),
 ("say", "s103", M, "Colder surface, more droplets!", o(pre=.45, kw=[["smore", "more"]])),
 ("say", "s104", H, "The lower its temperature, the more heat the water vapour loses to it.", o(pre=.5, post=.3, kw=[["slower", "lower"], ["sheat", "heat"]])),
 ("say", "s105", H, "Now, hot soup. Just above it, the water vapour cannot be seen.", o(pre=.5, post=.3, kw=[["ssoup", "soup"], ["sabove", "above"], ["sseen", "seen"]])),
 ("say", "s106", H, "The white mist higher up is tiny water droplets.", o(pre=.5, post=.3, kw=[["smist", "mist"], ["stiny", "tiny"]])),
 ("say", "s107", B, "So mist is water you can see. Water vapour, you cannot.", o(pre=.45, kw=[["scan", "see"]])),
 *card(2, "m102", "Mist is made up of tiny water droplets.", B),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 1 (EP7 line 1, EP8 line 3, EP9 line 2): "The droplets on the cold beaker leaked out through the glass."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: the droplets on the cold beaker leaked out through the glass.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: water vapour in the air cannot be seen.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: condensation is a change in state from gas to liquid.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The blue water stayed inside! The clear droplets came from water vapour in the air.", o(pre=.2, kw=[["strike", "blue"], ["fixw", "clear"]])),
 ("say", "n105", P, "Oops. From the air, not from inside.", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", M, "Water vapour from the surrounding comes into contact with the cooler outer surface of the beaker.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; the two bottles (droplets on the cold one only; COOLER THAN THE AIR / AS WARM AS THE AIR); YOU +1, Pip +1;
 #      Momo; Basil; card 3 (Basil)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, where do droplets form? Number one: only on the cold bottle!", o(pre=.2, kw=[["anumber", "number"], ["a1", "only"]])),
 ("say", "a102", H, "Only its surface is cooler than the air around it.", o(pre=.6, kw=[["asurf", "surface"], ["aair", "air"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Not every bottle drips. Got it.", o(pre=.5, kw=[["agot", "got"]])),
 ("say", "a105", B, "Cans don't sweat. Water vapour condenses. Noted.", o(pre=.5, kw=[["anoted", "noted"]])),
 *card(3, "m103", "This process is called condensation, where a change in state from gas to liquid occurs.", B),
 # ---- THE PAYOFF: back at the kopitiam table, droplets bead only on Basil's cold can (PLIP!); Momo moves both napkins under it
 ("scene", "payoff"), ("wait", .3), ("mark", "ycan"), ("wait", 1.4),
 ("say", "y101", M, "So THAT's how! Only the cold one gets droplets. One napkin is enough!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yonly", "only"], ["ynap", "napkin"]])),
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
