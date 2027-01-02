"""script.py: P6 EP6, v2 SOCRATIC REWRITE (19 Dec 2026): from the ZOOM IN! to the answer, every concept is now worked out by the buddies in 2-3 way
exchanges (the teacher, 17 Dec): a buddy guesses, Heart asks them to look at or test something on screen, another buddy notices what it shows,
a buddy says the idea in plain words, and only then Heart gives the textbook word. Heart no longer explains anything: v1's Heart lines on
energy, moving objects, standing still, speed, mass, the bowling ball, the marble and the braking are now questions, and the facts have moved
to Pip, Momo and Basil. Pip and Basil now fix Momo's notes. Kept from v1: the cold open, the pick, the buddies' picks, the four Mark Sentence
cards (same words, same readers), Momo's three statements, the payoff, KEYWORDS, the shelf order, the close and the like-and-subscribe end.
No new scenes, and every v1 cue name (kw and mark) is still used once, in the v1 order, so the art keeps its timing. About 150 spoken lines
(unisons counted). The table of concepts is in SCRIPT_v2_socratic.md.

v1: P6 EP6 "Kinetic Energy: Speed, Mass | Same Speed, More Passengers: Which Has More Energy? | P6 EP6", the NEW TheOneApp,
Explained episode for P6 EP6 (10 Dec 2026). Built line for line from the build-ready script (vault
Plans/videos/P6-new/p6_ep06_explained_script.md, 30 Nov 2026, v6 format) on the template ../p6ep03ex/ (copied; never edited). There is NO old
P6 film on this topic (the P6-new README: EP6 is a new entry, no. 6 in TheOneApp): nothing old is touched, no `was`.
The cold open in the void deck (Basil has set two identical toy trucks at the top of a short plank ramp, one loaded with marbles, one empty, a
paper cup at the foot of each lane; SAME SPEED, WHICH HAS MORE ENERGY? and RUMBLE! from the first frame; Momo and Pip have come in; Heart:
"Hello, I'm Heart! Hmm... same speed, but which has more energy? Let's investigate!"); the pick (two MRT trains at the same speed, one packed,
one empty: which has more kinetic energy? 1 the packed train (right: Momo), 2 the same (Basil, the cold open's wrong idea), 3 the empty train
(Pip)); ZOOM IN! (energy is needed for things to work; we see what it does; a moving object has kinetic energy: the turning wheels; a train
standing still has none); the ride on the train (Spark Zap, the README's P6 Ch 2 style: speeding up, slowing down, stopped); SIDE BY SIDE (the
same speed, a different mass; the bowling ball and the football); the spot the mistake on MOMO's notes, THREE statements (teacher, 1 Dec), the
wrong one on LINE 2 ("Only big things like trains have kinetic energy, not a little rolling marble." -> "All moving objects have kinetic
energy, even a marble."); line 1 the script's ("a moving object has kinetic energy"), line 3 written at build time from the ride ("a faster
train has more kinetic energy"; correct, and it gives nothing of the mass answer away); Basil reads the mark sentence strip (2.3's first line,
as the script); THE PAYOFF (the same void deck: Basil lifts the ruler, both trucks roll, the full one knocks its cup much further: "So THAT's
how! Same speed, more mass, more kinetic energy. The full truck wins!"); the like and subscribe line after "Now you know!". No GLITCH; no
costumes; no guest; the buddies wear no items and never run.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact reads it; unchanged in v2, and each reader now says the idea in his or her own
words before the card): card 1 (2.1, "Energy is required for things to work.") PIP (z102h: "so things need energy to work. All of them!");
card 2 (2.2, "Kinetic energy is a form of energy that a moving object has.") PIP (he asked about the standing train, z105, and worked it out,
z106c); card 3 (2.3, "The kinetic energy of an object increases when its speed increases.") MOMO (she found it on the ride: r103d, and "Speed
up, more energy. Slow down, less!"); card 4 (2.3, "The kinetic energy of an object increases when its mass increases.") PIP (his pick was the
empty train; he works out that it is the mass, s103d, s106e). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS (the script's spell-words.js comb no. 6). Each pops where it is first said
(the shelf in view): SPEED and MASS (Basil's cold-open lines o001, o001b), ENERGY (Heart's welcome h005), KINETIC ENERGY (the pick, l103),
MOVING OBJECT (the ZOOM IN!, now z104f). The read-along reads the script's order (energy, kinetic energy, speed, mass, moving object): lib.js
stands the pills in the order Heart reads them.
Basil's first line is said in two breaths (o001, o001b) so the SPEED pop lands on the shelf before MASS pops (a "hold" between them).
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
P6 words (README, binding): "kinetic energy", never "moving energy"; mass, never weight; no Newtons; no "air resistance".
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
KEYWORDS = ["Energy", "Kinetic energy", "Speed", "Mass", "Moving object"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 6), in the script's read-along order

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact. text2: the sentence's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck: Basil has set two identical toy trucks at the top of a short plank ramp (one loaded with marbles,
 #      one empty), a paper cup at the foot of each lane; SAME SPEED, WHICH HAS MORE ENERGY? and RUMBLE! from the first frame; Momo and Pip
 #      have come in (a cut); Heart arrives. Key words said here: SPEED, MASS (Basil), ENERGY (Heart).
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", B, "Same ramp, same speed, same push on the cups.", {"pre": .2, "post": .1, "kw": [["oramp", "ramp"], ["kwspeed", "speed"], ["opush", "push"], ["ocups", "cups"]]}),
 ("hold", "kwspeed", 2.75, .35),                                    # the SPEED pop lands on the shelf before Basil says "Mass"
 ("say", "o001b", B, "Mass does not matter. Obviously.", {"pre": .1, "post": .5, "kw": [["kwmass", "mass"], ["oobv", "obviously"]]}),
 ("say", "o002", M, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... the empty one is lighter. Maybe it pushes harder?", o(pre=.45, kw=[["olight", "lighter"], ["oharder", "harder"]])),
 ("say", "o004", M, "Ooh, the full one looks so heavy!", o(pre=.45, post=.3, kw=[["oheavy", "heavy"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... same speed, but which has more energy? Let's investigate!", o(pre=.3, post=1.2, kw=[["hspeed", "speed"], ["kwenergy", "energy"], ["hinv", "investigate"]])),
 # ---- the one pick: two MRT trains at the same speed, one packed, one empty: which has more kinetic energy?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Two MRT trains move at the same speed. One is packed with passengers. One is empty.", o(pre=.5, post=.4, kw=[["lsame", "same"], ["lpacked", "packed"], ["lempty", "empty"]])),
 ("say", "l103", H, "Which has more kinetic energy?", o(pre=.5, post=2.4, term=["kinetic"], kw=[["kwke", "kinetic"]])),
 ("say", "l104", H, "The packed train, they are the same, or the empty train?", o(pre=.5, post=.4, kw=[["c1", "packed"], ["c2", "same"], ["c3", "empty"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 2, Pip 3, Momo 1: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "Two. The same. Same speed, same energy. Obviously.", o(pre=.2)),
 ("say", "p102", P, "Three. Um... the empty one? Lighter things zoom.", o(pre=.45)),
 ("say", "p103", M, "One! More passengers, more mass, more energy!", o(pre=.45, post=.4)),
 # ---- v2 SOCRATIC (19 Dec 2026). ZOOM IN! (camera move 1): the trio on the MRT platform; the dive towards a moving train's wheels.
 #      CONCEPT energy is needed: Basil's guess (batteries) -> the four chips (A TRAIN, A PUPIL, A BIRD, A FAN) -> Momo (food), Pip
 #      (electricity) -> Basil (energy) -> Pip says it -> Heart names REQUIRED; card 1 (Pip).
 #      CONCEPT we see what energy does: Momo's guess (sparkles) -> the fan spinning, the bird flapping -> Basil, Pip -> Momo says it.
 #      CONCEPT kinetic energy: Basil's guess (the wheels have none) -> the turning wheels -> Momo, Basil -> Heart names MOVING OBJECT and
 #      KINETIC ENERGY. CONCEPT standing still: Pip asks, Momo's guess (big, so lots) -> the still wheels -> Basil, Pip; card 2 (Pip).
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive towards the moving train's wheels
 ("say", "z102", H, "First, what do things need to work?", o(pre=.4, post=.3, kw=[["zwork", "work"]])),
 ("say", "z102b", B, "Batteries. Everything runs on batteries. Obviously.", o(pre=.45, post=.3, kw=[["zbatt", "batteries"]])),
 ("say", "z102c", H, "Look: a train, a pupil, a bird and a fan. Do they all have batteries?", o(pre=.5, post=.3, kw=[["ztrain", "train"], ["zpeople", "pupil"], ["zanimals", "bird"], ["zmach", "fan"]])),
 ("say", "z102d", M, "Ooh, no! The pupil eats food. So does the bird!", o(pre=.45, post=.3, kw=[["zfood", "food"]])),
 ("say", "z102e", P, "Um... and the train and the fan use electricity.", o(pre=.45, post=.3, kw=[["zelec", "electricity"]])),
 ("say", "z102f", H, "So what do food and electricity both give them?", o(pre=.5, post=.3, kw=[["zboth", "both"]])),
 ("say", "z102g", B, "Hmm. Energy. A battery is only one way to get it.", o(pre=.45, post=.3, kw=[["zenergy", "energy"]])),
 ("say", "z102h", P, "Um... so things need energy to work. All of them!", o(pre=.45, post=.3, kw=[["zneed", "need"]])),
 ("say", "z102i", H, "Yes! Your textbook word for needed is required.", o(pre=.5, post=.4, kw=[["zreq", "required"]])),
 *card(1, "m101", "Energy is required for things to work.", P),
 ("say", "z103", M, "Ooh! I bet energy looks like sparkles!", o(pre=.4, post=.3, kw=[["zspark", "sparkles"]])),
 ("say", "z103b", H, "Can we see any? Look at the fan and the bird.", o(pre=.5, post=.4, kw=[["zsee", "see"]])),
 ("say", "z103c", B, "No sparkles. Just a fan spinning and a bird flapping.", o(pre=.45, post=.3, kw=[["zspin", "spinning"], ["zflap", "flapping"]])),
 ("say", "z103d", P, "Um... but they need energy to do that. So it must be there.", o(pre=.45, post=.3, kw=[["zthere", "there"]])),
 ("say", "z103e", M, "So we cannot see energy, but we can see what it does!", o(pre=.45, post=.4, kw=[["zdoes", "does"]])),
 ("say", "z103f", H, "Well spotted! Scientists call what it does its effects.", o(pre=.5, post=.4, kw=[["zeff", "effects"]])),
 ("say", "z104", H, "Now look at the train's wheels. What are they doing?", o(pre=.5, post=.3, kw=[["zdoing", "doing"]])),
 ("say", "z104b", B, "Turning. But the energy stays in the power rail. The wheels have none. Obviously.", o(pre=.45, post=.3, kw=[["zrail", "rail"]])),
 ("say", "z104c", H, "Could the wheels turn with no energy?", o(pre=.5, post=.3, kw=[["zcould", "could"]])),
 ("say", "z104d", M, "No! Things need energy to work. So moving wheels have energy!", o(pre=.45, post=.3, kw=[["zhave", "have"]])),
 ("say", "z104e", B, "Hmm. Then the bird has it too. Anything that moves has energy.", o(pre=.45, post=.3, kw=[["zany", "anything"]])),
 ("say", "z104f", H, "Well reasoned! Your textbook calls each one a moving object.", o(pre=.5, post=2.4, term=["moving object"], kw=[["kwmo", "moving"]])),
 ("say", "z104g", H, "And what these turning wheels have is called kinetic energy.", o(pre=.45, post=.5, term=["kinetic"], kw=[["zwheels", "wheels"], ["zke", "kinetic"]])),
 ("say", "z105", P, "Um... and a train standing at the station?", o(pre=.45, post=.3, kw=[["zstand", "standing"]])),
 ("say", "z105b", M, "It is so big! It must have lots of kinetic energy!", o(pre=.45, post=.3, kw=[["zbig", "big"]])),
 ("say", "z106", H, "Look at its wheels now. Are they turning, or still?", o(pre=.5, post=.3, kw=[["zstill", "still"]])),
 ("say", "z106b", B, "Still. The train is big, but it is not moving.", o(pre=.45, post=.3, kw=[["znot", "not"]])),
 ("say", "z106c", P, "Um... so it has no kinetic energy! Only moving objects have it!", o(pre=.45, post=.3, kw=[["zonly", "only"]])),
 ("say", "z106d", H, "Yes! A science word for standing still is stationary.", o(pre=.5, post=.4, kw=[["zstat", "stationary"]])),
 *card(2, "m102", "Kinetic energy is a form of energy that a moving object has.", P),
 # ---- THE RIDE ON THE TRAIN (camera move 2): the Spark Zap shrink along the power rail into the cab; the trio tiny at the cab window; the
 #      speed meter and the KINETIC ENERGY bar rising, falling, empty at the next platform.
 #      CONCEPT more speed: Basil's guess (nothing changes) -> the meter and the bar -> Momo -> Heart names INCREASES.
 #      CONCEPT less speed, no speed: Pip's guess (the bar stays full) -> the bar falls -> Basil, Pip -> Heart names DECREASES; the empty bar
 #      -> Pip, Basil (no kinetic energy at all); Momo says the rule; the Spark Zap POP! back; card 3 (Momo)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the train as it speeds up!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rspeeds", "speeds"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Whoa! The track is flying past!", o(pre=.4, kw=[["rtrack", "track"]])),
 ("say", "r102b", H, "As the train speeds up, what will happen to its kinetic energy?", o(pre=.5, post=.3, kw=[["rwhat", "what"]])),
 ("say", "r102c", B, "Nothing. Same train, same energy. Obviously.", o(pre=.45, post=.3, kw=[["rnothing", "nothing"]])),
 ("say", "r103", H, "Faster and faster! Watch the speed meter and the kinetic energy bar.", o(pre=.5, post=.5, kw=[["rfaster", "faster"], ["rspeed", "speed"], ["rke", "kinetic"]])),
 ("say", "r103b", M, "Ooh! The speed goes up, and the bar goes up too!", o(pre=.45, post=.3, kw=[["rbar", "bar"]])),
 ("say", "r103c", B, "Hmm. It is still the same train. So what changed?", o(pre=.45, post=.3, kw=[["rchanged", "changed"]])),
 ("say", "r103d", M, "Its speed! More speed, more kinetic energy!", o(pre=.45, post=.3, kw=[["rmore", "more"]])),
 ("say", "r103e", H, "Yes! Your textbook word for going up is increases.", o(pre=.5, post=.4, kw=[["rinc", "increases"]])),
 ("say", "r104", H, "Now it slows down for the next station. What will the bar do?", o(pre=.45, post=.3, kw=[["rslows", "slows"]])),
 ("say", "r104b", P, "Um... stay full? The energy is already in there.", o(pre=.45, post=.3, kw=[["rfull", "full"]])),
 ("say", "r104c", H, "Watch the bar. Is Pip right?", o(pre=.5, post=.4, kw=[["rwatch", "watch"]])),
 ("say", "r104d", B, "No. Less speed, and the bar is falling. Less kinetic energy!", o(pre=.45, post=.3, kw=[["rless", "less"], ["rfall", "falling"]])),
 ("say", "r104e", P, "Oh! So the bar follows the speed, down as well as up.", o(pre=.45, post=.3, kw=[["rfollow", "follows"]])),
 ("say", "r104f", H, "Yes! And the word for going down is decreases.", o(pre=.5, post=.4, kw=[["rdec", "decreases"]])),
 ("say", "r105", H, "Stopped at the platform. What do you notice now?", o(pre=.45, post=.3, kw=[["rstop", "stopped"]])),
 ("say", "r105b", P, "Um... no speed. And the bar is empty!", o(pre=.45, post=.3, kw=[["rnone", "no"], ["rempty", "empty"]])),
 ("say", "r105c", B, "So no kinetic energy at all. Like the train standing at the station.", o(pre=.45, post=.3, kw=[["rlike", "like"]])),
 ("say", "r105d", H, "So what is the rule, Momo?", o(pre=.5, post=.3, kw=[["rrule", "rule"]])),
 ("say", "r106", M, "Ooh! Speed up, more energy. Slow down, less!", o(pre=.45, post=.3, kw=[["rup", "up"], ["rdown", "down"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(3, "m103", "The kinetic energy of an object increases when its speed increases.", M),
 # ---- SIDE BY SIDE: the packed train and the empty train (MORE MASS; two KINETIC ENERGY bars); the bowling ball and the football, CRASH!
 #      CONCEPT more mass: Basil's guess (passengers change nothing), Pip's guess (lighter things zoom) -> the two speeds, the two bars ->
 #      Momo sees the taller bar -> Pip (it must be the mass) -> Basil changes his mind. TESTED AGAIN with the two balls: Pip's guess (the
 #      bouncy football) -> the pins -> Momo, Basil -> Heart gives the word INCREASES, Pip says the rule; card 4 (Pip)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. What is the same, and what is different?", o(pre=.2, post=.3, kw=[["sside", "side"]])),
 ("say", "s101b", B, "Both trains have the same speed.", o(pre=.45, post=.3, kw=[["ssame", "same"]])),
 ("say", "s101c", P, "Um... one is full, and one is empty. So their mass is different!", o(pre=.45, post=.3, kw=[["smass", "mass"]])),
 ("say", "s102", H, "Which train has more mass?", o(pre=.5, post=.3, kw=[["swhich", "which"]])),
 ("say", "s102b", M, "The packed train has more mass, with all those passengers on board!", o(pre=.45, post=.3, kw=[["spacked", "packed"], ["smore", "more"], ["spass", "passengers"]])),
 ("say", "s102c", B, "Passengers just sit there. They change nothing. Obviously.", o(pre=.45, post=.3, kw=[["ssit", "sit"]])),
 ("say", "s102d", P, "Um... I still say the empty one. Lighter things zoom!", o(pre=.45, post=.3, kw=[["slight", "lighter"]])),
 ("say", "s102e", H, "Is the empty train zooming faster? Look at both speeds.", o(pre=.5, post=.4, kw=[["sspeeds", "speeds"]])),
 ("say", "s102f", P, "Oh. No. They have the same speed.", o(pre=.45, post=.3)),
 ("say", "s103", H, "Now look at the two bars. Which is taller?", o(pre=.5, post=.4, kw=[["sbar", "bars"]])),
 ("say", "s103b", M, "The packed train's bar! It has more kinetic energy!", o(pre=.45, post=.3, kw=[["ske", "kinetic"]])),
 ("say", "s103c", B, "Hmm. But the speed is the same. So why?", o(pre=.45, post=.3, kw=[["swhy", "why"]])),
 ("say", "s103d", P, "Um... it must be the mass! That is the only thing that is different.", o(pre=.45, post=.3, kw=[["smust", "must"]])),
 ("say", "s104", P, "Um... so the empty train has less, at the same speed?", o(pre=.45, post=.3)),
 ("say", "s104b", B, "Less mass, so less kinetic energy. Hmm. Passengers do count.", o(pre=.45, post=.3, kw=[["scount", "count"]])),
 ("say", "s105", M, "Like a bowling ball and a football, rolling at the same speed!", o(pre=.45, post=.3, kw=[["sbowl", "bowling"], ["sfoot", "football"]])),
 ("say", "s105b", H, "Which ball will knock over more pins?", o(pre=.5, post=.3, kw=[["spins", "pins"]])),
 ("say", "s105c", P, "Um... the football? It is so bouncy.", o(pre=.45, post=.3, kw=[["sbouncy", "bouncy"]])),
 ("say", "s105d", H, "Same speed, yes. So which ball has more mass?", o(pre=.5, post=.3, kw=[["syes", "yes"], ["sbmass", "mass"]])),
 ("say", "s105e", B, "The bowling ball. Just try to lift one.", o(pre=.45, post=.3, kw=[["slift", "lift"]])),
 ("say", "s106", H, "Let's test it. Watch which ball knocks down more pins.", o(pre=.5, post=1.0, kw=[["stest", "test"], ["sknock", "knocks"]])),
 ("say", "s106b", M, "Ooh! The bowling ball! Look at all those pins!", o(pre=.45, post=.3)),
 ("say", "s106c", B, "Same speed, more mass, more kinetic energy. So it knocks down more pins.", o(pre=.45, post=.3)),
 ("say", "s106d", H, "Pip, can you say the rule with the word increases?", o(pre=.5, post=.3, kw=[["srule", "rule"]])),
 ("say", "s106e", P, "Um... when its mass increases, its kinetic energy increases!", o(pre=.45, post=.4, kw=[["sinc", "increases"]])),
 *card(4, "m104", "The kinetic energy of an object increases when its mass increases.", P),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, on LINE 2: "Only big things like trains have kinetic energy, not a little rolling marble."; v2: Pip spots it and
 #      Basil fixes it (Heart no longer says the fix). CONCEPT speed AND mass: Momo's guess (the size) -> looking back at the ride and the two
 #      trains -> Basil (speed), Pip (mass) -> Heart names DEPENDS ON; Basil reads the strip
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes. One: a moving object has kinetic energy.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: only big things like trains have kinetic energy, not a little rolling marble.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: a faster train has more kinetic energy.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "Um... line two! A rolling marble is little, but it moves!", o(pre=.2, kw=[["strike", "two"]])),
 ("say", "n104b", B, "Big or small, if it is moving, it has kinetic energy. Even a marble!", o(pre=.45, kw=[["fixw", "moving"], ["fixm", "marble"]])),
 ("say", "n105", M, "Ooh... even a marble. Got it.", o(pre=.5)),
 ("say", "n105b", H, "So what changes how much kinetic energy an object has?", o(pre=.5, post=.3, kw=[["nhow", "how"]])),
 ("say", "n105c", M, "Ooh, is it the size?", o(pre=.45, post=.3, kw=[["nsize", "size"]])),
 ("say", "n105d", H, "Look back. What changed on the ride? And with the two trains?", o(pre=.5, post=.3, kw=[["nride", "ride"], ["ntrains", "trains"]])),
 ("say", "n105e", B, "On the ride, the speed changed.", o(pre=.45, post=.3, kw=[["nspeed", "speed"]])),
 ("say", "n105f", P, "Um... with the two trains, the mass. They were the same size!", o(pre=.45, post=.3, kw=[["nmass", "mass"]])),
 ("say", "n105g", H, "Yes! The textbook words are depends on. Basil, read it for us?", o(pre=.5, post=.3, kw=[["ndep", "depends"]])),
 ("say", "n106", B, "The kinetic energy of an object depends on its speed and mass.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: Pip changes his pick; card 1 lights; the two trains again (the packed one's bar taller): Basil and Momo say why.
 #      CONCEPT braking: Pip's guess (the same) -> the longer brake line -> Momo sees it -> Basil says why. SPEED, MASS (Momo, Pip); YOU +1,
 #      Momo +1; Basil: mass matters too
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which train has more kinetic energy?", o(pre=.2, post=.3)),
 ("say", "a101b", P, "Um... not the empty one. I change my answer. The packed train!", o(pre=.45, post=.3, kw=[["achange", "change"]])),
 ("say", "a101c", H, "Number one: the packed train!", o(pre=.4, kw=[["anumber", "number"], ["a1", "one"], ["apacked", "packed"]])),
 ("say", "a102", H, "Why? Look at the two trains again.", o(pre=.6, post=.3, kw=[["awhy", "why"]])),
 ("say", "a102b", B, "The same speed. But the packed train has more mass.", o(pre=.45, post=.3, kw=[["asame", "same"], ["amass", "mass"]])),
 ("say", "a102c", M, "So it has more kinetic energy!", o(pre=.45, post=.3, kw=[["ake", "kinetic"]])),
 ("say", "a103", H, "Now, which train needs more braking to stop?", o(pre=.5, post=.3, kw=[["abrake", "braking"], ["astop", "stop"]])),
 ("say", "a103b", P, "Um... the same? They go at the same speed.", o(pre=.45, post=.3)),
 ("say", "a103c", H, "Look at the brake lines. Which is longer?", o(pre=.5, post=.4, kw=[["alines", "lines"]])),
 ("say", "a103d", M, "Ooh! The packed train's line is longer!", o(pre=.45, post=.3, kw=[["alonger", "longer"]])),
 ("say", "a103e", B, "It has more kinetic energy, so it needs more braking to stop.", o(pre=.45, post=.3, kw=[["aneeds", "needs"]])),
 ("say", "a104", H, "So, what two things does kinetic energy depend on?", o(pre=.5, post=.3, kw=[["atwo", "two"]])),
 ("say", "a104b", M, "Speed!", o(pre=.4, post=.2, kw=[["aspeed", "speed"]])),
 ("say", "a104c", P, "And mass!", o(pre=.3, post=.4, kw=[["amass2", "mass"]])),
 ("say", "a105", H, "Picked one? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a106", B, "Hmm. Mass matters too. Noted.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: back in the void deck (a cut): Basil lifts the ruler, both trucks roll down the ramp; the full truck knocks its cup much
 #      further (CRASH!) than the empty one
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 2.6),
 ("say", "y101", B, "So THAT's how! Same speed, more mass, more kinetic energy. The full truck wins!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yspeed", "speed"], ["ymass", "mass"], ["yke", "kinetic"], ["yfull", "full"]])),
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
