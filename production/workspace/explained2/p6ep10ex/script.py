"""script.py: P6 EP10
v2 SOCRATIC (22 Dec 2026): new episode written the Socratic way from the 30 Nov plan. From the ZOOM IN! to the answer, every concept is worked
out by the buddies in 2-3 way exchanges (the teacher, 17 Dec): a buddy guesses, Heart asks them to look at or test something on screen, another
buddy notices what it shows, a buddy says the idea in plain words, and only then Heart gives the textbook word. Heart never explains: the
plan's Heart lines on the top of the ramp, rolling down, the bottom, going up, sound, heat, the two cars, the slide, the notes and the answer
are now questions, and the facts have moved to Pip, Momo and Basil. The table of concepts is in SCRIPT_v2_socratic.md; the new settings are in
NEW_SCENES.md.

P6 EP10 "Energy on a Ramp: Gravitational, Kinetic, Heat, Sound | How High Can the Skateboarder Go? | P6 EP10", a NEW TheOneApp, Explained
episode (P6 Ch 2 Energy Conversion, TB p. 30, pp. 38-43, 46-47; Standard only), written from the plan p6_ep10_explained_script.md on the
template of P6 EP6 v2. There is NO old P6 film on this topic: a new entry, no. 10 in TheOneApp, no `was`.
THE BEATS: the cold open at a void-deck playground (Pip holds a marble at the top of one side of a curved toy U-ramp, his other paw waiting at
exactly the same height on the far side; HOW HIGH CAN IT GO? and CLACK! from the first frame; Momo and Basil have come in, by a cut; Heart:
"Hello, I'm Heart! Hmm... how high can it go? Let's investigate!"); the pick (a skateboarder starts at the top of a U-shaped ramp with no push:
1 higher than the start (Momo), 2 not as high (right: Basil), 3 exactly as high (Pip, the cold open's wrong idea)); ZOOM IN! (the top of the
ramp; the two marbles and the sand; the bars on the way down; the bars on the way up); the ride on a skateboard wheel (sound, heat, spreading
out into the air); SIDE BY SIDE (a toy car from a low ramp and from a high ramp; then a short slide and a tall slide); the spot the mistake on
BASIL's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 2 ("The rolling ball stops because its energy is used up." -> "Its
kinetic energy is converted to heat energy and sound energy."); line 1 is the plan's, line 3 is new ("a car from a higher start travels
further"; correct, seen in the side by side, and it gives nothing of the pick away); Momo reads the mark sentence strip (2.15, as the plan);
THE ANSWER (card 2: YOU +1, Basil +1); THE PAYOFF (the same playground: Pip catches the marble lower down on the far side); the close and the
like-and-subscribe line after "Now you know!". No GLITCH; no costumes; no guest; the buddies wear no items and never run or ride.
CARD READERS (as the plan: Pip reads both; in v2 he says each idea in his own words straight before the card): card 1 (2.7, "The higher an
object is above the ground, the more potential energy it has.") PIP (d105, from the two dents in the sand); card 2 (2.3, "The kinetic energy of
an object increases when its speed increases.") PIP (s106b and s106d, from the two cars). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS (spell-words.js P6 no. 10). Each pops where it is first said: SPEED (Momo's
pick, p102, "speeds"), POTENTIAL ENERGY (z102j), GRAVITATIONAL (z102k), KINETIC ENERGY (e103b), CONVERTED (e104). The read-along reads the
plan's order (potential energy, gravitational, kinetic energy, converted, speed): lib.js stands the pills in the order Heart reads them. No key
word is said in the cold open.
THE NUMBERS ON SCREEN (they agree with each other; keep them): the marbles drop from 10 cm and 40 cm; the skateboarder starts at 200 cm, reads
0, 4 and 6 metres per second (top, halfway down, bottom) and stops at 180 cm on the far side; the wheels read 30 and 32 degrees Celsius
(parked, rolling); the toy cars start at 10 cm and 40 cm, read 1 and 2 metres per second and travel 50 cm and 200 cm; the slides read 2 and 3
metres per second.
SAFETY: the skateboarder wears a helmet and knee pads in every shot (z102b); paws stay clear of the sand tray (d102); the girl on the slide
sits down, feet first, with her dad watching (t101b); the buddies ride the wheel only when shrunk, in the ride.
THE RIDE uses the shared SHRINK / POP! kit (../transitions.js), style "zap" (Spark Zap, the plan's proposal for P6 Ch 2).
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
P6 words (README, binding): "kinetic energy", never "moving energy"; the kind of potential energy is always named (card 1 keeps the textbook's
own words); "used up" is said only as Basil's mistake and its correction; the cause of the heat and sound is not named here (EP16-17).
SEQ items as P4 EP3: ("scene", name) · ("say", id, who, text, {opts}) · ("wait", s) · ("mark", name) · ("hold", mark, s, gap)."""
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
KEYWORDS = ["Potential energy", "Gravitational", "Kinetic energy", "Converted", "Speed"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 10), in the plan's read-along order

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact. text2: the sentence's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a void-deck playground: Pip holds a marble at the top of one side of a curved toy U-ramp, his other paw waiting at
 #      exactly the same height on the far side; HOW HIGH CAN IT GO? and CLACK! from the first frame; Momo and Basil have come in (a cut);
 #      Heart arrives. No key word is said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", P, "Same height in, same height out. Um... it will land right back in my paw!", {"pre": .2, "post": .5, "kw": [["osame", "same"], ["oland", "land"], ["opaw", "paw"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh, maybe it will zoom out even higher!", o(pre=.45, kw=[["ohigher", "higher"]])),
 ("say", "o004", B, "Waiting for a marble. Riveting.", o(pre=.45, post=.3, kw=[["omarble", "marble"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... how high can it go? Let's investigate!", o(pre=.3, post=.6, kw=[["hhigh", "high"], ["hinv", "investigate"]])),
 # ---- the one pick: a skateboarder, no push, a U-shaped ramp: how high does she get on the far side?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "A skateboarder starts at the top of a U-shaped ramp, with no push at all.", o(pre=.5, post=.4, kw=[["lskate", "skateboarder"], ["ltop", "top"], ["lpush", "push"]])),
 ("say", "l103", H, "She rolls down, and up the other side. How high does she get?", o(pre=.5, post=.4, kw=[["ldown", "down"], ["lup", "up"], ["lhow", "how"]])),
 ("say", "l104", H, "Higher than the start, not as high, or exactly as high?", o(pre=.5, post=.4, kw=[["c1", "higher"], ["c2", "not"], ["c3", "exactly"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 3, Momo 1, Basil 2: the plan's order). SPEED pops on Momo's "speeds".
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Three. Um... exactly as high. Same height in, same height out.", o(pre=.2)),
 ("say", "p102", M, "One! Higher! She speeds up on the way down!", o(pre=.45, post=2.0, kw=[["kwspeed", "speeds"]])),
 ("say", "p103", B, "Two. Not as high. Some energy goes somewhere else. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive to the skateboarder at the top of the ramp.
 #      CONCEPT energy from height: Basil's guess (not moving, so no energy) -> she lets go with no push and rolls -> Pip sees it, Momo (it was
 #      stored up there), Basil asks where it comes from -> the red height line -> Pip (because she is high up) -> Heart names POTENTIAL ENERGY,
 #      then GRAVITATIONAL potential energy.
 ("scene", "zoomramp"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive to the skateboarder at the top
 ("say", "z102", H, "Look at her, right at the top. Is she moving?", o(pre=.4, post=.3, kw=[["ztop", "top"], ["zmoving", "moving"]])),
 ("say", "z102b", M, "No! She is standing still. Helmet on, pads on!", o(pre=.45, post=.3, kw=[["zhelmet", "helmet"], ["zpads", "pads"]])),
 ("say", "z102c", B, "Not moving, so no energy. Obviously.", o(pre=.45, post=.3, kw=[["znone", "no"]])),
 ("say", "z102d", H, "Watch. She lets go, with no push. What happens?", o(pre=.5, post=.6, kw=[["zlets", "lets"]])),
 ("say", "z102e", P, "Um... she rolls down, all by herself!", o(pre=.45, post=.3, kw=[["zrolls", "rolls"]])),
 ("say", "z102f", M, "Then she must have energy! It was stored up there!", o(pre=.45, post=.3, kw=[["zstored", "stored"]])),
 ("say", "z102g", B, "Hmm. Stored. But where does it come from?", o(pre=.45, post=.3, kw=[["zwhere", "where"]])),
 ("say", "z102h", H, "Look at the red line. What does it measure?", o(pre=.5, post=.4, kw=[["zline", "line"]])),
 ("say", "z102i", P, "Um... her height above the ground. She has energy because she is high up!", o(pre=.45, post=.3, kw=[["zheight", "height"], ["zbecause", "because"]])),
 ("say", "z102j", H, "Yes! Stored energy like this is called potential energy.", o(pre=.5, post=2.2, term=["potential"], kw=[["kwpe", "potential"]])),
 ("say", "z102k", H, "And this kind, from her height, is gravitational potential energy.", o(pre=.4, post=2.2, term=["gravitational"], kw=[["kwgr", "gravitational"]])),
 # ---- THE SAND TEST: CONCEPT higher up, more of it: Momo's guess (same marbles, same energy) -> two marbles dropped from 10 cm and 40 cm ->
 #      Basil sees the deeper dent -> Momo asks what was different -> Pip (only the height); card 1 (Pip)
 ("scene", "sandtest"), ("wait", .25),
 ("say", "d101", H, "Does more height mean more of this energy? Let's test two marbles.", o(pre=.2, post=.3, kw=[["dmore", "more"], ["dtest", "test"]])),
 ("say", "d101b", M, "Same marbles, so the same energy!", o(pre=.45, post=.3, kw=[["dsame", "same"]])),
 ("say", "d102", H, "One drops from ten centimetres, one from forty. Paws clear of the sand!", o(pre=.5, post=.3, kw=[["dten", "ten"], ["dforty", "forty"], ["dpaws", "paws"]])),
 ("mark", "dropgo"), ("wait", 1.8),                                 # both marbles fall in slow motion; the two dents, side by side
 ("say", "d103", B, "The high marble made a much deeper dent.", o(pre=.3, post=.3, kw=[["ddeep", "deeper"]])),
 ("say", "d104", M, "Ooh! But they are the same marbles. What was different?", o(pre=.45, post=.3, kw=[["ddiff", "different"]])),
 ("say", "d105", P, "Um... only the height! Higher up, more gravitational potential energy!", o(pre=.45, post=.4, kw=[["donly", "only"], ["dgpe", "gravitational"]])),
 *card(1, "m101", "The higher an object is above the ground, the more potential energy it has.", P),
 # ---- ROLLING DOWN: CONCEPT converted: Basil's guess (her energy is disappearing) -> the second bar (its label a "?" until Pip names it) ->
 #      Momo sees it growing -> Pip (KINETIC ENERGY) -> Basil (it changed) -> Heart names CONVERTED -> Momo says the whole idea.
 #      CONCEPT fastest at the bottom: Pip's guess (near the top, the steepest part) -> the three speed readings -> Basil -> Pip; Momo sums up.
 ("scene", "rampdown"), ("wait", .25),
 ("say", "e101", H, "Back to the ramp. Down she goes! Watch the gravitational potential energy bar.", o(pre=.2, post=.5, kw=[["edown", "down"], ["egpe", "gravitational"]])),
 ("say", "e101b", B, "It is shrinking. Her energy is disappearing. Obviously.", o(pre=.45, post=.3, kw=[["eshrink", "shrinking"]])),
 ("say", "e102", H, "Look at the bar next to it. What do you notice?", o(pre=.5, post=.4, kw=[["enext", "next"]])),
 ("say", "e102b", M, "Ooh! It is growing! One goes down, the other goes up!", o(pre=.45, post=.3, kw=[["egrow", "growing"], ["eother", "other"]])),
 ("say", "e103", H, "Look at her go! What energy does a moving object have?", o(pre=.5, post=.3, kw=[["emoving", "moving"]])),
 ("say", "e103b", P, "Um... kinetic energy!", o(pre=.45, post=2.2, term=["kinetic"], kw=[["kwke", "kinetic"]])),
 ("say", "e103c", B, "Hmm. So her energy did not disappear. It changed into kinetic energy.", o(pre=.45, post=.3, kw=[["echanged", "changed"]])),
 ("say", "e104", H, "Yes! Your textbook word for changed is converted.", o(pre=.5, post=2.2, term=["converted"], kw=[["kwco", "converted"]])),
 ("say", "e104b", M, "So gravitational potential energy is converted to kinetic energy!", o(pre=.45, post=.4, kw=[["eall", "gravitational"], ["eke", "kinetic"]])),
 ("say", "e105", H, "Now, where on the ramp is she fastest?", o(pre=.5, post=.3, kw=[["efast", "fastest"]])),
 ("say", "e105b", P, "Um... near the top? The ramp is steepest there.", o(pre=.45, post=.3, kw=[["esteep", "steepest"]])),
 ("say", "e106", H, "Check the speed readings: at the top, halfway down, and at the bottom.", o(pre=.5, post=.4, kw=[["etop", "top"], ["ehalf", "halfway"], ["ebottom", "bottom"]])),
 ("say", "e106b", B, "Zero, four, six metres per second. The bottom is fastest.", o(pre=.45, post=.3, kw=[["ezero", "zero"], ["efour", "four"], ["esix", "six"]])),
 ("say", "e106c", P, "Oh! Her speed increases all the way down. Most kinetic energy at the bottom!", o(pre=.45, post=.3, kw=[["einc", "increases"], ["emost", "most"]])),
 ("say", "e106d", M, "Ooh! Height turns into speed!", o(pre=.45, post=.4, kw=[["eturns", "turns"]])),
 # ---- GOING UP: CONCEPT converted back: Momo's guess (the ramp gives her new energy) -> both bars -> Basil, Pip -> Momo (her own energy) ->
 #      Heart gives the words CONVERTED BACK and asks -> Basil says the whole idea. Pip's question sends them on the ride: Basil's pick is
 #      right, but he cannot say where the energy goes.
 ("scene", "rampup"), ("wait", .25),
 ("say", "f101", H, "Now she rolls up the other side. Where does she get the energy?", o(pre=.2, post=.3, kw=[["fup", "up"], ["fwhere", "where"]])),
 ("say", "f101b", M, "Ooh, the ramp gives her new energy!", o(pre=.45, post=.3, kw=[["fnew", "new"]])),
 ("say", "f102", H, "Look at both bars again.", o(pre=.5, post=.5, kw=[["fbars", "bars"]])),
 ("say", "f102b", B, "The kinetic energy bar is shrinking now. She is slowing down.", o(pre=.45, post=.3, kw=[["fshrink", "shrinking"], ["fslow", "slowing"]])),
 ("say", "f102c", P, "Um... and the gravitational potential energy bar is growing. She is getting higher!", o(pre=.45, post=.3, kw=[["fgrow", "growing"], ["fhigher", "higher"]])),
 ("say", "f102d", M, "So it is her own energy! It is just changing back!", o(pre=.45, post=.3, kw=[["fown", "own"], ["fback", "back"]])),
 ("say", "f103", H, "Yes! Converted back. From what, to what?", o(pre=.5, post=.3, kw=[["fconv", "converted"]])),
 ("say", "f103b", B, "From kinetic energy, back to gravitational potential energy. Neat.", o(pre=.45, post=.4, kw=[["fke", "kinetic"], ["fgpe", "gravitational"]])),
 ("say", "f104", P, "Um... so why not all the way back, Basil?", o(pre=.45, post=.3, kw=[["fwhy", "why"]])),
 ("say", "f104b", B, "Some goes somewhere else. Hmm. I do not know where.", o(pre=.45, post=.4, kw=[["felse", "else"]])),
 # ---- THE RIDE ON A SKATEBOARD WHEEL (camera move 2): the Spark Zap shrink onto a wheel, on the FLAT bottom of the ramp (her height does not
 #      change there, so the drop in the bar is only the heat and sound).
 #      CONCEPT sound energy: Basil's guess (just noise, not energy) -> the parked skateboard is silent -> Momo -> Basil -> Heart names SOUND
 #      ENERGY. CONCEPT heat energy: Pip's guess (the sun) -> two thermometers, both in the sun -> Basil reads them -> Momo -> Heart names HEAT
 #      ENERGY. CONCEPT it spreads out: Momo's guess (catch it, push her up) -> the rings and arrows -> Pip -> Basil; Pip: lower each time?
 ("scene", "wheelride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride on a wheel of her skateboard!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rwheel", "wheel"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Whoa! Rumbling along the ramp!", o(pre=.4, kw=[["rrumb", "rumbling"]])),
 ("say", "r103", H, "We are on the flat part. Watch the kinetic energy bar.", o(pre=.5, post=.5, kw=[["rflat", "flat"], ["rke", "kinetic"]])),
 ("say", "r103b", P, "Um... she is not going up. But the bar is dropping a little!", o(pre=.45, post=.3, kw=[["rdrop", "dropping"]])),
 ("say", "r103c", M, "Ooh! Where is that energy going?", o(pre=.45, post=.3, kw=[["rwhere", "where"]])),
 ("say", "r104", H, "Let's look for it. What do you hear?", o(pre=.5, post=.6, kw=[["rhear", "hear"]])),
 ("say", "r104b", B, "A rumble. Just noise. Noise is not energy. Obviously.", o(pre=.45, post=.3, kw=[["rnoise", "noise"]])),
 ("say", "r105", H, "Look at the parked skateboard over there. Does it rumble?", o(pre=.5, post=.4, kw=[["rparked", "parked"]])),
 ("say", "r105b", M, "No! Its wheels are still. Only rolling wheels rumble!", o(pre=.45, post=.3, kw=[["rstill", "still"], ["rrolling", "rolling"]])),
 ("say", "r105c", B, "Hmm. So the rumble comes from kinetic energy. Some is converted to sound.", o(pre=.45, post=.3, kw=[["rconv", "converted"], ["rsound", "sound"]])),
 ("say", "r105d", H, "Yes! That form is called sound energy.", o(pre=.5, post=.6, kw=[["rse", "sound"]])),
 ("say", "r106", H, "Now feel the wheel under your paws. What do you notice?", o(pre=.5, post=.3, kw=[["rfeel", "feel"]])),
 ("say", "r106b", P, "Um... it is warm. Maybe from the sun?", o(pre=.45, post=.3, kw=[["rwarm", "warm"], ["rsun", "sun"]])),
 ("say", "r107", H, "Is the parked skateboard in the sun too? Compare the two thermometers.", o(pre=.5, post=.4, kw=[["rtoo", "too"], ["rtherm", "thermometers"]])),
 ("say", "r107b", B, "Yes, same sun. Parked wheel, thirty degrees Celsius. Our wheel, thirty-two.", o(pre=.45, post=.3, kw=[["rthirty", "thirty"], ["rour", "our"]])),
 ("say", "r107c", M, "So it is the rolling! Some kinetic energy is converted to heat too!", o(pre=.45, post=.3, kw=[["rroll", "rolling"], ["rheat", "heat"]])),
 ("say", "r107d", H, "Yes! That form is called heat energy.", o(pre=.5, post=.6, kw=[["rhe", "heat"]])),
 ("say", "r108", M, "Let's catch the heat and sound, and push her back up!", o(pre=.45, post=.3, kw=[["rcatch", "catch"]])),
 ("say", "r108b", H, "Look at the rings and the arrows. Where do they go?", o(pre=.5, post=.5, kw=[["rrings", "rings"], ["rarrows", "arrows"]])),
 ("say", "r108c", P, "Um... out into the air, in every direction. We cannot catch them!", o(pre=.45, post=.3, kw=[["rair", "air"], ["revery", "every"]])),
 ("say", "r108d", B, "So that energy cannot lift her back up. It is not useful to her.", o(pre=.45, post=.3, kw=[["rlift", "lift"], ["ruseful", "useful"]])),
 ("say", "r109", P, "Um... so she gets a bit lower each time?", o(pre=.45, post=.3, kw=[["rlower", "lower"]])),
 ("say", "r110", B, "Time to go. Hold on!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a toy car from a low ramp (10 cm) and from a high ramp (40 cm).
 #      CONCEPT a higher start: Pip's guess (the same distance) -> the speed readings, the red distance lines -> Basil, Momo -> Momo (more
 #      gravitational potential energy to convert). CONCEPT more speed, more kinetic energy: Pip works it out -> Heart gives the word
 #      INCREASES -> Pip says the rule; card 2 (Pip); Momo sums up
 ("scene", "twocars"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. One car on a low ramp, one on a high ramp.", o(pre=.2, post=.3, kw=[["sside", "side"], ["slow", "low"], ["shigh", "high"]])),
 ("say", "s101b", B, "Same cars, same floor, no push. Only the height is different.", o(pre=.45, post=.3, kw=[["ssame", "same"], ["sheight", "height"]])),
 ("say", "s102", H, "Which car will travel further?", o(pre=.5, post=.3, kw=[["sfurther", "further"]])),
 ("say", "s102b", P, "Um... the same? They are the same car.", o(pre=.45, post=.3)),
 ("say", "s103", H, "Let's test it. Watch the speed at the bottom of each ramp.", o(pre=.5, post=.3, kw=[["stest", "test"], ["sspeed", "speed"]])),
 ("mark", "cargo"), ("wait", 1.8),                                  # both cars let go together; the readings, then the red distance lines
 ("say", "s103b", B, "Low ramp, one metre per second. High ramp, two.", o(pre=.3, post=.3, kw=[["sone", "one"], ["stwo", "two"]])),
 ("say", "s104", H, "And the red lines on the floor? What do they show?", o(pre=.5, post=.4, kw=[["slines", "lines"]])),
 ("say", "s104b", M, "Fifty centimetres, and two hundred! The high car went much further!", o(pre=.45, post=.3, kw=[["sfifty", "fifty"], ["shundred", "hundred"]])),
 ("say", "s105", H, "Why? Look at where each car started.", o(pre=.5, post=.4, kw=[["swhy", "why"], ["sstart", "started"]])),
 ("say", "s105b", M, "The high car had more gravitational potential energy to convert!", o(pre=.45, post=.3, kw=[["sgpe", "gravitational"]])),
 ("say", "s106", H, "So what did it have more of at the bottom?", o(pre=.5, post=.3, kw=[["sbottom", "bottom"]])),
 ("say", "s106b", P, "Um... more speed. So more kinetic energy!", o(pre=.45, post=.3, kw=[["ske", "kinetic"]])),
 ("say", "s106c", H, "Yes! The textbook word for going up is increases. Pip, say the rule?", o(pre=.5, post=.3, kw=[["sinc", "increases"], ["srule", "rule"]])),
 ("say", "s106d", P, "Um... when its speed increases, its kinetic energy increases!", o(pre=.45, post=.4)),
 *card(2, "m102", "The kinetic energy of an object increases when its speed increases.", P),
 ("say", "s107", M, "Ooh! A higher start, a longer ride!", o(pre=.4, post=.4, kw=[["slonger", "longer"]])),
 # ---- THE SLIDES: CONCEPT the same idea at the playground: Basil's guess (the short slide) -> the speed reading at the foot of each slide ->
 #      Momo -> Basil says why
 ("scene", "slides"), ("wait", .25),
 ("say", "t101", H, "Now the playground. The same girl tries a short slide, then a tall one.", o(pre=.2, post=.3, kw=[["tshort", "short"], ["ttall", "tall"]])),
 ("say", "t101b", P, "Um... she sits down, feet first. And her dad is watching.", o(pre=.45, post=.3, kw=[["tsits", "sits"], ["tdad", "dad"]])),
 ("say", "t102", H, "Which slide gives the faster finish?", o(pre=.5, post=.3, kw=[["tfaster", "faster"]])),
 ("say", "t102b", B, "The short one. It is over sooner. Obviously.", o(pre=.45, post=.3, kw=[["tsooner", "sooner"]])),
 ("say", "t103", H, "Look at the speed reading at the bottom of each slide.", o(pre=.5, post=.5, kw=[["tspeed", "speed"]])),
 ("say", "t103b", M, "Short slide, two metres per second. Tall slide, three! The tall one is faster!", o(pre=.45, post=.3, kw=[["ttwo", "two"], ["tthree", "three"]])),
 ("say", "t103c", B, "Hmm. A higher start again. More gravitational potential energy, converted to kinetic energy.", o(pre=.45, post=.4, kw=[["tagain", "again"], ["tgpe", "gravitational"], ["tke", "kinetic"]])),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, on LINE 2: "The rolling ball stops because its energy is used up."; Momo spots it, Pip looks back at the wheel,
 #      Momo says the fix (Heart no longer says it); Basil stays shy through the whole fix; Pip counts the forms; Momo reads the strip
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: at the top of the ramp, she has gravitational potential energy.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: the rolling ball stops because its energy is used up.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: a car from a higher start travels further.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", M, "Line two! The ball's energy is not used up!", o(pre=.2, kw=[["strike", "two"]])),
 ("say", "n104b", H, "Then where does it go? Think of the skateboard wheel.", o(pre=.5, post=.3, kw=[["nwhere", "where"], ["nwheel", "wheel"]])),
 ("say", "n104c", P, "Um... the wheel rumbled, and it got warm. So a rolling ball does too!", o(pre=.45, post=.3, kw=[["nrumb", "rumbled"], ["nwarm", "warm"]])),
 ("say", "n104d", M, "Its kinetic energy is converted to heat energy and sound energy!", o(pre=.45, kw=[["fixw", "converted"], ["fixh", "heat"], ["fixs", "sound"]])),
 ("say", "n105", B, "Hmm. Converted, not used up. Noted.", o(pre=.5)),
 ("say", "n105b", H, "How many forms of energy did we meet on the ramp?", o(pre=.5, post=.3, kw=[["nforms", "forms"]])),
 ("say", "n105c", P, "Um... four! Gravitational potential, kinetic, sound and heat. It kept changing form!", o(pre=.45, post=.3, kw=[["nfour", "four"], ["nform", "form"]])),
 ("say", "n106", M, "Energy can be converted from one form to another.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: CONCEPT not as high: Pip's pick (exactly as high) -> the dotted start line at 200 cm, her stop at 180 cm -> Momo reads it,
 #      Pip changes his answer -> card 2 lights; why: the heat and sound chips -> Basil, Pip. CONCEPT never higher with no push: Momo's guess
 #      (with more speed?) -> back to where the speed comes from -> Basil -> Momo. YOU +1, Basil +1; Pip: a little lower each time
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, how high does she get? Watch the dotted line.", o(pre=.2, post=.9, kw=[["adot", "dotted"]])),
 ("say", "a101b", M, "Ooh! She starts at two hundred centimetres, and stops at one hundred and eighty!", o(pre=.45, post=.3, kw=[["astart", "starts"], ["astop", "stops"]])),
 ("say", "a101c", P, "Um... so not exactly as high. I change my answer!", o(pre=.45, post=.3, kw=[["achange", "change"]])),
 ("say", "a101d", H, "Number two: not as high as the start!", o(pre=.4, kw=[["anumber", "number"], ["a2", "two"]])),
 ("say", "a102", H, "Why does she stop lower? Look at the labels along her path.", o(pre=.6, post=.4, kw=[["awhy", "why"], ["alabels", "labels"]])),
 ("say", "a102b", B, "Heat and sound! So that is where some of her energy went.", o(pre=.45, post=.3, kw=[["aheat", "heat"], ["asound", "sound"]])),
 ("say", "a102c", P, "Um... so less is left to turn back into height!", o(pre=.45, post=.3, kw=[["aless", "less"]])),
 ("say", "a103", H, "Momo, could she ever go higher than the start?", o(pre=.5, post=.3, kw=[["aever", "ever"]])),
 ("say", "a103b", M, "Ooh, maybe! She is so fast at the bottom!", o(pre=.45, post=.3, kw=[["afast", "fast"]])),
 ("say", "a103c", H, "With no push, where does all that speed come from?", o(pre=.5, post=.4, kw=[["apush", "push"], ["aspeed", "speed"]])),
 ("say", "a103d", B, "From her height at the start. Nowhere else.", o(pre=.45, post=.3, kw=[["aheight", "height"]])),
 ("say", "a103e", M, "Oh! So with no push, she can never go higher than where she began!", o(pre=.45, post=.4, kw=[["anever", "never"]])),
 ("say", "a104", H, "Picked two? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", H, "And if she keeps rolling, back and forth?", o(pre=.5, post=.6, kw=[["akeeps", "keeps"]])),
 ("say", "a106", P, "Um... a little lower each time. Got it.", o(pre=.45, post=.4, kw=[["alower", "lower"]])),
 # ---- THE PAYOFF: back at the playground (a cut): Pip lets the marble go again and catches it with his paw held lower on the far side (CLACK!)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 2.0),
 ("say", "y101", P, "So THAT's how! Some energy turns into heat and sound. Catch it lower!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yheat", "heat"], ["ysound", "sound"], ["ylower", "lower"]])),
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
