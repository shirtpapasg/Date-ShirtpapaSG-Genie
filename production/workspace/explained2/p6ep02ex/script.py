"""script.py: P6 EP2 "The Sun: Primary Source, Directly, Indirectly | Does Your Breakfast Run on Sunshine? | P6 EP2", the NEW TheOneApp,
Explained episode for P6 EP2 (10 Dec 2026), the first P6 episodes in the v6 Explained format (built beside P6 EP1 and EP3). Built line for
line from the build-ready script (vault Plans/videos/P6-new/p6_ep02_explained_script.md, 30 Nov 2026) on the template ../p5ep21ex/ (P5 EP21,
copied; the series level changed from P5 / Primary 5 to P6 / Primary 6 everywhere). In TheOneApp this episode takes over the old P6 no. 3
film "Every Bite Starts With The Sun" (OkNtVW2CH1A) IN PLACE as the new no. 2 (`was: 'OkNtVW2CH1A'`); the old film stays live on YouTube and
is never deleted or hidden (upload_ex.json: no 'replaces', no 'retire_old').
THE COLD OPEN: a breakfast table at home, the blinds pulled shut: Momo with her kaya toast in her paws, a soft-boiled egg in its cup beside it
("Breakfast time! Toast from wheat, an egg from a hen. No sunshine needed!"); DOES YOUR BREAKFAST RUN ON SUNSHINE? and SNAP! from the first
frame; Basil and Pip have come in (a cut); Heart: "Hello, I'm Heart! Hmm... does your breakfast run on sunshine? Let's investigate!".
TWO Mark Sentence cards, each ALONE (card 1 in the ZOOM IN!, straight after "The Sun gives the Earth two things: light and heat."; card 2 after
the side by side, read in two breaths on the one card, m102 + m102b, as P5 EP12's card 1). THE SPOT THE MISTAKE on BASIL's notes, THREE
statements (teacher, 1 Dec; the script had two: line 3 is written at build time from the side by side), the wrong one on LINE 2 this time
(P5 EP21 line 3): "The Sun gives the Earth light only." -> "The Sun provides the Earth with heat and light."; Pip reads the mark sentence strip
(1.8). THE PAYOFF: back at the breakfast table, the blinds snap open (SNAP!; Momo stays seated), sunshine pours in, her toast raised to the side ("So THAT's
how! The toast and the egg both go back to the Sun. Good morning, Sun!"); the like and subscribe line after "Now you know!". No GLITCH; no
costumes; no guest (the table, the wheat field, the hen, the lizard and the fox are code art; the hen never speaks); the buddies wear no items
and never run. The ride uses the shared SHRINK / POP! transition kit (../transitions.js), style "flow" (Flow Rush), tint "water": the style the
P6-new README proposes for Ch 1 Photosynthesis (EP1-EP5; FLAG: ../TRANSITIONS.md has no P6 row yet).
CARD READERS (teacher, 1 Dec: the buddy who LEARNT that fact in the beat just before reads it; the script's draft had Momo read both):
card 1 (1.6, "The Sun provides the Earth with heat and light.") MOMO (her cold-open idea was "No sunshine needed!"; the Sun's two gifts are
shown to her first); card 2 (1.7, "The Sun is the primary source of energy as living things get energy directly or indirectly from it.") PIP
(he asked "and a fox that eats the hen gets it indirectly too?" and Heart's "Yes! So the Sun is the primary source..." answers him; his pick,
"only the egg", rested on the hen sitting in the sunshine). Never Heart, never back to back.
THE SHELF, THE READ-ALONG AND THE COMB are the script's P6 comb no. 2, in the order first said (the shelf pops in that order and the read-along
reads it in the same order): LIGHT and HEAT (z102), DIRECTLY (z106), INDIRECTLY (z107), PRIMARY SOURCE (s106, said "primary source of energy";
FLAG 3). No key word is said in the cold open.
NO KEEPPOSE ON A SPEAKER (teacher, 3 Dec): a buddy who speaks in a shot is never drawn with keepPose, so lib.js always swaps to the talking
sprite (lip-sync) for the line. Momo's toast is drawn only on her sitting (talking) painting (p6e02art.js heldToast602).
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
 #   the grown-ups under the shared LIKE / bell / SUBSCRIBE beat (../subscribe_end.js, ../SUBSCRIBE.md); the script's own words
 ("say", "h1306", H, "Grown-ups, if this helped, like and subscribe for the next adventure!", {"pre": 2.0, "post": .3, "kw": [["klike", "like"], ["ksub", "subscribe"]]}),
 ("wait", 2.6)]
KEYWORDS = ["Light", "Heat", "Directly", "Indirectly", "Primary source"]   # = the P6 comb no. 2 (the script's spell-words.js block), in the order first said (= the pop order)

def card(n, line_id, text, who, pron=None):   # a Mark Sentence card (v6): the reader's own "Say it with me!", then the card read by that buddy, held about 2.5 s
    # the teacher, 1 Dec: each card is read by the buddy who LEARNT that fact in the beat just before it
    # a sentence too long for one line under 8 s (1.7) is read as two lines, line_id and line_id + "b" (the card shows the one sentence; P5 EP12)
    po = {"pron": pron} if pron else {}
    if isinstance(text, tuple): return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text[0], o(pre=.2, post=0)), ("say", line_id + "b", who, text[1], o(pre=.6, post=3.0))]
    return [("mark", f"card{n}"), ("wait", .2), ("say", f"m{n}s", who, "Say it with me!", o(pre=.5)), ("wait", .6), ("say", line_id, who, text, o(pre=.2, post=3.0, **po))]

SEQ1 = [
 # ---- 0:00 THE COLD OPEN: a breakfast table at home, the blinds pulled shut: Momo with her kaya toast, a soft-boiled egg beside it; DOES YOUR
 #      BREAKFAST RUN ON SUNSHINE? and SNAP! from the first frame; Basil and Pip have come in (a cut); Heart arrives. No key word said here.
 ("scene", "hook"), ("wait", .9),
 ("say", "o001", M, "Breakfast time! Toast from wheat, an egg from a hen. No sunshine needed!", {"pre": .2, "post": .5, "kw": [["otoast", "toast"], ["oegg", "egg"], ["osun", "sunshine"]]}),
 ("say", "o002", B, "Momo, what are you doing?", o(pre=.5)),
 ("say", "o003", P, "Um... maybe the egg has sunshine in it? Hens sit in the sun.", o(pre=.45, kw=[["ohens", "hens"]])),
 ("say", "o004", B, "Wheat is a plant. Plants and the Sun... hmm.", o(pre=.45, post=.3, kw=[["owheat", "wheat"]])),
 ("scene", "welcome"), ("wait", .2),
 ("say", "h005", H, "Hello, I'm Heart! Hmm... does your breakfast run on sunshine? Let's investigate!", o(pre=.3, post=1.2, kw=[["hheart", "heart"], ["hinv", "investigate"]])),
 # ---- the one pick: toast (wheat) and an egg (a hen): which got its energy from the Sun?
 ("scene", "pick"), ("wait", .2),
 ("say", "l101", H, "Here's the big question.", o(pre=.2, post=.2)),
 ("say", "l102", H, "Momo has toast and an egg. The bread comes from wheat. The egg comes from a hen.", o(pre=.5, post=.4, kw=[["lbread", "bread"], ["lwheat", "wheat"], ["lhen", "hen"]])),
 ("say", "l103", H, "Which one got its energy from the Sun?", o(pre=.5, post=.4, kw=[["lenergy", "energy"], ["lsun", "sun"]])),
 ("say", "l104", H, "Only the toast, only the egg, or both?", o(pre=.5, post=.4, kw=[["c1", "toast"], ["c2", "egg"], ["c3", "both"]])),
 ("say", "l105", H, "Show me one, two or three fingers!", o(pre=.6, post=.3, kw=[["f1", "one"], ["f2", "two"], ["f3", "three"]])),
 # ---- the lock-in (6.5 s: the ring, the ticks, the bell, LOCKED IN!)
 ("scene", "lock"), ("wait", .3), ("mark", "ring0"), ("wait", 6.0), ("mark", "bell"), ("wait", .9),
 # ---- the picks (Momo 1, Pip 2, Basil 3: the script's order)
 ("scene", "picks"), ("wait", .4),
 ("say", "p101", M, "One! Wheat is a plant. A hen is not a plant!", o(pre=.2)),
 ("say", "p102", P, "Two. Um... hens sit in the sunshine, don't they?", o(pre=.45)),
 ("say", "p103", B, "Three. Both. Everything goes back to the Sun. Obviously.", o(pre=.45, post=.4)),
 # ---- ZOOM IN! (camera move 1): the trio by the window; ZOOM IN! (the dive into a sunlit wheat field); the Sun a soft glow, LIGHT and HEAT
 #      pop; card 1 (Momo); the lizard on a warm rock (HEAT); the wheat leaf traps light (LIGHT); Pip: straight from the Sun?; a straight line
 #      from the Sun to the wheat (DIRECTLY pops); the hen at the edge of the field (INDIRECTLY pops)
 ("scene", "zoom"), ("wait", .25),
 ("say", "z101", H, "Let's find out. ZOOM IN on a wheat field!", o(pre=.2, post=.1, kw=[["zoomin", "zoom"], ["zfield", "field"]])),
 ("mark", "move"), ("wait", .75),                                   # CAMERA MOVE 1 of 2: the dive into the wheat field
 ("say", "z102", H, "The Sun gives the Earth two things: light and heat.", o(pre=.4, post=3.2, term=["light", "heat"], kw=[["ztwo", "two"], ["kwlight", "light"], ["kwheat", "heat"]])),
 *card(1, "m101", "The Sun provides the Earth with heat and light.", M),
 ("say", "z103", H, "Heat keeps living things warm enough to survive.", o(pre=.5, post=.4, kw=[["zheat", "heat"], ["zwarm", "warm"], ["zsurv", "survive"]])),
 ("say", "z104", H, "And light? The wheat traps it and uses it to make food.", o(pre=.5, post=.4, kw=[["zlight", "light"], ["ztrap", "traps"], ["zfood", "food"]])),
 ("say", "z105", P, "Um... so the wheat gets energy straight from the Sun?", o(pre=.45, post=.3, kw=[["zstraight", "straight"]])),
 ("say", "z106", H, "Yes! The wheat gets its energy directly from the Sun.", o(pre=.45, post=2.4, term=["directly"], kw=[["kwdirect", "directly"]])),
 ("say", "z107", H, "But a hen cannot make food. It gets the energy indirectly. Come and see!", o(pre=.5, post=1.4, term=["indirectly"], kw=[["zhen", "hen"], ["kwindirect", "indirectly"], ["zcome", "come"]])),
 # ---- THE RIDE FROM THE SUN TO BREAKFAST (camera move 2): the wheat field; the Flow Rush shrink into a wheat leaf (tint water); the trio on a
 #      ray of light sliding into the leaf (WHOOSH!); food chips stream down the stalk into the grains; a hen pecks the grain up (PECK!): WHEAT
 #      -> HEN; HEN -> EGG -> MOMO; Basil counts the chain; the trio wave; the Flow Rush POP! back
 ("scene", "ride"), ("wait", .25),
 ("say", "r101", H, "Shrink down, everyone, and ride the energy from the Sun!", o(pre=.2, post=.4, kw=[["shrink", "shrink"], ["rsun", "sun"]])),
 ("mark", "shrinkmove"), ("wait", 1.95),                             # CAMERA MOVE 2 of 2: the SHRINK IN of the transition kit
 ("say", "r102", M, "Ooh! We're riding sunshine into a leaf!", o(pre=.4, kw=[["rleaf", "leaf"]])),
 ("say", "r103", H, "The leaf makes food, and the plant stores it in its grains.", o(pre=.5, post=.4, kw=[["rfood", "food"], ["rstores", "stores"], ["rgrains", "grains"]])),
 ("say", "r104", H, "A hen eats the grains. The energy passes from the plant to the hen.", o(pre=.45, post=.4, kw=[["reats", "eats"], ["rpass", "passes"], ["rhen", "hen", 1]])),
 ("say", "r105", H, "The hen lays an egg, and the energy passes on to Momo!", o(pre=.45, post=.4, kw=[["rlays", "lays"], ["regg", "egg"], ["rmomo", "momo"]])),
 ("say", "r106", B, "Sun, wheat, hen, egg, Momo. Noted.", o(pre=.45, post=.3, kw=[["rc1", "sun"], ["rc2", "wheat"], ["rc3", "hen"], ["rc4", "egg"], ["rc5", "momo"]])),
 ("say", "r107", P, "Um... phew! Time to go!", o(pre=.45, post=.4, kw=[["rgo", "go"]])),
 ("mark", "popmove"), ("wait", 1.75 + 1.0),                         # the POP! BACK (the kit; not a camera move), then the trio at full size
 # ---- SIDE BY SIDE: directly and indirectly (the wheat: a straight line from the Sun; the hen: a two-step line Sun -> wheat -> hen); Momo: my
 #      egg too!; Pip: a fox too?; PRIMARY SOURCE pops; card 2 (Pip, in two breaths)
 ("scene", "side"), ("wait", .25),
 ("say", "s101", H, "Now, side by side: directly and indirectly.", o(pre=.2, post=.4, kw=[["sside", "side"], ["sd1", "directly"], ["si1", "indirectly"]])),
 ("say", "s102", H, "Plants get energy directly from the Sun. They use its light to make food.", o(pre=.5, post=.4, kw=[["sdirect", "directly"], ["slight", "light"], ["sfood", "food"]])),
 ("say", "s103", H, "Animals get it indirectly, by eating plants, or animals that ate plants.", o(pre=.5, post=.4, kw=[["sindirect", "indirectly"], ["splants", "plants"], ["sate", "ate"]])),
 ("say", "s104", M, "Ooh! So my egg ran on sunshine too!", o(pre=.45, post=.3, kw=[["segg", "egg"]])),
 ("say", "s105", P, "Um... and a fox that eats the hen gets it indirectly too?", o(pre=.45, post=.3, kw=[["sfox", "fox"]])),
 ("say", "s106", H, "Yes! So the Sun is the primary source of energy for living things.", o(pre=.45, post=3.0, term=["primary", "source"], kw=[["kwprimary", "primary"], ["sliving", "living"]])),
 *card(2, "m102", ("The Sun is the primary source of energy", "as living things get energy directly or indirectly from it."), P),
 # ---- SPOT THE MISTAKE: Basil's MY NOTES easel, THREE statements (teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50%
 #      guessing"), one wrong, this time LINE 2: "The Sun gives the Earth light only."
 ("scene", "spot"), ("wait", .25),
 ("say", "n101", B, "My notes. One: plants get energy directly from the Sun.", o(pre=.2, kw=[["l1", "one"]])),
 ("say", "n102", B, "Two: the Sun gives the Earth light only.", o(pre=.6, kw=[["l2", "two"]])),
 ("say", "n102b", B, "Three: the Sun is the primary source of energy for living things.", o(pre=.6, kw=[["l3", "three"]])),
 ("say", "n103", H, "One of these is wrong. Spot the mistake? Cross your arms!", o(pre=.5, post=.1, kw=[["wrong", "wrong"], ["cross", "cross"]])),
 ("wait", .3), ("mark", "ring0s"), ("wait", 5.0), ("mark", "bells"), ("wait", .9),
 ("say", "n104", H, "The Sun gives us heat too! It keeps living things warm enough to survive.", o(pre=.2, kw=[["strike", "heat"], ["fixw", "keeps"]])),
 ("say", "n105", B, "Hmm. Heat and light. Noted.", o(pre=.5)),
 ("say", "n106", P, "All living things depend directly or indirectly on the Sun for energy.", o(pre=.5, post=.8)),
 ("say", "n107", H, "Crossed your arms? You win a point!", o(pre=.5, post=.4, kw=[["coin1", "point"]])),
 # ---- THE ANSWER: card 3 lights; the two paths red-traced (Sun -> wheat -> toast; Sun -> wheat -> hen -> egg); the plate with glowing lines
 #      back to the Sun; the chain dims link by link and lights again; YOU +1, Basil +1; Momo: breakfast runs on sunshine
 ("scene", "answer"), ("wait", .25),
 ("say", "a101", H, "So, which got its energy from the Sun? Number three: both!", o(pre=.2, kw=[["anumber", "number"], ["a3", "three"], ["aboth", "both"]])),
 ("say", "a102", H, "The wheat in the toast got its energy directly. The hen got it indirectly, from the grains.", o(pre=.5, kw=[["atoast", "toast"], ["adirect", "directly"], ["ahen", "hen"], ["aindirect", "indirectly"], ["agrains", "grains"]])),
 ("say", "a103", H, "Trace any food back, and you reach the Sun.", o(pre=.5, kw=[["atrace", "trace"], ["areach", "reach"]])),
 ("say", "a104", H, "No Sun, no wheat. No wheat, no grains, no egg. No breakfast!", o(pre=.5, kw=[["ad1", "sun"], ["ad2", "wheat"], ["ad3", "grains"], ["ad4", "egg"], ["ad5", "breakfast"]])),
 ("say", "a105", H, "Picked three? You win a point, and so does Basil!", o(pre=.5, kw=[["coin", "point"]])),
 ("say", "a106", M, "Ooh! Breakfast runs on sunshine. Got it.", o(pre=.5, post=.3)),
 # ---- THE PAYOFF: back at the breakfast table (a cut): a short WIDE (Momo opens the blinds: SNAP!, sunshine pours in), then the MEDIUM: Momo
 #      at the sunny table, her toast raised to the window
 ("scene", "payoff"), ("wait", .3), ("mark", "yta"), ("wait", 1.6),
 ("say", "y101", M, "So THAT's how! The toast and the egg both go back to the Sun. Good morning, Sun!", o(pre=.5, post=.9, kw=[["yhow", "how"], ["ytoast", "toast"], ["yback", "back"], ["ymorning", "morning"]])),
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
