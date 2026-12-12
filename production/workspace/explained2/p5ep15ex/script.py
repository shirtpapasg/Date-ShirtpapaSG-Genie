"""script.py: P5 EP15 "Plant Transport: Food-Carrying Tubes | Why Does a Ringed Branch Grow Bigger Fruit? | P5 EP15", a NEW TheOneApp,
Explained episode for P5 EP15 (3 Dec 2026). There is no old P5 video on this topic: the app gets a NEW no. 15 entry (no `was`) on the
'Plant Transport System' shelf that no. 14 started. Built line for line from the build-ready script (vault
Plans/videos/P5-new/p5_ep15_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end, cards never back to back): the
cold open in the park by the void deck (a young tree with a thin ring of bark scraped off near the bottom of its trunk by a grass trimmer;
Momo ties a party ribbon bow just above the ring: "A party ribbon! The food piles up at this ring, so the roots get extra!"; Basil and Pip
come in; Heart: "Hello, I'm Heart! Hmm... what happens when a ring of bark is removed? Let's investigate!"); FOUR Mark Sentence cards, each
ALONE (cards 1 and 2 inside the side by side, each after its own line; card 3 after the spot-the-mistake fix; card 4 after the answer); the
spot the mistake on BASIL's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 3 (EP12 line 3, EP13 line 2, EP14 line 1):
"Food and water travel in the same tubes." -> "Food and water travel in separate tubes."; Pip reads the mark sentence strip (3.9, as the
script); THE PAYOFF (a short WIDE: in the park Momo clips a plastic tree guard round another young tree's trunk (CLICK!); then the MEDIUM:
"So THAT's how! A tree guard keeps the bark whole, so food reaches the roots!"); the like and subscribe line after "Now you know!". No
GLITCH; no costumes; no guest (the trees, the branches, the starfruits and the stem sections are code art; the farmer is only ever a pair
of gloved adult hands); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "flow"
(Flow Rush, the theme map's style for plant and human systems, P5 EP15-21, tint "water" for plants; the script names none).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script had Momo read all four): card 1
(3.8a, food above the cut cannot be transported) MOMO (her cold-open idea and pick: the food piles up at the ring so the roots get extra; she
sees in s103 that the food cannot pass the ring); card 2 (3.8b, stored in the fruits) BASIL (he discovers it: "Bigger fruit. The food stays
up there."); card 3 (3.6, the food-carrying tubes transport food) BASIL (his notes said food and water travel in the same tubes: "Hmm.
Separate tubes. Noted."); card 4 (3.7, from the leaves to all parts) PIP (he picked no water at once and learns it in the answer: "Um... the
water gets past. The food does not. Got it."). Never Heart.
THE SHELF, THE READ-ALONG AND THE COMB are the P5 list 15 (TheOneApp spell-words.js), in the order first said (the shelf pops in that order
and the read-along reads it in the same order): RING (o001, Momo's cold-open line, as the script's shelf note), WATER-CARRYING TUBES (z104),
FOOD-CARRYING TUBES (z105) and SEPARATE (z107) in the ZOOM IN!, WILT (s106) in the side by side.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s).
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
KEYWORDS = ["Ring", "Water-carrying tubes", "Food-carrying tubes", "Separate", "Wilt"]   # = the P5 spelling list 15 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    # a sentence too long for one line under 8 s (2.14) is read as two lines, line_id and line_id + "b" (the card shows the one sentence; P5 EP7)
    po = {"pron": pron} if pron else {}
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the park by the void deck; a young tree with a thin ring of bark scraped off near the bottom of its trunk (a grass
 #      trimmer's mark); Momo ties a bright ribbon bow just above the ring (TWIRL!); WHY DOES A RINGED BRANCH GROW BIGGER FRUIT? from the first
 #      frame; Basil and Pip have come in (a cut); Heart arrives. RING pops at "ring" in Momo's line (the script's shelf note).
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", M, "A party ribbon! The food piles up at this ring, so the roots get extra!", {"pre": .2, "post": 2.2, "kw": [["oribbon", "ribbon"], ["kwring", "ring"], ["oextra", "extra"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... a cut like that? The water stops at once, surely?", o(pre=.45, post=.3, kw=[["owater", "water"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... what happens when a ring of bark is removed? Let's investigate!", o(pre=.3, post=.6, kw=[["hring", "ring"], ["hinv", "investigate"]])),
 # ---- the one pick: a thin ring near the base of a young tree's trunk: what happens to the roots?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Like Momo's tree: a thin ring of bark is removed near the bottom of a young tree's trunk.", o(pre=.5, post=.3, kw=[["lring", "ring"], ["ltrunk", "trunk"]])),
 ("say", "l103", H, "The leaves are above the ring. After some weeks, what happens to the roots?", o(pre=.5, post=.3, kw=[["lleaves", "leaves"], ["lweeks", "weeks"], ["lroots", "roots"]])),
 ("say", "l104", H, "Extra food, lack food, or no water at once?", o(pre=.5, post=.3, kw=[["c1", "extra"], ["c2", "lack"], ["c3", "no"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 3, Momo 1, Basil 2)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "Three. Um... a cut stops the water?", o(pre=.2, kw=[["p3w", "water"]])),
 ("say", "p102", M, "One! The food piles up at the ring, right by the roots!", o(pre=.45, kw=[["p1f", "food"]])),
 ("say", "p103", B, "Two. They lack food. The food can't get past. Obviously.", o(pre=.45, post=.4, kw=[["p2l", "lack"]])),
 # ---- ZOOM IN! (camera move 1): first the clue (the cut-away starfruit sapling: the sunlit leaves make food; ROOTS · STEM · FRUITS need food);
 #      the dive onto the stem, cut across under a magnifying glass (ASK AN ADULT by the knife); the blue tubes close (WATER-CARRYING TUBES
 #      pops); the orange tubes close (FOOD-CARRYING TUBES pops); Momo: in the roots and leaves too?; three small sections ROOT · STEM · LEAF
 #      (SEPARATE pops)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. The leaves make food.", o(pre=.2, post=.2, kw=[["zleaves", "leaves"], ["zmake", "make"]])),
 ("say", "z101b", H, "But the roots, the stem and the fruits need food too.", o(pre=.4, post=.3, kw=[["zroots", "roots"], ["zstem", "stem"], ["zfruits", "fruits"], ["zneed", "need"]])),
 ("say", "z102", H, "So how does the food get there? ZOOM IN!", o(pre=.5, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the stem, cut across
 ("say", "z103", H, "Cut across a stem and look closely. Two kinds of tubes!", o(pre=.4, post=.3, kw=[["zcut", "cut"], ["zlook", "closely"], ["ztwo", "two"]])),
 ("say", "z104", H, "These are water-carrying tubes. They carry water and mineral salts up from the roots.", o(pre=.5, post=2.0, term=["water-carrying"], kw=[["kwwct", "water-carrying"], ["zmin", "mineral"], ["zup", "up"]])),
 ("say", "z105", H, "And these are food-carrying tubes. They transport food in plants.", o(pre=.5, post=2.0, term=["food-carrying"], kw=[["kwfct", "food-carrying"], ["zfood", "food"]])),
 ("say", "z106", M, "Two kinds! In the roots and leaves too?", o(pre=.45, post=.3, kw=[["zkinds", "kinds"]])),
 ("say", "z107", H, "Yes! Two separate kinds, in the roots, the stem and the leaves.", o(pre=.5, post=2.0, term=["separate"], kw=[["kwsep", "separate"], ["zr", "roots"], ["zs", "stem"], ["zl", "leaves"]])),
 # ---- THE RIDE DOWN A FOOD-CARRYING TUBE (camera move 2): the Flow Rush shrink into a sunlit leaf; inside the leaf (BLOOP!); into a
 #      food-carrying tube with the orange food dots (WHOOSH!); down the stem to the roots (ZOOOM!), a blue water-carrying tube beside going UP;
 #      Pip and Momo at a branching; to the fruits and the flowers (PLOP!); the whole plant: orange paths to every part, blue paths up; Momo:
 #      every part, time to go!; the Flow Rush POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the food from a leaf!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Inside a leaf. Very green. Obviously.", o(pre=.4, kw=[["rleaf", "leaf"]])),
 ("say", "r103", H, "The leaf makes food. In we go, into a food-carrying tube!", o(pre=.5, post=.3, kw=[["rmakes", "makes"], ["rtube", "tube"]])),
 ("say", "r104", H, "Down the stem, all the way to the roots!", o(pre=.5, post=.3, kw=[["rstem", "stem"], ["rroots", "roots"]])),
 ("say", "r105", P, "Um... and some food goes to the fruits?", o(pre=.45, kw=[["rfruits", "fruits"]])),
 ("say", "r106", H, "To the fruits, the flowers, the stem: every part!", o(pre=.5, post=.3, kw=[["rfr", "fruits"], ["rfl", "flowers"], ["revery", "every"]])),
 ("say", "r107", H, "Food is transported by food-carrying tubes from the leaves to all parts of a plant.", o(pre=.5, post=.4, kw=[["rleaves", "leaves"], ["rall", "all"]])),
 ("say", "r108", M, "Every part! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: NO RING vs THIN RING (two starfruit branches); the ring close (the orange tubes cut, the blue run on); the food dots pile
 #      up above the ring and go into the fruits; card 1 (Momo); THIRTY DAYS LATER, 46 MM vs 56 MM; Basil: the food stays up there; card 2
 #      (Basil); the DEEP CUT: the leaves above WILT, its fruit 40 MM
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. Two branches: one with no ring, one with a thin ring of bark removed.", o(pre=.2, post=.3, kw=[["sside", "side"], ["snor", "no"], ["sthin", "thin"]])),
 ("say", "s102", H, "The thin ring removes the food-carrying tubes there. The water-carrying tubes stay.", o(pre=.5, post=.3, kw=[["sfood", "food-carrying"], ["swater", "water-carrying"], ["sstay", "stay"]])),
 ("say", "s103", H, "Food from the leaves above can't pass the ring, so it goes into the fruits above it.", o(pre=.5, post=.3, kw=[["spass", "pass"], ["sfruits", "fruits"]])),
 *card(1, "m101", "Food from the leaves above the cut cannot be transported to other parts of the tree.", M),
 ("wait", .25),
 ("say", "s104", H, "Thirty days later: forty-six millimetres with no ring, fifty-six with a ring!", o(pre=.2, post=.3, kw=[["s30", "thirty"], ["s46", "forty-six"], ["s56", "fifty-six"]])),
 ("say", "s105", B, "Bigger fruit. The food stays up there.", o(pre=.45, post=.3, kw=[["sbig", "bigger"]])),
 *card(2, "m102", "Food is then transported and stored in the fruits.", B),
 ("wait", .25),
 ("say", "s106", H, "But cut too deep, and the water-carrying tubes go too. The leaves above wilt.", o(pre=.2, post=3.0, term=["wilt"], kw=[["sdeep", "deep"], ["sgo", "go"], ["kwwilt", "wilt"]])),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 3 (EP12 line 3, EP13 line 2, EP14 line 1): "Food and water travel in the same tubes."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: the leaves make food for the whole plant.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: water-carrying tubes carry water and mineral salts.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: food and water travel in the same tubes.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Two kinds of tubes! Food and water travel in separate tubes.", o(pre=.2, kw=[["strike", "kinds"], ["fixw", "food"]])),
 ("say", "n105", B, "Hmm. Separate tubes. Noted.", o(pre=.5, kw=[["nnoted", "noted"]])),
 ("say", "n106", P, "There are actually separate water-carrying and food-carrying tubes found in plants.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 *card(3, "m103", "The food-carrying tubes transport food in plants.", B),
 # ---- THE ANSWER: card 2 lights; the young tree: the orange food dots stop at the ring, the roots paler, the blue water dots still rise;
 #      YOU +1, Basil +1; Pip: got it; card 4 (Pip)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what happens to the roots below the ring? Number two: they lack food!", o(pre=.2, kw=[["anumber", "number"], ["a2", "two"]])),
 ("say", "a102", H, "Food from the leaves can't pass the ring to reach them. Water still flows up.", o(pre=.6, kw=[["afood", "food"], ["apass", "pass"], ["awater", "water"]])),
 ("say", "a103", H, "Picked two? You win a point, and so does Basil!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "Um... the water gets past. The food does not. Got it.", o(pre=.5, post=.3, kw=[["agot", "got"]])),
 *card(4, "m104", "Food is transported by food-carrying tubes from the leaves to all parts of a plant.", P),
 # ---- THE PAYOFF: a short WIDE in the park: Momo clips a plastic tree guard round another young tree's trunk (CLICK!); then the MEDIUM
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.4),
 ("say", "y101", M, "So THAT's how! A tree guard keeps the bark whole, so food reaches the roots!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["yguard", "guard"], ["ybark", "bark"], ["yroots", "roots"]])),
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
