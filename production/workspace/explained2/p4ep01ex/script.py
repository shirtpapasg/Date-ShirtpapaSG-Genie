"""script.py: P4 EP1 "Systems: Parts, Function, Work Together, Interact | Does Every Part of a Bike Matter? | P4 EP1", a NEW
TheOneApp, Explained episode for P4 EP1 (30 Nov 2026; the old story version SRCSU1cqStI stays live). Built line for line from the build-ready
script (vault Plans/videos/P4-new/p4_ep01_explained_script.md, written to the v6 rules): the cold open at the void deck bicycle bay (Momo's
bike upside down on a mat, its chain off; she polishes the bell, sure that "the pedals turn the wheel anyway"; Pip and Basil come in;
Heart: "Hello, I'm Heart! Hmm... does every part of a bike matter? Let's investigate!"); the four Mark Sentence cards each ALONE (card 1
after the bell line, card 2 after "We say they interact.", card 3 after the human-body line, card 4 after the answer), read by Basil; the
spot the mistake on Pip's notes ("the whole system always stops" -> "is likely to be affected"); THE PAYOFF (Momo hooks the chain back on,
turns a pedal, the back wheel spins); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest; the buddies wear
no items (Pip has no goggles).
The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "warp" (Sparkle Warp: the script's choice for the systems
opener, a ride on a metal chain).
THE SHELF AND THE READ-ALONG are P4 list 1 (TheOneApp spell-words.js): SYSTEM, PARTS, FUNCTION, WORK TOGETHER, INTERACT, in the order
first said (system, parts, function and work together are the old no. 1 comb's pairs; interact's clips added 30 Nov with
tools/kits/heart-spell-clips).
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
KEYWORDS = ["System", "Parts", "Function", "Work together", "Interact"]   # = P4 spelling list 1 (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v6): Basil's own "Say it with me!", then the card read by Basil, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", B, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, B, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck bicycle bay by day; Momo's bike upside down on a mat, its chain hanging off the gears; Momo polishes
 #      the bell (her pointing painting, a cloth in her paw); DOES EVERY PART OF A BIKE MATTER? and SQUEAK-SQUEAK! from the first frame;
 #      Pip and Basil have come in (a cut); Heart arrives
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", M, "Chain slipped off? No problem! The pedals turn the wheel anyway. Shiny bell first!", {"pre": .2, "post": .3, "kw": [["ochain", "chain"], ["obell", "bell"]]}),
 ("say", "o002", P, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Fewer bits to clean. Smart!", o(pre=.45, kw=[["osmart", "smart"]])),
 ("say", "o004", P, "Hmm. Can a bike go without its chain?", o(pre=.45, post=.3)),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... does every part of a bike matter? Let's investigate!", o(pre=.3, post=1.0, kw=[["hpart", "part"], ["hinv", "investigate"]])),
 # ---- the one pick: Momo's bike upside down, its chain off; she turns the pedals: 1 the back wheel spins, 2 the pedals get stuck, 3 the
 #      pedals spin, but the wheel stays still
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Momo's bike is upside down, and its chain is off.", o(pre=.5, post=.3, kw=[["lupside", "upside"], ["lchain", "chain"]])),
 ("say", "l103", H, "She turns the pedals. What happens?", o(pre=.5, post=.2, kw=[["lturns", "turns"], ["lwhat", "what"]])),
 ("say", "l104", H, "One: the back wheel spins. Two: the pedals get stuck.", o(pre=.5, post=.2, kw=[["c1", "one"], ["c2", "two"]])),
 ("say", "l105", H, "Three: the pedals spin, but the wheel stays still.", o(pre=.4, post=.3, kw=[["c3", "three"]])),
 ("say", "l106", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 3, Basil 2, Momo 1)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Three. No chain, no link to the wheel. Logical.", o(pre=.2)),
 ("say", "p102", B, "Two. No chain? Everything jams. Obviously.", o(pre=.45)),
 ("say", "p103", M, "One! The pedals turn the wheel. Easy!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto Momo's bicycle, whole and the right way up on a plain backdrop; SYSTEM and PARTS pop; the
 #      pedals and the front gear (FUNCTION pops); the chain to the back gear; the brakes; Momo: the bell?; the bell (TING-TING!); card 1
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the bicycle
 ("say", "z102", H, "A bicycle is a system. A system is made up of different parts.", o(pre=.4, post=2.9, term=["system", "parts"], kw=[["kwsystem", "system"], ["kwparts", "parts"]])),
 ("say", "z103", H, "Each part has its own function. Push the pedals, and they turn the front gear.", o(pre=.5, post=.4, term=["function"], kw=[["kwfunction", "function"], ["zpush", "push"], ["zfront", "front"]])),
 ("say", "z104", H, "The chain joins the front gear to the back gear, on the back wheel.", o(pre=.5, kw=[["zchain", "chain"], ["zback", "back"], ["zwheel", "wheel"]])),
 ("say", "z105", H, "The brakes help the bike slow down and stop safely.", o(pre=.5, kw=[["zbrakes", "brakes"], ["zstop", "stop"]])),
 ("say", "z106", M, "But WHAT does my shiny bell do?", o(pre=.5)),
 ("say", "z107", H, "The bell warns people that you are coming.", o(pre=.5, kw=[["zbell", "bell"], ["zwarns", "warns"]])),
 *card(1, "m101", "A system is made up of different parts, and each part has its own function."),
 # ---- THE RIDE ON A CHAIN LINK (camera move 2): the Sparkle Warp shrink onto one link at the front gear; the front gear's teeth pull the
 #      chain (CLUNK! CLUNK!); round the back gear (WHIRR!); the back gear turns the back wheel; POP! back to size; WORK TOGETHER and INTERACT pop
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride a chain link!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... it's a bit oily in here.", o(pre=.4, kw=[["roily", "oily"]])),
 ("say", "r103", H, "Push a pedal. The front gear turns, and its teeth pull the chain.", o(pre=.5, kw=[["rpush", "push"], ["rteeth", "teeth"], ["rpull", "pull"]], **RIDE)),
 ("say", "r104", B, "Here comes the back gear. The chain is turning it!", o(pre=.45, kw=[["rback", "back"], ["rturning", "turning"]])),
 ("say", "r105", H, "The back gear is joined to the back wheel. So the back wheel turns!", o(pre=.5, kw=[["rjoined", "joined"], ["rwheel", "wheel"], ["rturns", "turns"]], **RIDE)),
 ("say", "r106", M, "The pedals, the chain and the wheel. They all turn as a team!", o(pre=.45, kw=[["rteam", "team"]])),
 ("say", "r107", P, "Time to get off! POP!", o(pre=.45, post=.9, kw=[["pop", "pop"]])),   # his "POP!" cues the kit's POP! back
 ("mark", "popmove"), ("wait", 1.75 + .9),                          # the POP! BACK (the kit; not a camera move), then the trio at full size
 ("say", "r108", H, "The parts work together to move the bike. We say they interact.", o(pre=.3, post=2.9, term=["work together", "interact"], kw=[["kwwork", "work"], ["kwinteract", "interact"]])),
 *card(2, "m102", "The different parts of a system interact with one another to perform a function."),
 # ---- SIDE BY SIDE: BICYCLE · HUMAN BODY · PLANT; the human body (card 3 straight after); the plant; WITHOUT A BELL | WITHOUT BRAKES
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. A bicycle, the human body and a plant.", o(pre=.2, kw=[["sside", "side"], ["sbike", "bicycle"], ["sbody", "body"], ["splant", "plant"]])),
 ("say", "s102", H, "The human body has many systems. They work together when we run, eat and breathe.", o(pre=.5, kw=[["smany", "many"], ["srun", "run"], ["seat", "eat"], ["sbreathe", "breathe"]])),
 *card(3, "m103", "The human body is made up of many systems that work together."),
 ("say", "s103", H, "A plant is a system too. Its roots, stem and leaves each have a job.", o(pre=.5, kw=[["sroots", "roots"], ["sstem", "stem"], ["sleaves", "leaves"], ["sjob", "job"]])),
 ("say", "s104", H, "Now, what if one part stops working?", o(pre=.5, kw=[["sstops", "stops"]])),
 ("say", "s105", M, "Without a bell, the bike still moves. It's just less safe.", o(pre=.45, kw=[["smoves", "moves"], ["ssafe", "safe"]])),
 ("say", "s106", P, "Without brakes, it can't slow down and stop safely!", o(pre=.45, kw=[["sbrakes", "brakes"], ["sstop", "stop"]])),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, one mistake ("When one part stops working, the whole system always stops."); cross your
 #      arms (the ring); "always stops" struck through in red, "is likely to be affected" written under it in green (Momo says why); Pip
 #      shy; Basil reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: a system is made up of different parts.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: when one part stops working, the whole system always stops.", o(pre=.6, kw=[["l2", "two"], ["nalways", "always"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", M, "Remember the bell? No bell, and the bike still moves!", o(pre=.2, kw=[["strike", "bell"], ["fixw", "still"]])),
 ("say", "n105", P, "Oops. I went one gear too far.", o(pre=.5)),
 ("say", "n106", B, "When one part stops working, the whole system is likely to be affected.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Pip +1); Basil: spun freely; Momo: the bell can't do the chain's job; card 4
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens when Momo turns the pedals? Number three!", o(pre=.2, kw=[["athree", "number"], ["a3", "three"]])),
 ("say", "a102", H, "The pedals spin, but the back wheel stays still. The chain is the part that joins them!", o(pre=.6, kw=[["aspin", "spin"], ["astill", "still"], ["achain", "chain"], ["ajoins", "joins"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", B, "And nothing got stuck. The pedals spun freely!", o(pre=.5, kw=[["afreely", "freely"]])),
 ("say", "a105", M, "My shiny bell can't do the chain's job!", o(pre=.5, kw=[["ajob", "job"]])),
 *card(4, "m104", "Without the chain, turning the pedals cannot turn the back wheel."),
 # ---- THE PAYOFF: back at the bicycle bay, Momo hooks the chain onto the back gear, then the front gear; then she turns a pedal and the
 #      back wheel spins (WHIRRR!): "So THAT's how!"
 ("scene", "payoff"), ("wait", .3), ("mark", "yhook"), ("wait", 1.6),
 ("say", "y101", M, "So THAT's how! Chain on, and the back wheel spins. Every part has a job!", o(pre=.5, post=.9, kw=[["ychain", "chain"], ["yspins", "spins"], ["yjob", "job"]])),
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
