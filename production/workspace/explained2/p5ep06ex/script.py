"""script.py: P5 EP6 "Germination: Water, Air, Warmth, Seed Leaves, Fair Test | Can a Seed Grow in the Dark? | P5 EP6", a NEW TheOneApp,
Explained episode for P5 EP6 (1 Dec 2026; the old video uN2MKDO1gRU "3 Things Seeds Need To Germinate" stays live). Built line for line from
the build-ready script (vault Plans/videos/P5-new/p5_ep06_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end):
the cold open in the classroom (Momo sets a plate of green bean seeds on DRY cotton wool on the sunniest windowsill, her water bottle capped
beside it: "Sunshine, sunshine! Seeds need the Sun to grow, so they get the sunniest spot!"; Basil and Pip come in; Heart: "Hello, I'm Heart!
Hmm... can a seed grow in the dark? Let's investigate!"); the three Mark Sentence cards each ALONE (card 1 after the ride, card 2 after the
side by side, card 3 after the answer), read by Momo; the spot the mistake on Basil's notes ("My fair test changes the light and the water."
-> "My fair test changes only the light."), Pip reads the mark sentence; THE PAYOFF (days later Momo opens the classroom cupboard: her beans
on damp cotton wool, in the dark, have germinated); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the
beans, the plates and the cupboard are code art); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit
(../transitions.js), style "warp" (Sparkle Warp: reproduction, the theme map's P5 EP1-8 style; the script names none), into a green bean.
THE SHELF AND THE READ-ALONG are P5 list 6 (TheOneApp spell-words.js): GERMINATION, WARMTH, CHANGED VARIABLE, MEASURED VARIABLE, CONSTANT
VARIABLES, SEED LEAVES (the script's comb and read-along order); each pops where the script's shelf note puts it: GERMINATION (z102) and
WARMTH (z106) in the ZOOM IN!, SEED LEAVES in the ride (r103), CONSTANT VARIABLES (s102), CHANGED VARIABLE and MEASURED VARIABLE (s103) in the
side by side. Pip's "taugeh" (a105) is respelt for the voice ("taogay", as P3 did) and a bowl of taugeh stands in his close-up.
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
KEYWORDS = ["Germination", "Warmth", "Changed variable", "Measured variable", "Constant variables", "Seed leaves"]   # = P5 spelling list 6 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text, who=M):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it (card 1 Pip: he discovered the seed leaves
    # shrinking, used up; card 2 Momo: "Even in the dark cupboard?!", she thought seeds need the Sun; card 3 Momo: "Sunshine isn't on the list.")
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the classroom by day; Momo sets a plate of green bean seeds on DRY cotton wool on the sunniest windowsill, her water
 #      bottle capped beside it; CAN A SEED GROW IN THE DARK? and GLEAM! from the first frame; Basil and Pip have come in (a cut); Heart arrives.
 #      No key word pops in the cold open (the shelf is hidden there).
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", M, "Sunshine, sunshine! Seeds need the Sun to grow, so they get the sunniest spot!", {"pre": .2, "post": .3, "kw": [["osun", "sun"], ["ospot", "spot"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... seeds are seeds. They'll grow anywhere, won't they?", o(pre=.45, kw=[["oany", "anywhere"]])),
 ("say", "o004", B, "Hmm. In the sunniest spot?", o(pre=.45, post=.3, kw=[["osunny", "sunniest"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... can a seed grow in the dark? Let's investigate!", o(pre=.3, post=.6, kw=[["hdark", "dark"], ["hinv", "investigate"]])),
 # ---- the one pick: plate X (damp cotton wool, a dark cupboard, room temperature) or plate Y (Momo's: dry cotton wool, a sunny windowsill)
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Plate X: green bean seeds on damp cotton wool, in a dark cupboard, at room temperature.", o(pre=.5, post=.3, kw=[["lx", "x"], ["ldamp", "damp"], ["ldark", "dark"], ["lroom", "room"]])),
 ("say", "l103", H, "Plate Y is Momo's: the same seeds on dry cotton wool, on a sunny windowsill.", o(pre=.5, post=.3, kw=[["ly", "y"], ["ldry", "dry"], ["lsunny", "sunny"]])),
 ("say", "l104", H, "Which seeds start to grow? Only Y, only X, or both?", o(pre=.5, post=.3, kw=[["c1", "y"], ["c2", "x"], ["c3", "both"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Pip 3, Basil 2)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! Plate Y! Plants need sunshine!", o(pre=.2, kw=[["p1sun", "sunshine"]])),
 ("say", "p102", P, "Three. Um... seeds are seeds. Both will grow?", o(pre=.45, kw=[["p2um", "um"]])),
 ("say", "p103", B, "Two. Plate X. Plate Y is bone dry. Obviously.", o(pre=.45, post=.4, kw=[["p3dry", "dry"], ["p3obv", "obviously"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto one green bean on damp cotton wool; GERMINATION; it takes in water, swells and splits (CRACK!);
 #      a root first, then a shoot; Momo: what does a seed need?; WATER · AIR · WARMTH; air has oxygen; Pip: got it
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto one bean on the damp cotton wool
 ("say", "z102", H, "When a seed starts to grow, that is germination.", o(pre=.4, post=2.2, term=["germination"], kw=[["zgrow", "grow"], ["kwgerm", "germination"]])),
 ("say", "z103", H, "First, the seed takes in water and swells. Then it splits open.", o(pre=.5, post=.3, kw=[["zwater", "water"], ["zswell", "swells"], ["zsplit", "splits"]])),
 ("say", "z104", H, "A tiny root comes out first. Then a shoot grows up.", o(pre=.5, post=.3, kw=[["zroot", "root"], ["zshoot", "shoot"]])),
 ("say", "z105", M, "But what does a seed need, to germinate?", o(pre=.45, kw=[["zneed", "need"]])),
 ("say", "z106", H, "Water, air and warmth.", o(pre=.5, post=2.4, term=["warmth"], kw=[["zw1", "water"], ["zw2", "air"], ["kwwarm", "warmth"]])),
 ("say", "z107", H, "Air has oxygen. So seeds germinate when water, oxygen and warmth are present.", o(pre=.5, post=.3, kw=[["zoxy", "oxygen"], ["zline", "so"]])),
 ("say", "z108", P, "Water, air, warmth. Got it.", o(pre=.45, post=.3, kw=[["zp1", "water"], ["zp2", "air"], ["zp3", "warmth"]])),
 # ---- THE RIDE INTO A BEAN (camera move 2): the Sparkle Warp shrink into the split bean; the trio tiny on a giant seed leaf (SQUISH!); SEED
 #      LEAVES store food; Momo: a snack?; the food flows into the root and the shoot; the seed leaves shrink; the first green leaves open; goodbye;
 #      the Sparkle Warp POP! back; card 1
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride into the bean!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rbean", "bean"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "It's like a giant cushion in here.", o(pre=.4, kw=[["rcush", "cushion"]])),
 ("say", "r103", H, "These are the seed leaves. They store food.", o(pre=.5, post=2.4, term=["seed leaves"], kw=[["kwseed", "seed"], ["rstore", "store"], ["rfood", "food"]])),
 ("say", "r104", M, "Food! Is it a snack?", o(pre=.45, kw=[["rsnack", "snack"]])),
 ("say", "r105", H, "It is food for the young plant. The germinating seed uses it up as it grows.", o(pre=.5, kw=[["ryoung", "young"], ["ruses", "uses"]], **RIDE)),
 ("say", "r106", P, "Um... the seed leaves are shrinking!", o(pre=.45, kw=[["rshrinking", "shrinking"]])),
 ("say", "r107", H, "Once its first green leaves open, the young plant can make its own food.", o(pre=.5, kw=[["rgreen", "green"], ["rown", "own"]], **RIDE)),
 ("say", "r108", B, "Time to go, before our cushion is used up!", o(pre=.45, post=.6, kw=[["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(1, "m101", "Food stored in the seed leaves is used up by the germinating seed.", P),
 # ---- SIDE BY SIDE: a fair test on light: TABLE (LIGHT) vs CUPBOARD (DARK); CONSTANT VARIABLES; CHANGED VARIABLE, MEASURED VARIABLE; a few
 #      days later both have germinated; Momo: even in the dark?!; LIGHT NOT NEEDED; card 2
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. A fair test on light: a plate on the table, and one in a cupboard.", o(pre=.2, kw=[["sfair", "fair"], ["stable", "table"], ["scup", "cupboard"]])),
 ("say", "s102", H, "Same seeds, same water, same temperature: the constant variables. Only the light is different.", o(pre=.5, post=2.4, term=["constant variables"], kw=[["ss1", "seeds"], ["ss2", "water"], ["ss3", "temperature"], ["kwconst", "constant"], ["sonly", "only"]])),
 ("say", "s103", H, "The changed variable is the light. The measured variable is how many seeds germinate.", o(pre=.5, post=2.4, term=["changed variable", "measured variable"], kw=[["kwchg", "changed"], ["kwmeas", "measured"], ["show", "how"]])),
 ("say", "s104", H, "A few days later, the seeds on both plates have germinated!", o(pre=.5, kw=[["sdays", "days"], ["sboth", "both"]])),
 ("say", "s105", M, "Even in the dark cupboard?!", o(pre=.45, kw=[["seven", "dark"]])),
 ("say", "s106", H, "Even there. Light is not needed for the germination of seeds.", o(pre=.5, post=.3, kw=[["sneed", "needed"]])),
 *card(2, "m102", "Light is not needed for the germination of seeds."),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, one mistake ("My fair test changes the light and the water.")
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes! One: seeds germinate when water, air and warmth are present.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: my fair test changes the light and the water.", o(pre=.6, kw=[["l2", "two"]])),
 # the teacher, 1 Dec ("revert 'My notes' to 3 options so this reduces 50% guessing"): three statements, one wrong (line 2), two in syllabus wording
 ("say", "n102b", B, "Three: light is not needed for the germination of seeds.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Two changes! Then we can't tell which one made the difference.", o(pre=.2, kw=[["strike", "two"], ["fixw", "tell"]])),
 ("say", "n105", B, "Oops. Change only the light. Keep the water the same.", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", P, "In a fair test, only one variable is changed.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 2 lights; plate X germinated vs plate Y unchanged; YOU +1, Basil +1; Momo; Pip (a bowl of taugeh); card 3
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which seeds germinate? Number two: only plate X!", o(pre=.2, kw=[["anumber", "number"], ["a2", "x"]])),
 ("say", "a102", H, "Plate X has water, air and warmth. Plate Y has light, but no water.", o(pre=.6, kw=[["ax", "water"], ["ay", "y"], ["anow", "no"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Sunshine isn't on the list. Water is!", o(pre=.5, kw=[["awater", "water"]])),
 ("say", "a105", P, "Um... and the taugeh grew in the dark. It all fits.", o(pre=.5, kw=[["afits", "fits"]], pron={"taugeh": "taogay"})),
 *card(3, "m103", "Seeds germinate when water, oxygen and warmth are present."),
 # ---- THE PAYOFF: days later, Momo opens the classroom cupboard: her plate now on damp cotton wool, the beans germinated (SPROING!)
 ("scene", "payoff"), ("wait", .3), ("mark", "ysprout"), ("wait", 1.4),
 ("say", "y101", M, "So THAT's how! Water, air and warmth. Sprouting, and no sunshine needed!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ywater", "water"], ["ysun", "sunshine"]])),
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
