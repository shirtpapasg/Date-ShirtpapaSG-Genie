"""script.py: P5 EP7 "Flowering Plants: Pollination to Germination, Seeds and Spores | What Comes First? | P5 EP7", a NEW TheOneApp,
Explained episode for P5 EP7 (3 Dec 2026; no old video on this topic: the old P5 no. 7 Lfl_1J8Wgjo is the ice video and stays live). Built
line for line from the build-ready script (vault Plans/videos/P5-new/p5_ep07_explained_script.md, v3-v6: cold open, cards spread out,
like-and-subscribe end): the cold open in the school garden under the mango tree (Basil plants a tiny mango flower, stalk down, in a pot of
soil: "Mango flowers have seeds in them already. Plant one, get a tree. Obviously."; Pip and Momo come in; Heart: "Hello, I'm Heart! Hmm...
from flower to mango, what comes first? Let's investigate!"); two Mark Sentence cards each ALONE (card 1 after the side by side, card 2 after
the answer); the spot the mistake on Pip's notes, THREE statements (teacher, 1 Dec), the wrong one FIRST this time ("Seed dispersal happens
before fertilisation." -> "after fertilisation"), Momo reads the mark sentence; THE PAYOFF (Basil plants a real mango seed, the old flower set
aside); the like and subscribe line after "Now you know!". No GLITCH; no costumes; no guest (the mango tree, the fruit bat, the bulbul, the
fern and the moss are code art); the buddies wear no items. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style
"warp" (Sparkle Warp: reproduction, the theme map's P5 EP1-8 style; the script names none), into the story loop.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it): card 1 (spores) MOMO ("Then how does it make
new ferns?": she asked); card 2 (the four processes) BASIL ("Seeds aren't always there. They're made. Noted.": he had it wrong). Never Heart.
THE SHELF AND THE READ-ALONG are the new P5 list 7 (TheOneApp spell-words.js): POLLINATION, FERTILISATION, SEED DISPERSAL, GERMINATION, SPORES,
FERN (the script's comb and read-along order); the four process pills pop in the ZOOM IN! (z102, z103, z106, z107), FERN (s101) and SPORES
(s104) in the side by side.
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
KEYWORDS = ["Pollination", "Fertilisation", "Seed dispersal", "Germination", "Spores", "Fern"]   # = the new P5 spelling list 7 (TheOneApp spell-words.js), the script's read-along order

def card(n, line_id, text, who=B):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it (card 1 Momo: "Then how does it make new
    # ferns?"; card 2 Basil: "Seeds aren't always there. They're made. Noted.")
    # a sentence too long for one line under 8 s (1.23) is read as two lines, line_id and line_id + "b" (the card shows the one sentence)
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the school garden under the mango tree; Basil plants a tiny mango flower, stalk down, in a pot of soil (PAT-PAT!); a
 #      ripe mango on a plate beside the pot; FROM FLOWER TO MANGO: WHAT COMES FIRST? from the first frame; Pip and Momo have come in (a cut);
 #      Heart arrives. No key word pops in the cold open (the shelf is hidden there).
 ("scene", "hook"), ("wait", .8),
 ("say", "o001", B, "Mango flowers have seeds in them already. Plant one, get a tree. Obviously.", {"pre": .2, "post": .3, "kw": [["oplant", "plant"], ["otree", "tree"]]}),
 ("say", "o002", P, "Basil, what are you doing?", o(pre=.5)),
 ("say", "o003", M, "Ooh! It'll sprout first, and then make the seeds!", o(pre=.45, kw=[["osprout", "sprout"]])),
 ("say", "o004", P, "Um... can a flower grow like a seed?", o(pre=.45, post=.3, kw=[["olike", "like"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... from flower to mango, what comes first? Let's investigate!", o(pre=.3, post=.6, kw=[["hfirst", "first"], ["hinv", "investigate"]])),
 # ---- the one pick: a bird eats a juicy berry and drops its seed far away: what must already have happened?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "A bird eats a juicy berry, then drops its seed in a park, far away.", o(pre=.5, post=.3, kw=[["lberry", "berry"], ["ldrops", "drops"], ["lpark", "park"]])),
 ("say", "l103", H, "To make that seed, what must already have happened?", o(pre=.5, post=.3, kw=[["lseed", "seed"]])),
 ("say", "l104", H, "Pollination and fertilisation, germination only, or nothing at all?", o(pre=.5, post=.3, kw=[["c1", "pollination"], ["c2", "germination"], ["c3", "nothing"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 2, Basil 3, Pip 1)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "Two! Germination! Sprouting comes first, then seeds!", o(pre=.2, kw=[["p1sprout", "sprouting"]])),
 ("say", "p102", B, "Three. Seeds are always there, in flowers and fruits. Obviously.", o(pre=.45, kw=[["p2obv", "obviously"]])),
 ("say", "p103", P, "One. Um... a seed comes from a fertilised ovule. So, pollination, then fertilisation.", o(pre=.45, post=.4, kw=[["p3um", "um"], ["p3so", "so"]])),
 # ---- ZOOM IN! (camera move 1): the dive onto a cluster of mango flowers; POLLINATION; FERTILISATION; ovule -> seed, ovary -> fruit; Momo: the
 #      mango is the ovary!; SEED DISPERSAL (a fruit bat); GERMINATION; Basil counts four
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive onto a cluster of mango flowers
 ("say", "z102", H, "First, pollination. Pollen grains are transferred from an anther to a stigma.", o(pre=.4, post=.3, term=["pollination"], kw=[["kwpoll", "pollination"], ["zanther", "anther"], ["zstigma", "stigma"]])),
 ("say", "z103", H, "Next, fertilisation. The male and female reproductive cells fuse in an ovule.", o(pre=.5, post=.3, term=["fertilisation"], kw=[["kwfert", "fertilisation"], ["zfuse", "fuse"]])),
 ("say", "z104", H, "The ovule develops into a seed. The ovary develops into a fruit.", o(pre=.5, post=.3, kw=[["zseed", "seed"], ["zovary", "ovary"], ["zfruit", "fruit"]])),
 ("say", "z105", M, "So the mango is the ovary!", o(pre=.45, kw=[["zmango", "mango"]])),
 ("say", "z106", H, "Then, seed dispersal. A fruit bat carries the mango away, and drops the seed.", o(pre=.5, post=.3, term=["seed dispersal"], kw=[["kwdisp", "seed"], ["zbat", "bat"], ["zdrop", "drops"]])),
 ("say", "z107", H, "Last, germination. With water, air and warmth, the seed grows into a young plant.", o(pre=.5, post=.3, term=["germination"], kw=[["kwgerm", "germination"], ["zwater", "water"], ["zyoung", "young"]])),
 ("say", "z108", B, "Pollination, fertilisation, seed dispersal, germination. Four!", o(pre=.45, post=.3, kw=[["zb1", "pollination"], ["zb2", "fertilisation"], ["zb3", "seed"], ["zb4", "germination"], ["zfour", "four"]])),
 # ---- THE RIDE ROUND THE STORY LOOP (camera move 2): the Sparkle Warp shrink into a little cart on the loop track; pollination, then
 #      fertilisation; Momo: no pollination?; the track dims link by link (CLUNK!); back on track; seed dispersal, germination, flowers again
 #      (WHEEE!); goodbye; the Sparkle Warp POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the story, all the way round!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rround", "round"]])),
 ("mark", "shrinkmove"), ("wait", 1.85),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", P, "Um... seat belts on!", o(pre=.4, kw=[["rbelt", "belts"]])),
 ("say", "r103", H, "Pollination, then fertilisation. Each process needs the one before.", o(pre=.5, post=.2, kw=[["rpoll", "pollination"], ["rfert", "fertilisation"], ["rneeds", "needs"]], **RIDE)),
 ("say", "r104", M, "What if there's no pollination?", o(pre=.45, kw=[["rif", "if"]])),
 ("say", "r105", H, "Then no fertilisation. No fertilisation, no seed. Nothing to disperse or germinate.", o(pre=.5, kw=[["rnof", "fertilisation"], ["rnof2", "fertilisation", 1], ["rnoseed", "seed"], ["rnothing", "nothing"]], **RIDE)),
 ("say", "r106", B, "The whole ride stops! Back on track, please.", o(pre=.45, kw=[["rstops", "stops"], ["rback", "back"]])),
 ("say", "r107", H, "Seed dispersal, then germination. The young plant grows up, and flowers again.", o(pre=.5, kw=[["rdisp", "dispersal"], ["rgerm", "germination"], ["ragain", "again"]], **RIDE)),
 ("say", "r108", P, "Round and round! Time to go!", o(pre=.45, post=.6, kw=[["rbye", "time"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: seeds or spores: the MANGO TREE vs a FERN on a rain tree trunk; NO FLOWERS, NO SEEDS; Momo: then how?; SPORES under the
 #      fronds; spores on the wind, MOSS; Basil: seeds or spores; card 1 (Momo)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side. The mango tree, and a fern on a rain tree trunk.", o(pre=.2, post=2.4, term=["fern"], kw=[["smango", "mango"], ["kwfern", "fern"]])),
 ("say", "s102", H, "The fern has no flowers, so it makes no seeds.", o(pre=.5, post=.3, kw=[["snoflow", "flowers"], ["snoseed", "seeds"]])),
 ("say", "s103", M, "Then how does it make new ferns?", o(pre=.45, kw=[["show", "how"]])),
 ("say", "s104", H, "Look under its leaves. These brown dots are full of spores.", o(pre=.5, post=2.4, term=["spores"], kw=[["sunder", "under"], ["sdots", "dots"], ["kwspore", "spores"]])),
 ("say", "s105", H, "Spores are carried by the wind, and grow into new ferns. Mosses use spores too.", o(pre=.5, post=.3, kw=[["swind", "wind"], ["snew", "new"], ["smoss", "mosses"]])),
 ("say", "s106", B, "So plants reproduce from seeds, or from spores.", o(pre=.45, post=.3, kw=[["sseeds", "seeds"], ["sspores", "spores"]])),
 *card(1, "m101", "Some plants, such as ferns and mosses, reproduce from spores instead of seeds.", M),
 # ---- SPOT THE MISTAKE: Pip's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50% guessing"),
 #      one wrong, this time line 1 (EP6 had it at line 2): "Seed dispersal happens before fertilisation."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", P, "My notes! One: seed dispersal happens before fertilisation.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", P, "Two: ferns and mosses reproduce from spores.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", P, "Three: the ovule develops into a seed.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "A seed forms only after fertilisation. So seed dispersal comes after it!", o(pre=.2, kw=[["strike", "seed"], ["fixw", "comes"]])),
 ("say", "n105", P, "Oops. Fertilisation first, then seed dispersal.", o(pre=.5, kw=[["noops", "oops"]])),
 ("say", "n106", M, "The processes involved in the sexual reproduction of flowering plants", o(pre=.5, post=0)),   # 1.23 is one sentence; read as two lines so each stays under 8 s (the strip shows the one sentence)
 ("say", "n106b", M, "include pollination, fertilisation, seed dispersal and germination.", o(pre=.2, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 1 lights; the loop: pollination and fertilisation done, seed dispersal now, germination next; YOU +1, Pip +1; Momo;
 #      Basil; card 2 (Basil)
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, what had already happened? Number one: pollination and fertilisation!", o(pre=.2, kw=[["anumber", "number"], ["a1", "pollination"]])),
 ("say", "a102", H, "A seed forms only after both. The bird is doing seed dispersal now.", o(pre=.6, kw=[["aboth", "both"], ["abird", "bird"], ["anow", "now"]])),
 ("say", "a103", H, "Picked one? You win a point, and so does Pip!", o(pre=.6, kw=[["coin", "point"]])),
 ("say", "a104", M, "So germination comes last. Next stop, sprouting!", o(pre=.5, kw=[["alast", "last"]])),
 ("say", "a105", B, "Seeds aren't always there. They're made. Noted.", o(pre=.5, kw=[["amade", "made"], ["anoted", "noted"]])),
 *card(2, "m102", ("The processes involved in the sexual reproduction of flowering plants", "include pollination, fertilisation, seed dispersal and germination."), B),
 # ---- THE PAYOFF: back under the mango tree, Basil plants a real mango seed in his pot (PAT-PAT!), the old flower set aside
 ("scene", "payoff"), ("wait", .3), ("mark", "yplant"), ("wait", 1.4),
 ("say", "y101", B, "So THAT's how! Pollinated, fertilised, a mango, then a seed. Now I plant it!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ymango", "mango"], ["yseed", "seed"], ["yplant2", "plant"]])),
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
