"""script.py: P4 EP10 "How to Measure Mass: Electronic Balance, Zero Error, Grams | Can You Weigh Air? | P4 Science", the eighth
new-style "TheOneApp, Explained" episode (script about 4:16 before the key-word pops and the card holds). Built line for line from the
build-ready script v2 (vault Plans/videos/P4-new/p4_ep10_explained_script.md, 30 Nov 2026: + the spot-the-mistake beat, Pip's notes).
Modelled on P4 EP9 Explained (../p4ep09ex): the same hook, pick, ZOOM IN!, ride, side by side, answer, Mark Sentence cards and close, the
key-word shelf. NO GLITCH; no costumes; no guest. The one change of words: the read-along says "Gram." (the spelling list's word, so the
pill, the card and the spelling bee spell it the same; the coordinator, 30 Nov: "EP10 shows 'gram' as in its list").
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
        k = slug(w); out += [("say", "hk_" + k, H, w + ".", {"pre": 0}), ("unison", "uk_" + k, w + ".", {"pre": .25, "post": .4, "quiet": True})]
    return out + [("say", "h864", H, "Well done!", {"pre": .2, "post": .7})]
NYK = [("scene", "nyk"),
 ("unison", "u1300", "Say it with us!", {"pre": .7}), ("wait", .8),
 ("say", "h1304a", H, "Ready?", {"pre": 0}),
 ("say", "h1304o", H, "One!", {"pre": .45}),
 ("say", "h1304t", H, "two!", {"after": ["h1304o", 1.0]}),
 ("say", "h1305", H, "Now you know!", {"after": ["h1304t", 1.0], "shout": True}),
 ("unison", "u1305", "Now you know!", {"sync": True, "crowd": "h1305"}),
 ("wait", 4.0)]
KEYWORDS = ["Mass", "Gram", "Electronic balance", "Zero error"]   # = the 10B spelling list (TheOneApp spell-words.js), in the order they pop: the shelf and the read-along

SEQ1 = [
 # ---- 0:00 THE HOOK: a soft basketball on an electronic balance (600 g), a hand pump clipped to its valve, CAN YOU WEIGH AIR? (Heart at 0.3 s)
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "A ball, a pump, and a balance.", {"pre": .1, "post": .1, "kw": [["ball", "ball"], ["pump", "pump"], ["balance", "balance"]]}),
 ("say", "h002", H, "Can you weigh the air inside?", o(pre=.6, post=.2, kw=[["weigh", "weigh"]])),
 # ---- the quick trio beat (no GLITCH): Basil sure, Pip careful
 ("say", "p001", B, "Air weighs nothing. Easy.", o(pre=.45)),
 ("say", "p002", P, "Um... we'll see.", o(pre=.45, post=.2)),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's learn to measure mass like a scientist.", o(pre=.5, post=.5)),
 # ---- the one pick: pump more air in and weigh it again: less, more or the same?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "We pump more air into the ball, and weigh it again.", o(pre=.5, kw=[["pumpq", "pump"], ["againq", "again"]])),
 ("say", "l102b", H, "Will the reading be less, more, or the same?", o(pre=.5, kw=[["c1", "less"], ["c2", "more"], ["c3", "same"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Pip 2, Basil 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! Less! Air is so light, it makes things lighter!", o(pre=.2)),
 ("say", "p102", P, "Two. More. Air is matter, so it has mass.", o(pre=.45)),
 ("say", "p103", B, "Three. The same. Air weighs nothing. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the balance; MASS, GRAMS and KILOGRAMS, the ELECTRONIC BALANCE and its three rules
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the balance
 ("say", "z102", H, "Mass is the amount of matter in an object.", o(pre=.4, post=1.4, term=["mass"], kw=[["kwmass", "mass"], ["matter", "matter"], ["object", "object"]])),
 ("say", "z103", H, "We measure mass in grams and kilograms. One kilogram is one thousand grams.", o(pre=.6, post=.4, term=["grams"], kw=[["kwgram", "grams"], ["kilo", "kilograms"], ["thousand", "thousand"]])),
 ("say", "z104", H, "This electronic balance shows the mass as a number.", o(pre=.6, post=1.6, term=["electronic balance"], kw=[["kweb", "electronic"], ["number", "number"]])),
 ("say", "z105", H, "Rule one: before you start, it must show zero.", o(pre=.6, kw=[["rule1", "one"], ["zero1", "zero"]])),
 ("say", "z106", M, "But WHAT if it doesn't show zero?", o(pre=.5)),
 ("say", "z107", H, "That's a zero error. Press the tare button to set it back to zero.", o(pre=.5, post=.6, term=["zero error"], kw=[["kwze", "zero"], ["tare", "tare"], ["zero2", "zero", 1]])),
 ("say", "z108", H, "Rule two: place the object gently, in the middle of the pan.", o(pre=.6, kw=[["rule2", "two"], ["gently", "gently"], ["middle", "middle"]])),
 ("say", "z109", H, "Rule three: wait until the number stops changing. Then read it.", o(pre=.6, kw=[["rule3", "three"], ["stops", "stops"], ["readit", "read"]])),
 ("say", "z110", P, "Zero first, middle of the pan, then wait. Got it!", o(pre=.5, kw=[["pz", "zero"], ["pm", "middle"], ["pw", "wait"]])),
 # ---- THE RIDE INTO THE BALL (camera move 2): shrink into the pump; the handle comes down (PSHHH!); through the valve (WHOOSH!); inside
 #      the ball with the air already there; another push (PSHHH!), crowded; MORE AIR, MORE MASS; out before the next push (POP!)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the air into the ball!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: into the pump
 ("say", "r102", P, "Um... hold on tight!", o(pre=.4)),
 ("say", "r103", H, "Push! Down the pump we go.", o(pre=.5, kw=[["push", "push"]], **RIDE)),
 ("say", "r104", B, "Through the valve! Wheee!", o(pre=.45, kw=[["valve", "valve"]])),
 ("say", "r105", H, "Now we're inside the ball, with the air that was already here.", o(pre=.5, kw=[["inside", "inside"], ["already", "already"]], **RIDE)),
 ("say", "r106", M, "Another push! It's getting crowded!", o(pre=.45, kw=[["another", "another"]])),
 ("say", "r107", H, "Every push adds more air. And air has mass.", o(pre=.5, post=.4, kw=[["adds", "adds"], ["hasmass", "mass"]], **RIDE)),
 ("say", "r108", P, "Time to get out before the next push!", o(pre=.45, post=.5, kw=[["out", "out"], ["pop", "push"]])),
 # ---- SIDE BY SIDE: the soft ball and the pumped ball; 604 - 600 = 4 g; a beaker of water by subtraction; the zero error on the apple
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. The soft ball, then the pumped ball.", o(pre=.2, kw=[["soft", "soft"], ["pumped", "pumped"]])),
 ("say", "s102", M, "Six hundred and four! It went up!", o(pre=.5)),
 ("say", "s103", H, "To find the mass of the air we added, subtract.", o(pre=.5, kw=[["sadded", "added"], ["subtract", "subtract"]])),
 ("say", "s104", B, "Four grams of air. Air has mass!", o(pre=.5)),
 ("say", "s105", H, "Subtraction helps with liquids too. A beaker of water: three hundred and fifty grams.", o(pre=.5, kw=[["beaker", "beaker"], ["r350", "three"]])),
 ("say", "s106", H, "The empty beaker: one hundred grams. So the water is two hundred and fifty grams.", o(pre=.6, kw=[["empty", "empty"], ["r100", "one"], ["r250", "two"]])),
 ("say", "s107", H, "And a zero error? The apple shows one hundred and fifty-five grams.", o(pre=.6, kw=[["ze2", "zero"], ["r155", "one"]])),
 ("say", "s108", P, "Um... but it's really one hundred and fifty. Always check for zero!", o(pre=.5, post=.4, kw=[["really", "really"], ["check", "check"]])),
 # ---- SPOT THE MISTAKE (v2, 30 Nov): Pip's MY NOTES easel, one mistake (250 ml for a mass); cross your arms (the 5 s ring); the red
 #      strike and the green rewrite (250 g); Momo reads the mark sentence; YOU +1 (the buddies score nothing on a buddy's mistake)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: mass is the amount of matter in an object.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: the water in the beaker has a mass of two hundred and fifty millilitres.", o(pre=.5, kw=[["l2", "two"], ["mlw", "millilitres"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Millilitres are for volume. That's next time!", o(pre=.2, kw=[["strike", "millilitres"], ["vol", "volume"], ["next", "next"]])),
 ("say", "n105", P, "Oops. Grams, not millilitres!", o(pre=.5)),
 ("say", "n106", M, "Mass is measured in grams or kilograms.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Pip +1)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the reading? Number two: more!", o(pre=.2, kw=[["two", "two"], ["more", "more"]])),
 ("say", "a102", H, "We added air, and air has mass.", o(pre=.6, kw=[["added", "added"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Air is light... but it still has mass!", o(pre=.5)),
 ("say", "a105", B, "Four whole grams. I'll allow it.", o(pre=.45, post=.6)),
 # ---- THE WORDS THAT EARN MARKS: the P3 MARK SENTENCE cards, one sentence a card, all read by Basil (one "Say it with me!" first); each
 #      card holds about 2.5 s after its sentence (post 3.0 x .75 + the next pre)
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "m102b", B, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m103", B, "Mass is the amount of matter in an object.", o(pre=.2, post=3.0)),
 ("say", "m104", B, "Mass is measured in grams or kilograms, using a balance.", o(pre=.5, post=3.0)),
 ("say", "m105", B, "Before measuring, check that the electronic balance shows zero.", o(pre=.5, post=3.0)),
 ("say", "m106", B, "Air has mass. A ball has more mass when more air is pumped into it.", o(pre=.5, post=3.0)),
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
