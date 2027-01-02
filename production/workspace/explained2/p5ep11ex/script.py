"""script.py: P5 EP11 "Evaporation: Temperature, Surface Area, Wind | Where Did the Water in the Laundry Go? | P5 EP11", a NEW
TheOneApp, Explained episode for P5 EP11 (3 Dec 2026). There is no old P5 video on evaporation: the app gets a NEW no. 11 entry (no `was`).
Built line for line from the build-ready script (vault Plans/videos/P5-new/p5_ep11_explained_script.md, v3-v6: cold open, cards spread out,
like-and-subscribe end): the cold open on the HDB corridor by day (Basil stands his wet towel, rolled up tight, on its end on a stool like a
tower: "A tall towel tower. Tall things dry faster. Obviously."; Momo and Pip come in; Heart: "Hello, I'm Heart! Hmm... where does the water in
wet laundry go? Let's investigate!"); FOUR Mark Sentence cards, each ALONE (card 1 in the ride straight after the gust of wind, card 2 in the side
by side straight after the lamp test, card 3 after the side by side, card 4 after the answer); the spot the mistake on Momo's notes, THREE
statements (teacher, 1 Dec), the wrong one on LINE 2 (EP8 line 3, EP9 line 2, EP10 line 1): "Water can only evaporate when it boils." ->
"Water can evaporate at any temperature."; Basil reads the mark sentence strip (2.11, first sentence); THE PAYOFF (Basil spreads his towel flat
on the laundry rack in the breeze: "So THAT's how! Spread out in the breeze, and it's dry by lunch!"); the like and subscribe line after "Now
you know!". No GLITCH; no costumes; no guest (the laundry poles, the towel, the plate and the glass, the puddle, the paper towels, the lamp, the
fan and the balance are code art); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style
"bubble" (Bubble Pop: the theme map's style for the water cycle, P5 EP9-14; the script names none), onto a leaf boat on a puddle.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it): card 1 (wind) PIP (he had it wrong, "the same
water, so the same time", and discovers it in the ride just before: "Um... the puddle's edge is moving in!", then the gust makes it faster);
card 2 (a higher surrounding temperature) PIP (the same: he watched the puddle shrink as its water gained heat from the warm surroundings, the
lamp test shows it in grams); card 3 (the three factors) BASIL (he sums up what he discovered just before: "Warmer, wider, windier: a higher
rate of evaporation!"); card 4 (a larger exposed surface area) BASIL (he had it wrong, "Tall things dry faster", picked the tall glass, and
says just before: "Tall doesn't mean fast. Noted."). The script had Pip read all four. Never Heart.
THE SHELF AND THE READ-ALONG are the P5 list 11 (TheOneApp spell-words.js): EVAPORATION, SURFACE, TEMPERATURE, RATE OF EVAPORATION, EXPOSED
SURFACE AREA, WIND (the script's comb and read-along order); popping where the script's shelf note puts them: EVAPORATION (z102,
"evaporates"), TEMPERATURE and SURFACE (z104) in the ZOOM IN!, WIND (r105) in the ride, EXPOSED SURFACE AREA (Momo, s105) and RATE OF
EVAPORATION (Basil, s107) in the side by side.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec: "Basil mouth not moving as he speaks"): a buddy who speaks in a shot is never drawn with keepPose,
so lib.js always swaps to the talking sprite (lip-sync) for the line.
Long lines are voiced as two lines at a sentence break where needed (no line over 8 s; the picture may cut between them).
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
KEYWORDS = ["Evaporation", "Surface", "Temperature", "Rate of evaporation", "Exposed surface area", "Wind"]   # = the P5 spelling list 11 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

Z100 = {"100 °C": "one-hundred degrees-Celsius"}
SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the HDB corridor by day; Basil stands his wet towel, rolled up tight, on its end on a stool like a tower (DRIP!);
 #      WHERE DID THE WATER IN THE LAUNDRY GO? from the first frame; Momo and Pip have come in (a cut); Heart arrives. No key word.
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "A tall towel tower. Tall things dry faster. Obviously.", {"pre": .2, "post": .3, "kw": [["otall", "tall"], ["otower", "tower"], ["oobv", "obviously"]]}),
 ("say", "o002", M, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... rolled or spread out, it's the same water. Same time?", o(pre=.45, kw=[["orolled", "rolled"], ["osame", "same"]])),
 ("say", "o004", M, "Hmm. It still looks very wet.", o(pre=.45, post=.3, kw=[["owet", "wet"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... where does the water in wet laundry go? Let's investigate!", o(pre=.3, post=.6, kw=[["hlaundry", "laundry"], ["hinv", "investigate"]])),
 # ---- the one pick: the same water in a wide plate and in a tall, narrow glass, on one table: which is dry first?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Pour the same amount of water into a wide plate, and into a tall, narrow glass.", o(pre=.5, post=.3, kw=[["lplate", "plate"], ["lglass", "glass"]])),
 ("say", "l103", H, "They sit on the same table. Which one is dry first?", o(pre=.5, post=.3, kw=[["ltable", "table"], ["ldry", "dry"]])),
 ("say", "l104", H, "The tall glass, both at the same time, or the wide plate?", o(pre=.5, post=.3, kw=[["c1", "tall"], ["c2", "both"], ["c3", "wide"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Basil 1, Pip 2, Momo 3)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", B, "One. The glass. Tall things dry faster. Obviously.", o(pre=.2, kw=[["p1glass", "glass"]])),
 ("say", "p102", P, "Two. Um... the same water, so the same time?", o(pre=.45, kw=[["p2same", "same"]])),
 ("say", "p103", M, "Three! The plate! The water's all spread out!", o(pre=.45, post=.4, kw=[["p3plate", "plate"], ["p3spread", "spread"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto a wet school shirt on the laundry pole; the water evaporates (EVAPORATION pops), liquid water into
 #      water vapour, which cannot be seen (a dashed outline; Basil); at any temperature, at the exposed surface (TEMPERATURE, SURFACE pop);
 #      boiling only at 100 °C, all through the water
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the wet school shirt
 ("say", "z102", H, "The water in the shirt evaporates. It changes from liquid water into water vapour.", o(pre=.4, post=2.0, kw=[["kwevap", "evaporates"], ["zliquid", "liquid"], ["zvap", "vapour"]])),
 ("say", "z103", H, "Water vapour cannot be seen, so the water seems to disappear.", o(pre=.5, post=.3, kw=[["zseen", "seen"], ["zdis", "disappear"]])),
 ("say", "z103b", B, "But it's not gone. It's in the air!", o(pre=.45, post=.3, kw=[["zair", "air"]])),
 ("say", "z104", H, "Evaporation happens at any temperature, at the exposed surface of the water.", o(pre=.5, post=2.2, term=["temperature", "surface"], kw=[["kwtemp", "temperature"], ["kwsurf", "surface"], ["zany", "any"]])),
 ("say", "z105", H, "Boiling is different. It happens only at 100 °C, all through the water.", o(pre=.5, post=.3, pron=Z100, kw=[["zboil", "boiling"], ["z100", "100"], ["zall", "all"]])),
 # ---- THE RIDE ACROSS A PUDDLE (camera move 2): the Bubble Pop shrink onto a leaf boat on a puddle on the sunny, breezy school field (SPLOSH!);
 #      the water at the surface gains heat from the warm surroundings and evaporates (wiggly heat arrows in); Pip: the edge is moving in!; a
 #      gust of wind (WHOOSH!: WIND pops); card 1 (Pip); aground (BUMP!); Pip: and it never boiled!; the POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and sail across a puddle on the school field!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rsail", "sail"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ahoy! Sunny and breezy today!", o(pre=.4, kw=[["rahoy", "ahoy"], ["rsun", "sunny"]])),
 ("say", "r103", H, "The water at the surface gains heat from the warm surroundings, and evaporates.", o(pre=.5, post=.3, kw=[["rgains", "gains"], ["rwarm", "warm"], ["revap", "evaporates"]])),
 ("say", "r104", P, "Um... the puddle's edge is moving in!", o(pre=.45, kw=[["redge", "edge"]])),
 ("say", "r105", H, "A gust of wind! Now the water evaporates even faster.", o(pre=.5, post=2.2, term=["wind"], kw=[["kwwind", "wind"], ["rfaster", "faster"]])),
 *card(1, "m101", "When there is wind, the rate of evaporation is higher.", P, {"wind,": "wind..."}),
 ("wait", .2),
 ("say", "r106", B, "We've run aground. Abandon ship!", o(pre=.4, kw=[["rabandon", "abandon"]])),
 ("say", "r107", P, "And it never boiled! Time to go!", o(pre=.45, post=.4, kw=[["rboiled", "boiled"], ["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a fair test on paper towels (AB 2.4, bench 2.4, 10 minutes); the variable chips; the lamp test (6.5 g vs 3.5 g); card 2
 #      (Pip); flat vs folded (6.0 g vs 3.0 g); Momo (EXPOSED SURFACE AREA pops); the fan (7.5 g vs 3.5 g, WHIRR!); Basil (RATE OF EVAPORATION
 #      pops); card 3 (Basil)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side, a fair test. Two wet paper towels, the same size and type.", o(pre=.2, post=.3, kw=[["sfair", "fair"], ["stwo", "two"], ["ssize", "size"]])),
 ("say", "s102", H, "We change only one variable each time, and keep the others constant.", o(pre=.5, post=.3, kw=[["svar", "variable"], ["sconst", "constant"]])),
 ("say", "s103", H, "Near a lamp, a towel lost six and a half grams. Further away, three and a half.", o(pre=.5, post=.6, kw=[["slamp", "lamp"], ["s65", "six"], ["s35", "three"]])),
 *card(2, "m102", "When the surrounding temperature is higher, the rate of evaporation of water is higher.", P),
 ("wait", .2),
 ("say", "s104", H, "Spread flat, a towel lost six grams. Folded, only three.", o(pre=.3, post=.3, kw=[["sflat", "flat"], ["s60", "six"], ["sfold", "folded"], ["s30", "three"]])),
 ("say", "s105", M, "Spread out, a larger exposed surface area!", o(pre=.45, post=2.2, kw=[["kwarea", "exposed"]])),
 ("say", "s106", H, "With a fan blowing on it, seven and a half grams. Without, three and a half.", o(pre=.5, post=.3, kw=[["sfan", "fan"], ["s75", "seven"], ["swo", "without"]])),
 ("say", "s107", B, "Warmer, wider, windier: a higher rate of evaporation!", o(pre=.45, post=2.2, kw=[["swarm", "warmer"], ["swide", "wider"], ["swind", "windier"], ["kwrate", "rate"]])),
 *card(3, "m103", "Temperature, exposed surface area and wind are factors that affect the rate of evaporation of water.", B),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2 (EP8 line 3, EP9 line 2, EP10 line 1): "Water can only evaporate when it boils."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: when there is wind, water evaporates faster.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: water can only evaporate when it boils.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: when the surrounding temperature is higher, water evaporates faster.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The laundry never boiled, and it dried! Water evaporates at any temperature.", o(pre=.2, kw=[["strike", "laundry"], ["fixw", "water"]])),
 ("say", "n105", M, "Oops. Any temperature, not only when it boils.", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", B, "Evaporation of water takes place at the exposed surface area of the water and at any temperature.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; the time-lapse (the plate dries first); YOU +1, Momo +1; Pip; Basil; card 4 (Basil)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which is dry first? Number three: the wide plate!", o(pre=.2, kw=[["anumber", "number"], ["a3", "wide"]])),
 ("say", "a102", H, "Same water, same table. But the plate gives it a larger exposed surface area.", o(pre=.6, kw=[["asame", "same"], ["alarger", "larger"]])),
 ("say", "a103", H, "Picked three? You win a point, and so does Momo!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", P, "Um... the same amount of water, but not the same time.", o(pre=.5, kw=[["atime", "time"]])),
 ("say", "a105", B, "Tall doesn't mean fast. Noted.", o(pre=.5, kw=[["anoted", "noted"]])),
 *card(4, "m104", "When the exposed surface area is larger, the rate of evaporation of water is higher.", B),
 # ---- THE PAYOFF: back on the HDB corridor, Basil spreads his towel flat on the laundry rack in the breeze (FLAP!); it dries
 ("scene", "payoff"), ("wait", .3), ("mark", "ytowel"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! Spread out in the breeze, and it's dry by lunch!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ybreeze", "breeze"], ["ylunch", "lunch"]])),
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
