"""script.py: P4 EP20 "Heat Flow: Higher to Lower Temperature, Source of Heat | Does Cold Flow? | P4 EP20", the eighteenth new-style
"TheOneApp, Explained" episode and the fourth with the cold open. Built line for line from the build-ready script v6 (vault
Plans/videos/P4-new/p4_ep20_explained_script.md, 30 Nov 2026): v4 the cold open (Basil at the Help Desk by day with an ice cube held
between his paws, sure that "the cold is flowing into my paw"; Momo and Pip come in (Pip: maybe heat coming out of the ice; Momo
wonders); Heart: "Hello, I'm Heart! Hmm... does cold flow? Which way does heat flow? Let's investigate!") replaces the hook, the trio
beat and the welcome; THE PAYOFF before "Tell someone at home!" (Basil with a new ice cube: heat lines from his paw into the ice, "So
THAT's how!"). v6: the four Mark Sentence cards each ALONE (card 1 after the ride, card 2 in the side by side straight after Momo's
"So heat flows only when there's a difference in temperature!", card 3 after the side by side, card 4 after the answer), all read by
Momo, each opening with her own "Say it with me!". v5: the like and subscribe line after "Now you know!".
The spot the mistake: Momo's notes ("The heat keeps flowing after both reach the same temperature." -> "stops flowing when"), a
different misconception from the cold open's (cold flows).
The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "heat" (Heat Wave: the teacher's theme map, heat = P4
EP18-22). NO GLITCH; no costumes; no guest; the buddies wear no items (Pip has no goggles: House-Rules overrides the script's goggles).
THE SHELF AND THE READ-ALONG are the P4 list 20 spelling comb (TheOneApp spell-words.js), five pairs verbatim from the old no. 20 comb:
HIGHER TEMPERATURE, LOWER TEMPERATURE (both in z102), SAME TEMPERATURE (z108), HEAT FLOW (r107, the noun: "the heat flow stopped", in the
ride's one shot that keeps the shelf), SOURCE OF HEAT (s104), in the order first said where the shelf shows.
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
KEYWORDS = ["Higher temperature", "Lower temperature", "Same temperature", "Heat flow", "Source of heat"]   # = P4 spelling list 20 (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v6): Momo's own "Say it with me!", then the card read by Momo, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", M, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, M, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN (v4): Basil at the Help Desk by day, an ice cube between his paws, a drop falling; DOES COLD FLOW? and BRRR!
 #      from the first frame; Basil says what and why (his wrong idea: the cold flows into his paw); Momo and Pip come in; Heart arrives
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "BRRR! Feel that? The cold is flowing into my paw. Cold flows. Obviously.", {"pre": .2, "post": .3, "kw": [["obrr", "brrr"], ["ocold", "cold"], ["oobv", "obviously"]]}),
 ("say", "o002", M, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... maybe it's heat, coming out of the ice?", o(pre=.45, kw=[["oheat", "heat"], ["oice", "ice"]])),
 ("say", "o004", M, "Hmm. What's really flowing?", o(pre=.45, post=.3)),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h004", H, "Hello, I'm Heart! Hmm... does cold flow? Which way does heat flow? Let's investigate!", o(pre=.3, post=1.0, kw=[["hcold", "cold"], ["hinv", "investigate"]])),
 # ---- the one pick: what is really flowing? (1 cold, ice to paw; 2 heat, ice to paw; 3 heat, paw to ice)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Basil's paw feels cold. What is really flowing?", o(pre=.5, kw=[["pfeel", "feels"], ["pflow", "flowing"]])),
 ("say", "l103", H, "One: cold, from the ice to the paw. Two: heat, from the ice to the paw.", o(pre=.5, kw=[["c1", "one"], ["c2", "two"]])),
 ("say", "l103b", H, "Three: heat, from the paw to the ice.", o(pre=.5, post=.6, kw=[["c3", "three"]])),
 ("say", "l104", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Pip 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. Cold flows into my paw. Obviously.", o(pre=.2)),
 ("say", "p102", P, "Two. Heat flows... so it must come from the ice?", o(pre=.45)),
 ("say", "p103", M, "Three! My paw is warmer, so heat flows out of it!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto Basil's paw and the ice cube; HIGHER / LOWER TEMPERATURE (pop); heat lines from the paw into
 #      the ice; LOSES HEAT / GAINS HEAT, the ice melts (DRIP!); Basil: nothing cold?; ✗ COLD FLOWS · ✓ ONLY HEAT FLOWS; Momo: but WHEN?;
 #      SAME TEMPERATURE (pops) over the metal cup in the box of cold water with the sensors and the data logger
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the paw and the ice cube
 ("say", "z102", H, "Heat flows from an object with a higher temperature to an object with a lower temperature.", o(pre=.4, post=2.2, term=["higher", "lower"], kw=[["kwhigh", "higher"], ["kwlow", "lower"]])),
 ("say", "z103", H, "The paw is warmer than the ice. So heat flows from the paw into the ice.", o(pre=.5, kw=[["zwarm", "warmer"], ["zflow", "flows"]])),
 ("say", "z104", H, "The paw loses heat, so it feels cold. The ice gains heat, and starts to melt.", o(pre=.5, kw=[["zloses", "loses"], ["zgains", "gains"], ["zmelt", "melt"]])),
 ("say", "z105", B, "So nothing cold went into my paw?", o(pre=.5)),
 ("say", "z106", H, "No! Cold does not flow. Only heat flows.", o(pre=.5, kw=[["zcold", "cold"], ["zonly", "only"]])),
 ("say", "z107", M, "But WHEN does the heat stop flowing?", o(pre=.5, kw=[["zwhen", "when"]])),
 ("say", "z108", H, "When both reach the same temperature. Let's ride it and see!", o(pre=.5, post=1.6, term=["same"], kw=[["kwsame", "same"], ["zride", "ride"]])),
 # ---- THE RIDE THROUGH THE METAL CUP (camera move 2): the Heat Wave shrink into the hot water; 60 °C; heat lines carry the trio through
 #      the cup wall into the cold water (WHOOSH!); the cold side rises 20 -> 30; the hot side falls 60 -> 45; both 38 °C (DING!); "And the
 #      heat flow stopped! POP!" (HEAT FLOW pops: the ride's one shot that keeps the shelf); the kit's POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, into the cup of hot water!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... it's warm in here. Sixty degrees!", o(pre=.4, kw=[["r60", "sixty"]])),
 ("say", "r103", H, "Heat flows from the hotter water, through the metal cup, into the colder water.", o(pre=.5, kw=[["rhot", "hotter"], ["rmetal", "metal"], ["rcold", "colder"]], **RIDE)),
 ("say", "r104", B, "This side was twenty degrees. Now it is rising!", o(pre=.45, kw=[["r20", "twenty"], ["rrise", "rising"]])),
 ("say", "r105", M, "And the hot side is falling!", o(pre=.45, kw=[["rfall", "falling"]])),
 ("say", "r106", H, "Now both read thirty-eight degrees Celsius: the same temperature.", o(pre=.5, kw=[["r38", "thirty-eight"], ["rsame", "same"]], **RIDE)),
 ("say", "r107", P, "And the heat flow stopped! POP!", o(pre=.45, post=.9, term=["heat"], kw=[["kwflow", "heat"], ["pop", "pop"]])),   # HEAT FLOW (the noun) pops; his "POP!" cues the kit's POP! back
 ("mark", "popmove"), ("wait", 1.75 + .9),                          # the POP! BACK (the kit; not a camera move), then the trio at full size at the Help Desk
 # ---- MARK SENTENCE CARD 1 of 4 (after the ride); Momo reads it
 *card(1, "m101", "Heat flows from an object with a higher temperature to an object with a lower temperature."),
 # ---- SIDE BY SIDE: the data logger's line graph (the hot line falls, the cold line rises, they meet at 38 °C and stay level); SAME
 #      TEMPERATURE: NO MORE HEAT FLOW; Momo: only when there's a difference; card 2; SOURCE OF HEAT (pops; the hot tea); the flame vs the
 #      hot tea; the Sun over the void deck; card 3
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. The data logger's line graph.", o(pre=.2, kw=[["slog", "logger's"], ["sgraph", "graph"]])),
 ("say", "s102", H, "Where the lines meet, both have the same temperature. The heat flow stops.", o(pre=.5, kw=[["smeet", "meet"], ["sstop", "stops"]])),
 ("say", "s103", M, "So heat flows only when there's a difference in temperature!", o(pre=.45, kw=[["sdiff", "difference"]])),
 *card(2, "m102", "Heat flows until both objects have the same temperature."),
 ("say", "s104", H, "An object that has a higher temperature than its surroundings is a source of heat.", o(pre=.5, post=2.2, term=["source"], kw=[["ssurr", "surroundings"], ["kwsrc", "source"]])),
 ("say", "s105", P, "Like the flame under a pot, or a hot cup of tea!", o(pre=.45, kw=[["sflame", "flame"], ["stea", "tea"]])),
 ("say", "s106", B, "And the biggest one of all? The Sun!", o(pre=.45, kw=[["ssun", "sun"]])),
 *card(3, "m103", "An object that has a higher temperature than its surroundings is a source of heat."),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, one mistake ("The heat keeps flowing after both reach the same temperature."); cross your
 #      arms (the ring); "keeps flowing after" struck through in red, "stops flowing when" written under it in green (Pip says why); Momo
 #      shy; Basil reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: heat flows from a hotter object to a colder object.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: the heat keeps flowing after both reach the same temperature.", o(pre=.6, kw=[["l2", "two"], ["nkeeps", "keeps"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "No difference in temperature, no heat flow. The lines went flat!", o(pre=.2, kw=[["strike", "difference"], ["fixw", "flow"], ["nflat", "flat"]])),
 ("say", "n105", M, "Oops. It stops!", o(pre=.5)),
 ("say", "n106", B, "Heat flows until both objects have the same temperature.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Momo +1); Pip, then Basil; card 4
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what is really flowing? Number three: heat, from the paw to the ice!", o(pre=.2, kw=[["three", "number"], ["aice", "ice"]])),
 ("say", "a102", H, "The paw is warmer, so it loses heat to the ice.", o(pre=.6, kw=[["awarm", "warmer"], ["aloses", "loses"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "Heat flows from hotter to colder. Not from the ice!", o(pre=.5)),
 ("say", "a105", B, "So my paw was heating the ice. Very generous of me.", o(pre=.5, kw=[["agen", "generous"]])),
 *card(4, "m104", "A hand holding ice feels cold because it loses heat to the ice."),
 # ---- THE PAYOFF (v4): back at the Help Desk, Basil with a new ice cube: heat lines flow from his paw into the ice (red-traced), a drop
 #      melts off (DRIP!); then his line
 ("scene", "payoff"), ("wait", .3), ("mark", "ylines"), ("wait", 1.4), ("mark", "ydrip"),
 ("say", "y101", B, "So THAT's how! My warm paw loses heat to the ice. Heat flows, not cold!", o(pre=.5, post=.9, kw=[["ywarm", "warm"], ["yloses", "loses"], ["yflows", "flows"]])),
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
