"""script.py: P4 EP3, the FIRST new-style "TheOneApp, Explained" episode, "Parts of a Leaf: Blade, Stalk, Veins, Edge" (about 5:00; the
teacher approved the one-page outline, all six choices "yes", 29 Nov 2026: vault Plans/videos/P4-new/p4_ep03_explained_outline.md).
THE FULL EPISODE (the teacher OK'd the hook test, 29 Nov: "everything is more natural and better"): the 5-s hook (the backlit leaf, "WHOSE LEAF?", Heart's question in the first second),
the one GLITCH tape gag, Heart's welcome. Staged shots (../kit/stage.js). The rest of the episode comes from ../p4ep03lab/ (THE LAB) and
the outline's close after the teacher's OK of this clip.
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

SEQ1 = [
 # ---- 0:00 THE HOOK: the question with a striking picture (a voice in the first second)
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "This leaf fell on our desk.", {"pre": .1, "post": .1}),
 ("say", "h002", H, "Which plant did it come from?", o(pre=.75, post=.2, kw=[["which", "which"]])),
 # ---- 0:05 THE ONE GLITCH GAG: he scans colour and size, tapes it onto the mango tree, and takes it off again
 ("mark", "skr"), ("wait", 1.0),                                       # SKRRRITCH! GLITCH rolls in (cut on the action)
 ("say", "g001", G, "Green. Big. Mango tree.", o(pre=.2, gap=.25)),
 ("mark", "tape"), ("wait", 1.1),                                      # INSERT: the leaf slapped onto the mango trunk (SKRITCH!)
 ("say", "g002", P, "Um... you can't just tape it on!", o(pre=.2)),
 ("say", "g003", B, "And it's not even a mango leaf.", o(pre=.45)),
 ("say", "g004", G, "...Removing tape.", o(pre=.5, post=.2)),
 ("mark", "peel"), ("wait", 1.0),                                      # SKRITCH! he peels it off and rolls away
 # ---- 0:18 WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's read this leaf like a scientist.", o(pre=.5, post=.5)),
 # ---- the one pick: what can tell two leaves apart?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "What can tell two leaves apart: their colour, their size, or their parts?", o(pre=.5, kw=[["c1", "colour"], ["c2", "size"], ["c3", "parts"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.5, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! Colour!", o(pre=.2)),
 ("say", "p102", P, "Two. Size. Careful scientists measure.", o(pre=.45)),
 ("say", "p103", B, "Three. Parts. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (Dr Binocs): one part at a time, a red trace on every line-shaped part, a label and one plain line
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the leaf
 ("say", "z102", H, "This flat, wide part is the leaf blade. It's usually the biggest part.", o(pre=.35, term=["leaf blade"], kw=[["blade", "blade"]])),
 ("wait", .5),
 ("say", "z103", M, "So the blade is most of the leaf!", o(pre=.45)),
 ("say", "z104", H, "This short stalk is the leaf stalk. It attaches the leaf to the stem.", o(pre=.5, term=["leaf stalk"], kw=[["stalk", "leaf"], ["stem", "stem"]])),
 ("say", "z105", P, "Um... isn't that called the leaf stem?", o(pre=.5)),
 ("say", "z106", H, "Good question! The stem belongs to the plant. The leaf stalk belongs to the leaf.", o(pre=.5, kw=[["plant", "plant"], ["leafst", "leaf"]])),
 ("say", "z107", H, "Down the middle runs the main vein. It starts at the leaf stalk.", o(pre=.6, term=["main vein"], kw=[["main", "main"], ["starts", "starts"]])),
 ("say", "z108", H, "The main vein branches into smaller veins, all over the leaf blade.", o(pre=.5, term=["smaller veins"], kw=[["smaller", "smaller"]])),
 ("say", "z109", B, "Like the branches of a tree!", o(pre=.45)),
 ("say", "z110", H, "And all the way round the leaf blade is its edge.", o(pre=.5, kw=[["round", "round"], ["edge", "edge"]])),
 ("say", "z111", M, "But WHERE do all those little veins go?", o(pre=.6, post=.3)),
 # ---- THE RIDE (The Magic School Bus): shrink into a drop of water; stalk -> main vein -> smaller veins -> split and join: net veins
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Let's find out. Hop into a drop of water, everyone, and shrink!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: into the drop
 ("say", "r102", P, "Um... are we sure we can un-shrink?", o(pre=.4)),
 ("say", "r103", H, "First stop: the leaf stalk, a narrow green tunnel into the leaf.", o(pre=.5, **RIDE)),
 ("say", "r104", H, "Now the main vein: the widest path, right down the middle.", o(pre=.6, **RIDE)),
 ("say", "r105", B, "Wheee! It's like a water slide!", o(pre=.45)),
 ("say", "r106", H, "Paths branch off on both sides. Smaller veins, then smaller still.", o(pre=.5, **RIDE)),
 ("say", "r107", M, "We're splitting up! Pip, go left!", o(pre=.5, post=.2)),
 ("mark", "join"), ("wait", 1.1),                                   # the two paths join; the drops merge (BLOOP!)
 ("say", "r108", P, "And... we're back together!", o(pre=.2)),
 ("say", "r109", H, "The veins split and join, all over the leaf, like a net.", o(pre=.6, **RIDE)),
 ("mark", "pop"), ("wait", 1.1),                                    # POP! back to full size
 ("say", "r110", H, "Veins that split and join like a net are called net veins.", o(pre=.2, post=.6, term=["net veins"], kw=[["netv", "net", 1]])),
 # ---- side by side: parallel vs net veins; straight vs jagged edges (zoom + red trace + label)
 ("scene", "compare"), ("wait", .25),
 ("say", "v101", H, "Not every leaf has net veins. Here's a pandan leaf, side by side.", o(pre=.2)),
 ("say", "v102", M, "Its veins run straight, like lanes on a running track!", o(pre=.5)),
 ("say", "v103", H, "Veins that run side by side are called parallel veins.", o(pre=.5, post=.6, term=["parallel veins"], kw=[["parv", "parallel"]])),
 ("say", "e101", B, "A mango leaf has net veins too. So how do we tell them apart?", o(pre=.5)),
 ("say", "e102", H, "Zoom in on the edges. The mango leaf has a straight edge, smooth all the way round.", o(pre=.5, term=["straight edge"], kw=[["straight", "straight"]])),
 ("say", "e103", H, "Our mystery leaf has a jagged edge, with tiny teeth like a saw.", o(pre=.5, post=.3, term=["jagged edge"], kw=[["jagged", "jagged"]])),
 ("mark", "both"), ("wait", 1.3),                                   # both side by side, both traced
 ("say", "e104", P, "So we check one part at a time, side by side!", o(pre=.3)),
 # ---- the answer, part 1: back to the mystery leaf (it pays off the hook)
 ("scene", "match"), ("wait", .25),
 ("say", "x101", H, "Back to our mystery leaf. Here's a leaf from the hibiscus hedge, side by side.", o(pre=.2, kw=[["hib", "hibiscus"]])),
 ("say", "x102", B, "Net veins. Jagged edge. Oval, with a pointed tip.", o(pre=.5, kw=[["t1", "net"], ["t2", "jagged"], ["t3", "oval"]])),
 ("say", "x103", M, "Every part matches! The hibiscus dropped it!", o(pre=.45)),
 # ---- the answer, part 2: the pick and the score (the score bar lives only in THE LAB)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what can tell two leaves apart? Number three: their parts!", o(pre=.2, kw=[["three", "three"]])),
 ("say", "a102", H, "Most leaves are green, and one plant has leaves of many sizes.", o(pre=.5, kw=[["sizes", "sizes"]])),
 ("say", "a103", H, "So colour and size are weak clues.", o(pre=.4)),
 ("say", "a104", H, "Picked three? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", M, "Next time, I'm reading the parts!", o(pre=.5)),
 ("say", "a106", B, "Detective Basil reads every part.", o(pre=.45, post=.6)),
 # ---- THE WORDS THAT EARN MARKS (Pip reads, one sentence per line)
 ("scene", "words"), ("wait", .25),
 ("say", "m101", H, "Now, here are the words that earn marks.", o(pre=.2)),
 ("say", "m102", P, "Say it with me!", o(pre=.45)), ("wait", .8),
 ("say", "m103", P, "The main parts of a leaf are the leaf blade, the leaf stalk, the main vein and the smaller veins.", o(pre=.2)),
 ("say", "m104", P, "The leaf stalk attaches the leaf to the stem.", o(pre=.6)),
 ("say", "m105", P, "The veins can be arranged in a parallel pattern or a net pattern.", o(pre=.6, post=1.2)),
 # ---- THE CLOSE (the P3 ritual)
 ("scene", "home"), ("wait", .2),
 ("say", "c901", H, "Tell someone at home!", o(pre=.2, post=.5)),
 *kwrecap(["Leaf blade", "Leaf stalk", "Net veins", "Parallel veins"]),
 *NYK,
]
for _i, _it in enumerate(SEQ1):
    if _it[0] == "say" and _it[2] in (P, B, M, G) and "gap" not in _it[4] and len(re.findall(r"[.!?:](?:\s|$)", _it[3].replace("...", "…"))) >= 2:
        _it[4]["gap"] = .38
SEQS = {1: SEQ1, 2: []}

if __name__ == "__main__":
    s = SEQ1; n = sum(len(it[3].split()) for it in s if it[0] == "say")
    print(f"{n} words; lines", {w: sum(1 for it in s if it[0] == "say" and it[2] == w) for w in (H, P, B, M, G)})
