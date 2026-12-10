"""script.py: P6 EP4 "Starch and the Iodine Test: Blue-Black, Light | Can a Leaf Prove It Made Food? | P6 EP4", the NEW TheOneApp, Explained
episode for P6 EP4 (10 Dec 2026). Built line for line from the build-ready script (vault Plans/videos/P6-new/p6_ep04_explained_script.md,
30 Nov 2026, v6 format) on the template ../p6ep03ex/ (copied; never edited). There is NO old P6 film on this topic (the P6-new README: EP4 is
a NEW entry, no. 4 in the app, no `was`); nothing old is touched.
The cold open on the classroom windowsill (Pip clips a strip of black paper over the middle of a leaf of a potted plant, like a little sunhat:
"shade helps it make more food"; CAN A LEAF PROVE IT MADE FOOD? and CLIP! from the first frame; Momo and Basil have come in; Heart: "Hello,
I'm Heart! Hmm... can a leaf prove it made food? Let's investigate!"); the pick (a destarched plant, one leaf half covered with black paper,
a day in the light, then iodine solution: which part turns blue-black? 1 the covered part (Pip, the cold open's wrong idea), 2 the whole leaf
(Momo), 3 only the uncovered parts (right: Basil)); ZOOM IN! on a sunlit leaf (SUGAR, then sugar into starch; card 1; potato and sweet potato;
the wet market; iodine solution brown -> blue-black; card 2); the ride into the half-covered leaf (Flow Rush, tint water, the README's P6 Ch 1
style); the side by side (a water plant with a lamp near and a lamp far: OXYGEN bubbles; more carbon dioxide, more bubbles); the spot the
mistake on BASIL's notes, THREE statements (teacher, 1 Dec; the script has two), the wrong one on LINE 2 ("The bubbles from the water plant
are carbon dioxide." -> "The bubbles from the water plant are oxygen."); line 1 the script's ("iodine solution turns blue-black where there
is starch"), line 3 written at build time from the zoom ("plants store starch in their leaves, stems and roots"; it gives nothing of the pick
away); Momo reads the mark sentence strip (1.12, as the script); THE PAYOFF (the same windowsill: Pip unclips the black paper (CLIP!) and turns
the pot so the leaf faces the sun: "So THAT's how! Leaves need light to make food. Off comes the sunhat!"); the like and subscribe line after
"Now you know!". No GLITCH; no costumes; no guest; the buddies wear no items and never run.
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact reads it): both cards PIP, as the script and the README ("Reads the cards: Pip"),
and the rule agrees: card 1 (1.13, "During photosynthesis, sugar is produced. Excess sugar produced is converted to starch.") straight after
"In light, a leaf makes sugar...": his cold-open idea (shade makes more food) is the one this puts right; card 2 (1.14, "The colour of iodine
solution changes from brown to blue-black in the presence of starch.") straight after the drop on the slice of sweet potato, the sweet potato
he asked about ("like the sweet potatoes at the wet market?"). Each read in two breaths (two voice lines, the card held whole). Never Heart,
never back to back (six lines and two close-ups between them).
THE SHELF AND THE READ-ALONG are the episode's KEY WORDS (the script's spell-words.js comb no. 4), in the order FIRST SAID: STARCH (l102, the
dark cupboard), IODINE SOLUTION and BLUE-BLACK (l104, the dropper), SUGAR (z102, the zoom), OXYGEN (s102, the near lamp). The script lists the
comb as sugar, starch, iodine solution, blue-black, oxygen; sugar is first said in the zoom, after the pick, so the shelf (and the read-along,
which reads the shelf pill by pill) starts with STARCH. No key word is said in the cold open.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line.
P6 words (README, binding): never particles, molecules or atoms; iodine colours are "brown" and "blue-black" only (never black or purple);
the leaf's colour-removing step is not shown (FLAG 1).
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
KEYWORDS = ["Starch", "Iodine solution", "Blue-black", "Sugar", "Oxygen"]   # = the episode's KEY WORDS comb (spell-words.js P6 no. 4), in the order first said (= the pop order = the shelf)

def card(n, line_id, text, who, text2=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact. text2: the sentence's second breath (its own voice line, <id>b)
    out = [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6)]
    if text2: return out + [("say", line_id, who, text, o(pre=.2, post=.25)), ("say", line_id + "b", who, text2, o(pre=.1, post=3.0))]
    return out + [("say", line_id, who, text, o(pre=.2, post=3.0))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: the classroom windowsill: Pip clips a strip of black paper over the middle of a leaf on a potted plant, like a little
 #      sunhat (CLIP!); CAN A LEAF PROVE IT MADE FOOD? from the first frame; Momo and Basil have come in (a cut); Heart arrives. No key word here.
 ("scene", "hook"), ("wait", .3),
 ("say", "o001", P, "A sunhat for this leaf! Um... shade helps it make more food.", {"pre": .1, "post": .5, "kw": [["osun", "sunhat"], ["oshade", "shade"], ["ofood", "food"]]}),
 ("say", "o002", M, "Pip, what are you doing?", o(pre=.5)),
 ("say", "o003", B, "Shade? Leaves love light. I think.", o(pre=.45, kw=[["olight", "light"]])),
 ("say", "o004", M, "Ooh, will the whole leaf still make food?", o(pre=.45, post=.3, kw=[["owhole", "whole"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... can a leaf prove it made food? Let's investigate!", o(pre=.3, post=1.2, kw=[["hprove", "prove"], ["hinv", "investigate"]])),
 # ---- the one pick: a plant kept in the dark for two days (no starch), one leaf half covered with black paper, a day in the light, iodine solution
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "A plant is kept in the dark for two days, so its leaves have no starch to start with.", o(pre=.5, post=2.4, term=["starch"], kw=[["ldark", "dark"], ["ltwo", "two"], ["lno", "no"], ["kwstarch", "starch"]])),
 ("say", "l103", H, "Then one leaf is half covered with black paper, and the plant sits in the light all day.", o(pre=.5, post=.4, kw=[["lhalf", "half"], ["lpaper", "paper"], ["llight", "light"], ["lday", "day"]])),
 ("say", "l104", H, "Iodine solution goes on the leaf. Which part turns blue-black?", o(pre=.5, post=2.4, term=["iodine", "blue-black"], kw=[["kwiodine", "iodine"], ["lwhich", "which"], ["kwblue", "blue-black"]])),
 ("say", "l105", H, "The covered part, the whole leaf, or only the uncovered parts?", o(pre=.5, post=.4, kw=[["c1", "covered"], ["c2", "whole"], ["c3", "uncovered"]])),
 ("say", "l106", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Pip 1, Momo 2, Basil 3: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", P, "One. Um... the covered part. It had shade to work in.", o(pre=.2)),
 ("say", "p102", M, "Two! It is one leaf, so all of it!", o(pre=.45)),
 ("say", "p103", B, "Three. Only where the light got in. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the trio by the plant on the sill; the dive into a sunlit leaf; sugar chips forming and joining into starch
 #      grains (SUGAR pops); card 1 (Pip); a potato and a sweet potato cut open (STEM, ROOT); Pip's close-up; the wet market; Basil's close-up;
 #      the iodine dropper bottle on a lab tray (a brown drop); a drop on a slice of sweet potato turns blue-black (DRIP!); card 2 (Pip)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into a sunlit leaf
 ("say", "z102", H, "In light, a leaf makes sugar. Extra sugar is changed into starch.", o(pre=.4, post=.6, term=["sugar"], kw=[["zlight", "light"], ["kwsugar", "sugar"], ["zextra", "extra"], ["zstarch", "starch"]])),
 *card(1, "m101", "During photosynthesis, sugar is produced.", P, "Excess sugar produced is converted to starch."),
 ("say", "z103", H, "Plants store starch in their leaves, stems and roots.", o(pre=.4, post=.4, kw=[["zstore", "store"], ["zleaves", "leaves"], ["zstems", "stems"], ["zroots", "roots"]])),
 ("say", "z104", P, "Um... like the sweet potatoes at the wet market?", o(pre=.45, post=.3)),
 ("say", "z105", H, "Yes! A sweet potato is a root full of starch.", o(pre=.45, post=.4, kw=[["zroot", "root"], ["zfull", "starch"]])),
 ("say", "z106", B, "And a potato is a stem. Surprising. Noted.", o(pre=.45, post=.3)),
 ("say", "z107", H, "To test for starch, we use iodine solution. It is brown.", o(pre=.45, post=.4, kw=[["ztest", "test"], ["ziodine", "iodine"], ["zbrown", "brown"]])),
 ("say", "z108", H, "Where there is starch, it turns blue-black.", o(pre=.45, post=.6, kw=[["zwhere", "starch"], ["zbb", "blue-black"]])),
 *card(2, "m102", "The colour of iodine solution changes from brown to blue-black", P, "in the presence of starch."),
 # ---- THE RIDE INTO THE HALF-COVERED LEAF (camera move 2): the plant in the light, the black paper on its leaf; the Flow Rush shrink into the
 #      leaf (tint water); the trio tiny at the edge of the paper's shadow (WHOOSH!); the uncovered part busy (light, sugar, starch grains);
 #      the covered part dim and empty; Basil and Pip at the line between light and shadow; the wave; the Flow Rush POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride into the half-covered leaf!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rhalf", "half-covered"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! It's bright here, and dark over there!", o(pre=.4, kw=[["rbright", "bright"], ["rdark", "dark"]])),
 ("say", "r103", H, "Where the light gets in, the leaf makes sugar, and stores the extra as starch.", o(pre=.5, post=.4, kw=[["rlight", "light"], ["rsugar", "sugar"], ["rstarch", "starch"]])),
 ("say", "r104", H, "Under the paper, there is no light. No sugar is made, so there is no starch.", o(pre=.45, post=.4, kw=[["runder", "under"], ["rnolight", "light"], ["rnosugar", "sugar"], ["rnostarch", "starch"]])),
 ("say", "r105", B, "No light, no food. Noted.", o(pre=.45, post=.3)),
 ("say", "r106", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: the same water plant, a lamp near and a lamp far; OXYGEN bubbles; more carbon dioxide, more bubbles; Momo counts
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: the same water plant, with a lamp near, and a lamp far.", o(pre=.2, post=.4, kw=[["sside", "side"], ["snear", "near"], ["sfar", "far"]])),
 ("say", "s102", H, "Bubbles of oxygen come off the leaves. Lamp near: lots of bubbles!", o(pre=.5, post=.6, term=["oxygen"], kw=[["kwox", "oxygen"], ["snear2", "near"], ["slots", "lots"]])),
 ("say", "s103", H, "Lamp far: fewer bubbles. Less light, slower photosynthesis.", o(pre=.5, post=.4, kw=[["sfar2", "far"], ["sfewer", "fewer"], ["sslower", "slower"]])),
 ("say", "s104", H, "More carbon dioxide in the water gives more bubbles too.", o(pre=.5, post=.4, kw=[["smore", "carbon"], ["smoreb", "bubbles"]])),
 ("say", "s105", M, "Ooh! Count the bubbles, and you can see the speed!", o(pre=.45, post=.4, kw=[["scount", "count"]])),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, LINE 2 (the script's): "The bubbles from the water plant are carbon dioxide."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: iodine solution turns blue-black where there is starch.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: the bubbles from the water plant are carbon dioxide.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: plants store starch in their leaves, stems and roots.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "Those bubbles are oxygen! The plant gives out oxygen in photosynthesis.", o(pre=.2, kw=[["strike", "bubbles"], ["fixw", "oxygen"]])),
 ("say", "n105", B, "Hmm. Oxygen, not carbon dioxide. Noted.", o(pre=.5)),
 ("say", "n106", M, "Plants use light, water and carbon dioxide to produce sugar and oxygen during photosynthesis.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; the tested leaf (the uncovered ends blue-black, the middle brown); the trio round it (PROOF!); YOU +1,
 #      Basil +1; Pip: no light, no starch
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which part turns blue-black? Number three: only the uncovered parts!", o(pre=.2, kw=[["anumber", "number"], ["a3", "three"], ["aunc", "uncovered"]])),
 ("say", "a102", H, "They got light, made sugar and stored it as starch. So they turn blue-black.", o(pre=.6, kw=[["alight", "light"], ["asugar", "sugar"], ["astarch", "starch"], ["abb", "blue-black"]])),
 ("say", "a103", H, "The covered part got no light and made no starch. It stays brown.", o(pre=.5, kw=[["acov", "covered"], ["anostarch", "starch"], ["abrown", "brown"]])),
 ("say", "a104", H, "That is the proof: the leaf made food only where it had light.", o(pre=.5, kw=[["aproof", "proof"], ["aonly", "only"]])),
 ("say", "a105", H, "Picked three? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a106", P, "Um... no light, no starch. Got it.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: back on the classroom windowsill (a cut): Pip unclips the black paper (CLIP!) and turns the pot so the leaf faces the sun
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.6),
 ("say", "y101", P, "So THAT's how! Leaves need light to make food. Off comes the sunhat!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ylight", "light"], ["yfood", "food"], ["yoff", "off"]])),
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
