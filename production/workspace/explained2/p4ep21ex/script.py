"""script.py: P4 EP21 "Conductors of Heat: Metal, Plastic, Trapped Air | Why Does a Pot Have a Plastic Handle? | P4 EP21", the nineteenth
new-style "TheOneApp, Explained" episode and the fifth with the cold open. Built line for line from the build-ready script v6 (vault
Plans/videos/P4-new/p4_ep21_explained_script.md, 30 Nov 2026): v4 the cold open (Pip in a kitchen at home stirring his hot Milo with a
metal teaspoon, sure that "plastic melts easily, so it would get hot fast"; Basil and Momo come in (Momo agrees with her own wood idea,
Basil doubts); Heart: "Hello, I'm Heart! Hmm... why does a pot have a plastic handle? Let's investigate!") replaces the hook, the trio
beat and the welcome; THE PAYOFF before "Tell someone at home!" (Pip stirs with the plastic spoon, its handle cool: "So THAT's how!").
v6: the four Mark Sentence cards each ALONE (card 1 in the ZOOM IN! straight after "Wood is a poor conductor of heat, and so is
plastic...", card 2 in the side by side straight after Basil's plastic handle line, card 3 after the spot-the-mistake fix, card 4 after
the answer), all read by Pip, each opening with his own "Say it with me!". v5: the like and subscribe line after "Now you know!".
The spot the mistake: Basil's notes ("My woollen sweater gives heat to my body." -> "slows down the heat flowing out of my body"), a
different misconception from the cold open's (melting easily = getting hot fast).
The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "heat" (Heat Wave: heat = P4 EP18-22). NO GLITCH; no
costumes; no guest; the buddies wear no items (Pip has no goggles: House-Rules overrides the script's goggles).
THE SHELF AND THE READ-ALONG are the P4 list 21 spelling comb (TheOneApp spell-words.js), five pairs verbatim from the old no. 21 comb:
METAL and PLASTIC (l102: the first time they are said where the shelf shows; the cold open hides the shelf), GOOD CONDUCTOR OF HEAT
(z104), POOR CONDUCTOR OF HEAT (z105), TRAPPED AIR (s104), in the order first said.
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
KEYWORDS = ["Metal", "Plastic", "Good conductor of heat", "Poor conductor of heat", "Trapped air"]   # = P4 spelling list 21 (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v6): Pip's own "Say it with me!", then the card read by Pip, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", P, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, P, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN (v4): a kitchen at home; Pip stirs a mug of hot Milo (poured by an adult) with a metal teaspoon, a plastic spoon
 #      pushed aside; WHY DOES A POT HAVE A PLASTIC HANDLE? and CLINK-CLINK! from the first frame; Pip says what and why (his wrong idea:
 #      plastic melts easily, so it would get hot fast); Basil and Momo come in; Heart arrives
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", P, "Metal spoon for hot Milo. Plastic melts easily, so it would get hot fast!", {"pre": .2, "post": .3, "kw": [["ometal", "metal"], ["omelts", "melts"]]}),
 ("say", "o002", B, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Good thinking! And never wood. Wood burns in a campfire!", o(pre=.45, kw=[["owood", "wood"], ["oburns", "burns"]])),
 ("say", "o004", B, "Hmm. Interesting choice.", o(pre=.45, post=.3)),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h004", H, "Hello, I'm Heart! Hmm... why does a pot have a plastic handle? Let's investigate!", o(pre=.3, post=1.0, kw=[["hpot", "pot"], ["hinv", "investigate"]])),
 # ---- the one pick: on which rod will the wax melt first? (1 metal, 2 plastic, 3 wood); METAL and PLASTIC pop (the shelf shows here)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Three rods of the same size stand in hot water: metal, plastic and wood.", o(pre=.5, post=1.6, term=["metal", "plastic"], kw=[["kwmetal", "metal"], ["kwplastic", "plastic"], ["lwood", "wood"], ["lsame", "same"]])),
 ("say", "l103", H, "Each has a blob of wax at the top. On which rod will the wax melt first?", o(pre=.5, post=.3, kw=[["lwax", "wax"], ["lmelt", "melt"], ["c1", "which"]])),
 ("say", "l104", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Pip 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. Metal. Pots are metal for a reason. Obviously.", o(pre=.2)),
 ("say", "p102", P, "Two: plastic. It melts easily, so it must get hot fast.", o(pre=.45)),
 ("say", "p103", M, "Three! Wood burns in a campfire, so it gets hot fastest!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the rods in the hot water; heat flows into each rod's bottom, then up it (HOTTER PART /
 #      COOLER PART); GOOD CONDUCTOR OF HEAT (pops) on the metal rod; POOR CONDUCTOR OF HEAT (pops) on the wooden and plastic rods; card 1;
 #      Momo: the metal spoon feels colder?; the two spoons at the same temperature, heat leaving the paw quickly into the metal one
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the rods in the hot water
 ("say", "z102", H, "Heat flows from the hot water into the bottom of each rod.", o(pre=.4, kw=[["zbottom", "bottom"]])),
 ("say", "z103", H, "Then it flows up the rod, from the hotter part to the cooler part.", o(pre=.5, kw=[["zhotter", "hotter"], ["zcooler", "cooler"]])),
 ("say", "z104", H, "Heat flows through metal quickly. Metal is a good conductor of heat.", o(pre=.5, post=2.2, term=["good"], kw=[["zquick", "quickly"], ["kwgood", "good"]])),
 ("say", "z105", H, "Wood is a poor conductor of heat, and so is plastic. Heat flows through them slowly.", o(pre=.5, post=2.2, term=["poor"], kw=[["kwpoor", "poor"], ["zplastic", "plastic"], ["zslow", "slowly"]])),
 *card(1, "m101", "Metals are good conductors of heat, while plastic and wood are poor conductors of heat."),
 ("say", "z106", M, "But WHY does a metal spoon feel colder than a wooden one?", o(pre=.5, kw=[["zspoon", "spoon"], ["zcolder", "colder"]])),
 ("say", "z107", H, "Same temperature! But heat flows from your paw into metal quickly, so it feels colder.", o(pre=.5, post=.5, kw=[["zsame", "same"], ["zpaw", "paw"], ["zfeels", "feels"]])),
 # ---- THE RIDE UP THE RODS (camera move 2): the Heat Wave shrink to the foot of the rods in the hot water; Pip whizzes up the metal rod on
 #      a heat line (ZOOM!), its wax melts (DRIP!); Basil and Momo creep up the wooden rod (CREEP... CREEP...), its wax still solid; POP!
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the heat up the rods!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... I'll take the metal one.", o(pre=.4, kw=[["rmetal1", "metal"]])),
 ("say", "r103", H, "Up the metal rod, the heat flows quickly!", o(pre=.5, kw=[["rup", "up"], ["rquick", "quickly"]], **RIDE)),
 ("say", "r104", P, "The wax at the top is melting already!", o(pre=.45, kw=[["rwax", "wax"], ["rmelting", "melting"]])),
 ("say", "r105", B, "Ours is... very... slow.", o(pre=.45, kw=[["rvery", "very"], ["rslow", "slow"]])),
 ("say", "r106", H, "In the wood, heat flows slowly. This wax is still solid.", o(pre=.5, kw=[["rwood", "wood"], ["rsolid", "solid"]], **RIDE)),
 ("say", "r107", M, "Still solid! Time to get out! POP!", o(pre=.45, post=.9, kw=[["pop", "pop"]])),   # her "POP!" cues the kit's POP! back
 ("mark", "popmove"), ("wait", 1.75 + .9),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: the three rods after the same time (MOST / SOME / LEAST wax melted, traced); the pot on the stove (POT: METAL); the
 #      handle (HANDLE: PLASTIC); card 2; TRAPPED AIR (pops) in wool; WOOLLEN SWEATER | COTTON SWEATER; the polystyrene box at the wet market
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Side by side: the three rods, after the same time.", o(pre=.2, kw=[["srods", "rods"], ["stime", "time"]])),
 ("say", "s102", H, "So pots are metal: heat flows through to the food quickly.", o(pre=.5, kw=[["spots", "pots"], ["sfood", "food"]])),
 ("say", "s103", B, "And the handle is plastic, so it doesn't get hot quickly!", o(pre=.45, kw=[["shandle", "handle"], ["splastic", "plastic"]])),
 *card(2, "m102", "A pot's plastic handle does not get hot quickly, because plastic is a poor conductor of heat."),
 ("say", "s104", H, "Air is a poor conductor of heat too. Wool has lots of trapped air.", o(pre=.5, post=2.2, term=["trapped"], kw=[["sair", "air"], ["swool", "wool"], ["kwtrapped", "trapped"]])),
 ("say", "s105", H, "In a woollen sweater, the trapped air slows down the heat flowing out of your body.", o(pre=.5, kw=[["swoollen", "woollen"], ["sslows", "slows"]])),
 ("say", "s106", M, "And polystyrene boxes keep fish cold at the wet market!", o(pre=.45, kw=[["spoly", "polystyrene"], ["sfish", "fish"]])),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, one mistake ("My woollen sweater gives heat to my body."); cross your arms (the ring);
 #      "gives heat to my body" struck through in red, "slows down the heat flowing out of my body" written under it in green (Pip says why);
 #      Basil shy; Momo reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes! One: metal is a good conductor of heat.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: my woollen sweater gives heat to my body.", o(pre=.6, kw=[["l2", "two"], ["ngives", "gives"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "The sweater has no heat to give. Its trapped air slows the heat leaving you!", o(pre=.2, kw=[["strike", "sweater"], ["fixw", "slows"]])),
 ("say", "n105", B, "Oops. My sweater is not a heater.", o(pre=.5)),
 ("say", "n106", M, "Air is a poor conductor of heat.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 *card(3, "m103", "Materials that do not allow heat to flow through them quickly are poor conductors of heat."),
 # ---- THE ANSWER: the pick and the score (YOU +1, Basil +1); Momo, then Pip; card 4
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, on which rod does the wax melt first? Number one: metal!", o(pre=.2, kw=[["aone", "number"], ["ametal", "metal"]])),
 ("say", "a102", H, "Metal is a good conductor, so heat flows up it quickly.", o(pre=.6, kw=[["agood", "good"], ["aquick", "quickly"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Wood was the slowest. That's why stirring spoons are wooden!", o(pre=.5, kw=[["aspoons", "spoons"]])),
 ("say", "a105", P, "Melting easily is not the same as letting heat through. Noted!", o(pre=.5, kw=[["anoted", "noted"]])),
 *card(4, "m104", "Materials that allow heat to flow through them quickly are good conductors of heat."),
 # ---- THE PAYOFF (v4): back in the kitchen, Pip stirs his hot Milo with the plastic spoon (STIR-STIR!), its handle cool; then his line
 ("scene", "payoff"), ("wait", .3), ("mark", "ystir"), ("wait", 1.3),
 ("say", "y101", P, "So THAT's how! The plastic spoon stays cool to hold. Heat flows through it slowly!", o(pre=.5, post=.9, kw=[["yplastic", "plastic"], ["ycool", "cool"], ["yslow", "slowly"]])),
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
