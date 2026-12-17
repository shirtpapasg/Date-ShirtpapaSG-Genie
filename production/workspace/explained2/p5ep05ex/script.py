"""script.py: P5 EP5 "Seed Dispersal: Wind, Water, Animals, Splitting | How Do Seeds Travel Without Legs? | P5 EP5", a NEW TheOneApp,
Explained episode for P5 EP5 (1 Dec 2026; the old video Xxf4oH0qFQg "4 Clever Ways Seeds Travel Without Legs" stays live). Built line for
line from the build-ready script (vault Plans/videos/P5-new/p5_ep05_explained_script.md, v6: cold open, cards never back to back,
like-and-subscribe end): the cold open in the park by the void deck (Pip sits right under a berry tree peering at the ground, an empty pot
marked MY TREE beside him, a bulbul eating a berry above: "Baby trees grow right under their parent. My little tree must be here somewhere!";
Momo and Basil come in; Heart: "Hello, I'm Heart! Hmm... how do seeds travel without legs? Let's investigate!"); the four Mark Sentence cards
each ALONE (card 1 in the ZOOM IN! straight after "Its fibrous husk traps air, so it floats.", card 2 after Basil's "Four ways.", card 3 after
the ride, card 4 after the side by side), read by Pip; the spot the mistake on Momo's notes ("Seeds are dispersed so that they can
germinate." -> "Seeds are dispersed to reduce competition."), Basil reads the mark sentence; THE PAYOFF (across the park by the bench where
the birds perch, Pip finds a young berry tree); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the
fruits, the trees and the bulbul are code art); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit
(../transitions.js), style "warp" (Sparkle Warp: reproduction, the theme map's P5 EP1-8 style; the script names none), onto an angsana fruit.
THE SHELF AND THE READ-ALONG are P5 list 5 (TheOneApp spell-words.js): SEED DISPERSAL, COMPETITION, WING-LIKE, FIBROUS HUSK, HOOKS, EXPLOSIVE
ACTION, SPLITTING (the script's comb and read-along order); each pops where the script's shelf note puts it: SEED DISPERSAL (z102), WING-LIKE
(z103), FIBROUS HUSK (z104), HOOKS (z107), SPLITTING and EXPLOSIVE ACTION (z108) in the ZOOM IN!, COMPETITION in the side by side (s102).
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
KEYWORDS = ["Seed dispersal", "Competition", "Wing-like", "Fibrous husk", "Hooks", "Explosive action", "Splitting"]   # = P5 spelling list 5 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text):   # a Mark Sentence card (v6): Pip's own "Say it with me!", then the card read by Pip, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", P, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, P, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the park by the void deck; Pip sits right under a berry tree peering at the ground, an empty pot marked MY TREE beside
 #      him, a bulbul eating a berry above; HOW DO SEEDS TRAVEL WITHOUT LEGS? and RUSTLE! from the first frame; Momo and Basil have come in (a cut);
 #      Heart arrives. No key word pops in the cold open (the shelf is hidden there).
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", P, "Baby trees grow right under their parent. My little tree must be here somewhere!", {"pre": .2, "post": .3, "kw": [["ounder", "under"], ["otree", "tree"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Check in a neat ring round the trunk. Trees are tidy.", o(pre=.45, kw=[["oring", "ring"], ["otidy", "tidy"]])),
 ("say", "o004", M, "Hmm. Any luck so far?", o(pre=.45, post=.3, kw=[["oluck", "luck"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... how do seeds travel without legs? Let's investigate!", o(pre=.3, post=.6, kw=[["hseeds", "seeds"], ["hinv", "investigate"]])),
 # ---- the one pick: a tree with small red berries that birds eat: where will most of its young plants grow?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Birds love the small, sweet, red berries on Pip's tree. Each berry has tiny seeds.", o(pre=.5, post=.3, kw=[["lbirds", "birds"], ["lseeds", "seeds"]])),
 ("say", "l103", H, "Where will most of its young plants grow?", o(pre=.5, post=.3, kw=[["lgrow", "grow"]])),
 ("say", "l104", H, "Right under the parent, in a neat ring, or scattered, some far away?", o(pre=.5, post=.3, kw=[["c1", "right"], ["c2", "neat"], ["c3", "scattered"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Basil 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... berries just drop straight down?", o(pre=.2, kw=[["p1um", "um"]])),
 ("say", "p102", B, "Two. A neat ring. Trees are tidy. Obviously.", o(pre=.45)),
 ("say", "p103", M, "Three! Birds fly everywhere, and the seeds go with them!", o(pre=.45, post=.4, kw=[["p3fly", "fly"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto four fruits on a plain backdrop; SEED DISPERSAL; WIND (the angsana's WING-LIKE structure);
 #      WATER (the coconut's FIBROUS HUSK; Pip: how does it float?; it traps air); card 1; ANIMALS (HOOKS, juicy fruits); SPLITTING (EXPLOSIVE
 #      ACTION, SNAP!); Basil: four ways; card 2
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the four fruits
 ("say", "z102", H, "Seed dispersal carries seeds away from the parent plant. There are four ways.", o(pre=.4, post=2.2, term=["seed dispersal"], kw=[["kwdisp", "seed"], ["zaway", "away"], ["zfour", "four"]])),
 ("say", "z103", H, "One: wind. This angsana fruit has a wing-like structure. The wind carries it further.", o(pre=.5, post=1.2, term=["wing-like"], kw=[["zwind", "wind"], ["zangsana", "angsana"], ["kwwing", "wing-like"], ["zfurther", "further"]])),
 ("say", "z104", H, "Two: water. A coconut has a thick fibrous husk.", o(pre=.5, post=3.0, term=["fibrous husk"], kw=[["zwater", "water"], ["zcoconut", "coconut"], ["kwhusk", "fibrous"]])),
 ("say", "z105", P, "Um... it's so heavy. How does it float?", o(pre=.45)),
 ("say", "z106", H, "Its fibrous husk traps air, so it floats.", o(pre=.5, post=.3, kw=[["ztraps", "traps"], ["zfloats", "floats"]])),
 *card(1, "m101", "A coconut has a fibrous husk that traps air, allowing it to float."),
 ("say", "z107", H, "Three: animals. Some fruits have hooks that catch on fur. Juicy fruits are eaten.", o(pre=.5, post=1.6, term=["hooks"], kw=[["zanimals", "animals"], ["kwhooks", "hooks"], ["zfur", "fur"], ["zjuicy", "juicy"]])),
 ("say", "z108", H, "Four: splitting. This dry pod splits open and flings its seeds out. That is explosive action.", o(pre=.5, post=2.9, term=["splitting", "explosive action"], kw=[["kwsplit", "splitting"], ["zsplits", "splits"], ["zflings", "flings"], ["kwexpl", "explosive"]])),
 ("say", "z109", B, "Wind, water, animals, splitting. Four ways.", o(pre=.45, post=.3, kw=[["zb1", "wind"], ["zb2", "water"], ["zb3", "animals"], ["zb4", "splitting"]])),
 *card(2, "m102", "Seeds can be dispersed by animals, water, wind and explosive action or splitting."),
 # ---- THE RIDE ON AN ANGSANA FRUIT (camera move 2): the Sparkle Warp shrink onto a winged fruit on the angsana tree; it spins (WHIRR!), drifts
 #      away from the parent tree, lands far away in the sun (THUD!); goodbye; the Sparkle Warp POP! back; card 3
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride an angsana fruit on the wind!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "It's spinning! Wheee!", o(pre=.4, kw=[["rspin", "spinning"]])),
 ("say", "r103", H, "The wing catches the air. We spin slowly, and drift away from the parent tree.", o(pre=.5, kw=[["rwing", "wing"], ["rdrift", "drift"]], **RIDE)),
 ("say", "r104", P, "Um... we're leaving the shade behind!", o(pre=.45, kw=[["rshade", "shade"]])),
 ("say", "r105", H, "We land far away, in the sunlight, with plenty of space.", o(pre=.5, kw=[["rland", "land"], ["rsun", "sunlight"], ["rspace", "space"]], **RIDE)),
 ("say", "r106", B, "No crowd. No shade. Nice spot.", o(pre=.45, kw=[["rnice", "nice"]])),
 ("say", "r107", M, "Time to go!", o(pre=.45, post=.6, kw=[["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(3, "m103", "A winged fruit has wing-like structures that allow the wind to carry it further."),
 # ---- SIDE BY SIDE: crowded under the parent vs spread out; COMPETITION for light, mineral salts, water and space; Momo; the berries (PLOP!); Basil; card 4
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Seeds that drop under the parent, and seeds that travel.", o(pre=.2, kw=[["sunder", "under"], ["stravel", "travel"]])),
 ("say", "s102", H, "Crowded in the shade, the young plants are in competition for light, mineral salts, water and space.", o(pre=.5, post=2.2, term=["competition"], kw=[["scrowd", "crowded"], ["kwcomp", "competition"], ["slight", "light"], ["smin", "mineral"], ["swater", "water"], ["sspace", "space"]])),
 ("say", "s103", M, "Spread out, each one gets more of everything!", o(pre=.45, post=.3, kw=[["smore", "more"]])),
 ("say", "s104", H, "And the berries? Birds eat them, fly off, and pass out the seeds in their droppings.", o(pre=.5, kw=[["seat", "eat"], ["sfly", "fly"], ["sdrop", "droppings"]])),
 ("say", "s105", B, "Scattered. Not a ring. Hmm.", o(pre=.45, post=.3, kw=[["shmm", "hmm"]])),
 *card(4, "m104", "Seeds are dispersed to reduce competition between parent and young plants for light, mineral salts, water and space."),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, one mistake ("Seeds are dispersed so that they can germinate.")
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: seeds can be dispersed by wind, water, animals and splitting.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: seeds are dispersed so that they can germinate.", o(pre=.6, kw=[["l2", "two"], ["ngerm", "germinate"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Seeds can germinate under the parent too. Dispersal reduces competition!", o(pre=.2, kw=[["strike", "germinate"], ["fixw", "reduces"]])),
 ("say", "n105", M, "Oops. Less competition, not germination!", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", B, "Seeds are dispersed to reduce competition between parent and young plants for light, mineral salts, water and space.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; the field from above: young plants scattered; YOU +1, Momo +1; Pip; Basil
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, where do most young plants grow? Number three: scattered, some far away!", o(pre=.2, kw=[["anumber", "number"], ["a3", "scattered"]])),
 ("say", "a102", H, "Birds carry the seeds to many different places.", o(pre=.6, kw=[["acarry", "carry"], ["aplaces", "places"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "Not straight down. They hitch a ride!", o(pre=.5, kw=[["aride", "ride"]])),
 ("say", "a105", B, "Trees are not tidy. Noted.", o(pre=.5, post=.3, kw=[["anoted", "noted"]])),
 # ---- THE PAYOFF: across the park, far from the berry tree: Pip finds a young berry tree by the bench where a bulbul perches (TWEET!)
 ("scene", "payoff"), ("wait", .3), ("mark", "ytweet"), ("wait", 1.4),
 ("say", "y101", P, "So THAT's how! A young berry tree, far away, right by the birds' favourite bench!", o(pre=.5, post=.9, kw=[["ytree", "tree"], ["yfar", "far"], ["ybench", "bench"]])),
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
