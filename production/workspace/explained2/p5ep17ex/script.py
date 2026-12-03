"""script.py: P5 EP17 "Inhaled and Exhaled Air: Limewater, Carbon Dioxide | What's in the Air You Breathe Out? | P5 EP17", the NEW
TheOneApp, Explained episode for P5 EP17 (3 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 17): a NEW upload, and in the
app a NEW entry no: 17 right after no. 16 on the 'Respiratory System' shelf (never an 'NB' entry). Built line for line from the build-ready
script (vault Plans/videos/P5-new/p5_ep17_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end, cards never back
to back): the cold open at a void deck birthday party (Basil blows up a party balloon (WHOOOSH!), a bunch of tied balloons beside him:
"Balloons full of extra oxygen. The lungs make extra. Obviously."; Momo and Pip have come in; Heart: "Hello, I'm Heart! Hmm... what's in the
air you breathe out? Let's investigate!"); TWO Mark Sentence cards, each ALONE (card 1 after the side by side; card 2 after the answer); the
spot the mistake on MOMO's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 3 (EP13 line 2, EP14 line 1, EP15 line 3, EP16
line 2): "Exhaled air has less nitrogen than inhaled air." -> "The amount of nitrogen stays the same."; the third (correct) line written at
build time, as line 1: "Exhaled air has more water vapour than inhaled air." (the episode's own finding: the mirror test; the script's two
lines follow it in their order); Basil reads the mark sentence strip (4.5, as the script); THE PAYOFF (a short WIDE at the party: Basil ties
one more balloon and hangs a tag on the bunch (STICK!): EXHALED AIR · LESS OXYGEN · MORE CARBON DIOXIDE; then the MEDIUM: "So THAT's how! My
balloons hold exhaled air: less oxygen, more carbon dioxide!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no
guest (the window, the mirrors, the test tubes, the straw and the hand pump are code art); the buddies wear no items. The ride uses the
shared SHRINK / POP! transition kit (../transitions.js), style "flow" (Flow Rush: the theme map's style for plant and human systems, P5
EP15-21; the script names none), tint "water" (the pale blue reads as air, as EP16; "blood" is kept for the circulatory system).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script had Pip read both): card 1 (4.6,
"Limewater turns cloudy.") BASIL (in the side by side just before he is the one who works it out: "So exhaled air has more carbon dioxide.
Noted." He thought the lungs make extra oxygen); card 2 (4.5a, "Exhaled air contains nitrogen, oxygen, carbon dioxide and water vapour.")
PIP (he thought no oxygen was left at all; just before the card: "Um... so I do breathe out some oxygen. Phew."). Never Heart.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 17 (TheOneApp spell-words.js), in the order first said (the shelf pops in that
order and the read-along reads it in the same order): INHALED AIR (l102), EXHALED AIR (l102b), WATER VAPOUR (z102), LIMEWATER, CLOUDY and
CARBON DIOXIDE (z104b, the first time each is said). No key word is said in the cold open (the script's rule): "oxygen" is no key word here.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s): l102 / l102b (the two terms, one per line), z104 /
z104b ("It does!" answers Pip in his shot), a101 / a101b.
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
KEYWORDS = ["Inhaled air", "Exhaled air", "Water vapour", "Limewater", "Cloudy", "Carbon dioxide"]   # = the P5 spelling list 17 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a void deck birthday party; Basil blows up a party balloon (WHOOOSH!), a bunch of tied balloons beside him; WHAT'S IN
 #      THE AIR YOU BREATHE OUT? from the first frame; Momo and Pip have come in (a cut); Heart arrives. No key word in the cold open.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", B, "Balloons full of extra oxygen. The lungs make extra. Obviously.", {"pre": .2, "post": .9, "kw": [["oball", "balloons"], ["oextra", "extra"], ["olungs", "lungs"]]}),
 ("say", "o002", M, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... I thought we used up all the oxygen. None left?", o(pre=.45, kw=[["onone", "none"]])),
 ("say", "o004", M, "Hmm. Two very different ideas.", o(pre=.45, post=.3, kw=[["otwo", "two"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what's in the air you breathe out? Let's investigate!", o(pre=.3, post=.6, kw=[["hout", "out"], ["hinv", "investigate"]])),
 # ---- the one pick: is there any oxygen in exhaled air? (INHALED AIR and EXHALED AIR pop here)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "The air you breathe in is inhaled air.", o(pre=.5, post=1.2, term=["inhaled"], kw=[["kwin", "inhaled"]])),
 ("say", "l102b", H, "The air you breathe out is exhaled air.", o(pre=.5, post=2.6, term=["exhaled"], kw=[["lout", "out"], ["kwex", "exhaled"]])),
 ("say", "l103", H, "Is there any oxygen in exhaled air?", o(pre=.5, post=.3, kw=[["loxy", "oxygen"]])),
 ("say", "l104", H, "None at all, yes but less, or yes and more than we breathe in?", o(pre=.5, post=.3, kw=[["c1", "none"], ["c2", "yes"], ["c3", "more"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Basil 3, Momo 2)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... none? We use it all up?", o(pre=.2)),
 ("say", "p102", B, "Three. More. The lungs make extra. Obviously.", o(pre=.45)),
 ("say", "p103", M, "Two! Yes, but less! The body keeps some of it!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the trio by a cool window pane on a stand at the party, a fog patch on it (Pip's finger smiley); ZOOM IN! (the
 #      dive onto the fog); the fog under a magnifier: tiny water droplets, the wiggly heat arrows, WATER VAPOUR: CANNOT BE SEEN (WATER VAPOUR
 #      pops); Pip: water vapour in my breath?; Heart: It does!; the limewater in a rack (LIMEWATER, CLOUDY, CARBON DIOXIDE pop); the straw,
 #      BLOW OUT ONLY (BLUB-BLUB!); it turns cloudy
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. First, the fog on the window. ZOOM IN!", o(pre=.2, post=.1, kw=[["zfog", "fog"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the fog
 ("say", "z102", H, "Tiny water droplets! The water vapour in your breath lost heat to the cooler glass and condensed.", o(pre=.4, post=2.4, term=["vapour"], kw=[["zdrop", "droplets"], ["kwwv", "water", 1], ["zbreath", "breath"], ["zheat", "heat"], ["zglass", "glass"], ["zcond", "condensed"]])),
 ("say", "z103", P, "Um... so my breath has water vapour in it?", o(pre=.45, post=.3, kw=[["zmy", "breath"]])),
 ("say", "z104", H, "It does!", o(pre=.45, post=.2)),
 ("say", "z104b", H, "Next, limewater: a clear liquid that turns cloudy with enough carbon dioxide.", o(pre=.45, post=3.0, term=["limewater", "cloudy", "carbon"], kw=[["kwlime", "limewater"], ["zclear", "clear"], ["kwcloud", "cloudy"], ["kwco2", "carbon"]])),
 ("say", "z105", H, "Blow gently through a straw into it. Only ever blow out!", o(pre=.5, post=.3, kw=[["zblow", "blow"], ["zstraw", "straw"], ["zonly", "only"]])),
 ("say", "z106", H, "It turns cloudy! So exhaled air has carbon dioxide.", o(pre=.5, post=.4, kw=[["zturns", "turns"], ["zcloudy", "cloudy"], ["zco2", "carbon"]])),
 # ---- THE RIDE: A BREATH IN AND OUT (camera move 2): the pupil's outline breathing; the Flow Rush shrink at the nostril; swept in through the
 #      nose and down the ringed windpipe (WHOOSH!); in a lung: oxygen into a tiny blood vessel (a stream, never dots); carbon dioxide out of the
 #      blood into the air; Basil and Pip watching (busy); up the windpipe and out (FWOOSH!): MORE CARBON DIOXIDE · MORE WATER VAPOUR; outside
 #      the nose: Pip waves (bye, breath!); the Flow Rush POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a breath in and out again!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "In through the nose, down the windpipe!", o(pre=.4, kw=[["rnose", "nose"], ["rwind", "windpipe"]])),
 ("say", "r103", H, "In the lungs, some of the oxygen goes into the blood.", o(pre=.5, post=.3, kw=[["rlungs", "lungs"], ["roxy", "oxygen"], ["rblood", "blood"]])),
 ("say", "r104", H, "And carbon dioxide comes out of the blood, into the air.", o(pre=.5, post=.3, kw=[["rco2", "carbon"], ["rout", "out"], ["rair", "air"]])),
 ("say", "r105", B, "Busy in here. Very busy.", o(pre=.45, post=.3)),
 ("say", "r106", H, "Out we go, with more carbon dioxide and more water vapour!", o(pre=.45, post=.3, kw=[["rgo", "go"], ["rmco2", "carbon"], ["rmwv", "water"]])),
 ("say", "r107", P, "Um... bye, breath! Time to go!", o(pre=.45, post=.4, kw=[["rbye", "bye"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: two tubes of limewater for the same time, BREATH (a straw) vs ROOM AIR (a small hand pump, PSSHH!); CLOUDY vs ALMOST
 #      CLEAR; Basil: more carbon dioxide, noted; two cool mirrors NO BREATH vs BREATH; the fogged mirror close: MORE WATER VAPOUR; card 1 (Basil)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Two tubes of limewater, for the same time.", o(pre=.2, post=.3, kw=[["sside", "side"], ["stubes", "tubes"], ["stime", "time"]])),
 ("say", "s102", H, "Your breath turns it cloudy. Pumped room air leaves it almost clear.", o(pre=.5, post=.3, kw=[["sbreath", "breath"], ["scloudy", "cloudy"], ["spump", "pumped"], ["sclear", "clear"]])),
 ("say", "s103", B, "So exhaled air has more carbon dioxide. Noted.", o(pre=.45, post=.3, kw=[["smore", "more"]])),
 ("say", "s104", H, "And two cool mirrors. Breathe on one, and only that one fogs up.", o(pre=.45, post=.3, kw=[["smirrors", "mirrors"], ["sbreathe", "breathe"], ["sfogs", "fogs"]])),
 ("say", "s105", H, "So exhaled air has more water vapour than the air around it.", o(pre=.5, post=.4, kw=[["smwv", "water"]])),
 *card(1, "m101", "Limewater turns cloudy.", B),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 3: "Exhaled air has less nitrogen than inhaled air."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: exhaled air has more water vapour than inhaled air.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: limewater turns cloudy with carbon dioxide.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: exhaled air has less nitrogen than inhaled air.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The nitrogen stays the same! It is the other gases that change.", o(pre=.2, kw=[["strike", "nitrogen"], ["fixw", "stays"], ["nother", "other"]])),
 ("say", "n105", M, "Oops! The nitrogen stays put.", o(pre=.5)),
 ("say", "n106", B, "Besides nitrogen, there are different amounts of gases in inhaled and exhaled air.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; the two 100-square grids (oxygen 21 vs 16; carbon dioxide about 0.04 vs 4.4; nitrogen 78 vs 78); the
 #      carbon dioxide squares close; the MRT window's fog; YOU +1, Momo +1; Pip: phew; card 2 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, is there any oxygen in exhaled air?", o(pre=.2, post=.2)),
 ("say", "a101b", H, "Number two: yes, but less than we breathe in!", o(pre=.4, kw=[["anumber", "number"], ["a2", "yes"]])),
 ("say", "a102", H, "About twenty-one parts in every hundred breathed in. About sixteen breathed out.", o(pre=.6, kw=[["a21", "twenty-one"], ["ain", "in"], ["a16", "sixteen"]])),
 ("say", "a103", H, "And carbon dioxide goes up, to about four parts in every hundred.", o(pre=.6, kw=[["aco2", "carbon"], ["aup", "up"], ["a4", "four"]])),
 ("say", "a104", H, "And the fog on the window? The water vapour in your breath!", o(pre=.6, kw=[["afog", "fog"], ["awv", "water"]])),
 ("say", "a105", H, "Picked two? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a106", P, "Um... so I do breathe out some oxygen. Phew.", o(pre=.5, post=.3)),
 *card(2, "m102", "Exhaled air contains nitrogen, oxygen, carbon dioxide and water vapour.", P),
 # ---- THE PAYOFF: a short WIDE at the party: Basil ties one more balloon and hangs a tag on the bunch (STICK!); then the MEDIUM
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! My balloons hold exhaled air: less oxygen, more carbon dioxide!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yex", "exhaled"], ["yless", "less"], ["ymore", "more"]])),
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
