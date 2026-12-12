"""script.py: P5 EP20 "Transport in Plants and Humans: Separate Tubes, a Pump | Does a Tree Need a Heart? | P5 EP20", the NEW TheOneApp,
Explained episode for P5 EP20 (3 Dec 2026). There is NO old P5 video on this topic (no old P5 no. 20): a NEW upload, and in the app a NEW
entry no: 20 right after no. 19 on the 'Respiratory System' shelf (never an 'NB' entry). Built line for line from the build-ready script
(vault Plans/videos/P5-new/p5_ep20_explained_script.md, v3-v6: cold open, cards spread out, like-and-subscribe end): the cold open at a
park connector by a tall tembusu tree (Pip presses a toy stethoscope to its trunk, listening for its pump; SHHH!; DOES A TREE NEED A HEART?
from the first frame; Momo and Basil have come in; Heart: "Hello, I'm Heart! Hmm... does a tree need a heart, like you? Let's
investigate!"); TWO Mark Sentence cards, each ALONE (card 1 after the side by side; card 2 after the spot-the-mistake fix); the spot the
mistake on MOMO's notes, THREE statements (teacher, 1 Dec), the wrong one on LINE 2 (EP19 line 1): "A plant's tubes are blood vessels, like
ours." -> "A plant's tubes are water-carrying tubes and food-carrying tubes."; line 1 the script's ("Plants and humans both transport food
and water."), line 3 written at build time from the ZOOM IN! ("Blood carries digested food, water, oxygen and carbon dioxide."; 4.10; it
gives nothing of the pick away); Basil reads the mark sentence strip (4.11's second sentence, as the script); THE PAYOFF (a short WIDE at the
tembusu: Pip listens to his own chest (THUMP-THUMP!); then the MEDIUM: the stethoscope on his chest, then on the trunk: "So THAT's how!
Thump-thump: my heart is a pump. The tree is quiet. No pump!"); the like and subscribe line after "Now you know!". No GLITCH; no costumes;
no guest (the tembusu, the joggers, the twig section and the body outline are code art); the buddies wear no items (the toy stethoscope is
a prop held in Pip's talking painting, as EP19's bottle). The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style
"flow" (Flow Rush: the theme map's style for plant and human systems; the script names none), tint "blood" (a ride inside a blood vessel).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script had Pip read both): card 1 (4.11
a, "The transport systems in both plants and humans involve the transport of substances such as food and water.") BASIL (he worked out the
comparison in the side by side just before: "Two kinds of tubes, or one kind. Noted." and then the same job; he had thought blood just
flows by itself); card 2 (4.11 c, "The tubes in humans that help to transport substances are the blood vessels.") MOMO (she had it wrong
in her notes just before: a plant's tubes are blood vessels). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the new P5 list 20 (TheOneApp spell-words.js), in the order first said (the shelf pops in that
order and the read-along reads it in the same order): PUMP (o001, Pip's "its pump" in the cold open, as the script), TRANSPORT (l102, the
pick), SUBSTANCES (z101), SEPARATE TUBES (z103), BLOOD VESSELS (z105). (The script's list starts with transport, but pump is said first.)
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
KEYWORDS = ["Pump", "Transport", "Substances", "Separate tubes", "Blood vessels"]   # = the P5 spelling list 20 (TheOneApp spell-words.js), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    po = {"pron": pron} if pron else {}
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a park connector by day: Pip presses a toy stethoscope to the trunk of a tall tembusu tree (SHHH!); DOES A TREE
 #      NEED A HEART? from the first frame; Momo and Basil have come in (a cut); Heart arrives. PUMP pops at Pip's "its pump".
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", P, "Shh! Water has to get up this tall tree somehow. I'm listening for its pump!", {"pre": .2, "post": 2.4, "kw": [["oshh", "shh"], ["otall", "tall"], ["kwpump", "pump"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Trees don't need a pump. Neither do we. Blood just flows by itself. Obviously.", o(pre=.45, kw=[["oflows", "flows"]])),
 ("say", "o004", M, "Hmm. Hear anything yet?", o(pre=.45, post=.3, kw=[["ohear", "hear"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... does a tree need a heart, like you? Let's investigate!", o(pre=.3, post=1.2, kw=[["hheart", "heart", 1], ["hinv", "investigate"]])),
 # ---- the one pick: which of them has a pump?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Plants and humans both have a transport system.", o(pre=.5, post=2.4, term=["transport"], kw=[["lplants", "plants"], ["lhumans", "humans"], ["kwtransport", "transport"]])),
 ("say", "l103", H, "Which of them has a pump to move things along?", o(pre=.5, post=.4, kw=[["lpump", "pump"]])),
 ("say", "l104", H, "Both, neither, or only the human?", o(pre=.5, post=.4, kw=[["c1", "both"], ["c2", "neither"], ["c3", "only"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Basil 2, Momo 3: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... both? Water has to get up the tree somehow.", o(pre=.2)),
 ("say", "p102", B, "Two. Neither. Blood just flows by itself. Obviously.", o(pre=.45)),
 ("say", "p103", M, "Three! Only the human! The heart is our pump!", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the plant and the body side by side (SUBSTANCES pops); the trio by a potted sapling; ZOOM IN! (the dive onto a
 #      twig, cut across); the twig section: blue and orange tubes (SEPARATE TUBES pops); Momo: one for water, one for food!; a wrist, one blood
 #      vessel lit (BLOOD VESSELS pops); the blood vessel cut away with its riders
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. Both systems transport substances such as food and water to all parts.", o(pre=.2, post=2.4, term=["substances"], kw=[["zboth", "both"], ["kwsub", "substances"], ["zfood", "food"], ["zall", "all"]])),
 ("say", "z102", H, "So every part gets what it needs. ZOOM IN!", o(pre=.5, post=.1, kw=[["zneeds", "needs"], ["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto the twig
 ("say", "z103", H, "In a plant, there are separate tubes: water-carrying tubes and food-carrying tubes.", o(pre=.4, post=2.4, term=["separate"], kw=[["kwsep", "separate"], ["zwat", "water-carrying"], ["zfoodt", "food-carrying"]])),
 ("say", "z104", M, "Ooh! One kind for water, one for food!", o(pre=.45, post=.3, kw=[["zwater", "water"], ["zfood2", "food"]])),
 ("say", "z105", H, "In you, there are blood vessels. The blood in them carries many substances together.", o(pre=.45, post=2.4, term=["vessels"], kw=[["kwbv", "vessels"], ["zblood", "blood", 1], ["ztogether", "together"]])),
 ("say", "z106", H, "Digested food, water, oxygen and carbon dioxide, all in the blood.", o(pre=.45, post=.3, kw=[["zdf", "digested"], ["zwa", "water"], ["zox", "oxygen"], ["zco", "carbon"]])),
 # ---- THE RIDE INSIDE A BLOOD VESSEL (camera move 2): the stage, the big body outline, the wrist lit; the Flow Rush shrink into the blood
 #      vessel at the wrist; the trio tiny among the riders (SPLOOSH!; Basil: crowded); a surge on the heartbeat (THUMP-THUMP!, the small map);
 #      Pip and Momo hold on to a DIGESTED FOOD rider (a push with every beat!); the branching blood vessels (WHOOSH!; the map lights the
 #      loop); Momo: every part! time to go!; the Flow Rush POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride inside a blood vessel!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rride", "ride"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", B, "Crowded in here. Everything rides together.", o(pre=.4, kw=[["rcrowd", "crowded"], ["rtogether", "together"]])),
 ("say", "r103", H, "The heart pumps, and the blood surges along.", o(pre=1.86, post=.4, kw=[["rpumps", "pumps"], ["rsurges", "surges"]])),   # fix 12 Dec (audit): Heart no longer SAYS "Thump!" (a sound word is a sound effect: the heartbeat sfx + the THUMP! word art in the gap before the line); pre +1.36 (x.75 = the 1.02 s "Thump!" took) keeps every later time
 ("say", "r104", P, "Um... a push with every beat!", o(pre=.45, post=.3, kw=[["rpush", "push"], ["rbeat", "beat"]])),
 ("say", "r105", H, "The blood vessels carry the blood to every part of the body, and back to the heart.", o(pre=.4, post=.4, kw=[["revery", "every"], ["rback", "back"], ["rheart", "heart"]])),
 ("say", "r106", M, "Every part! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: a plant's tubes and your blood vessels; card 1 (Basil)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: a plant's tubes and your blood vessels.", o(pre=.2, post=.4, kw=[["sside", "side"], ["splant", "plant's"], ["sves", "vessels"]])),
 ("say", "s102", H, "A plant has separate tubes: water and mineral salts in one kind, food in the other.", o(pre=.5, post=.4, kw=[["swater", "water"], ["sfood", "food"]])),
 ("say", "s103", H, "Your blood vessels carry everything together, in the blood.", o(pre=.5, post=.4, kw=[["severy", "everything"], ["sblood", "blood", 1]])),
 ("say", "s104", B, "Two kinds of tubes, or one kind. Noted.", o(pre=.3, post=.3, kw=[["stwo", "two"], ["sone", "one"]])),
 ("say", "s105", H, "But both carry substances to every part. The same job!", o(pre=.5, post=.4, kw=[["sboth", "both"], ["sjob", "job"]])),
 *card(1, "m101", "The transport systems in both plants and humans involve the transport of substances such as food and water.", B),
 # ---- SPOT THE MISTAKE: Momo's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2: "A plant's tubes are blood vessels, like ours."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", M, "My notes! One: plants and humans both transport food and water.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", M, "Two: a plant's tubes are blood vessels, like ours.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", M, "Three: blood carries digested food, water, oxygen and carbon dioxide.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Plants have no blood! Their tubes are water-carrying tubes and food-carrying tubes.", o(pre=.2, kw=[["strike", "blood"], ["fixw", "tubes"]])),
 ("say", "n105", M, "Oops! A tree with blood. Silly me.", o(pre=.5)),
 ("say", "n106", B, "The tubes in plants that help to transport substances are the food-carrying tubes and water-carrying tubes.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 *card(2, "m102", "The tubes in humans that help to transport substances are the blood vessels.", M),
 # ---- THE ANSWER: card 3 lights; the heart PUMP | the tembusu NO PUMP; water rising up the tembusu's water-carrying tubes; YOU +1, Momo +1;
 #      Pip: trees are amazing
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which one has a pump? Number three: only the human!", o(pre=.2, kw=[["anumber", "number"], ["a3", "three"]])),
 ("say", "a102", H, "Your heart pumps your blood. A plant's transport system has no pump.", o(pre=.6, kw=[["aheart", "heart"], ["aplant", "plant's"], ["anopump", "pump"]])),
 ("say", "a103", H, "Water still travels up the tembusu's water-carrying tubes to its top leaves, with no heart at all.", o(pre=.5, kw=[["aup", "up"], ["atop", "top"], ["anoheart", "heart"]])),
 ("say", "a104", H, "Picked three? You win a point, and so does Momo!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a105", P, "Um... no pump at all? Trees are amazing.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: a short WIDE at the tembusu: Pip listens to his own chest (THUMP-THUMP!); then the MEDIUM: his chest, then the trunk (quiet)
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.5),
 ("say", "y101", P, "So THAT's how! Thump-thump: my heart is a pump. The tree is quiet. No pump!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ythump", "thump-thump"], ["yheart", "heart"], ["ytree", "tree"], ["yquiet", "quiet"], ["ynopump", "pump", 1]])),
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
