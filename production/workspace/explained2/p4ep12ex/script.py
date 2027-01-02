"""script.py: P4 EP12 "Hypothesis and Fair Test: Does Squashing Plasticine Change Its Mass? | P4 Science", the tenth new-style
"TheOneApp, Explained" episode (script about 4:11 before the key-word pops and the card holds). Built line for line from the build-ready
script v3 (vault Plans/videos/P4-new/p4_ep12_explained_script.md, 30 Nov 2026: + the spot-the-mistake beat, Basil's notes; v3: the four
Mark Sentence cards SPREAD through the episode, each straight after the beat that showed its idea, each with its reader's own "Say it with
me!"; the old block near the end is gone: all four read by Pip (the script's reader): card 1 (hypothesis) after Basil's hypothesis, card 2 (fair test)
after the KEPT THE SAME step, card 3 (measure the result) at the end of ZOOM IN!, card 4 (shape and mass) after the answer (the later of
the two beats that show it: the House Rules)).
Modelled on P4 EP11 Explained (../p4ep11ex): the same hook, pick, ZOOM IN!, ride, side by side, spot the mistake, answer, Mark Sentence
cards and close, the key-word shelf. NO GLITCH; no costumes; no guest.
THE SHELF AND THE READ-ALONG are the 12B spelling list (TheOneApp spell-words.js), the script's six comb words, each said in the episode:
MASS, HYPOTHESIS, FAIR TEST, VARIABLE, EVIDENCE (no. 12's word + sentence pairs, Heart's clips already in the app) and RESULT (its clips
made with the Heart clip kit's add_spell_clips.py in the same TheOneApp PR). The script's read-along named four; the shelf, the read-along
and the comb are one list of six (the brief, 30 Nov), so the read-along reads all six. Every other line is the script's.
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
KEYWORDS = ["Mass", "Hypothesis", "Fair test", "Variable", "Result", "Evidence"]   # = the 12B spelling list (TheOneApp spell-words.js), in the order they pop: the shelf and the read-along

SEQ1 = [
 # ---- 0:00 THE HOOK: a ball of plasticine on an electronic balance (50 g) beside the same plasticine squashed flat on a second balance
 #      (its display a big ?), DOES SQUASHING CHANGE ITS MASS?
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "A ball of plasticine. Squash it flat.", {"pre": .1, "post": .1, "kw": [["ball", "ball"], ["squash", "squash"]]}),
 ("say", "h002", H, "Does its mass change?", o(pre=.6, post=.2, kw=[["hmass", "mass"]])),
 # ---- the quick trio beat (no GLITCH): Momo presses the ball flat with both paws (SPLAT!)
 ("wait", .35), ("mark", "splat"), ("wait", 1.0),
 ("say", "p001", M, "Oops. Was I meant to do that?", o(pre=.3, post=.3)),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's think like scientists, and test it.", o(pre=.5, post=.5)),
 # ---- the one pick: the ball 50 g; squash it flat: its mass will be the same, more or less?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2)),
 ("say", "l102", H, "The ball has a mass of fifty grams. Squash it flat.", o(pre=.5, post=1.5, term=["mass"], kw=[["kwmass", "mass"], ["g50", "fifty"], ["lsquash", "squash"]])),
 ("say", "l102b", H, "Will its mass be the same, more, or less?", o(pre=.5, kw=[["c1", "same"], ["c2", "more"], ["c3", "less"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Momo 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. The same. No plasticine was added or taken away. Obviously.", o(pre=.2)),
 ("say", "p102", M, "Two! More! It looks bigger now!", o(pre=.45)),
 ("say", "p103", P, "Three. Less. It's so much thinner.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the plan board; HYPOTHESIS, FAIR TEST, VARIABLE (CHANGED: the shape), KEPT THE SAME,
 #      MEASURED: the RESULT (the mass); one arrow from CHANGED to MEASURED
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the plan board
 ("say", "z102", H, "Scientists don't just guess. They plan a test.", o(pre=.4, kw=[["guess", "guess"], ["plan", "plan"]])),
 ("say", "z103", H, "Step one: a hypothesis. What you think will happen, based on what you already know.", o(pre=.6, post=1.4, term=["hypothesis"], kw=[["kwhyp", "hypothesis"], ["think", "think"], ["know", "know"]])),
 ("say", "z104", B, "My hypothesis: the mass stays the same, because nothing was added or taken away.", o(pre=.5)),
 # ---- MARK SENTENCE CARD 1 of 4 (v3, 30 Nov: the cards spread out): straight after the beat that showed its idea; Pip reads it
 ("mark", "card1"), ("wait", .2),
 ("say", "m1s", P, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m103", P, "A hypothesis is what you think will happen, based on what you already know.", o(pre=.2, post=3.0)),
 ("say", "z105", H, "Step two: a fair test. We change only one variable.", o(pre=.6, post=2.8, term=["fair test", "variable"], kw=[["kwfair", "fair"], ["kwvar", "variable"]])),
 ("say", "z106", H, "A variable is a thing that can change. We change the shape.", o(pre=.6, kw=[["thing", "thing"], ["shape", "shape"]])),
 ("say", "z107", H, "We keep the rest the same: the same plasticine, and the same balance.", o(pre=.6, kw=[["keep", "keep"], ["kplas", "plasticine"], ["kbal", "balance"]])),
 # ---- MARK SENTENCE CARD 2 of 4 (v3, 30 Nov: the cards spread out): straight after the beat that showed its idea; Pip reads it
 ("mark", "card2"), ("wait", .2),
 ("say", "m2s", P, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m104", P, "In a fair test, we change only one variable and keep the others the same.", o(pre=.2, post=3.0)),
 ("say", "z108", H, "Step three: we measure the result. Here, the mass.", o(pre=.6, post=1.4, term=["result"], kw=[["kwres", "result"], ["zmass", "mass"]])),
 ("say", "z109", M, "But WHY change only one thing?", o(pre=.5)),
 ("say", "z110", H, "Then we know that one thing caused the result.", o(pre=.5, post=.4, kw=[["caused", "caused"]])),
 # ---- MARK SENTENCE CARD 3 of 4 (v3, 30 Nov: the cards spread out): straight after the beat that showed its idea; Pip reads it
 ("mark", "card3"), ("wait", .2),
 ("say", "m3s", P, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m105", P, "Then we measure the result.", o(pre=.2, post=3.0)),
 # ---- THE RIDE ON THE PLASTICINE (camera move 2): shrink onto the ball; a rolling pin flattens it (SQUASH!); the trio slide as it spreads
 #      (WHEEE!); nothing falls off, nothing is added; onto the balance pan (BEEP!): 50 g (POP! back to size)
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop onto the plasticine ball, everyone, and shrink!", o(pre=.2, post=.1, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: onto the ball
 ("say", "r102", P, "Um... is that a rolling pin?", o(pre=.4)),
 ("say", "r103", H, "Here it comes. Hold on!", o(pre=.5, post=.7, kw=[["comes", "comes"], ["hold", "hold"]], **RIDE)),
 ("say", "r104", M, "We're sliding! It's spreading out!", o(pre=.45, kw=[["sliding", "sliding"]])),
 ("say", "r105", H, "The shape changes. But look: nothing falls off, and nothing is added.", o(pre=.5, kw=[["falls", "falls"], ["added", "added"]], **RIDE)),
 ("say", "r106", B, "Every bit is still here!", o(pre=.45)),
 ("say", "r107", H, "Now onto the balance pan.", o(pre=.5, post=.5, kw=[["pan", "pan"]], **RIDE)),
 ("say", "r108", P, "Fifty grams! Just like before! POP!", o(pre=.5, post=.5, kw=[["r50", "fifty"], ["pop", "pop"]])),
 # ---- SIDE BY SIDE: BALL 50 g vs PANCAKE 50 g (same mass, different shape); Momo's test: squashed AND a piece pinched off, 45 g (two things
 #      changed: an unfair test); a plasticine cube and a wooden cube of the same size, about 45 g and about 15 g (BOING!)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Side by side: the ball, and the pancake.", o(pre=.2, kw=[["sball", "ball"], ["span", "pancake"]])),
 ("say", "s102", H, "The same mass, a different shape.", o(pre=.5, kw=[["smass", "mass"], ["sshape", "different"]])),
 ("say", "s103", M, "I tested it too! I got forty-five grams!", o(pre=.5, kw=[["s45", "forty-five"]])),
 ("say", "s104", P, "Um... you also pinched a piece off.", o(pre=.5, kw=[["piece", "piece"]])),
 ("say", "s105", H, "Two things changed. That's not a fair test.", o(pre=.5, kw=[["two", "two"], ["notfair", "fair"]])),
 ("say", "s106", H, "One more test: two cubes, the same size. Plasticine, and wood.", o(pre=.5, kw=[["cubes", "cubes"], ["size", "size"], ["wood", "wood"]])),
 ("say", "s107", B, "Same size, so same mass. Obviously.", o(pre=.5)),
 ("say", "s108", H, "About forty-five grams, and about fifteen. What it's made of matters!", o(pre=.5, kw=[["c45", "forty-five"], ["c15", "fifteen"], ["made", "made"]])),
 ("say", "s109", B, "...Hypothesis changed.", o(pre=.5, post=.4)),
 # ---- SPOT THE MISTAKE (v2, 30 Nov): Basil's MY NOTES easel, one mistake ("a hypothesis is a wild guess"); cross your arms (the 5 s ring);
 #      "a wild guess" struck through in red, the green rewrite under it; Momo reads the mark sentence; YOU +1 (the buddies score nothing
 #      on a buddy's mistake)
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes! One: a hypothesis is a wild guess.", o(pre=.2, kw=[["l1", "one"], ["wild", "wild"]])),
 ("say", "n102", B, "Two: in a fair test, change only one variable.", o(pre=.5, kw=[["l2", "two"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Not a wild guess! You use what you already know.", o(pre=.2, kw=[["strike", "wild"], ["fixw", "use"]])),
 ("say", "n105", B, "Oops. I did use what I knew!", o(pre=.5)),
 ("say", "n106", M, "A hypothesis is what you think will happen, based on what you already know.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Basil +1)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, squash the plasticine flat. Number one: its mass stays the same!", o(pre=.2, kw=[["one", "one"], ["same", "same"]])),
 ("say", "a102", H, "Nothing was added and nothing was taken away. Only the shape changed.", o(pre=.6, kw=[["aadd", "added"], ["ashape", "shape"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "My hypothesis was wrong. So I change it!", o(pre=.5)),
 ("say", "a105", H, "That's what scientists do. The evidence decides.", o(pre=.5, post=2.8, term=["evidence"], kw=[["kwev", "evidence"]])),
 # ---- MARK SENTENCE CARD 4 of 4 (v3, 30 Nov: the cards spread out): straight after the beat that showed its idea; Pip reads it
 ("mark", "card4"), ("wait", .2),
 ("say", "m4s", P, "Say it with me!", o(pre=.5)), ("wait", .6),
 ("say", "m106", P, "Changing the shape of the plasticine does not change its mass.", o(pre=.2, post=3.0)),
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
