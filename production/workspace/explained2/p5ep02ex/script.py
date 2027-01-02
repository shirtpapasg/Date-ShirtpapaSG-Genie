"""script.py: P5 EP2 "Human Reproduction: Sperm, Egg, Fertilisation, Womb | How Does a Human Life Begin? | P5 EP2", a NEW TheOneApp,
Explained episode for P5 EP2 (1 Dec 2026; the old video aAmlnce-j1s "1 Sperm, 1 Egg: How A Human Life Begins" stays live). Built line for line
from the build-ready script (vault Plans/videos/P5-new/p5_ep02_explained_script.md, v6, approved by the teacher 30 Nov; the two outline
diagrams approved 1 Dec, round 2): the cold open at a home kitchen counter (Pip keeps a tray of shop eggs warm under a desk lamp: "Warm eggs
hatch!"; Momo and Basil come in; Heart: "Hello, I'm Heart! Hmm... how does a new life begin? Let's investigate!"); the five Mark Sentence
cards each ALONE (card 1 after Heart's "The testes produce sperms...", card 2 after Basil's "Testes produce sperms. Ovaries produce eggs.",
card 3 in the ride after "But only one sperm fuses with the egg.", card 4 after the ride, card 5 after the spot the mistake), read by Pip; the
spot the mistake on Momo's notes ("develops in the mother's stomach" -> "develops in the womb"); THE PAYOFF (Pip switches off the lamp and
puts the eggs back in the fridge); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the hens and the
diagrams are code art); the buddies wear no items. SENSITIVE TOPIC: no jokes, no comic sound-words, no rimshot or sad trombone anywhere.
The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "warp" (Sparkle Warp, the theme map's P5 EP1-8 style),
into a plain soft micro-world (no body drawn).
THE SHELF AND THE READ-ALONG are P5 list 2 (TheOneApp spell-words.js): TESTES, SPERM, OVARIES, EGG, FERTILISATION, WOMB (the read-along in
that order; the shelf fills in the order first said: TESTES and SPERM (z104), OVARIES and EGG (z106), WOMB (z108), FERTILISATION (r106)).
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
KEYWORDS = ["Testes", "Sperm", "Ovaries", "Egg", "Fertilisation", "Womb"]   # = P5 spelling list 2 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text):   # a Mark Sentence card (v6): Pip's own "Say it with me!", then the card read by Pip, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", P, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, P, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a home kitchen counter; Pip keeps a tray of shop eggs warm under a desk lamp (a small towel round them, a chick
 #      doodle in his notebook); HOW DOES A HUMAN LIFE BEGIN? and CLICK! (the lamp) from the first frame; Momo and Basil have come in (a cut);
 #      Heart arrives (no key word in the cold open: EGG pops at the first human egg, z106)
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", P, "Warm eggs hatch! Ten days under my lamp, and I'll have chicks.", {"pre": .2, "post": .3, "kw": [["owarm", "warm"], ["olamp", "lamp"], ["ochicks", "chicks"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Pick the big ones, Pip. Big eggs, big chicks.", o(pre=.45, kw=[["obig", "big"]])),
 ("say", "o004", M, "Hmm. Are you sure any will hatch?", o(pre=.45, post=.3, kw=[["osure", "sure"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... how does a new life begin? Let's investigate!", o(pre=.3, post=.6, kw=[["hlife", "life"], ["hinv", "investigate"]])),
 # ---- the one pick: hens with no rooster, the eggs kept warm: will any chicks hatch?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Pip's eggs come from a farm with hens, but no rooster. The hens lay eggs every day.", o(pre=.5, post=.3, kw=[["lhens", "hens"], ["lrooster", "rooster"], ["lday", "day"]])),
 ("say", "l103", H, "The eggs are kept warm under a lamp. Will any chicks hatch?", o(pre=.5, post=.3, kw=[["lwarm", "warm"], ["lhatch", "hatch"]])),
 ("say", "l104", H, "No chicks, yes because they're warm, or yes, but only the big ones?", o(pre=.5, post=.3, kw=[["c1", "no"], ["c2", "yes"], ["c3", "yes", 1]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Pip 2, Basil 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! No chicks! No rooster, so something is missing.", o(pre=.2)),
 ("say", "p102", P, "Two. Um... warm eggs hatch, don't they?", o(pre=.45, kw=[["p2um", "um"]])),
 ("say", "p103", B, "Three. The big ones. Big eggs, big chicks. Obviously.", o(pre=.45, post=.4, kw=[["p3big", "big", 1]])),
 # ---- ZOOM IN! (camera move 1): the dive onto the science board; two special cells; the male system (TESTES, SPERM); card 1; the female
 #      system (OVARIES, EGG); Basil; card 2; the WOMB
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the science board
 ("say", "z102", H, "Humans reproduce too. A new life needs two special cells.", o(pre=.4, kw=[["zhumans", "humans"], ["ztwo", "two"]])),
 ("say", "z103", H, "This is a simple diagram of the male reproductive system.", o(pre=.5, kw=[["zmale", "male"]])),
 ("say", "z104", H, "The testes produce sperms. A sperm is the male reproductive cell.", o(pre=.5, post=2.2, term=["testes", "sperm"], kw=[["kwtestes", "testes"], ["kwsperm", "sperm"]])),
 *card(1, "m101", "Testes produce sperms."),
 ("say", "z105", H, "This is a simple diagram of the female reproductive system.", o(pre=.5, kw=[["zfemale", "female"]])),
 ("say", "z106", H, "The ovaries produce eggs. An egg is the female reproductive cell.", o(pre=.5, post=2.2, term=["ovaries", "egg"], kw=[["kwovaries", "ovaries"], ["kwegg", "egg"]])),
 ("say", "z107", B, "Testes produce sperms. Ovaries produce eggs.", o(pre=.45, kw=[["zb1", "testes"], ["zb2", "ovaries"]])),
 *card(2, "m102", "Ovaries produce eggs."),
 ("say", "z108", H, "And this part is the womb. We'll come back to it.", o(pre=.5, post=2.3, term=["womb"], kw=[["kwwomb", "womb"]])),
 # ---- THE RIDE (camera move 2): the Sparkle Warp shrink into a plain soft micro-world (no body drawn); the big egg; the sperms swim in;
 #      only one fuses (a gentle glow ring); card 3; FERTILISATION; Basil; Pip: let's go back (POP! back); card 4
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and watch two tiny cells meet.", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rmeet", "meet"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Look! Is that the egg? It's huge!", o(pre=.4, kw=[["rhuge", "huge"]])),
 ("say", "r103", H, "An egg is much bigger than a sperm. Here come the sperms, swimming with their tails.", o(pre=.5, kw=[["rbigger", "bigger"], ["rcome", "come"], ["rtails", "tails"]], **RIDE)),
 ("say", "r104", P, "Um... there are so many of them.", o(pre=.45, kw=[["rmany", "many"]])),
 ("say", "r105", H, "But only one sperm fuses with the egg.", o(pre=.5, post=.8, kw=[["rone", "one"], ["rfuses", "fuses"]], **RIDE)),
 *card(3, "m103", "Sexual reproduction in humans requires the fusion of the sperm and the egg."),
 ("say", "r106", H, "This joining is called fertilisation. One sperm, one egg.", o(pre=.5, post=2.2, term=["fertilisation"], kw=[["kwfert", "fertilisation"], ["rone2", "one"]], **RIDE)),
 ("say", "r107", B, "Only one. Got it.", o(pre=.45, kw=[["rgot", "got"]])),
 ("say", "r108", P, "Let's go back!", o(pre=.45, post=.5, kw=[["rback", "back"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(4, "m104", "This process is called fertilisation."),
 # ---- SIDE BY SIDE: sperm vs egg; stomach vs womb (about nine months); not fertilised vs fertilised (the hens)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. A sperm and an egg.", o(pre=.2, kw=[["sside", "side"], ["ssperm", "sperm"], ["segg", "egg"]])),
 ("say", "s102", M, "The sperm has a tail to swim. The egg doesn't.", o(pre=.45, kw=[["stail", "tail"], ["sdoesnt", "doesn't"]])),
 ("say", "s103", H, "Where does the fertilised egg develop? Not in the stomach. The stomach digests food.", o(pre=.5, kw=[["swhere", "where"], ["sstomach", "stomach"], ["sdigests", "digests"]])),
 ("say", "s104", H, "The fertilised egg develops in the womb, into a baby, in about nine months.", o(pre=.5, kw=[["swomb", "womb"], ["smonths", "months"]])),
 ("say", "s105", H, "And the hens' eggs? With no rooster, no male reproductive cell. They are never fertilised.", o(pre=.5, kw=[["shens", "eggs"], ["smale", "male"], ["snever", "never"]])),
 ("say", "s106", B, "So warmth alone can't make a chick. Size neither.", o(pre=.45, post=.3, kw=[["ssize", "size"]])),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, one mistake ("The fertilised egg develops in the mother's stomach."); cross your arms
 #      (the ring); struck through in red, rewritten in green; Momo shy; Basil reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: testes produce sperms, and ovaries produce eggs.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: the fertilised egg develops in the mother's stomach.", o(pre=.6, kw=[["l2", "two"], ["nstomach", "stomach"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The stomach digests food. The fertilised egg develops in the womb.", o(pre=.2, kw=[["strike", "stomach"], ["fixw", "womb"]])),
 ("say", "n105", M, "Oops. The womb, not the stomach.", o(pre=.5)),
 ("say", "n106", B, "Fertilisation occurs when a sperm fuses with an egg.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 *card(5, "m105", "The fertilised egg develops in the womb."),
 # ---- THE ANSWER: card 1 lights; the tray NOT FERTILISED; YOU +1, Momo +1; Pip; Basil
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, will any chicks hatch? Number one: no chicks!", o(pre=.2, kw=[["anumber", "number"], ["a1", "one"]])),
 ("say", "a102", H, "The eggs were never fertilised. No fertilisation, no chick, however warm.", o(pre=.6, kw=[["anever", "never"], ["awarm", "warm"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "Warm isn't enough. The egg must be fertilised first.", o(pre=.5, kw=[["afirst", "first"]])),
 ("say", "a105", B, "And big isn't enough either. Fair.", o(pre=.5, post=.3, kw=[["afair", "fair"]])),
 # ---- THE PAYOFF: back in the kitchen: Pip switches off the lamp (CLICK!) and puts the tray back in the fridge
 ("scene", "payoff"), ("wait", .3), ("mark", "yoff"), ("wait", 1.3),
 ("say", "y101", P, "So THAT's how! No rooster, no fertilisation, no chick. Back in the fridge!", o(pre=.5, post=.9, kw=[["yno", "rooster"], ["yfridge", "fridge"]])),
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
