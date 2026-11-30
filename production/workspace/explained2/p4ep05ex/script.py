"""script.py: P4 EP5 "Human Body Systems: Respiratory, Circulatory, Skeletal, Muscular, Digestive | P4 Science", the third new-style
"TheOneApp, Explained" episode (about 4:27). Built line for line from the build-ready script (vault Plans/videos/P4-new/
p4_ep05_explained_script.md, 29 Nov 2026; the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put
them live"). Modelled on P4 EP4 Explained (../p4ep04ex): the same hook, pick, ZOOM IN!, ride, side by side, answer, card and close.
No GLITCH (the hook's joke is Basil "resting" and Momo's rumbling tummy); no costumes; the see-through child is a code diagram (no face, no voice).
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
KEYWORDS = ["Respiratory system", "Circulatory system", "Skeletal system", "Muscular system", "Digestive system"]

SEQ1 = [
 # ---- 0:00 THE HOOK: the see-through child on a bench, five systems glowing, HOW MANY SYSTEMS ARE WORKING IN YOU? (Heart in the first second)
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "Sit still.", {"pre": .1, "post": .1}),
 ("say", "h002", H, "How many systems are working inside you right now?", o(pre=.6, post=.2)),
 # ---- a quick trio beat (no GLITCH): Basil "resting", Momo's tummy rumbles
 ("say", "b001", B, "Zero. I'm resting.", o(pre=.45)),
 ("mark", "rumble"), ("wait", 1.25),                                  # GRRRUMBLE! Momo's tummy; Pip and Momo look at it
 ("say", "m001", M, "Um... my tummy isn't resting!", o(pre=.2, post=.3)),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's look inside the human body.", o(pre=.5, post=.5)),
 # ---- the one pick: how many systems work while you sit still?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "While you sit still, how many of your body's systems are working?", o(pre=.5)),
 ("say", "l102b", H, "All five? Just two, breathing and your heartbeat? Or none?", o(pre=.5, kw=[["c1", "five"], ["c2", "two"], ["c3", "none"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! All five! Even my tummy is busy!", o(pre=.2)),
 ("say", "p102", P, "Two. Breathing and my heartbeat. I can feel those.", o(pre=.45)),
 ("say", "p103", B, "Three. None. I'm resting. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the see-through body on a plain backdrop; one system at a time, lit, red-traced, labelled
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the chest
 ("say", "z102", H, "A system is made of different parts that work together to do a job.", o(pre=.4, kw=[["parts", "parts"], ["job", "job"]])),
 ("say", "z103", H, "This is the respiratory system. It helps you breathe.", o(pre=.6, term=["respiratory system"], kw=[["resp", "respiratory"], ["breathe", "breathe"]])),
 ("say", "z104", H, "It takes in oxygen and gives out carbon dioxide.", o(pre=.6, kw=[["oxy", "oxygen"], ["co2", "carbon"]])),
 ("say", "z105", P, "Um... so it works even when I'm asleep?", o(pre=.5)),
 ("say", "z106", H, "Every minute of the day! Next, the circulatory system.", o(pre=.5, term=["circulatory system"], kw=[["circ", "circulatory"]])),
 ("say", "z107", H, "Your heart pumps blood to all parts of the body.", o(pre=.6, kw=[["pumps", "pumps"], ["allparts", "all"]])),
 ("say", "z108", B, "The heart pumps blood? Not the lungs?", o(pre=.5)),
 ("say", "z109", H, "The heart pumps blood. The lungs help you breathe.", o(pre=.5, kw=[["hpb", "heart"], ["lungs", "lungs"]])),
 ("say", "z110", H, "The skeletal system supports your body and gives it its shape.", o(pre=.6, term=["skeletal system"], kw=[["skel", "skeletal"], ["shape", "shape"]])),
 ("say", "z111", H, "It also protects the organs inside, like your heart and lungs.", o(pre=.6, kw=[["protects", "protects"]])),
 ("say", "z112", H, "The muscular system works with the skeletal system to move your body.", o(pre=.6, term=["muscular system"], kw=[["musc", "muscular"], ["mmove", "move"]])),
 ("say", "z113", M, "But WHY do I need muscles when I'm sitting still?", o(pre=.5)),
 ("say", "z114", H, "To hold you up, to blink, and to turn your head!", o(pre=.5, kw=[["holdup", "hold"], ["blink", "blink"], ["turn", "turn"]])),
 ("say", "z115", H, "Last, the digestive system. It breaks down food into simpler substances.", o(pre=.6, term=["digestive system"], kw=[["dig", "digestive"], ["breaks", "breaks"]])),
 # ---- THE RIDE IN A DROP OF BLOOD (camera move 2): heart -> past the lungs (oxygen on) -> past the digestive system (food on) -> a leg muscle (food and
 #      oxygen off; v2: carbon dioxide on) -> past the lungs (v2: carbon dioxide out, WHOOSH!) -> back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop into a drop of blood, everyone, and shrink!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: into the drop
 ("say", "r102", P, "Um... is it going to be bumpy?", o(pre=.4)),
 ("say", "r103", H, "First stop: the heart. It squeezes, and pumps us away!", o(pre=.5, kw=[["squeeze", "squeezes"], ["away", "away"]], **RIDE)),
 ("say", "r104", B, "Wheee! Faster than a bicycle!", o(pre=.45)),
 ("say", "r105", H, "Past the lungs. Oxygen the lungs took in hops on board.", o(pre=.5, kw=[["oxon", "hops"]], **RIDE)),
 ("say", "r106", H, "Past the digestive system. Digested food hops on too.", o(pre=.5, kw=[["foodon", "hops"]], **RIDE)),
 ("say", "r107", M, "Where are we taking all this?", o(pre=.5)),
 ("say", "r108", H, "To a leg muscle! Every part of the body needs food and oxygen.", o(pre=.5, kw=[["ding", "muscle"], ["needs", "needs"]], **RIDE)),
 # v2, 30 Nov 2026 (the teacher: "during 2:18, you did not include bringing the waste away from the body"): the drop also carries waste away
 ("say", "r108b", M, "What do we carry back?", o(pre=.5)),
 ("say", "r108c", H, "Waste, like carbon dioxide! We take it away, and the lungs breathe it out.", o(pre=.5, kw=[["waste", "waste"], ["co2on", "carbon"], ["takeaway", "away"], ["blungs", "lungs"], ["bout", "out"]], **RIDE)),
 ("say", "r109", P, "And now... back to the heart!", o(pre=.45)),
 ("say", "r110", H, "The circulatory system carries digested food and oxygen to all parts of the body, and carries waste away.", o(pre=.5, kw=[["carries", "carries"], ["allp", "all"], ["wasteaway", "waste"]], **RIDE)),
 ("say", "r111", H, "Your systems work together.", o(pre=.6, kw=[["together", "together"]])),
 ("say", "r112", H, "POP!", o(pre=.4, post=.2)),
 ("mark", "pop"), ("wait", .9),                                     # back to full size at the Help Desk
 # ---- SIDE BY SIDE: bones and muscles (an arm); resting and running (Basil's lap: two meters)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Let's look at an arm, side by side.", o(pre=.2)),
 ("say", "s102", H, "Here are the bones. They give the arm its shape.", o(pre=.6, kw=[["bones", "bones"], ["ashape", "shape"]])),
 ("say", "s103", H, "Here are the muscles. They pull, and the arm moves.", o(pre=.6, kw=[["muscles", "muscles"], ["pull", "pull"], ["moves", "moves"]])),
 ("say", "s104", P, "So bones and muscles are a team!", o(pre=.5)),
 ("say", "s105", H, "Now, a test. Basil, sitting still.", o(pre=.5, kw=[["sitting", "sitting"]])),
 ("say", "s106", B, "Easy. Watch me rest.", o(pre=.45)),
 ("say", "s107", H, "And Basil, after one lap of the void deck.", o(pre=.5, kw=[["lap", "lap"]])),
 ("say", "s108", B, "Puff... puff... done!", o(pre=.4)),
 ("say", "s109", H, "He breathes faster, and his heart beats faster.", o(pre=.5, kw=[["bfast", "faster"], ["hfast", "beats"]])),
 ("say", "s110", M, "His muscles work harder, so his other systems work harder too!", o(pre=.5, post=.3)),
 # ---- THE ANSWER: the pick and the score
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, how many systems work while you sit still? Number one: all five!", o(pre=.2, kw=[["one", "one"], ["five", "five"]])),
 ("say", "a102", H, "You breathe, your heart pumps, and your skeleton holds you up.", o(pre=.6, kw=[["abreathe", "breathe"], ["apumps", "pumps"], ["askel", "skeleton"]])),
 ("say", "a103", H, "Your muscles help you blink, and your digestive system works on your last meal.", o(pre=.6, kw=[["ablink", "blink"], ["adig", "digestive"]])),
 ("say", "a104", H, "Picked one? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a105", B, "Even resting, my skeleton holds me up!", o(pre=.5)),
 ("say", "a106", P, "And my muscles help me blink!", o(pre=.45, post=.6)),
 # ---- THE WORDS THAT EARN MARKS: v2 (30 Nov 2026), the P3 "Mark Sentence" cards (the teacher: "i also do not like the latest 'Say it with
 #      me' layout"): ONE sentence a card, read by a buddy (never Heart) who first SAYS "Say it with me!", 0.8 s, then reads it word for word;
 #      the reading buddy rotates (Pip, Momo, Basil, Pip, Basil); each card holds about 2.4 s after the reading. Sentence 2 has the v2 fix.
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "ws1", P, "Say it with me!", o(pre=.6)), ("wait", .4),
 ("say", "m103", P, "The respiratory system takes in oxygen and gives out carbon dioxide.", o(pre=.2, post=2.6)),
 ("say", "m102", M, "Say it with me!", o(pre=.6)), ("wait", .4),
 ("say", "m104", M, "The circulatory system carries digested food and oxygen to all parts of the body, and carries waste away.", o(pre=.2, post=2.6)),
 ("say", "ws3", B, "Say it with me!", o(pre=.6)), ("wait", .4),
 ("say", "m105", B, "The skeletal system supports the body, gives it its shape and protects the organs.", o(pre=.2, post=2.6)),
 ("say", "ws4", P, "Say it with me!", o(pre=.6)), ("wait", .4),
 ("say", "m106", P, "The muscular system works with the skeletal system to move the body.", o(pre=.2, post=2.6)),
 ("say", "ws5", B, "Say it with me!", o(pre=.6)), ("wait", .4),
 ("say", "m107", B, "The digestive system breaks down food into simpler substances.", o(pre=.2, post=2.6)),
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
