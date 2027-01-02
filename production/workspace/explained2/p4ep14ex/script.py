"""script.py: P4 EP14 "How Do We See? Light Enters Our Eyes Directly or by Reflection | P4 Science", the twelfth new-style "TheOneApp,
Explained" episode (script about 4:20 before the key-word pops and the card holds). Built line for line from the build-ready script v3
(vault Plans/videos/P4-new/p4_ep14_explained_script.md, 30 Nov 2026: + the spot-the-mistake beat, Momo's notes; v3: the four Mark Sentence
cards SPREAD through the episode: card 1 after the ride, cards 2 and 3 after the side by side, card 4 after the answer; all four read by
Momo (the script's reader); each card opens with her own "Say it with me!" (the brief: one per card)).
Modelled on P4 EP13 Explained (../p4ep13ex): the same hook, pick, ZOOM IN!, ride, side by side, spot the mistake, answer, Mark Sentence
cards and close, the key-word shelf. NO GLITCH; no costumes; no guest.
Two of the script's lines are split in two at a sentence end (the same words), so each key word gets its own pop and shot: "The lamp is a
source of light. / Its light enters our eyes directly." Every other line is the script's.
THE SHELF AND THE READ-ALONG are the 14B spelling list (TheOneApp spell-words.js), the script's six comb words, each said in the episode,
in the order first said: SOURCE OF LIGHT, DIRECTLY, REFLECTED LIGHT, MOON, SUNLIGHT, REFLECT (no. 14's word + sentence pairs verbatim for
the first five: Heart's clips already in the app; REFLECT is the script's own pair, its clips made with the Heart spelling-clip kit). The
script's read-along named four; the shelf, the read-along and the comb are one list of six (the brief), so the read-along reads all six.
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
KEYWORDS = ["Source of light", "Directly", "Reflected light", "Moon", "Sunlight", "Reflect"]   # = the 14B spelling list (TheOneApp spell-words.js), in the order first said: the shelf and the read-along

def card(n, line_id, text):   # a Mark Sentence card (v3): its own "Say it with me!", then the card read by Momo, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", M, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, M, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE HOOK: a pitch-dark study corner (only the desk's outline); CLICK! the desk lamp comes on, a storybook bright on the desk;
 #      HOW DO YOU SEE / THIS BOOK?
 ("scene", "hook"), ("wait", .12),
 ("say", "h001", H, "In the dark, you can't see this book. Click!", {"pre": .1, "post": .3, "kw": [["dark", "dark"], ["click", "click"]]}),
 ("say", "h002", H, "Now you can. But how?", o(pre=.5, post=.2, kw=[["how0", "how"]])),
 # ---- the quick trio beat (no GLITCH): Pip thinks the eyes get used to the dark; Heart: not in TOTAL darkness (a sealed box)
 ("say", "p001", P, "Um... in the dark, my eyes just get used to it.", o(pre=.4)),
 ("say", "h005", H, "Not in total darkness. With no light at all, nothing can be seen.", o(pre=.5, post=.4, kw=[["total", "total"], ["nothing", "nothing"]])),
 # ---- WELCOME
 ("scene", "welcome"), ("wait", .2),
 ("say", "h003", H, "I'm Heart, and I'm so happy you're here.", o(pre=.2)),
 ("say", "h004", H, "Let's follow the light into our eyes.", o(pre=.5, post=.5)),
 # ---- the one pick: how do we see the book? 1 eyes shine out, 2 light bounces into eyes, 3 the book glows
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question. How do we see the book?", o(pre=.2, post=.2)),
 ("say", "l102", H, "One: light shines out of our eyes onto it.", o(pre=.5, kw=[["c1", "one"]])),
 ("say", "l102b", H, "Two: light from the lamp bounces off it, into our eyes. Three: the book gives out light.", o(pre=.5, post=.3, kw=[["c2", "two"], ["c3", "three"]])),
 ("say", "l103", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Momo 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. My eyes shine on it, like torches. Obviously.", o(pre=.2)),
 ("say", "p102", M, "Two! The lamp's light bounces off the book!", o(pre=.45)),
 ("say", "p103", P, "Three. The book is so bright, it must glow.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the dive onto the desk: ENTERS OUR EYES, the lamp a SOURCE OF LIGHT, DIRECTLY, the book (no light of
 #      its own), REFLECTED, REFLECTED LIGHT; Basil's "my eyes don't shine out?"; light goes INTO our eyes; Momo: the Moon?
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the desk (the lamp and the book)
 ("say", "z102", H, "We see an object only when light from it enters our eyes.", o(pre=.4, post=.4, kw=[["zobj", "object"], ["enters", "enters"]])),
 ("say", "z103", H, "The lamp is a source of light.", o(pre=.6, post=2.4, term=["source of light"], kw=[["kwsrc", "source"]])),
 ("say", "z103b", H, "Its light enters our eyes directly.", o(pre=.6, post=2.2, term=["directly"], kw=[["zent", "enters"], ["kwdir", "directly"]])),
 ("say", "z104", H, "The book gives out no light of its own.", o(pre=.6, kw=[["zno", "no"]])),
 ("say", "z105", H, "Light from the lamp bounces off the book. We say the light is reflected.", o(pre=.6, kw=[["bounce", "bounces"], ["zrefl", "reflected"]])),
 ("say", "z106", H, "The reflected light enters our eyes, and we see the book.", o(pre=.6, post=1.4, term=["reflected light"], kw=[["kwrl", "reflected"], ["zsee", "see"]])),
 ("say", "z107", B, "So my eyes don't shine out like torches?", o(pre=.5)),
 ("say", "z108", H, "No! Light goes into our eyes, never out of them.", o(pre=.5, kw=[["into", "into"], ["never", "never"]])),
 ("say", "z109", M, "But WHY can I see the Moon at night?", o(pre=.5, post=2.4, kw=[["kwmoon", "moon"]])),
 # ---- THE RIDE ON A BEAM OF SUNLIGHT (camera move 2): shrink onto a beam of sunlight by the Sun; across dark space (WHOOSH!); the Moon
 #      ahead; the beam bounces off it (BOINK!); down to Earth; into a child's eye at the void deck (DING!); POP! back to size
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Hop onto a beam of sunlight, everyone, and shrink!", o(pre=.2, post=1.6, term=["sunlight"], kw=[["kwsun", "sunlight"], ["shrink", "shrink"]])),
 ("mark", "shrinkmove"), ("wait", .9),                              # CAMERA MOVE 2 of 2: onto the beam
 ("say", "r102", P, "Um... never look straight at the Sun!", o(pre=.4)),
 ("say", "r103", H, "Quite right! Off we go, across dark space.", o(pre=.5, kw=[["go", "go"], ["space", "space"]], **RIDE)),
 ("say", "r104", B, "We're going so fast!", o(pre=.45)),
 ("say", "r105", H, "Here's the Moon. It gives out no light of its own.", o(pre=.5, kw=[["rmoon", "moon"], ["rno", "no"]], **RIDE)),
 ("say", "r106", M, "We're bouncing off it!", o(pre=.45, kw=[["boink", "bouncing"]])),
 ("say", "r107", H, "The Moon reflects light from the Sun. Now, down to Earth.", o(pre=.5, kw=[["rrefl", "reflects"], ["earth", "earth"]], **RIDE)),
 ("say", "r108", H, "Into a child's eye, and the child sees the Moon!", o(pre=.5, kw=[["reye", "eye"], ["sees", "sees"]], **RIDE)),
 ("say", "r109", P, "Safe landing! POP!", o(pre=.5, post=.5, kw=[["pop", "pop"]])),
 # ---- MARK SENTENCE CARD 1 of 4 (v3: after the ride); Momo reads it
 *card(1, "m101", "We see an object when light from it enters our eyes."),
 # ---- SIDE BY SIDE: DIRECTLY vs REFLECTED LIGHT (two paths on one desk); SUN vs MOON; the school bag at night: SHINY STRIP vs DULL CLOTH
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Two paths, side by side.", o(pre=.2)),
 ("say", "s102", H, "From the lamp, light comes straight into our eyes. From the book, it is reflected.", o(pre=.5, kw=[["slamp", "lamp"], ["sbook", "book"]])),
 ("say", "s103", H, "Now the Sun and the Moon.", o(pre=.5, kw=[["ssun", "sun"], ["smoon", "moon"]])),
 ("say", "s104", B, "The Sun makes it. The Moon just bounces it!", o(pre=.5)),
 ("say", "s105", H, "Last, a school bag at night. Shine a torch on it.", o(pre=.5, kw=[["bag", "bag"], ["storch", "torch"]])),
 ("say", "s106", P, "The shiny strip is so bright! The cloth is dull.", o(pre=.5, kw=[["shiny", "shiny"], ["dull", "dull"]])),
 ("say", "s107", H, "Shiny surfaces reflect more light into our eyes, so they are easy to see.", o(pre=.5, post=1.2, term=["reflect"], kw=[["kwref", "reflect"], ["easy", "easy"]])),
 # ---- MARK SENTENCE CARDS 2 and 3 of 4 (v3: after the side by side); Momo reads them
 *card(2, "m102", "Light from a source of light can enter our eyes directly."),
 *card(3, "m103", "The Moon is not a source of light. It reflects light from the Sun."),
 # ---- SPOT THE MISTAKE (v2): Momo's MY NOTES easel, one mistake ("The dull cloth reflects no light at all."); cross your arms (the ring);
 #      "no light at all" struck through in red, "less light" written in green (Pip says why); Basil reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: the Moon reflects light from the Sun.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: the dull cloth reflects no light at all.", o(pre=.6, kw=[["l2", "two"], ["cloth", "cloth"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", P, "Um... if it reflected no light, we couldn't see it!", o(pre=.2, kw=[["strike", "if"], ["fixw", "see"]])),
 ("say", "n105", M, "Oops. Dull things reflect light too, just less.", o(pre=.5)),
 ("say", "n106", B, "Other objects reflect light from a source into our eyes.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: the pick and the score (YOU +1, Momo +1)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, how do we see the book? Number two!", o(pre=.2, kw=[["two", "two"]])),
 ("say", "a102", H, "Light from the lamp is reflected by the book, into our eyes.", o(pre=.6, kw=[["alamp", "lamp"], ["abook", "book"], ["aeyes", "eyes"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", B, "So I'm not a torch.", o(pre=.5)),
 ("say", "a105", P, "And with no light at all, we see nothing.", o(pre=.5, post=.3)),
 # ---- MARK SENTENCE CARD 4 of 4 (v3: after the answer); Momo reads it
 *card(4, "m104", "Other objects reflect light from a source into our eyes."),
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
