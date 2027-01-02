"""script.py: P5 EP1 "Reproduction: Cells, Continuity, Characteristics | Why Do Living Things Reproduce? | P5 EP1", a NEW TheOneApp,
Explained episode for P5 EP1 (30 Nov 2026; the old video 6nN7Gq9nC_w "Why 1 Tiny Panda Cub Made Headlines" stays live). Built line for line
from the build-ready script (vault Plans/videos/P5-new/p5_ep01_explained_script.md, v6: cold open, cards never back to back, like-and-subscribe
end): the cold open at the void deck Help Desk by day (Basil tips a big scoop of fish food over the class guppy tank: "More food, more guppies.
Obviously."; Pip and Momo come in; Heart: "Hello, I'm Heart! Hmm... why do living things reproduce? Let's investigate!"); the four Mark Sentence
cards each ALONE (card 1 in the ride after Heart's "Cells! ...", card 2 after the ride, card 3 in the side by side after Basil's "Continuity!",
card 4 after the side by side), read by Basil; the spot the mistake on Pip's notes ("A young one gets all its characteristics from its mother."
-> "from both its parents"); THE PAYOFF (back at the tank: one small pinch of food; tiny newborn guppies beside their parents); the like and
subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the pandas, the deer and the family are code art); the buddies wear no
items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "warp" (Sparkle Warp: life cycles / reproduction, the
theme map's P5 EP1-8 style), into a bamboo leaf's cells.
THE SHELF AND THE READ-ALONG are P5 list 1 (TheOneApp spell-words.js): CELL, MICROSCOPE, BASIC UNIT OF LIFE, REPRODUCE, CONTINUITY,
CHARACTERISTICS, OFFSPRING (the script's comb and read-along order; the shelf fills in the order first said: REPRODUCE (h005), OFFSPRING (z103),
CONTINUITY (z105), CHARACTERISTICS (z108), CELL (r105), BASIC UNIT OF LIFE (r107), MICROSCOPE (r108)).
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
KEYWORDS = ["Cell", "Microscope", "Basic unit of life", "Reproduce", "Continuity", "Characteristics", "Offspring"]   # = P5 spelling list 1 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text):   # a Mark Sentence card (v6): Basil's own "Say it with me!", then the card read by Basil, held about 2.5 s
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", B, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, B, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the void deck Help Desk by day; Basil tips a big scoop of fish food over the class guppy tank (his plain pointing
 #      painting, the scoop in his paw); WHY DO LIVING THINGS REPRODUCE? and SHAKA-SHAKA! from the first frame; Pip and Momo have come in (a
 #      cut); Heart arrives (REPRODUCE pops on his question, a wide shot, the shelf in view: the script's shelf note).
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "Extra food for the guppies! More food, more guppies. Obviously.", {"pre": .2, "post": .3, "kw": [["ofood", "food"], ["omore", "more"], ["oguppies", "guppies", 1]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh! A guppy party! More snacks, more friends!", o(pre=.45, kw=[["oparty", "party"]])),
 ("say", "o004", P, "Um... can food turn into new guppies?", o(pre=.45, post=.3, kw=[["oturn", "turn"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... why do living things reproduce? Let's investigate!", o(pre=.3, post=1.9, term=["reproduce"], kw=[["kwrepro", "reproduce"], ["hinv", "investigate"]])),
 # ---- the one pick: eight deer, ten years, no young born: the same, more, or fewer and fewer?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Eight deer live in a reserve, with lots of grass. For ten years, no young are born.", o(pre=.5, post=.3, kw=[["leight", "eight"], ["lgrass", "grass"], ["lten", "ten"], ["lyoung", "young"]])),
 ("say", "l103", H, "After ten years, the number of deer is: the same, more, or fewer and fewer?", o(pre=.5, post=.3, kw=[["c1", "same"], ["c2", "more"], ["c3", "fewer"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Basil 2, Pip 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! The same! Nobody takes any deer away!", o(pre=.2)),
 ("say", "p102", B, "Two. More. Lots of grass means lots of deer. Obviously.", o(pre=.45)),
 ("say", "p103", P, "Three. Fewer and fewer. Um... deer grow old. Who takes their place?", o(pre=.45, post=.4, kw=[["p3um", "um"]])),
 # ---- ZOOM IN! (camera move 1): the dive into the panda photo on the tablet; the mother and cub on a plain backdrop: REPRODUCE (chip),
 #      OFFSPRING; Momo: but WHY?; CONTINUITY (three generations); CHARACTERISTICS (eye patches, ears, legs red-traced); Basil: never lizards
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the panda photo
 ("say", "z102", H, "Living things reproduce. They make young of their own kind.", o(pre=.4, kw=[["zrepro", "reproduce"], ["zyoung", "young"], ["zkind", "kind"]])),
 ("say", "z103", H, "This cub is its parents' offspring: their young.", o(pre=.5, post=2.3, term=["offspring"], kw=[["zcub", "cub"], ["kwoffspring", "offspring"], ["zyoung2", "young"]])),
 ("say", "z104", M, "But WHY do living things reproduce?", o(pre=.45)),
 ("say", "z105", H, "Living things reproduce to ensure the continuity of their kind.", o(pre=.5, post=2.4, term=["continuity"], kw=[["kwcontinuity", "continuity"], ["zkind2", "kind"]])),
 ("say", "z106", H, "Their kind carries on, year after year.", o(pre=.4, post=.3, kw=[["zcarries", "carries"], ["zyear", "year", 1]])),
 ("say", "z107", H, "Now look at the cub. Black eye patches. Round black ears. Black legs.", o(pre=.5, kw=[["zeye", "eye"], ["zears", "ears"], ["zlegs", "legs"]])),
 ("say", "z108", H, "Its parents have them too. These are characteristics.", o(pre=.5, post=2.5, term=["characteristics"], kw=[["zparents", "parents"], ["kwcharacteristics", "characteristics"]])),
 ("say", "z109", H, "Characteristics are passed on from parents to their young.", o(pre=.5, post=.4, kw=[["zpassed", "passed"], ["zfrom", "parents"], ["zyoung3", "young"]])),
 ("say", "z110", B, "So pandas make pandas. Never baby lizards.", o(pre=.45, post=.3, kw=[["zlizards", "lizards"]])),
 # ---- THE RIDE INTO A BAMBOO LEAF (camera move 2): the Sparkle Warp shrink onto the leaf in the cub's paw; box-like units (TAP! TAP!): CELLS;
 #      card 1; Basil: even ME?; BASIC UNIT OF LIFE (WOW!); Pip: a microscope; the POP! back; card 2
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "What is the cub made of? Shrink down, everyone, and ride into a bamboo leaf!", o(pre=.2, post=.4, kw=[["rmade", "made"], ["shrink", "shrink"], ["rleaf", "leaf"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... hold on tight!", o(pre=.4, kw=[["rtight", "tight"]])),
 ("say", "r103", H, "Look down. Tiny box-like units, packed side by side.", o(pre=.5, kw=[["rtiny", "tiny"], ["rpacked", "packed"]], **RIDE)),
 ("say", "r104", M, "They're everywhere! What are they?", o(pre=.45, kw=[["rtap", "everywhere"], ["rwhat", "what"]])),
 ("say", "r105", H, "Cells! All living things are made up of cells.", o(pre=.5, post=.8, term=["cell"], kw=[["kwcell", "cells"], ["rall", "all"], ["rcells2", "cells", 0]], **RIDE)),
 *card(1, "m101", "All living things are made up of cells."),
 ("say", "r106", B, "Even the panda? Even ME?", o(pre=.5, kw=[["rme", "me"]])),
 ("say", "r107", H, "Even you. A cell is a basic unit of life.", o(pre=.5, post=2.1, term=["basic unit of life"], kw=[["kwbasic", "basic"], ["rwow", "life"]], **RIDE)),
 ("say", "r108", P, "Scientists see cells with a microscope. Time to go!", o(pre=.45, post=1.7, kw=[["kwmicroscope", "microscope"], ["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 *card(2, "m102", "A cell is a basic unit of life."),
 # ---- SIDE BY SIDE: the reserve with no young born vs with young born; Basil: continuity!; card 3; a family: dimples, attached earlobes;
 #      Momo: from both parents!; card 4
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. The reserve with no young born, and with young born.", o(pre=.2, kw=[["sside", "side"], ["sno", "no"], ["swith", "with", 1]])),
 ("say", "s102", H, "With no young, the old deer grow old and stop living, one by one.", o(pre=.5, kw=[["sold", "old"], ["sstop", "stop"], ["sone", "one"]])),
 ("say", "s103", M, "But with fawns, the reserve stays full!", o(pre=.45, kw=[["sfawns", "fawns"], ["sfull", "full"]])),
 ("say", "s104", B, "So reproducing keeps the deer going. Continuity!", o(pre=.45, kw=[["skeeps", "keeps"], ["scont", "continuity"]])),
 *card(3, "m103", "Living things reproduce to ensure the continuity of their kind."),
 ("say", "s105", H, "Now a family. Mum has dimples. Dad has attached earlobes.", o(pre=.4, kw=[["sfamily", "family"], ["sdimples", "dimples"], ["searlobes", "earlobes"]])),
 ("say", "s106", H, "Their daughter has dimples AND attached earlobes.", o(pre=.5, kw=[["sdaughter", "daughter"], ["sdimples2", "dimples"], ["searlobes2", "earlobes"]])),
 ("say", "s107", M, "Some from Mum, some from Dad. From both parents!", o(pre=.45, kw=[["smum", "mum"], ["sdad", "dad"], ["sboth", "both"]])),
 *card(4, "m104", "During reproduction, characteristics are passed on from parents to their young."),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, one mistake ("A young one gets all its characteristics from its mother."); cross your arms
 #      (the ring); struck through in red, rewritten in green; Pip shy; Momo reads the mark sentence; YOU +1
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: all living things are made up of cells.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: a young one gets all its characteristics from its mother.", o(pre=.6, kw=[["l2", "two"], ["nmother", "mother"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Not just from its mother. From both its parents!", o(pre=.2, kw=[["strike", "not"], ["fixw", "both"]])),
 ("say", "n105", P, "Oops. Both parents, like the dimples and the earlobes!", o(pre=.5, kw=[["ndimples", "dimples"]])),
 ("say", "n106", M, "Many characteristics of an organism are passed on from parents to offspring.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; the reserve with no young (2 left, the clock full); YOU +1, Pip +1; Momo; Basil
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, after ten years? Number three: fewer and fewer!", o(pre=.2, kw=[["anumber", "number"], ["a3", "three"]])),
 ("say", "a102", H, "Old deer stop living, and no young are born to take their place.", o(pre=.6, kw=[["aold", "old"], ["ano", "no"], ["aplace", "place"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "Nobody took them away... but no young came!", o(pre=.5, kw=[["acame", "came"]])),
 ("say", "a105", B, "Grass doesn't make deer. Noted.", o(pre=.5, post=.3, kw=[["anoted", "noted"]])),
 # ---- THE PAYOFF: back at the guppy tank: Basil drops in one small pinch of food (PLINK!); tiny newborn guppies dart beside an adult
 ("scene", "payoff"), ("wait", .3), ("mark", "ypinch"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! A pinch of food is plenty. New guppies come from their parents!", o(pre=.5, post=.9, kw=[["ypinch2", "pinch"], ["ynew", "new"], ["yparents", "parents"]])),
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
