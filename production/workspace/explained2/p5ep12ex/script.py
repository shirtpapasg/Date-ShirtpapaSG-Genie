"""script.py: P5 EP12 "The Water Cycle: Evaporation, Condensation, Clouds, Rain | Where Was This Raindrop Before? | P5 EP12", a NEW
TheOneApp, Explained episode for P5 EP12 (3 Dec 2026). There is no old P5 video on the water cycle: the app gets a NEW no. 12 entry (no `was`).
Built line for line from the build-ready script (vault Plans/videos/P5-new/p5_ep12_explained_script.md, v3-v6: cold open, cards spread out,
like-and-subscribe end): the cold open in the school courtyard in the sun (Pip flicks Basil's ice cubes off the cling wrap of the science-fair
clean-water catcher into a tub: "Ice off! Ice makes everything colder, so less water evaporates. Less for us!"; Momo and Basil come in; Heart:
"Hello, I'm Heart! Hmm... where was this raindrop before? Let's investigate!"); TWO Mark Sentence cards, each ALONE (card 1 after the ride's POP!
back, card 2 after the side by side); the spot the mistake on Basil's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 3 (EP8
line 3, EP9 line 2, EP10 line 1, EP11 line 2): "Clouds are made of water vapour." -> "Clouds are made of tiny water droplets."; Pip reads the
mark sentence strip (2.16); THE PAYOFF (Pip puts the ice back on the cling wrap, more droplets drip into the cup: "So THAT's how! Ice on top,
more droplets, more clean water!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the courtyard, the
catcher, the sea, the cloud, the hills, the river and the reservoir are code art); the buddies wear no items. The ride uses the shared SHRINK /
POP! transition kit (../transitions.js), style "bubble" (Bubble Pop: the theme map's style for the water cycle; the script names none), into a
droplet in the cloud.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it): card 1 (2.14, the water cycle) MOMO (in the
ride she asks "And then the Sun heats us again?" and learns it goes round again: the water cycle is continuous); card 2 (2.15, evaporation and
condensation) PIP (he thought the ice means less water evaporates; in the side by side he watches the catcher evaporate and condense like the
water cycle and discovers "And the mud stays behind in the bowl!" just before the card). The script had Momo read both. Never Heart.
THE SHELF AND THE READ-ALONG are the P5 list 12 (TheOneApp spell-words.js): WATER CYCLE, EVAPORATION, CONDENSATION, CLOUDS, RAIN, CONTINUOUS
(the script's comb and read-along order); popping where the script's shelf note puts them: EVAPORATION (z103), CONDENSATION (z106) and CLOUDS
(Momo, z108) in the ZOOM IN!, RAIN (r103), WATER CYCLE and CONTINUOUS (r107) in the ride.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec: "Basil mouth not moving as he speaks"): a buddy who speaks in a shot is never drawn with keepPose,
so lib.js always swaps to the talking sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s; the picture may cut between them); card 1 (2.14, 22
words) is read in two breaths on the one card (m101 + m101b), filmed in two shots.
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
KEYWORDS = ["Water cycle", "Evaporation", "Condensation", "Clouds", "Rain", "Continuous"]   # = the P5 spelling list 12 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    # a sentence too long for one line under 8 s (2.14) is read as two lines, line_id and line_id + "b" (the card shows the one sentence; P5 EP7)
    po = {"pron": pron} if pron else {}
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the school courtyard in the sun; the science-fair clean-water catcher (a big bowl of muddy water, a small cup in the
 #      middle, cling wrap on top, one droplet under the wrap circled); Pip flicks Basil's ice cubes off the cling wrap into a tub (FLICK!);
 #      WHERE WAS THIS RAINDROP BEFORE? from the first frame; Momo and Basil have come in (a cut); Heart arrives. No key word pops.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", P, "Ice off! Ice makes everything colder, so less water evaporates. Less for us!", {"pre": .2, "post": .3, "kw": [["oice", "ice"], ["ocold", "colder"], ["oless", "less"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Hey. Those were my ice cubes.", o(pre=.45, kw=[["ocubes", "cubes"]])),
 ("say", "o004", M, "Hmm. The ice doesn't even touch the muddy water.", o(pre=.45, post=.3, kw=[["otouch", "touch"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... where was this raindrop before? Let's investigate!", o(pre=.3, post=.6, kw=[["hrain", "raindrop"], ["hinv", "investigate"]])),
 # ---- the one pick: the AB 2.8 clean-water catcher; ice cubes on the cling wrap: the water collected: less, more or the same?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Muddy water in a big bowl, a small cup in the middle, and cling wrap on top.", o(pre=.5, post=.3, kw=[["lbowl", "bowl"], ["lcup", "cup"], ["lwrap", "wrap"]])),
 ("say", "l103", H, "In the sun, clean-looking water drips into the cup.", o(pre=.5, post=.3, kw=[["lsun", "sun"], ["ldrips", "drips"]])),
 ("say", "l104", H, "Now put ice cubes on top of the cling wrap. What happens to the water collected?", o(pre=.5, post=.3, kw=[["lice", "ice"], ["lwhat", "what"]])),
 ("say", "l105", H, "Less, more, or the same?", o(pre=.5, post=.3, kw=[["c1", "less"], ["c2", "more"], ["c3", "same"]])),
 ("say", "l106", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Momo 3, Basil 2)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... less? Ice makes everything colder, so less evaporates.", o(pre=.2, kw=[["p1less", "less"]])),
 ("say", "p102", M, "Three. The same! The ice doesn't even touch the muddy water.", o(pre=.45, kw=[["p2same", "same"]])),
 ("say", "p103", B, "Two. More. A colder cover, more droplets. Obviously.", o(pre=.45, post=.4, kw=[["p3cover", "cover"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto the sunlit sea; the Sun heats the sea, the rivers and the land; water at the surface gains heat
 #      and evaporates into water vapour (EVAPORATION pops; a dotted path: WATER VAPOUR RISING (CANNOT BE SEEN)); Pip; the cooler air high up:
 #      CONDENSATION pops (tiny water droplets, a gas into a liquid); the droplets gather into a cloud; Momo: CLOUDS pops
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the sunlit sea
 ("say", "z102", H, "The Sun heats the sea, the rivers and the land.", o(pre=.4, post=.3, kw=[["zsea", "sea"], ["zriv", "rivers"], ["zland", "land"]])),
 ("say", "z103", H, "Water at the surface gains heat, and evaporates into water vapour. That is evaporation.", o(pre=.5, post=2.0, term=["evaporation"], kw=[["zgains", "gains"], ["zvap", "vapour"], ["kwevap", "evaporation"]])),
 ("say", "z104", P, "Um... I can't see it rising.", o(pre=.45, kw=[["zsee", "see"]])),
 ("say", "z105", H, "Nobody can! High up, the air is cooler, and the water vapour loses heat.", o(pre=.5, post=.3, kw=[["zcool", "cooler"], ["zloses", "loses"]])),
 ("say", "z106", H, "Condensation! It changes into tiny water droplets, a gas into a liquid.", o(pre=.5, post=.3, term=["condensation"], kw=[["kwcond", "condensation"], ["zdrop", "droplets"], ["zgas", "gas"], ["zliq", "liquid"]])),
 ("say", "z107", H, "Lots and lots of tiny droplets, together, make a cloud.", o(pre=.5, post=.3, kw=[["zlots", "lots"], ["zcloud", "cloud"]])),
 ("say", "z108", M, "So clouds are made of water droplets!", o(pre=.45, post=2.2, kw=[["kwclouds", "clouds"]])),
 # ---- THE RIDE ON A DROPLET (camera move 2): the Bubble Pop shrink into a droplet inside the white cloud (SQUISH!); droplets join, too heavy,
 #      they fall as RAIN (WHEEE!); down the hill, a stream, a river, a reservoir, the sea (SPLOOSH!); Momo: again?; the whole loop, never
 #      numbered: WATER CYCLE and CONTINUOUS pop; Basil: time to go; the POP! back; card 1 (Momo)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a droplet in the cloud!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "It's crowded in here. And damp.", o(pre=.4, kw=[["rcrowd", "crowded"], ["rdamp", "damp"]])),
 ("say", "r103", H, "Droplets join together. When they get too heavy, they fall as rain!", o(pre=.5, post=2.2, term=["rain"], kw=[["rjoin", "join"], ["rheavy", "heavy"], ["kwrain", "rain"]])),
 ("say", "r104", P, "Um... we are falling!", o(pre=.45, kw=[["rfall", "falling"]])),
 ("say", "r105", H, "The rain runs down the hills, into rivers and reservoirs, and back to the sea.", o(pre=.5, post=.3, kw=[["rhill", "hills"], ["rriver", "rivers"], ["rres", "reservoirs"], ["rsea", "sea"]])),
 ("say", "r106", M, "And then the Sun heats us again?", o(pre=.45, kw=[["ragain", "again"]])),
 ("say", "r107", H, "Yes! Round again. The water cycle is continuous.", o(pre=.5, post=2.4, term=["continuous"], kw=[["rround", "round"], ["kwcycle", "water"], ["kwcont", "continuous"]])),
 ("say", "r108", B, "Round and round. Time to go!", o(pre=.45, post=.4, kw=[["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(1, "m101", ("The continuous movement of water from the Earth to the sky and back to the Earth again", "is called the water cycle."), M),
 # ---- SIDE BY SIDE: the water cycle and the clean-water catcher (AB 2.8): in both, evaporation; in both, condensation; the droplets fall;
 #      Pip: the mud stays behind; NOT FOR DRINKING; card 2 (Pip)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. The water cycle, and the clean-water catcher in the sun.", o(pre=.2, post=.3, kw=[["sside", "side"], ["scycle", "cycle"], ["scatch", "catcher"]])),
 ("say", "s102", H, "In both, water gains heat and evaporates into water vapour.", o(pre=.5, post=.3, kw=[["sgains", "gains"], ["sevap", "evaporates"]])),
 ("say", "s103", H, "In both, the water vapour loses heat to something cooler, and condenses into droplets.", o(pre=.5, post=.3, kw=[["sloses", "loses"], ["scool", "cooler"], ["scond", "condenses"]])),
 ("say", "s104", H, "The droplets fall: as rain from the clouds, or into the little cup.", o(pre=.5, post=.3, kw=[["srain", "rain"], ["scup", "cup"]])),
 ("say", "s105", P, "And the mud stays behind in the bowl!", o(pre=.45, post=.3, kw=[["smud", "mud"]])),
 ("say", "s106", H, "It looks clean, but it is not for drinking. It may still have germs.", o(pre=.5, post=.4, kw=[["sdrink", "drinking"], ["sgerms", "germs"]])),
 *card(2, "m102", "Evaporation and condensation are two important processes in the water cycle.", P),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 3 (EP8 line 3, EP9 line 2, EP10 line 1, EP11 line 2): "Clouds are made of water vapour."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes! One: evaporation and condensation are two important processes in the water cycle.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: the water cycle gives us a continuous supply of water.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: clouds are made of water vapour.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Water vapour cannot be seen, but clouds can! Clouds are made of tiny water droplets.", o(pre=.2, kw=[["strike", "water"], ["fixw", "clouds", 1]])),
 ("say", "n105", B, "Oops. Droplets, not vapour.", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", P, "Clouds are made up of water droplets which are in the liquid state.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; the catcher with ice on top (more droplets, more water in the cup); YOU +1, Basil +1; Pip; Momo
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens with ice on top? Number two: more clean water!", o(pre=.2, kw=[["anumber", "number"], ["a2", "more"]])),
 ("say", "a102", H, "The ice makes the cling wrap colder, so more water vapour loses heat to it and condenses.", o(pre=.6, kw=[["acold", "colder"], ["acond", "condenses"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "Um... the ice is on top, so the muddy water still evaporates.", o(pre=.5, kw=[["atop", "top"]])),
 ("say", "a105", M, "A colder cover, more droplets. Just like the cold can!", o(pre=.5, post=.3, kw=[["acan", "can"]])),
 # ---- THE PAYOFF: back in the courtyard, Pip puts the ice cubes back on the cling wrap; thick droplets drip into the cup (PLIP! PLIP!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yice"), ("wait", 1.4),
 ("say", "y101", P, "So THAT's how! Ice on top, more droplets, more clean water!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ytop", "top"], ["yclean", "clean"]])),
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
