"""script.py v2 SOCRATIC (17 Dec 2026; see SCRIPT_v2_socratic.md: every concept is reached by the buddies in a 2-3 way exchange; Heart only asks,
points and names; the key words now pop in the order Oxygen, Carbon dioxide, Nitrogen, Nose, Windpipe, Lungs, Respiratory system, Water vapour).
The v1 header follows. script.py: P5 EP16 "Respiratory System: Nose, Windpipe, Lungs, Nitrogen | What Is Most of the Air You Breathe? | P5 EP16", the NEW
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
rest); card 4 (4.1b, the four gases) BASIL (he thought air was pure oxygen; "Mostly nitrogen. Noted."). Never Heart.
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
 ("say", "h1304t", H, "Two!", {"after": ["h1304o", 1.0]}),
 ("say", "h1305", H, "Now you know!", {"after": ["h1304t", 1.0], "shout": True}),
 ("unison", "u1305", "Now you know!", {"sync": True, "crowd": "h1305"}),
 # the teacher, 30 Nov ("yes, add the subscribe line", then "do some amazing animation for the like and subscribe line too"): one Heart line to
 #   the grown-ups under the shared LIKE / bell / SUBSCRIBE beat (../subscribe_end.js, ../SUBSCRIBE.md)
 ("say", "h1306", H, "Grown-ups, if this helped, like and subscribe for the next adventure!", {"pre": 2.0, "post": .3, "kw": [["klike", "like"], ["ksub", "subscribe"]]}),
 ("wait", 2.6)]
KEYWORDS = ["Oxygen", "Carbon dioxide", "Nitrogen", "Nose", "Windpipe", "Lungs", "Respiratory system", "Water vapour"]   # = the P5 spelling list 16B (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    # a sentence too long for one line under 8 s (2.14) is read as two lines, line_id and line_id + "b" (the card shows the one sentence; P5 EP7)
    po = {"pron": pron} if pron else {}
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ================= v2 SOCRATIC (17 Dec 2026; the teacher: "ALL scientific concepts are to be self-realised instead of told directly by
 # hearts. It must have 2-3 ways of conversations between the buddies or heart herself."). Heart only ASKS, POINTS and NAMES the textbook
 # word after a buddy has reached the idea; each concept: a guess, a wrong idea tested against something they see, then a buddy says it.
 # See SCRIPT_v2_socratic.md. The format is unchanged: cold open, pick, ZOOM IN!, the ride, side by side, MY NOTES, the answer, four Mark
 # Sentence cards, the payoff, the read-along, Now you know!, the subscribe end.
 # ---- 0:00 THE COLD OPEN (unchanged: the three wrong ideas are the buddies' own guesses)
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "Fresh hilltop air, in a jar. Pure oxygen. That's what breathing is for. Obviously.", {"pre": .2, "post": 1.6, "kw": [["ojar", "jar"], ["kwoxy", "oxygen"], ["obreath", "breathing"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh! I thought air was mostly carbon dioxide.", o(pre=.45, post=2.2, term=["carbon"], kw=[["kwco2", "carbon"]])),
 ("say", "o004", P, "Um... is air really just one gas?", o(pre=.45, post=.3, kw=[["ogas", "gas"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what is most of the air you breathe? Let's investigate!", o(pre=.3, post=.6, kw=[["hmost", "most"], ["hinv", "investigate"]])),
 # ---- the one pick (Heart no longer says "a mixture of gases": Momo finds that out at the grid)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Basil's jar holds air. Which gas makes up most of it?", o(pre=.5, post=.3, kw=[["ljar", "jar"], ["lmost", "most"]])),
 ("say", "l103", H, "Nitrogen, oxygen, or carbon dioxide?", o(pre=.5, post=1.5, term=["nitrogen"], kw=[["c1", "nitrogen"], ["c2", "oxygen"], ["c3", "carbon"]])),
 ("say", "l104", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "Two. Oxygen. That's what breathing is for. Obviously.", o(pre=.2, kw=[["p2o", "oxygen"]])),
 ("say", "p102", M, "Three! Carbon dioxide! It's everywhere!", o(pre=.45, kw=[["p3c", "carbon"]])),
 ("say", "p103", P, "One. Um... nitrogen? I think oxygen is only part of it.", o(pre=.45, post=.4, kw=[["p1n", "nitrogen"]])),
 # ---- ZOOM IN! (camera move 1). CONCEPT: the way of a breath: nose, windpipe, lungs. Guess (Basil: the tummy; Momo: the chest) ->
 #      tested on the body diagram (the white arrows) -> Pip and Basil say what they see -> Heart names WINDPIPE, LUNGS -> Momo and Pip say
 #      what each does and where it is -> Heart names the RESPIRATORY SYSTEM. Momo's next guess (the lungs are empty balloons) starts the ride.
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Basil, take a big breath in. Where does the air go?", o(pre=.2, post=.3, kw=[["zbreath", "breath"], ["zwhere", "where"]])),
 ("say", "z102", B, "Into my tummy. Obviously.", o(pre=.5, post=.3, kw=[["ztummy", "tummy"]])),
 ("say", "z104", H, "Let's look inside. ZOOM IN!", o(pre=.5, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto Basil's nose -> the body diagram
 ("say", "z105", H, "Follow the white arrows. Where does the air come in?", o(pre=.4, post=.3, kw=[["zarrows", "arrows"]])),
 ("say", "z106", P, "Um... at the nose. Then down a tube with rings.", o(pre=.45, post=.9, term=["nose"], kw=[["kwnose", "nose"], ["ztube", "tube"]])),
 ("say", "z107", B, "The tube splits in two. It ends at two pink bags in the chest. Not the tummy.", o(pre=.45, post=.3, kw=[["zsplits", "splits"], ["zbags", "bags"], ["znot", "not"]])),
 ("say", "z108", H, "Good eyes! That tube is called the windpipe.", o(pre=.5, post=.3, term=["windpipe"], kw=[["kwwind", "windpipe"]])),
 ("say", "z108b", H, "And the two pink bags are the lungs.", o(pre=.5, post=1.5, term=["lungs"], kw=[["kwlungs", "lungs"]])),
 ("say", "z109", M, "So air moves through the windpipe, between the nose and the lungs!", o(pre=.45, post=.4, kw=[["zthrough", "through"], ["zbetw", "between"]])),
 ("say", "z111", H, "Nose, windpipe, lungs. Together, they make up your respiratory system.", o(pre=.5, post=1.7, term=["respiratory"], kw=[["zn1", "nose"], ["zn2", "windpipe"], ["zn3", "lungs"], ["kwresp", "respiratory"]])),
 ("say", "z112", M, "The lungs look like two balloons! Are they empty inside?", o(pre=.45, post=.4, kw=[["zballoon", "balloons"], ["zempty", "empty"]])),
 # ---- THE RIDE (camera move 2). CONCEPT the nose: guess (Momo: the hairs tickle) -> they look: dust stuck on the hairs and in the sticky
 #      stuff (Basil) -> Pip: the air going on is cleaner -> Heart names MUCUS and FILTERS. CONCEPT the lungs: Momo's balloon idea tested by
 #      landing in one: soft, full of tiny air spaces, spongy. CONCEPT gas exchange: Basil's guess (oxygen stays in the lungs) -> they watch
 #      the two streams -> Momo: oxygen goes into the blood; Pip: carbon dioxide comes out, we breathe it out; Basil: a swap -> Heart gives the
 #      textbook sentence (on screen). The way out: Momo says it.
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a breath of air in!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", H, "Inside the nose! What do you see?", o(pre=.4, post=.2)),
 ("say", "r103", M, "Hairs everywhere! Are they here to tickle us?", o(pre=.45, post=.3, kw=[["rhairs", "hairs"], ["rtickle", "tickle"]])),
 ("say", "r104", H, "Look closely. What is stuck on the hairs, and on the sticky walls?", o(pre=.5, post=.3, kw=[["rlook", "closely"], ["rsticky", "sticky"]])),
 ("say", "r105", B, "Dust. Stuck on the hairs, and in the sticky stuff too.", o(pre=.45, post=.3, kw=[["rdust", "dust"], ["rstuff", "sticky"]])),
 ("say", "r106", P, "Um... so the dust stays here. The air that goes on is cleaner!", o(pre=.45, post=.4, kw=[["rstays", "stays"], ["rcleaner", "cleaner"]])),
 ("say", "r107", H, "Yes! The sticky stuff is called mucus.", o(pre=.5, post=.4, kw=[["rmucus", "mucus"]])),
 ("say", "r107c", M, "So they are not for tickling! The hairs and the mucus trap dust!", o(pre=.45, post=.6, kw=[["rnot", "not"], ["rtrap", "trap"]])),
 *card(1, "m101", "Air enters the body through the nose.", B),
 ("wait", .25),
 ("say", "r110", M, "Rings all around! It's the windpipe! And it splits, into the lungs!", o(pre=.45, post=.4, kw=[["rrings", "rings"], ["rwind", "windpipe"], ["rlungs", "lungs"]])),
 ("say", "r111", H, "We have landed in a lung. Momo, is it empty, like a balloon?", o(pre=.5, post=.3, kw=[["rlanded", "landed"], ["rballoon", "balloon"]])),
 ("say", "r112", M, "No! It's soft, and full of tiny air spaces!", o(pre=.45, post=.3, kw=[["rsoft", "soft"], ["rspaces", "spaces"]])),
 ("say", "r113", P, "Um... it is spongy all the way through. So it can't be empty!", o(pre=.45, post=.3, kw=[["rspongy", "spongy"], ["rcant", "empty"]])),
 *card(2, "m102", "The air then passes through the windpipe and into the lungs.", P),
 ("wait", .25),
 ("say", "r114", H, "Look: a tiny blood vessel, right beside the air. What happens to the oxygen here?", o(pre=.2, post=.3, kw=[["rvessel", "vessel"], ["rbeside", "beside"], ["rwhat", "what"]])),
 ("say", "r115", B, "It stays in the lungs. Stored. Obviously.", o(pre=.45, post=.3, kw=[["rstored", "stored"]])),
 ("say", "r116", H, "Watch the green stream. Green is oxygen.", o(pre=.5, post=.2, kw=[["rgreen", "green"]])),
 ("say", "r117", M, "It's going into the red tube! The oxygen goes into the blood!", o(pre=.45, post=.3, kw=[["rinto", "into"], ["roxy", "oxygen"], ["rblood", "blood"]])),
 ("say", "r118", H, "And the purple stream? Purple is carbon dioxide.", o(pre=.5, post=.2, kw=[["rpurple", "purple"]])),
 ("say", "r119", P, "Um... it comes out of the blood. So we breathe it out!", o(pre=.45, post=.3, kw=[["rcomes", "comes"], ["rbreathe", "breathe"]])),
 ("say", "r120", B, "Oxygen in. Carbon dioxide out. A swap. Noted.", o(pre=.45, post=.3, kw=[["rin", "in"], ["rco2", "carbon"], ["rswap", "swap"]])),
 ("say", "r121b", P, "In the lungs, oxygen from the air enters the blood, and carbon dioxide is removed.", o(pre=.5, post=.6, kw=[["rdef", "lungs"], ["rremoved", "removed"]])),
 ("say", "r122", H, "Which way is out?", o(pre=.5, post=.2, kw=[["rout", "out"]])),
 ("say", "r123", M, "Back up the windpipe, and out through the nose! Time to go!", o(pre=.45, post=.3, kw=[["rup", "up"], ["rnose2", "nose"], ["rgo", "go"]])),
 ("mark", "bye"), ("wait", .9),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE. CONCEPT what the nose does to the air: Pip reads the two panels (dust outside, none past the nose); guess (Momo: past
 #      the nose the air is just as cool: "air is air") -> tested on two thermometers (Basil reads them: warmer) -> Momo: and damp -> Heart
 #      names MOIST -> Pip puts the textbook words together: filters, warms and moistens (said slower, with a list comma).
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: the air outside your nose, and the air past your nose.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sout", "outside"], ["spast", "past"]])),
 ("say", "s103", H, "Guess: is the air past your nose as cool as the air outside?", o(pre=.5, post=.3, kw=[["sguess", "guess"], ["scool", "cool"]])),
 ("say", "s104", M, "The same! Air is air!", o(pre=.45, post=.4, kw=[["ssame", "same"]])),
 ("say", "s106", B, "Two thermometers. Outside: cool. Past the nose: the line climbs. Warmer.", o(pre=.5, post=.4, kw=[["sthermo", "thermometers"], ["scoolb", "cool"], ["sclimbs", "climbs"], ["swarm", "warmer"]])),
 ("say", "s107", M, "Oh! And it was wet in there. So the air gets damp too!", o(pre=.45, post=.3, kw=[["swet", "wet"], ["sdamp", "damp"]])),
 ("say", "s108", H, "Damp! Your textbook says moist.", o(pre=.5, post=.4, kw=[["smoist", "moist"]])),
 ("say", "s108b", P, "Um... so the nose filters, warms and moistens the air!", o(pre=.45, post=.9, pron={"warms and moistens": "warms, and moistens"}, bspeed=.94, kw=[["sfil", "filters"], ["swarms", "warms"], ["smoistens", "moistens"]])),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES, three statements, line 2 wrong (unchanged). The fix is now Pip's own: Heart asks him to name the
 #      three parts the air passed (the diagram on screen); he sees there is no mouth and corrects his line. Basil's "but I can breathe
 #      through my mouth" (the 12 Dec audit's point) is answered by Basil himself: only the nose catches the dust.
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: the nose filters, warms and moistens the air.", o(pre=.2, pron={"warms and moistens": "warms, and moistens"}, bspeed=.94, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: the mouth is part of the respiratory system.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: the windpipe lets air move between the nose and the lungs.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Pip, which three parts did the air pass?", o(pre=.2, post=.2, kw=[["nparts", "parts"]])),
 ("say", "n105", P, "Um... nose, windpipe, lungs. No mouth! Oops.", o(pre=.45, post=.3, kw=[["nn1", "nose"], ["nn2", "windpipe"], ["nn3", "lungs"], ["nno", "no"]])),
 ("say", "n105b", P, "The mouth is for food. It is part of the digestive system.", o(pre=.6, post=.5, kw=[["strike", "mouth"], ["nfood", "food"], ["fixw", "digestive"]])),
 ("say", "n105c", B, "But I can breathe with my mouth as well.", o(pre=.45, post=.2, kw=[["nmouth", "mouth"]])),
 ("say", "n105d", M, "You can! But only the nose catches the dust first!", o(pre=.45, post=.4, kw=[["nnose", "nose"], ["ncatch", "catches"]])),
 ("say", "n106", M, "The human respiratory system is made up of nose, windpipe and lungs.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER. CONCEPT what air is made of: the air of Basil's jar as 100 squares, a colour for each gas. Momo: three colours, so not
 #      one gas (Pip's question answered); Basil counts the green (oxygen): only 21, not pure oxygen (his own idea tested); Pip counts the
 #      blue: 78, so most of the air is nitrogen; Momo looks for her carbon dioxide: one tiny square, shared: only a tiny part. Heart names.
 ("scene", "answer"), ("wait", .25),
 ("say", "a101b", H, "Here is the air from Basil's jar, as one hundred squares. One colour for each gas.", o(pre=.2, post=.3, kw=[["asquares", "squares"], ["acolour", "colour"]])),
 ("say", "a102", M, "Three colours! So air is not just one gas!", o(pre=.45, post=.3, kw=[["athree", "three"], ["anotone", "not"]])),
 ("say", "a103", H, "Basil, the green squares are oxygen. Count them.", o(pre=.5, post=.3, kw=[["agreen", "green"], ["acount", "count"]])),
 ("say", "a104", B, "Twenty-one. Only twenty-one in a hundred. Not pure oxygen at all.", o(pre=.45, post=.4, kw=[["a21", "twenty-one"], ["aonly", "only"], ["anot", "not"]])),
 ("say", "a105", H, "Pip, the blue squares are nitrogen.", o(pre=.5, post=.2, kw=[["ablue", "blue"]])),
 ("say", "a106", P, "Um... seventy-eight! So most of the air is nitrogen!", o(pre=.45, post=.4, kw=[["a78", "seventy-eight"], ["amost", "most"]])),
 ("say", "a107", H, "Number one: nitrogen!", o(pre=.5, post=.9, kw=[["anumber", "number"], ["a1", "nitrogen"]])),
 ("say", "a108", M, "But where is my carbon dioxide?", o(pre=.45, post=.2, kw=[["awhere", "where"]])),
 ("say", "a109", H, "Look at the very last square.", o(pre=.5, post=.3, kw=[["alast", "last"]])),
 ("say", "a110", M, "One tiny square, shared with other gases? So carbon dioxide is only a tiny part!", o(pre=.45, post=.4, kw=[["atiny", "tiny"], ["apart", "part"]])),
 ("say", "a111", H, "One more gas hides in that square. Basil, breathe on your cold jar.", o(pre=.5, post=1.3, kw=[["ahides", "hides"], ["abreathe", "breathe"]])),
 ("say", "a111b", B, "The glass fogs up. Tiny drops of water. But I breathed out no drops.", o(pre=.2, post=.3, kw=[["afogs", "fogs"], ["adrops", "drops"], ["anodrops", "no"]])),
 ("say", "a111c", P, "Um... so the water was in the air, as a gas we cannot see!", o(pre=.45, post=.4, kw=[["ainair", "air"], ["agas", "gas"]])),
 ("say", "a111d", H, "Yes! That gas is called water vapour.", o(pre=.5, post=2.2, term=["vapour"], kw=[["arest", "gas"], ["kwwv", "water"]])),
 *card(3, "m103", "We breathe in air, which is made up of different gases.", M),
 ("wait", .25),
 ("say", "a112", H, "Picked one? You win a point, and so does Pip!", o(pre=.2, kw=[["coin", "point"]])),
 ("say", "a113", B, "Mostly nitrogen. Noted.", o(pre=.5, post=.3, kw=[["anoted", "noted"]])),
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
