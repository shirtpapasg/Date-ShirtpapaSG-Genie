"""script.py: P4 EP17 "Shape of Shadows: Triangular, Circular, Sundial | Can a Cone Make a Circle? | P4 EP17", the fifteenth new-style
"TheOneApp, Explained" episode and the FIRST WITH THE COLD OPEN. Built line for line from the build-ready script v4 (vault
Plans/videos/P4-new/p4_ep17_explained_script.md, 30 Nov 2026): v4 the cold open (Basil's shadow show at the night void deck wall, his wrong
idea "a cone only makes triangle shadows"; Momo and Pip come in; Heart: "Hello, I'm Heart! Hmm... what decides the shape of a shadow? Let's
investigate!") replaces the hook, the trio beat and the welcome; Basil turns the hat in the pick; Basil's answer line before Pip's; THE
PAYOFF before "Tell someone at home!" (Basil turns the hat tip to the torch: a round moon, "So THAT's how!"). v3: the four Mark Sentence cards
spread out, all read by Momo, each opening with her own "Say it with me!". v6 (30 Nov: the teacher, "the 'say it with me' is once
again all 3 back to back. Anyway to split them?"; "fix the scarf"; "you can return back to the pet buddies not wearing any items"): NO two
cards back to back: card 1 after the ZOOM IN!, card 2 straight after s101 (the hat three ways), card 3 after s104 (MORNING | LATE
AFTERNOON), card 4 after s105 (AROUND NOON); the buddies wear no items (noitems.js); rendered at 60 fps.
The spot the mistake: Momo's notes ("Around noon, my shadow is the longest." -> "the shortest"), a different misconception from the cold open.
The ride uses the shared SHRINK / POP! transition kit (../transitions.js): ("mark", "shrinkmove") + 1.85 s, ("mark", "popmove") + 1.75 s.
NO GLITCH; no costumes; no guest. Every line is the script's.
THE SHELF AND THE READ-ALONG are the 17B spelling list (TheOneApp spell-words.js), five of no. 17's pairs verbatim (Heart's clips already in
spell.pack): SHAPE, TRIANGULAR, CIRCULAR, OPPOSITE, SUNDIAL, in the order first said (SHAPE in Heart's cold-open line h004, in the welcome
scene where the shelf shows; TRIANGULAR at the end of z104; CIRCULAR at the end of z106; OPPOSITE in s106; SUNDIAL at the end of s107).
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
KEYWORDS = ["Shape", "Triangular", "Circular", "Opposite", "Sundial"]   # = the 17B spelling list (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v3): Momo's own "Say it with me!", then the card read by Momo, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", M, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, M, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN (v4, 30 Nov: replaces the hook, the trio beat and the welcome): Basil's shadow show at the night void deck wall,
 #      the party hat side-on on its puppet stick in Pip's torch light, a triangle "mountain" on the wall; CAN A CONE MAKE A CIRCLE? and
 #      TA-DA! from the first frame; Basil says what and why (his wrong idea: a cone only makes triangle shadows); Momo and Pip come in;
 #      Heart arrives (the welcome + the call to investigate; SHAPE pops on "shape": the first time a key word is said)
 ("scene", "hook"), ("wait", .12),
 ("say", "o001", B, "My shadow show! A cone only makes triangle shadows. TA-DA, a mountain!", {"pre": .2, "post": .3, "kw": [["otada", "ta-da"], ["omount", "mountain"]]}),
 ("say", "o002", M, "What are you doing, Basil?", o(pre=.5)),
 ("say", "o003", P, "Ooh, a pointy mountain! A cone's shadow is always pointy.", o(pre=.45, kw=[["opointy", "pointy"]])),
 ("say", "o004", M, "Only triangles? How will you make a round moon?", o(pre=.45, post=.3, kw=[["omoon", "moon"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h004", H, "Hello, I'm Heart! Hmm... what decides the shape of a shadow? Let's investigate!", o(pre=.3, post=1.4, kw=[["kwshape", "shape"], ["hinv", "investigate"]])),
 # ---- the one pick: Basil turns the hat, tip to the torch: 1 a triangle, 2 a circle, 3 a tiny dot
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Basil turns the hat, so its pointy tip faces the torch.", o(pre=.5, kw=[["ptip", "tip"]])),
 ("say", "l103", H, "What shape is the shadow now? A triangle, a circle, or a tiny dot?", o(pre=.5, post=.3, kw=[["c1", "triangle"], ["c2", "circle"], ["c3", "dot"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Momo 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. A triangle. It's a cone. Obviously.", o(pre=.2)),
 ("say", "p102", M, "Two! A circle! The round edge is still in the way!", o(pre=.45)),
 ("say", "p103", P, "Three. A tiny dot. The tip is just a point.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive along the torch beam onto the hat; the part that light shines onto; side-on a triangle
 #      (TRIANGULAR pops); Momo: but WHAT if...; the round bottom (CIRCULAR pops); Basil: one hat, two shapes?; the hat turns; card 1
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive along the torch beam
 ("say", "z102", H, "The shape of a shadow depends on the part of the object that light shines onto.", o(pre=.4, post=.3, kw=[["zdep", "depends"], ["zpart", "part"], ["zonto", "onto"]])),
 ("say", "z103", H, "Light shines onto the side of the hat. From here, it looks like a triangle.", o(pre=.6, kw=[["zside", "side"], ["ztri", "triangle"]])),
 ("say", "z104", H, "So its shadow is triangular.", o(pre=.5, post=2.6, term=["triangular"], kw=[["kwtri", "triangular"]])),
 ("say", "z105", M, "But WHAT if the light shines onto the round bottom?", o(pre=.5, kw=[["zbot", "bottom"]])),
 ("say", "z106", H, "The round bottom is a circle. So the shadow is circular.", o(pre=.5, post=2.6, term=["circular"], kw=[["zcirc", "circle"], ["kwcir", "circular"]])),
 ("say", "z107", B, "One hat, two shapes?", o(pre=.5)),
 ("say", "z108", H, "Yes! Turn an object, and its shadow can change shape.", o(pre=.5, post=.4, kw=[["zturn", "turn"], ["zchange", "change"]])),
 # ---- MARK SENTENCE CARD 1 of 4 (v3: after the ZOOM IN!); Momo reads it
 *card(1, "m101", "The shape of a shadow depends on the part of the object that light shines onto."),
 # ---- THE RIDE TO THE TIP OF THE HAT (camera move 2): shrink onto the rays at the bulb; the hat tip-on ahead; Basil's and Pip's rays hit
 #      the sloping sides (BONK!); rays all round the tip are blocked; Momo's ray just misses the round edge (DING!); the shadow is a circle
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the light to the pointy tip!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit (../transitions.js, ../TRANSITIONS.md)
 ("say", "r102", P, "Um... the tip is so small. We'll fly right past it!", o(pre=.4, kw=[["rsmall", "small"]])),
 ("say", "r103", B, "We hit the side of the hat! BONK!", o(pre=.45, post=.3, kw=[["bonk", "bonk"]])),
 ("say", "r104", H, "Rays all round the tip hit the sloping sides, and are blocked.", o(pre=.5, kw=[["rround", "round"], ["rblocked", "blocked"]], **RIDE)),
 ("say", "r105", M, "Mine just missed the round edge! I made it to the wall!", o(pre=.45, kw=[["redge", "edge"], ["rwall", "wall"]])),
 ("say", "r106", H, "Only rays past the round edge reach the wall. The shadow is a circle.", o(pre=.5, kw=[["rpast", "past"], ["rcircle", "circle"]], **RIDE)),
 ("say", "r107", P, "A circle! Not a dot! POP!", o(pre=.45, post=.2, kw=[["pop", "pop"]])),   # said small at the wall; his "POP!" cues the kit's POP! back
 ("mark", "popmove"), ("wait", 1.75 + .9),                          # the POP! BACK (the kit; not a camera move), then the trio at full size at the wall
 # ---- SIDE BY SIDE: one hat, three ways; a ball; outdoors: the Sun low (long shadows), high around noon (the shortest); the opposite side
 #      from the Sun (OPPOSITE pops); a sundial (SUNDIAL pops); then cards 2, 3 and 4
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. The same hat, turned three ways.", o(pre=.2, kw=[["sthree", "three"]])),
 # ---- MARK SENTENCE CARD 2 of 4 (v6: alone, straight after the three ways that show it: side on TRIANGULAR, tip / bottom CIRCULAR)
 *card(2, "m102", "A cone can form a triangular shadow or a circular shadow."),
 ("say", "s102", M, "And a ball makes a round shadow, whichever way you turn it!", o(pre=.5, kw=[["sball", "ball"], ["sturn", "turn"]])),
 ("say", "s103", H, "Outdoors, the Sun is the source of light, and shadows change during the day.", o(pre=.5, kw=[["ssun", "sun"], ["sday", "day"]])),
 ("say", "s104", H, "In the morning and late afternoon, the Sun is low. Our shadows are long.", o(pre=.5, kw=[["smorn", "morning"], ["slate", "afternoon"], ["slow", "low"], ["slong", "long"]])),
 # ---- CARD 3 of 4 (v6: alone, straight after MORNING | LATE AFTERNOON)
 *card(3, "m103", "Our shadows are longest in the morning and late afternoon, when the Sun is low."),
 ("say", "s105", P, "And around noon, the Sun is high in the sky. Our shadows are shortest!", o(pre=.45, kw=[["snoon", "noon"], ["shigh", "high"], ["sshort", "shortest"]])),
 # ---- CARD 4 of 4 (v6: alone, straight after AROUND NOON; Pip's noon line sits between cards 3 and 4)
 *card(4, "m104", "Our shadows are shortest around noon, when the Sun is high in the sky."),
 ("say", "s106", H, "Your shadow always falls on the opposite side from the Sun.", o(pre=.5, post=2.6, term=["opposite"], kw=[["kwopp", "opposite"]])),
 ("say", "s107", B, "So a shadow can tell the time. A sundial!", o(pre=.45, post=3.7, kw=[["stime", "time"], ["kwsund", "sundial"]])),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, one mistake ("Around noon, my shadow is the longest."); cross your arms (the ring);
 #      "the longest." struck through in red, "the shortest." written under it in green (Basil says why); Momo shy; Pip reads the mark
 #      sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: a cone can make a triangular or a circular shadow.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: around noon, my shadow is the longest.", o(pre=.6, kw=[["l2", "two"], ["nlong", "longest"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", B, "The Sun is high around noon, so shadows are short!", o(pre=.2, kw=[["strike", "high"], ["fixw", "short"]])),
 ("say", "n105", M, "Oops. Shortest, not longest!", o(pre=.5)),
 ("say", "n106", P, "Our shadows are shortest around noon, when the Sun is high in the sky.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Momo +1); v4: Basil (a105) before Pip (a104)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what shape is the shadow? Number two: a circle!", o(pre=.2, kw=[["two", "two"]])),
 ("say", "a102", H, "The tip faces the light, but the round bottom still blocks it.", o(pre=.6, kw=[["atip", "tip"], ["ablocks", "blocks"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a105", B, "A cone made a circle. I'll allow it.", o(pre=.5, kw=[["allow", "allow"]])),     # v4: Basil before Pip (Basil speaks the payoff next)
 ("say", "a104", P, "Not a dot. The sides block the light too!", o(pre=.5, post=.8)),
 # ---- THE PAYOFF (v4): back at the night wall: Basil turns the hat on its stick, tip to the torch; the round shadow grows on the wall
 #      (its true projection all the way), TA-DA! (the fanfare) in the gap; then his line
 ("scene", "payoff"), ("wait", .3), ("mark", "yturn"), ("wait", 1.5), ("mark", "ytada"),
 ("say", "y101", B, "So THAT's how! Tip to the torch, and its shadow is round. A moon!", o(pre=.6, post=.9, kw=[["ytip", "tip"], ["yround", "round"], ["ymoon", "moon"]])),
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
