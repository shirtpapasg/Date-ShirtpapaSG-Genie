"""script.py: P4 EP16 "Size of Shadows: Distance, Source of Light, Screen | How Do You Make a Shadow Bigger? | P4 Science", the fourteenth
new-style "TheOneApp, Explained" episode (script about 4:28 before the key-word pops and the card holds). Built line for line from the
build-ready script v3 (vault Plans/videos/P4-new/p4_ep16_explained_script.md, 30 Nov 2026: the spot-the-mistake beat with Pip's notes;
v3: the four Mark Sentence cards SPREAD through the episode: cards 1 and 2 at the end of the ZOOM IN!, just before Momo's "But WHY", card 3
after the side by side, card 4 after the answer; all four read by Basil (the script's reader); each card opens with his own "Say it with
me!" (the brief: one per card)).
Modelled on P4 EP15 Explained (../p4ep15ex): the same hook, pick, ZOOM IN!, ride, side by side, spot the mistake, answer, Mark Sentence
cards and close, the key-word shelf. NO GLITCH; no costumes; no guest. Every line is the script's.
THE SHELF AND THE READ-ALONG are the 16B spelling list (TheOneApp spell-words.js), five of no. 16's pairs verbatim (Heart's clips already in
spell.pack: the kit's --dry-run, 10 of 10 lines): SIZE, SCREEN, DISTANCE, LIGHT RAYS, INCREASES, in the order first said (SIZE in the
welcome's "the size of a shadow": the shelf is hidden in the hook; SCREEN at the end of z102; DISTANCE in z105 (z104's "distances" is
another form); LIGHT RAYS at the start of z108; INCREASES at the end of s102).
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
 ("wait", 4.0)]
KEYWORDS = ["Size", "Screen", "Distance", "Light rays", "Increases"]   # = the 16B spelling list (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v3): Basil's own "Say it with me!", then the card read by Basil, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", B, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, B, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE HOOK: the void deck wall at night, Basil's paw-shadow dragon tiny in the torch light; HOW DO YOU MAKE A SHADOW BIGGER?
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "A tiny shadow dragon.", {"pre": .1, "post": .3, "kw": [["tiny", "tiny"]]}),
 ("say", "h002", H, "How do you make a shadow bigger?", o(pre=.5, post=.2, kw=[["bigger0", "bigger"]])),
 # ---- the quick trio beat (no GLITCH): Basil wants a GIANT dragon; Momo: a baby dragon (TEE-HEE!)
 ("say", "p001", B, "I need a GIANT dragon. A fearsome one.", o(pre=.4, kw=[["giant0", "giant"]])),
 ("say", "p002", M, "It's more of a... baby dragon.", o(pre=.5, post=.5, kw=[["baby", "baby"]])),
 # ---- WELCOME (SIZE pops on "size")
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's find out what changes the size of a shadow.", o(pre=.5, post=2.6, kw=[["kwsize", "size"]])),
 # ---- the one pick: 1 torch further away, 2 paws closer to the wall, 3 torch closer to his paws
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Basil wants a giant shadow on the wall. What should he do?", o(pre=.5, kw=[["what", "what"]])),
 ("say", "l103", H, "One: torch further away. Two: paws closer to the wall.", o(pre=.5, kw=[["c1", "one"], ["c2", "two"]])),
 ("say", "l104", H, "Three: torch closer to his paws.", o(pre=.4, post=.4, kw=[["c3", "three"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Momo 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. Torch further away. The light spreads out more.", o(pre=.2)),
 ("say", "p102", M, "Two! Closer to the wall means bigger on the wall!", o(pre=.45)),
 ("say", "p103", P, "Three. Torch closer. Then the paws block more light.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive along the torch beam onto the paws: SOURCE OF LIGHT · OBJECT · SCREEN (SCREEN pops); the screen is
 #      the surface where the shadow forms; TWO DISTANCES (two red bars with end ticks): object to source of light (DISTANCE pops), object to
 #      screen; then cards 1 and 2 (v3); Momo: but WHY?; LIGHT RAYS spread out in straight lines (LIGHT RAYS pops)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive along the torch beam
 ("say", "z102", H, "To make a shadow, we need a source of light, an object, and a screen.", o(pre=.4, post=2.6, term=["screen"], kw=[["zsrc", "source"], ["zobj", "object"], ["kwscr", "screen"]])),
 ("say", "z103", H, "The screen is the surface where the shadow forms.", o(pre=.6, kw=[["surface", "surface"], ["zforms", "forms"]])),
 ("say", "z104", H, "The size of a shadow depends on two distances.", o(pre=.6, kw=[["ztwo", "two"]])),
 ("say", "z105", H, "One: the distance between the object and the source of light.", o(pre=.6, term=["distance"], kw=[["kwdist", "distance"], ["zsrc2", "source"]])),
 ("say", "z106", H, "Two: the distance between the object and the screen.", o(pre=.6, post=.4, kw=[["zdist2", "distance"], ["zscr2", "screen"]])),
 # ---- MARK SENTENCE CARDS 1 and 2 of 4 (v3: at the end of the ZOOM IN!); Basil reads them
 *card(1, "m101", "The size of a shadow depends on the distance between the object and the source of light."),
 *card(2, "m102", "It also depends on the distance between the object and the screen."),
 ("say", "z107", M, "But WHY does a distance change the size?", o(pre=.5)),
 ("say", "z108", H, "Light rays spread out from the torch in straight lines. Let's ride them!", o(pre=.5, post=.3, kw=[["kwrays", "light"], ["zstr", "straight"], ["ride", "ride"]])),
 # ---- THE RIDE ON THE LIGHT RAYS (camera move 2): shrink onto the rays at the bulb; Pip on the top-edge ray, Momo on the bottom-edge ray,
 #      Basil on a middle ray that hits the paws (BONK!); the edge rays spread apart to the wall (ZOOM!); Pip and Momo land at the shadow's
 #      edges (DING!); the torch slides closer (WHOOSH!), the edge rays spread wider, a bigger shadow; A GIANT dragon! POP!
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and hop onto the light rays!", o(pre=.2, post=.4, kw=[["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: onto the rays at the bulb
 ("say", "r102", P, "Um... I'll take the ray past the top of the paws.", o(pre=.4, kw=[["rtop", "top"]])),
 ("say", "r103", B, "Mine hit the paws! BONK!", o(pre=.45, post=.3, kw=[["bonk", "bonk"]])),
 ("say", "r104", H, "Pip and Momo's rays just miss the paws, and spread apart to the wall.", o(pre=.5, kw=[["rmiss", "miss"], ["rspread", "spread"]], **RIDE)),
 ("say", "r105", M, "We landed far apart! The dark patch between us is the shadow!", o(pre=.45, kw=[["rpatch", "patch"], ["rshadow", "shadow"]])),
 ("say", "r106", H, "The torch moves closer. Hold on!", o(pre=.5, kw=[["rcloser", "closer"], ["hold", "hold"]], **RIDE)),
 ("say", "r107", P, "The rays spread out wider. A bigger shadow!", o(pre=.45, kw=[["rwider", "wider"], ["rbig", "bigger"]])),
 ("say", "r108", B, "A GIANT dragon! POP!", o(pre=.45, post=.5, kw=[["pop", "pop"]])),
 # ---- SIDE BY SIDE: TORCH FAR: SMALL SHADOW vs TORCH NEAR: BIG SHADOW; INCREASES; Pip: far, decreases; SCREEN NEAR vs SCREEN FAR; Momo;
 #      Basil: move my paws?; the paws slide towards the torch: closer to the torch is further from the screen, a bigger shadow
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Torch far, then torch near.", o(pre=.2, kw=[["sfar", "far"], ["snear", "near"]])),
 ("say", "s102", H, "When the source of light is closer to the object, the size of the shadow increases.", o(pre=.6, post=2.8, term=["increases"], kw=[["scloser", "closer"], ["kwinc", "increases"]])),
 ("say", "s103", P, "Um... and with the torch far away, it decreases.", o(pre=.5)),
 ("say", "s104", H, "Now keep the torch still, and move the screen.", o(pre=.5, kw=[["still", "still"], ["sscr", "screen"]])),
 ("say", "s105", M, "The screen moved further away, and the shadow got bigger!", o(pre=.45, kw=[["sfur", "further"], ["sbig", "bigger"]])),
 ("say", "s106", B, "And if I move my paws instead?", o(pre=.45)),
 ("say", "s107", H, "Closer to the torch is further from the screen. A bigger shadow!", o(pre=.5, post=.4, kw=[["pcloser", "closer"], ["pfur", "further"], ["pbig", "bigger"]])),
 # ---- MARK SENTENCE CARD 3 of 4 (v3: after the side by side); Basil reads it
 *card(3, "m103", "When the screen is placed further away from the object, the size of the shadow increases."),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, one mistake ("To make the shadow bigger, move the screen closer to the object."); cross your
 #      arms (the ring); "closer to the object." struck through in red, "further away from the object." written under it in green (Momo says
 #      why); Pip shy; Basil reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: the size of a shadow depends on two distances.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: to make the shadow bigger, move the screen closer to the object.", o(pre=.6, kw=[["l2", "two"], ["ncl", "closer"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", M, "Screen closer, smaller shadow. Move it further away!", o(pre=.2, kw=[["strike", "closer"], ["fixw", "further"]])),
 ("say", "n105", P, "Oops. Further away, not closer!", o(pre=.5)),
 ("say", "n106", B, "When the screen is placed further away from the object, the size of the shadow increases.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Pip +1)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, how does Basil get a giant shadow? Number three: torch closer!", o(pre=.2, kw=[["three", "three"]])),
 ("say", "a102", H, "The closer the source of light, the bigger the shadow.", o(pre=.6, kw=[["acl", "closer"], ["abig", "bigger"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Paws near the wall make it smaller, not bigger!", o(pre=.5)),
 ("say", "a105", B, "And now my dragon is GIANT. ROAR!", o(pre=.5, post=1.0, kw=[["roar", "roar"]])),
 # ---- MARK SENTENCE CARD 4 of 4 (v3: after the answer); Basil reads it
 *card(4, "m104", "When the source of light is placed closer to the object, the size of the shadow increases."),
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
