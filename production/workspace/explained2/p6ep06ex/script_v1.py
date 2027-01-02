"""script.py: P6 EP6 "Kinetic Energy: Speed, Mass | Same Speed, More Passengers: Which Has More Energy? | P6 EP6", the NEW TheOneApp,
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
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact reads it; the script's draft and the README rotation give Pip all four): card 1
(2.1, "Energy is required for things to work.") PIP (no buddy speaks between the pick and card 1, so the episode's reader keeps it: Pip's pick
was the empty train, "lighter things zoom", and the ZOOM IN! is where he starts to learn about energy; a note in STATE.md); card 2 (2.2,
"Kinetic energy is a form of energy that a moving object has.") PIP (he asked it: "and a train standing at the station?"); card 3 (2.3,
"The kinetic energy of an object increases when its speed increases.") MOMO (she found it on the ride: "Speed up, more energy. Slow down,
less!"); card 4 (2.3, "The kinetic energy of an object increases when its mass increases.") PIP (his pick, the empty train, and he asked it:
"so the empty train has less, at the same speed?"). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the episode's KEY WORDS (the script's spell-words.js comb no. 6). Each pops where it is first said
(the shelf in view): SPEED and MASS (Basil's cold-open lines o001, o001b), ENERGY (Heart's welcome h005), KINETIC ENERGY (the pick, l103),
MOVING OBJECT (the ZOOM IN!, z104). The read-along reads the script's order (energy, kinetic energy, speed, mass, moving object): lib.js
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
 # ---- ZOOM IN! (camera move 1): the trio on the MRT platform; ZOOM IN! (the dive towards a moving train's wheels); four chips light in turn
 #      (A TRAIN, A PUPIL, A BIRD, A FAN); card 1 (Pip); a fan spinning and a bird flapping (WHAT ENERGY DOES); the wheels turning, red-traced
 #      (MOVING OBJECT pops); Pip: a train standing still?; the train stopped, its wheels still; card 2 (Pip)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive towards the moving train's wheels
 ("say", "z102", H, "First, energy is needed for things to work: trains, people, animals and machines.", o(pre=.4, post=.4, kw=[["zwork", "work"], ["ztrain", "trains"], ["zpeople", "people"], ["zanimals", "animals"], ["zmach", "machines"]])),
 *card(1, "m101", "Energy is required for things to work.", P),
 ("say", "z103", H, "We cannot see energy, but we can see what it does.", o(pre=.4, post=.4, kw=[["zsee", "cannot"], ["zdoes", "does"]])),
 ("say", "z104", H, "A moving object has kinetic energy. These turning wheels have it.", o(pre=.45, post=2.4, term=["moving object"], kw=[["kwmo", "moving"], ["zke", "kinetic"], ["zwheels", "wheels"]])),
 ("say", "z105", P, "Um... and a train standing at the station?", o(pre=.45, post=.3, kw=[["zstand", "standing"]])),
 ("say", "z106", H, "Standing still, it has no kinetic energy. Only moving objects have it.", o(pre=.45, post=.4, kw=[["zstill", "still"], ["zonly", "only"]])),
 *card(2, "m102", "Kinetic energy is a form of energy that a moving object has.", P),
 # ---- THE RIDE ON THE TRAIN (camera move 2): the train at the platform; the Spark Zap shrink along the power rail into the cab (the README's
 #      P6 Ch 2 style); the trio tiny at the cab window, the track streaking by (WHOOSH!); the speed meter and the KINETIC ENERGY bar rising,
 #      falling, empty at the next platform; Momo and Pip by the bar; the wave; the Spark Zap POP! back; card 3 (Momo)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the train as it speeds up!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rspeeds", "speeds"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Whoa! The track is flying past!", o(pre=.4, kw=[["rtrack", "track"]])),
 ("say", "r103", H, "Faster and faster. As its speed increases, its kinetic energy increases.", o(pre=.5, post=.4, kw=[["rfaster", "faster"], ["rspeed", "speed"], ["rke", "kinetic"]])),
 ("say", "r104", H, "Now it slows down for the next station. Less speed, less kinetic energy.", o(pre=.45, post=.4, kw=[["rslows", "slows"], ["rless", "less"]])),
 ("say", "r105", H, "Stopped at the platform: no speed, so no kinetic energy at all.", o(pre=.45, post=.4, kw=[["rstop", "stopped"], ["rnone", "no"]])),
 ("say", "r106", M, "Ooh! Speed up, more energy. Slow down, less!", o(pre=.45, post=.3, kw=[["rup", "up"], ["rdown", "down"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.5 + 1.0),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(3, "m103", "The kinetic energy of an object increases when its speed increases.", M),
 # ---- SIDE BY SIDE: the same speed, a different mass (the packed train and the empty train; MORE MASS; two KINETIC ENERGY bars; the bowling
 #      ball and the football, CRASH!); card 4 (Pip)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: the same speed, but a different mass.", o(pre=.2, post=.4, kw=[["sside", "side"], ["ssame", "same"], ["smass", "mass"]])),
 ("say", "s102", H, "The packed train has more mass, with all those passengers on board.", o(pre=.5, post=.4, kw=[["spacked", "packed"], ["smore", "more"], ["spass", "passengers"]])),
 ("say", "s103", H, "At the same speed, more mass means more kinetic energy.", o(pre=.5, post=.4, kw=[["sbar", "more"], ["ske", "kinetic"]])),
 ("say", "s104", P, "Um... so the empty train has less, at the same speed?", o(pre=.45, post=.3)),
 ("say", "s105", M, "Like a bowling ball and a football, rolling at the same speed!", o(pre=.45, post=.3, kw=[["sbowl", "bowling"], ["sfoot", "football"]])),
 ("say", "s106", H, "Yes! The bowling ball has more mass, so it has more kinetic energy. It knocks down more pins.", o(pre=.5, post=.4, kw=[["syes", "yes"], ["sbmass", "mass"], ["sknock", "knocks"]])),
 *card(4, "m104", "The kinetic energy of an object increases when its mass increases.", P),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, on LINE 2: "Only big things like trains have kinetic energy, not a little rolling marble."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes. One: a moving object has kinetic energy.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: only big things like trains have kinetic energy, not a little rolling marble.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: a faster train has more kinetic energy.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Big or small, if it is moving, it has kinetic energy. Even a marble!", o(pre=.2, kw=[["strike", "big"], ["fixw", "moving"], ["fixm", "marble"]])),
 ("say", "n105", M, "Ooh... even a marble. Got it.", o(pre=.5)),
 ("say", "n106", B, "The kinetic energy of an object depends on its speed and mass.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; the two trains again (the packed one's bar taller); the packed train braking (a longer brake line); the trio
 #      on the platform (SPEED, MASS); YOU +1, Momo +1; Basil: mass matters too
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which train has more kinetic energy? Number one: the packed train!", o(pre=.2, kw=[["anumber", "number"], ["a1", "one"], ["apacked", "packed"]])),
 ("say", "a102", H, "The same speed, but more mass. So, more kinetic energy.", o(pre=.6, kw=[["asame", "same"], ["amass", "mass"], ["ake", "kinetic"]])),
 ("say", "a103", H, "That is why a packed train needs more braking to stop.", o(pre=.5, kw=[["abrake", "braking"], ["astop", "stop"]])),
 ("say", "a104", H, "Remember: kinetic energy depends on speed and mass.", o(pre=.5, kw=[["aspeed", "speed"], ["amass2", "mass"]])),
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
